#!/usr/bin/env python3
"""Builds the mod's shaders/ folder.

usage: build.py                       compile glsl/network.comp into ../files/shaders/
       build.py rewrite TRANSLATION   regenerate glsl/network.comp from the spirv-cross GLSL of
                                      the stage's dumped translation, with rewrite.py

glslc and spirv-val (shaderc and SPIRV-Tools) must be on PATH.
"""
import pathlib
import shutil
import subprocess
import sys

INTERFACE = 1
# The translation's float controls. glslang keeps one execution mode of each kind, so the module
# gets the others after compilation.
FLOAT_CONTROLS = ['RoundingModeRTE 16', 'RoundingModeRTE 32', 'RoundingModeRTE 64',
                  'DenormPreserve 16', 'DenormPreserve 64', 'SignedZeroInfNanPreserve 32']
STAGE = 'f7ad851ed375700dc66fd43c86c651e766622dea3ef10bb09be9dfde5c077cab'
SOURCE = pathlib.Path(__file__).resolve().parent
GLSL = SOURCE / 'glsl' / 'network.comp'
SHADERS = SOURCE.parent / 'files' / 'shaders'


def build():
    if SHADERS.exists():
        shutil.rmtree(SHADERS)
    SHADERS.mkdir(parents=True)
    module = SHADERS / 'network.spv'
    subprocess.run(['glslc', '--target-env=vulkan1.3', '-fshader-stage=compute', '-o', module, GLSL],
                   check=True)
    text = subprocess.run(['spirv-dis', '--raw-id', module], check=True, capture_output=True,
                          text=True).stdout.split('\n')
    local_size = next(i for i, line in enumerate(text) if ' LocalSize ' in line)
    entry = text[local_size].split()[1]
    for mode in FLOAT_CONTROLS:
        line = f'OpExecutionMode {entry} {mode}'
        if not any(existing.strip() == line for existing in text):
            text.insert(local_size + 1, line)
    subprocess.run(['spirv-as', '--target-env', 'vulkan1.3', '-o', module, '-'],
                   input='\n'.join(text), check=True, text=True)
    subprocess.run(['spirv-val', '--target-env', 'vulkan1.3', module], check=True)
    (SHADERS / 'replacements.toml').write_text(
        f'[[programs]]\nstage = "compute"\nhash = "{STAGE}"\naction = "shader"\n'
        f'module = "{module.name}"\ninterface = {INTERFACE}\n')


def main():
    if len(sys.argv) == 3 and sys.argv[1] == 'rewrite':
        GLSL.parent.mkdir(exist_ok=True)
        subprocess.run([sys.executable, SOURCE / 'rewrite.py', sys.argv[2], GLSL], check=True)
    elif not sys.argv[1:]:
        build()
    else:
        sys.exit(__doc__)


main()
