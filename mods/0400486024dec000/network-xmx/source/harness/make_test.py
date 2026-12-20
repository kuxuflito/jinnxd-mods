#!/usr/bin/env python3
"""Builds the harness's compute stage: the HMMA helper of a dumped translation and hmma.glsl's
cooperative matrix chains side by side, with test.glsl.

usage: make_test.py TRANSLATION.spv OUT.spv

Needs the tools build.py and rewrite_title.py need. The stage holds the translator's helper only,
no game data.
"""
import pathlib
import sys

HARNESS = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(HARNESS.parent))
from build import compile_module  # noqa: E402
from rewrite_title import EXTENSIONS, HELPER_WARP_WORDS, Translation  # noqa: E402

WARPS = 4
# test.glsl's sum, A and B.
WARP_WORDS = 3 * 128
HEADER = ('#version 450\n#extension GL_EXT_shader_explicit_arithmetic_types_float16 : require\n'
          '#extension GL_KHR_shader_subgroup_basic : require\n')


def main():
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    translation = Translation(sys.argv[1])
    lines = translation.lines
    start = lines.index(f'struct {translation.result}')
    reference = '\n'.join(lines[translation.start:translation.end + 1]).replace(
        f'{translation.result} {translation.helper}(', f'{translation.result} reference_hmma(', 1)
    text = '\n'.join([
        translation.controls_line(),
        HEADER + EXTENSIONS,
        f'layout(local_size_x = 32, local_size_y = {WARPS}, local_size_z = 1) in;',
        *lines[start:lines.index('};', start) + 1],
        f'shared uint {translation.array}[{WARPS * HELPER_WARP_WORDS}];',
        reference,
        f'#define HMMA_WARPS {WARPS}u\n#define HMMA_WARP_WORDS {WARP_WORDS}u\n'
        f'#define HMMA_RESULT {translation.result}\n#define HMMA_ACTIVATIONS hmma_words',
        (HARNESS.parent / 'hmma.glsl').read_text(),
        (HARNESS / 'test.glsl').read_text(),
    ])
    out = pathlib.Path(sys.argv[2])
    glsl = out.with_suffix('.comp')
    glsl.write_text(text)
    compile_module(glsl, out)


main()
