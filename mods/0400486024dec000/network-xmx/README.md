# Network on matrix units for Ocarina of Time (Switch 2) 1.1.1

The game scales its frame in play from 1920x1080 to 2560x1440 (docked) with a
small neural network: three layers of 16x16 matrix multiplies on the picture's
luma, then the colour added back and a sharpen. jinnxd's translation computes
those multiplies one lane at a time. This mod replaces that compute stage
(`f7ad…`) with a module that runs the same network on the GPU's matrix units
through `VK_KHR_cooperative_matrix`, so the picture stays the game's own.

The title screen runs a larger network in ten compute stages (`3a81…`,
`3c46…`, `fd6b…`, `f182…`, `9697…`, `98bc…`, `2fbc…`, `b62b…`, `87b1…` and
`01ac…`), which the translation runs through one helper per guest HMMA
instruction. The mod replaces those stages too, with modules that keep the
stage as it is and run its multiply-adds in batches on the matrix units: each
batch's sums stay in matrix registers across a whole chain of steps, the
weights a stage holds in registers go into workgroup memory once per stage
(weights a stage works out where it uses them, as `b62b…` does, are stored
with each batch), and the activations are read by the matrix loads where the
stage keeps them, where the rewrite proves that the guest's loads read evenly
spaced rows. The same weights and layers run; only the order of the sums
differs.

The modules read the game's weights from the game's memory, as the original
stages do; they ship none of them.

It needs a GPU that lists 8x16x16 half-precision cooperative matrices with
16-bit sums in compute shaders, such as Intel Arc (Xe2 and later). On other
GPUs jinnxd runs the translation and logs why. It works with jinnxd's host
driver only. It and the Network replacement mod replace some of the same
stages (the in-play stage and the title's `87b1…` and `01ac…`), so only one
of the two can be on.

## Tested

OneXPlayer Apex Air (Arc B390), docked:

- Kernel timing with the stage's real layout and weights: 2.55 ms per dispatch
  for the translation, 1.28 ms for this module. Output against the
  translation: largest difference 0.0049, PSNR 82.5 dB.
- In game, 45 W, performance profile, patched ANV with jinnxd's Mesa fixes,
  one run each, mean of the last minute: Kokiri Forest 66.6 FPS with this
  mod against 60.2 without, and 67.4 with this mod and Faster shaders.
  Replacing the network with FSR 1 gave 67.3, so the network now costs about
  as much as FSR 1. Hyrule Field with both mods: 71.9 against 63.5. Package
  power was 32.5 W with this mod against 33.8 W without, with the GPU at its
  highest clock (2300 MHz) in both.
- The picture matches the run without the mod by eye.

Title screen, same machine, on the charger (battery full), patched ANV, Faster
shaders and Dynamic FPS on, custom 60 Hz, one run each: 34.2 FPS without the
title stages (render engine 98% busy, 28.7 ms of GPU work a frame), 60 FPS with
them (88.4% busy, 14.7 ms a frame; 99th percentile frame 17.6 ms). With the
ten stages skipped, which leaves the picture wrong, the rest of the title
frame takes 2.8 ms of GPU work.

Each title stage's output against the translated stage's, in
`source/harness` (`stage`), on the same synthetic inputs: memory of random
halves from -1 to 1, one texture of random halves from 0 to 1, 8x4
workgroups. Two runs of the translated stage give the same output. In every
stage the rewrite and the translation write NaN or infinity in the same
places (no differences there); the table compares the finite halves.

| Stage | Halves written | Differ | Largest difference | Values up to | PSNR |
|---|---|---|---|---|---|
| `3a81…` | 33,514 | 61% | 0.031 | 12.3 | 71.9 dB |
| `3c46…` | 46,234 | 59% | 0.031 | 17.5 | 74.7 dB |
| `fd6b…` | 168,932 | 42% | 0.016 | 13.0 | 78.9 dB |
| `f182…` | 178,241 | 72% | 0.063 | 26.0 | 72.5 dB |
| `9697…` | 117,088 | 57% | 0.039 | 20.5 | 77.2 dB |
| `98bc…` | 154,270 | 81% | 0.141 | 41.3 | 70.6 dB |
| `2fbc…` | 192,874 | 43% | 0.016 | 12.6 | 78.4 dB |
| `b62b…` | 3,971 | 30% | 0.0078 | 7.4 | 79.0 dB |
| `87b1…` | 12,287 | 60% | 0.023 | 18.3 | 75.7 dB |
| `01ac…` | 32,768 | 63% | 96 | 54,528 | 69.3 dB |

All of it comes from the matrix arithmetic: a build of each stage that stores
every operand per batch, reading nothing in place and holding no weights,
gives exactly the same output as the shipped module. The likely cause, from
the one-step results, is that the device sums each 16-column step at once and
rounds once, where the translation rounds after each 8 columns; a difference
in one layer's last place then carries into the next layers. The chains alone, through the translation's helper and on the
matrix units (`source/harness`, `hmma-harness`), differ in 0.03% of results
for one step and 0.23% for 36 steps (PSNR 102.7 dB).

`source/` holds the matrix GLSL (`network.glsl` in play, `hmma.glsl` for the
title), the scripts that build the modules from the stages' spirv-cross dumps
(`rewrite.py` in play, `rewrite_title.py` with `lanes.py` for the title), the
build script (`build.py`) and the accuracy harness of the title stages
(`harness/`, Vulkan programs: `stage` runs a dumped stage and its rewrite on
the same inputs, `hmma-harness` runs the test stage `make_test.py` builds from
a dumped stage).
