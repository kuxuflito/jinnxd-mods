#!/usr/bin/env python3
"""Rewrites the spirv-cross GLSL of a jinnxd stage translation with exact transformations: the
same result, within float rounding.

usage: rewrite.py TRANSLATION.glsl OUT.glsl

The rewrite declares the translation's float control that spirv-cross leaves out: signed zeros,
infinities and NaNs of 32-bit floats are preserved.

In order:
  1. No `precise`: the compiler may contract a multiply and an add into one fma.
  2. A textureGrad whose derivatives are the coarse derivatives of its own coordinates becomes
     an implicit-LOD sample: the sampler takes the same per-quad differences itself, and the
     driver no longer computes a level of detail in the shader for array, cube and 3D
     textures. After a discard, a sample whose derivatives were taken before it keeps them.
     Where lanes of a quad ended or took another branch, derivatives taken there read lanes
     that did not compute the coordinate, which is undefined both ways.
  3. (a * w) * (1 / w), w = gl_FragCoord.w, becomes a.
  4. A light loop whose first iteration is the sun runs that iteration before the loop (see
     peel()), so the compiler specialises the sun's iteration and the local lights' loop.
"""
import re
import sys

MAIN = 'void main()\n{\n'
DISCARD = 'discard;'
SIGNED_ZERO_INF_NAN_PRESERVE = 'capabilities = [4466], 4461, 32'


def split_args(s):
    args, depth, cur = [], 0, ''
    for c in s:
        if c == ',' and depth == 0:
            args.append(cur.strip())
            cur = ''
            continue
        depth += c in '(['
        depth -= c in ')]'
        cur += c
    args.append(cur.strip())
    return args


def replace_calls(text, name, f):
    """Replaces each call `name(...)` by f(arguments), or keeps it where f returns None."""
    out, i = [], 0
    while True:
        j = text.find(name + '(', i)
        if j < 0:
            out.append(text[i:])
            return ''.join(out)
        if j > 0 and (text[j - 1].isalnum() or text[j - 1] == '_'):
            out.append(text[i:j + 1])
            i = j + 1
            continue
        out.append(text[i:j])
        k = j + len(name) + 1
        depth, e = 1, k
        while depth:
            depth += text[e] == '('
            depth -= text[e] == ')'
            e += 1
        r = f(split_args(text[k:e - 1]))
        out.append(r if r is not None else text[j:e])
        i = e


def float_controls(src, modes):
    at = src.index('#extension GL_EXT_spirv_intrinsics : require')
    at += re.match(r'(?:#extension[^\n]*\n)*', src[at:]).end()
    declared = ''.join(f'spirv_execution_mode(extensions = ["SPV_KHR_float_controls"], {mode});\n'
                       for mode in modes)
    return src[:at] + declared + src[at:]


def implicit_lod(src):
    cut = src.find(DISCARD)
    cut = len(src) if cut < 0 else cut
    derivative = {m.group(1): (m.group(2), m.group(3), m.start()) for m in
                  re.finditer(r'vec\d (_\d+) = (dFdxCoarse|dFdyCoarse)\((_\d+)\);', src)}
    vectors = {m.group(1): split_args(m.group(2)) for m in
               re.finditer(r'vec\d (_\d+) = vec\d\(([^;]*)\);', src)}

    def source(argument, kind, after_cut):
        m = re.fullmatch(kind + r'\((_\d+)\)', argument)
        if m:
            return m.group(1)
        d = derivative.get(argument)
        # after a discard, only derivatives that were also taken after it
        return d[1] if d and d[0] == kind and (d[2] > cut or not after_cut) else None

    def implicit(args, after_cut):
        if len(args) != 4:
            return None
        sx, sy = source(args[2], 'dFdxCoarse', after_cut), source(args[3], 'dFdyCoarse', after_cut)
        if sx is None or sx != sy or sx not in vectors:
            return None
        # the derivatives must be those of the coordinate's leading components
        coord = args[1]
        m = re.fullmatch(r'vec\d\((.*)\)', coord)
        components = split_args(m.group(1)) if m else vectors.get(coord, [])
        if coord != sx and components[:len(vectors[sx])] != vectors[sx]:
            return None
        return f'texture({args[0]}, {args[1]})'

    return replace_calls(src[:cut], 'textureGrad', lambda a: implicit(a, False)) + \
        replace_calls(src[cut:], 'textureGrad', lambda a: implicit(a, True))


