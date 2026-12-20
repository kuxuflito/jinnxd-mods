#!/usr/bin/env python3
"""Rewrites the spirv-cross GLSL of the translation of the in-play network stage (agl_ndsr_vr_light
program 0x28300) so its three network layers run as cooperative matrix multiply-adds.

usage: rewrite.py TRANSLATION.comp OUT.comp

The translation keeps the guest's prologue (the 58x34 luma tile in workgroup memory) and epilogue
(resampling the 64x32 luma map, colour, sharpening, stores). Between the barrier after the tile and
the barrier before the epilogue it runs the guest's 176 HMMA per warp as lane arithmetic; this
rewrite keeps only the statements of that span the epilogue reads and runs net_layers() from
network.glsl in their place, which writes the same map into the same workgroup words. The HMMA
helper function and its workgroup array go.
"""
import pathlib
import re
import sys

SOURCE = pathlib.Path(__file__).resolve().parent
# The translation declares these float controls; spirv-cross leaves them out.
FLOAT_CONTROLS = ''.join(
    f'spirv_execution_mode(extensions = ["SPV_KHR_float_controls"], capabilities = [{capability}], {mode}, {width});\n'
    for capability, mode, width in [(4467, 4462, 16), (4467, 4462, 32), (4467, 4462, 64),
                                    (4464, 4459, 16), (4464, 4459, 64), (4466, 4461, 32)])
CONTROLS = ('// float controls: RoundingModeRTE 16, RoundingModeRTE 32, RoundingModeRTE 64, '
            'DenormPreserve 16, DenormPreserve 64, SignedZeroInfNanPreserve 32\n')
EXTENSIONS = ('#extension GL_KHR_cooperative_matrix : require\n#extension GL_KHR_memory_scope_semantics : require\n'
              '#extension GL_EXT_control_flow_attributes : require\n')
DEFINITION = re.compile(r'\s*(?:precise\s+)?\w+\s+(_\d+)\s*=')
NAME = re.compile(r'\b_\d+\b')


def main():
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    lines = pathlib.Path(sys.argv[1]).read_text().split('\n')
    main_line = lines.index('void main()')
    barriers = [i for i, line in enumerate(lines) if line.strip() == 'barrier();']
    # The tile barrier is the first; the epilogue barrier is the third, after groupMemoryBarrier.
    start, end = barriers[0] + 1, barriers[2] - 1
    if lines[end].strip() != 'groupMemoryBarrier();' or not all(l.rstrip().endswith(';') for l in lines[start:end]):
        sys.exit('the translation does not have the expected shape')
    after = set(NAME.findall('\n'.join(lines[end:])))
    kept, needed = [], set(after)
    for line in reversed(lines[start:end]):
        match = DEFINITION.match(line)
        if match and match.group(1) in needed:
            kept.append(line)
            needed |= set(NAME.findall(line.split('=', 1)[1]))
    kept.reverse()
    if any('_55[' in line or '_22(' in line for line in kept):
        sys.exit('the epilogue reads a value of the network layers')
    out = lines[:end]
    out[start:] = kept + ['    net_layers();']
    out += lines[end:]
    # The lane arithmetic of the HMMA and its workgroup memory are unused now.
    helper = out.index(next(line for line in out if line.startswith('_23 _22(')))
    out[helper:out.index('}', helper) + 1] = []
    out.remove('shared uint _60[768];')
    text = '\n'.join(out)
    text = text.replace('#extension GL_KHR_shader_subgroup_shuffle : require\n',
                        '#extension GL_KHR_shader_subgroup_shuffle : require\n' + EXTENSIONS, 1)
    text = text.replace('layout(local_size_x', FLOAT_CONTROLS + 'layout(local_size_x', 1)
    network = (SOURCE / 'network.glsl').read_text()
    text = text.replace('void main()\n{\n', network + '\nvoid main()\n{\n    net_stage_weights();\n', 1)
    # build.py puts these back into the compiled module, since glslang keeps one of each kind.
    pathlib.Path(sys.argv[2]).write_text(CONTROLS + text)


main()
