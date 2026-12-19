#!/usr/bin/env python3
"""Builds the mod's shaders/ folder from the rewritten GLSL.

usage: build.py                 compile glsl/ and write ../files/shaders/
       build.py rewrite DIR     regenerate glsl/ from DIR/NAME.frag and DIR/NAME.mesh, the
                                spirv-cross GLSL of each stage's dumped translation, with
                                tools/rewrite.py

Each stage in stages.toml is compiled with glslc, validated with spirv-val and named in
replacements.toml. glslc and spirv-val (shaderc and SPIRV-Tools) must be on PATH.
"""
import pathlib
import shutil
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


def file_name(stage):
    return f'{stage["name"]}.{EXTENSION[stage["stage"]]}'


def rewrite(stages, translations):
    for stage in stages:
        subprocess.run([sys.executable, SOURCE / 'tools' / 'rewrite.py', stage['stage'],
                        translations / file_name(stage), SOURCE / 'glsl' / file_name(stage)],
                       check=True)


def build(stages):
    if SHADERS.exists():
        shutil.rmtree(SHADERS)
    SHADERS.mkdir(parents=True)
    rules = []
    for stage in stages:
        module = SHADERS / (stage['name'] + '.spv')
        subprocess.run(['glslc', f'--target-env={TARGET}', '-o', module,
                        SOURCE / 'glsl' / file_name(stage)], check=True)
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
