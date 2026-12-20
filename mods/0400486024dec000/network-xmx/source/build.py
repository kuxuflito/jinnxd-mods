#!/usr/bin/env python3
"""Builds the mod's shaders/ folder.

usage: build.py                             compile every glsl/NAME.comp into ../files/shaders/
       build.py rewrite network TRANSLATION  regenerate glsl/network.comp from the spirv-cross GLSL
                                             of the in-play stage's dumped translation (rewrite.py)
       build.py rewrite NAME TRANSLATION     regenerate glsl/NAME.comp of a title stage from its
                                             dumped translation module (rewrite_title.py)

glslc, spirv-as, spirv-dis and spirv-val (shaderc and SPIRV-Tools), and spirv-cross for the title
stages' rewrites, must be on PATH.
"""
import pathlib
import shutil
import subprocess
import sys

INTERFACE = 1
CONTROLS_PREFIX = '// float controls: '
# Each module and the stage it runs in place of: the in-play 4/3 network, then the title screen's
# network in dispatch order, its full-size layers and its 4/3 pass.
STAGES = {
    'network': 'f7ad851ed375700dc66fd43c86c651e766622dea3ef10bb09be9dfde5c077cab',
    'title-1': '3a814b660b2e16e55b601679d20a68e1e72b09f3839c60fa11e91f1839464541',
    'title-2': '3c46e9c48bd87006cbfd8f9929398bffd6416cbf713812597a6e1824c98be085',
    'title-3': 'fd6b75481647a0ae696f6dde1f3d5fb95eb55d0f69eab9a65df0497b77074b98',
    'title-4': 'f182aff9b7f3709d80e89661be5df61568c54dc6779f712fb66acab1ec81ae6d',
    'title-5': '9697eef2aa3de98a16181014049c9cef9143ceb4b8adf5efa76ed13fa95e2149',
    'title-6': '98bc71769cb8d12af5a2233b31db2f3d5645742b7630fde87f2a061f948778d4',
    'title-7': '2fbcfa0d39cd1b0b92066181e9a4b78d969fd2aea5851eece4f9b03b6ee5010d',
    'title-8': 'b62b24ae4cd3986125c52f16d93dcfd87e5a666645a8fbf944d640f63d4a572a',
    'title-9': '87b1230b7fb696c90c7cc6979c727bdaa365b6870887bad4f218c39717f31741',
    'title-scale': '01ac13664ea7da31caee61f7cbf9ba6196a070f29fa179a06a840454ef05c76b',
}
SOURCE = pathlib.Path(__file__).resolve().parent
GLSL = SOURCE / 'glsl'
SHADERS = SOURCE.parent / 'files' / 'shaders'


def compile_module(glsl, module):
    """Compiles the compute stage `glsl` into `module` and puts back the float controls the
    GLSL's first line lists."""
    header = glsl.read_text().split('\n', 1)[0]
    if not header.startswith(CONTROLS_PREFIX):
        sys.exit(f'{glsl} does not list its float controls')
    subprocess.run(['glslc', '--target-env=vulkan1.3', '-fshader-stage=compute', '-o', module, glsl],
                   check=True)
    text = subprocess.run(['spirv-dis', '--raw-id', module], check=True, capture_output=True,
                          text=True).stdout.split('\n')
    local_size = next(i for i, line in enumerate(text) if ' LocalSize ' in line)
    entry = text[local_size].split()[1]
    for mode in header[len(CONTROLS_PREFIX):].split(', '):
        line = f'OpExecutionMode {entry} {mode}'
        if not any(existing.strip() == line for existing in text):
            text.insert(local_size + 1, line)
        # Each float control needs the capability of its name (SPIR-V 1.4 and later).
        capability = f'OpCapability {mode.split()[0]}'
        if not any(existing.strip() == capability for existing in text):
            text.insert(next(i for i, line in enumerate(text) if line.strip().startswith('OpCapability')), capability)
            local_size += 1
    subprocess.run(['spirv-as', '--target-env', 'vulkan1.3', '-o', module, '-'],
                   input='\n'.join(text), check=True, text=True)
    subprocess.run(['spirv-val', '--target-env', 'vulkan1.3', module], check=True)


def build():
    if SHADERS.exists():
        shutil.rmtree(SHADERS)
    SHADERS.mkdir(parents=True)
    rules = []
    for name, stage in STAGES.items():
        module = SHADERS / f'{name}.spv'
        compile_module(GLSL / f'{name}.comp', module)
        rules.append(f'[[programs]]\nstage = "compute"\nhash = "{stage}"\naction = "shader"\n'
                     f'module = "{module.name}"\ninterface = {INTERFACE}\n')
    (SHADERS / 'replacements.toml').write_text('\n'.join(rules))


def main():
    if len(sys.argv) == 4 and sys.argv[1] == 'rewrite' and sys.argv[2] in STAGES:
        GLSL.mkdir(exist_ok=True)
        script = 'rewrite.py' if sys.argv[2] == 'network' else 'rewrite_title.py'
        subprocess.run([sys.executable, SOURCE / script, sys.argv[3], GLSL / f'{sys.argv[2]}.comp'],
                       check=True)
    elif not sys.argv[1:]:
        build()
    else:
        sys.exit(__doc__)


if __name__ == '__main__':
    main()
