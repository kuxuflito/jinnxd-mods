# Render Resolution for Tears of the Kingdom 1.4.3

Each variant renders the game at one size: the 3D scene, the picture the game
composes (its canvas, with the HUD) and the swapchain are all that size, and the
game's dynamic resolution is held at 100 %. Without the mod the game renders a
dynamic scene of at most 1600x900 and scales it to a 1920x1080 picture.

| Variant | Scene and picture | Heaps grown by |
|---|---|---|
| 1280x720 | 1280x720 | nothing |
| 1920x1080 | 1920x1080 | 49 MiB |
| 2560x1440 | 2560x1440 | 260 MiB |
| 3200x1800 | 3200x1800 | 531 MiB |
| 3840x2160 | 3840x2160 | 862 MiB |

Every variant fixes the size: the scene never drops below the chosen
resolution, so a heavy scene costs frame rate instead of sharpness.

## How it works

All sites are in the 1.4.3 `main` (`exefs/resolution_1.4.3.pchtxt`):

- **Scene size.** The renderer stores the scene size it renders at (+0xcc4,
  +0xcc8) next to the console mode's base width (+0xcc0, 1920 docked and 1280
  handheld). It renders the scene at scene width / base width of its canvas,
  times the dynamic resolution step. The mod stores the base width as the scene
  width and 9/16 of it as the height, so the scene is the whole canvas in either
  mode.
- **Dynamic resolution.** The controller that steps the scene between 100, 90
  and 80 % returns 100 % always.
- **Canvas and swapchain** (all variants but 1920x1080, which is the game's own
  size). The size `nnMain` gives the swapchain is replaced, and the display
  configuration publishes the variant's size as its canvas and active output
  through two 3-word code caves in the padding between functions.
- **Texture heap** (1920x1080 and above): `romfs_patches/System/HeapSize/
  Product.Nin_NX_NVN.HeapDef.byml.zs.toml` is a patch of the game's heap
  table, which the emulator reads from the game at launch, decodes, changes and
  serves in its place. It grows `DynamicTextureAllocatorMem`, which holds the
  render targets, and its parent `Graphics` by the same amount: the shipped
  113,664 KiB times the picture's pixels above 1920x1080 plus the scene's above
  1600x900, in whole MiB. The patch holds only those two sizes, with the bytes
  the 1.4.3 file has there; no other value changes and the mod ships no game
  file. The shipped heap only holds render targets of the game's own sizes.

## Memory

The larger heaps come from the game's application memory, which the 4 GiB
memory layout (the default) does not have room for at 3840x2160: the game stops
with a null write while it sets up its heaps, before the title screen. Give the
game the 8 GiB layout for 3840x2160. 1280x720 needs no change of layout. The
sizes between were not run, so every variant from 1920x1080 up asks for the
8 GiB layout (`system.dram_size = "gi_b8"` in its settings) until they are.

## Known limits

- 16:9 only.
- The 3840x2160 scene has 5.8 times the pixels of the game's 1600x900, with
  the dynamic resolution held at 100 %: the GPU time grows accordingly.
- Tested docked at Gisa Crater only: 1280x720 with 4 GiB and 3840x2160 with
  8 GiB, 60 seconds each after loading a save. Not tested: the sizes between,
  cutscenes, handheld mode and heavier areas.

## Frame rate

It works together with the repository's Dynamic FPS mod for 1.4.3: no byte
either writes is written by the other, which that mod's generator checks.

## Rebuilding

`source/build.py MAIN HEAPDEF MOD_DIR` takes the 1.4.3 `main` NSO
(`jinnxd extract exefs`) and the game's
`System/HeapSize/Product.Nin_NX_NVN.HeapDef.byml.zs` (`jinnxd extract romfs`),
checks the build id, the text segment hash, every site's original word, that
no branch leads into the code caves and the two heap sizes, then writes
`variants/`: the `main` patches and the heap table patches (the offsets,
original and new bytes of the two sizes, not the file). It needs Python 3.14
for `compression.zstd`.

## Credits

The sites were found in the 1.4.3 code with the facts that
[totk-pc-recomp](https://github.com/valentderah/totk-pc-recomp) (MIT) documents
for its output, scene and fixed resolution patches and its heap rule. The
patches are written here.
