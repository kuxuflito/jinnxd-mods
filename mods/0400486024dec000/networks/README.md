# Network replacement for Ocarina of Time (Switch 2) 1.1.1

The game scales its picture and the title screen with small neural networks
that run as compute programs and are costly under emulation. This mod
replaces them with plain image operations through
jinnxd's program replacement rules (`shaders/replacements.toml`). It works
with jinnxd's host driver only.

| Variant | What runs instead |
|---|---|
| `fsr1` | FSR 1 for the 4/3 scaling passes, a copy for the title screen's full-size pass |
| `copy` | A filtered copy for every pass |

The rules name three programs by stage hash:

- **`f7ad…`** scales the frame in play from 1920x1080 to 2560x1440 docked.
  Its input holds square roots of linear light and its output holds linear
  light, so the rule converts between the two.
- **`01ac…`** is the title screen's 4/3 scaling pass, with perceptual values
  on both sides.
- **`87b1…`** is the title screen's full-size pass. The network's earlier
  layers write only buffers and still run.

## Tested

On the laptop RX 6800M, docked:

- `fsr1`: the title screen at 60 FPS with normal brightness, and about two
  minutes of play with the same brightness and framing as a run without the
  mod. Play was run on a Mesa with the late-allocation fix; stock Mesa 26.2.6
  loses the device on entering play with or without this mod.
- `copy`: not run into play with the current rules.
- Handheld: not run. Its 4/3 pass is probably the same `f7ad` program; a
  different program would run as the game issues it.
