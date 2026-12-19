# Network on matrix units for Ocarina of Time (Switch 2) 1.1.1

The game scales its frame in play from 1920x1080 to 2560x1440 (docked) with a
small neural network: three layers of 16x16 matrix multiplies on the picture's
luma, then the colour added back and a sharpen. jinnxd's translation computes
those multiplies one lane at a time. This mod replaces that compute stage
(`f7ad…`) with a module that runs the same network on the GPU's matrix units
through `VK_KHR_cooperative_matrix`, so the picture stays the game's own.

The module reads the game's weights from the game's memory, as the original
stage does; it ships none of them.

It needs a GPU that lists 8x16x16 half-precision cooperative matrices with
32-bit sums in compute shaders, such as Intel Arc (Xe2 and later). On other
GPUs jinnxd runs the translation and logs why. It works with jinnxd's host
driver only, and it replaces the same stage as the Network replacement mod, so
only one of the two can be on.

## Tested

OneXPlayer Apex Air (Arc B390), docked:

- Kernel timing with the stage's real layout and weights: 2.55 ms per dispatch
  for the translation, 1.28 ms for this module. Output against the
  translation: largest difference 0.0049, PSNR 82.5 dB.
- In game, Kokiri Forest, 45 W, performance profile, one run each, mean of the
  last minute: 43.1 FPS with this mod and Faster shaders against 40.7 FPS with
  neither (Faster shaders alone: 41.0). At the same setting in a shorter run,
  this mod gave 41.2 FPS against 38.9, and replacing the network with FSR 1
  gave 41.8.
- The picture matches the run without the mod by eye.

`source/` holds the matrix GLSL (`network.glsl`), the script that builds the
module from the stage's spirv-cross dump (`rewrite.py`) and the build script
(`build.py`).
