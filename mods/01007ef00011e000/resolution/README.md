# Render Resolution for Breath of the Wild 1.9.0

Renders the docked game at a chosen size. Each variant sets the display size,
the 3D scene size and the window crop to the same width and height. With the
mod off the game presents 1920x1080 docked, with a 3D scene of at most
1600x900.

| Variant | Display and 3D scene | Memory added | Setting |
| --- | --- | --- | --- |
| 1080p | 1920x1080 | none | none |
| 1440p | 2560x1440 | 174 MiB | `dram_size = "gi_b6"` |
| 1800p | 3200x1800 | 396 MiB | `dram_size = "gi_b6"` |
| 2160p | 3840x2160 | 666 MiB | `dram_size = "gi_b6"` |

## How it works

- The docked display size, which the game keeps in a static and gives to the
  framework when the console docks, is set to the variant's size.
- The docked render scale pair, display width 1920.0 and scene width 1600.0,
  becomes the variant's width twice, so the 3D scene is as large as the display.
- The window crop given to `nvnWindowSetCrop` when docked matches the display.
- The shader parameter `uking_dynamic_resolution_ratio` is the scene width
  over its largest value. The game divides by a constant, 1600 or 1280, that
  equals that largest value only at the console's sizes; the mod gives the
  ratio directly.
- Above 1080p, memory grows with the pixel count: the application heap, sead's
  root heap, the framework's render target memory (96 bytes a pixel above
  1920x1080) and the 48 MiB graphics system heap that holds the window's colour
  buffers (16 bytes a pixel).

The variants raise the dynamic resolution ceiling rather than fixing the size:
the game still scales the 3D scene down to 80% of the variant's width when it
judges a frame too slow, as it does with 1600x900 on the console.

## Settings

The 1440p, 1800p and 2160p variants need the 6 GiB memory arrangement
(`dram_size = "gi_b6"`), which their `mod.toml` entries ask for. Without it the
game stops at start, when it asks for a heap larger than the 4 GiB arrangement
gives an application.

The mod works with Dynamic FPS; they patch different words.

## Known limits

- Docked only. Handheld mode keeps 1280x720.
- One of two 2160p runs lost the GPU device while loading the save; the cause
  is not known.

## Tested

One run of each variant on jinnxd's host driver, docked, from a save in Joloo
Nah Shrine, on a 3840x2160 window: title screen, save loaded, about 60 s of
play with no fault, and the picture filling the window. 2160p ran with Dynamic
FPS at 120 Hz. Detail finer than 1920x1080 in the screenshots rose with each
variant: 0.9 (1080p), 1.4 (1440p), 1.6 to 2.0 (1800p) and 2.4 (2160p), against
0.7 for the game's own 1600x900.

## Rebuilding

`source/nso.py MAIN TEXT` writes the decompressed text segment of the 1.9.0
`main` and prints its build id. `source/build.py TEXT MOD_DIR
[DYNAMIC_FPS_PCHTXT]` checks every site's original word and writes the
variants; given the Dynamic FPS patch, it also fails if a variant writes one
of its words.