def fold_w(body):
    inverse = re.search(r'float (_\d+) = 1\.0 / gl_FragCoord\.w;', body)
    if not inverse:
        return body
    times_w = dict(re.findall(r'float (_\d+) = (_\d+\.[xyzw]) \* gl_FragCoord\.w;', body))

    def fold(m):
        a, b = m.group(2), m.group(3)
        v = b if a == inverse.group(1) else a if b == inverse.group(1) else None
        return f'float {m.group(1)} = {times_w[v]};' if v in times_w else m.group(0)
    return re.sub(r'float (_\d+) = (_\d+) \* (_\d+);', fold, body)


def peel(body):
    """The light loop is `do { BODY C = I + 1; F = C >= N; if (F) { break; } UPDATES } while
    (true);` with I 0 on entry, where BODY tests `bool S = uint(I) != 0u;` to light the first
    iteration with the sun. The sun runs as a copy of BODY with S false; the loop then starts at
    the second iteration with S true."""
    lines = body.split('\n')
    starts = [i for i, line in enumerate(lines) if line.strip() == 'do']
    if not starts:
        return body
    assert len(starts) == 1, starts
    s = starts[0]
    ind = lines[s][:len(lines[s]) - len(lines[s].lstrip())]
    e = next(i for i in range(s, len(lines)) if lines[i] == ind + '} while (true);')
    loop = lines[s + 2:e]
    brk = next(i for i, line in enumerate(loop) if line.strip() == 'break;')
    counter = re.match(r'\s*int _\d+ = (_\d+) \+ 1;', loop[brk - 4])
    flag = re.match(r'\s*(_\d+) = _\d+ >= _\d+;', loop[brk - 3])
    assert counter and flag and loop[brk - 2].strip() == f'if ({flag.group(1)})', loop[brk - 4:brk]
    entry = next(m.group(1) for line in reversed(lines[:s])
                 if (m := re.fullmatch(rf'\s*(?:int )?{counter.group(1)} = (.*);', line)))
    assert entry == '0', entry
    work, exit_test, updates = loop[:brk - 4], loop[brk - 4:brk + 2], loop[brk + 2:]
    sun = [i for i, line in enumerate(work)
           if re.fullmatch(rf'\s*bool _\d+ = uint\({counter.group(1)}\) != 0u;', line)]
    assert len(sun) == 1

    def lit_by_sun(value):
        w = list(work)
        w[sun[0]] = re.sub(r'= uint\(_\d+\) != 0u;', f'= {value};', w[sun[0]])
        return w
    out = lines[:s] + [ind + '// The sun: the first iteration of the light loop.', ind + '{']
    out += lit_by_sun('false') + [ind + '}'] + [line[4:] for line in exit_test[:2]]
    out += [ind + f'if (!{flag.group(1)})', ind + '{'] + updates + [ind + '    do', ind + '    {']
    out += ['    ' + line for line in lit_by_sun('true') + exit_test + updates]
    out += [ind + '    } while (true);', ind + '}'] + lines[e + 1:]
    return '\n'.join(out)


def main():
    translation, out = sys.argv[1:]
    src = open(translation).read()
    src = float_controls(src, [SIGNED_ZERO_INF_NAN_PRESERVE])
    src = implicit_lod(src.replace('precise float ', 'float '))
    start = src.index(MAIN) + len(MAIN)
    open(out, 'w').write(src[:start] + peel(fold_w(src[start:])))


main()
