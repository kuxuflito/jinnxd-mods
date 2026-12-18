# Render Resolution for Ocarina of Time (Switch 2) 1.1.1

Docked, the game normally sizes its 3D scene by a dynamic-resolution
controller that follows measured GPU time. Under emulation that controller
often drops to its floor. Each variant turns the controller off and draws the
scene at one fixed size. The game then scales the scene to its 2560x1440
picture with its own upscale pass; the interface is still drawn at full size.

| Variant | Scale of 2560x1440 | Docked render size |
|---|---|---|
| `360p` | 0.25 | 640x360 |
| `540p` | 0.375 | 960x540 |
| `720p` | 0.5 | 1280x720 |
| `810p` | 0.5625 | 1440x810 |
| `900p` | 0.625 | 1600x900 |
| `1080p` | 0.75 | 1920x1080 |
| `1260p` | 0.875 | 2240x1260 |
| `1440p` | 1.0 | 2560x1440 |

Every variant patches the same three things:

- **Max Resolution:** `main+0x805BD0` `tbz w8, #0, 0x80640c` becomes
  `b 0x80640c`, the game's own "dynamic resolution disabled" path.
- **Texture pool:** `main+0xC2A36C` `stp x8, x9, [sp, #0x10]` becomes a call
  to a 12-byte routine at `main+0x3C46F10` that doubles the graphics
  allocator's initial pool size before storing it. Without it, the larger
  render targets outgrow the pool and the Castle Town guard house freezes.
- **Scale:** `main+0x806420` `mov w9, #0x3f800000` (1.0) loads the variant's
  scale instead. The `1440p` variant leaves this word alone.

The emulator needs no settings and no knowledge of the chosen size.

## Sources

- [Fritchii](https://github.com/Frizti/Fritchii), branch `oot-gather-fix`,
  commit `16396c8813`, `src/core/file_sys/patch_manager.cpp`: the Max
  Resolution, texture pool and render height records, and where the texture
  pool routine sits.
- [Lichii](https://github.com/zortos293/Lichii), branch `nx2`, commit
  `aa891540a8`, where these records come from: the community Max Resolution
  patch (Lichii #124), RsMan-Dev's texture pool patch (Lichii #1313, from
  #247) and ProfessorTee's render scales (Lichii #903).

Licensed GPL-3.0-or-later (`LICENSE`), as its sources are.

## Compatibility

The variants share no byte with the Dynamic FPS mod. Dynamic FPS uses padding
in `main+0x3C463A0..0x3C47000` but leaves `main+0x3C46F10..0x3C46F1C` free,
where Fritchii places the texture pool routine next to the same frame-step
and water routines. `source/build_variants.py` checks this whenever it
writes the variants.

## Known limits

- The sizes above are docked. Handheld, Max Resolution's full size is
  1920x1080 by Lichii's notes, so each variant would draw at its scale of
  that; handheld is untested.
- Fritchii uses the lower sizes as input to DLSS or FSR. Here the game's own
  upscale pass enlarges them, so the lowest variants look soft.
- Other code mods that write `main+0x3C46F10..0x3C46F1C` or the three hook
  words collide with this one.

## Rebuilding

From `source/`, with the game's `main` decoded to a plain NSO (segments
uncompressed):

```
python3 -I build_variants.py <Fritchii>/src/core/file_sys/patch_manager.cpp main.nso ../variants
```

The script reads Fritchii's records, checks the build id, the original word
at every hook site and that the routine's words are free padding in the game,
checks for overlap with Dynamic FPS, and writes every variant's
`exefs/render_resolution.pchtxt`.
