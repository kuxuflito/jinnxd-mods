#!/usr/bin/env python3
"""Builds the mod's shaders/ folder from the rewritten GLSL.

usage: build.py                 compile glsl/ and write ../files/shaders/
       build.py rewrite DIR     regenerate the fragment stages of glsl/ from DIR/NAME.frag, the
                                spirv-cross GLSL of each stage's dumped translation, with
                                tools/rewrite.py; the mesh stages are written by hand

Each stage in stages.toml is compiled with glslc, a mesh stage's fma instructions are marked
NoContraction, and the module is validated with spirv-val and named in replacements.toml.
glslc and spirv-val (shaderc and SPIRV-Tools) must be on PATH.
"""
import pathlib
import shutil
import struct
import subprocess
import sys
import tomllib

INTERFACE = 1
# SPIR-V 1.5: glslc compiles a discard to OpKill there, as the translations have it, and declares
# the local size without OpExecutionModeId
TARGET = 'vulkan1.2'
SOURCE = pathlib.Path(__file__).resolve().parent
SHADERS = SOURCE.parent / 'files' / 'shaders'
EXTENSION = {'fragment': 'frag', 'mesh': 'mesh'}

# SPIR-V opcodes, the GLSL.std.450 number of Fma and the NoContraction decoration
OP_EXT_INST, OP_DECORATE = 12, 71
GLSL_FMA = 50
NO_CONTRACTION = 42
HEADER_WORDS = 5


def file_name(stage):
    return f'{stage["name"]}.{EXTENSION[stage["stage"]]}'


def rewrite(stages, translations):
    # the mesh stages are written by hand (NOTES.md)
    for stage in (stage for stage in stages if stage['stage'] == 'fragment'):
        subprocess.run([sys.executable, SOURCE / 'tools' / 'rewrite.py',
                        translations / file_name(stage), SOURCE / 'glsl' / file_name(stage)],
                       check=True)


def keep_fma_exact(module):
    """Decorates every fma of the module with NoContraction, as the translation does. glslc
    puts the decoration of a `precise` result on operators only, not on fma, which leaves the
    driver's compiler free to change its value."""
    data = module.read_bytes()
    words = list(struct.unpack(f'<{len(data) // 4}I', data))
    results, decorations_end, at = [], None, HEADER_WORDS
    while at < len(words):
        length, opcode = words[at] >> 16, words[at] & 0xffff
        if opcode == OP_DECORATE:
            decorations_end = at + length
        # GLSL.std.450 is the only extended instruction set glslc imports here
        elif opcode == OP_EXT_INST and words[at + 4] == GLSL_FMA:
            results.append(words[at + 2])
        at += length
    words[decorations_end:decorations_end] = [
        word for result in results for word in (3 << 16 | OP_DECORATE, result, NO_CONTRACTION)]
    module.write_bytes(struct.pack(f'<{len(words)}I', *words))


def build(stages):
    if SHADERS.exists():
        shutil.rmtree(SHADERS)
    SHADERS.mkdir(parents=True)
    rules = []
    for stage in stages:
        module = SHADERS / (stage['name'] + '.spv')
        subprocess.run(['glslc', f'--target-env={TARGET}', '-o', module,
                        SOURCE / 'glsl' / file_name(stage)], check=True)
        if stage['stage'] == 'mesh':
            keep_fma_exact(module)
        subprocess.run(['spirv-val', '--target-env', TARGET, module], check=True)
        rules.append(f'[[programs]]\nstage = "{stage["stage"]}"\nhash = "{stage["hash"]}"\n'
                     f'action = "shader"\nmodule = "{module.name}"\ninterface = {INTERFACE}\n')
    (SHADERS / 'replacements.toml').write_text('\n'.join(rules))


def main():
    stages = tomllib.loads((SOURCE / 'stages.toml').read_text())['stages']
    if len(sys.argv) == 3 and sys.argv[1] == 'rewrite':
        rewrite(stages, pathlib.Path(sys.argv[2]))
    elif len(sys.argv) == 1:
        build(stages)
    else:
        sys.exit(__doc__)


main()
