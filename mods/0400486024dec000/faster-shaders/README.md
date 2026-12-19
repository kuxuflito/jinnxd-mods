# Faster shaders for Ocarina of Time (Switch 2) 1.1.1

The game's lit materials, terrain, grass, shadow mask and fog passes are among
the costliest stages of a frame. This mod runs fourteen of their stages as rewritten
SPIR-V modules through jinnxd's `shader` replacement rules. Each rewrite
computes what the game's shader computes, within float rounding, with fewer
instructions and samples, and the grass stages with about half the register
spills; it works with jinnxd's host driver only.

What the rewrites change, the compiler statistics and how to rebuild the
modules are in [source/NOTES.md](source/NOTES.md).

## Tested

On the laptop RX 6800M, docked, against the same saves without the mod:

- Hyrule Field at night, the save's camera turn from the forest to the field:
  the 13 stages drawn there run in place of the translations, with no warning,
  and the picture matches the run without the mod.
- Kokiri Forest outside Link's house: the 11 stages drawn there run in place,
  with the same picture.

On the OneXPlayer Apex Air (Arc B390), docked, 45 W, performance profile,
one run each, mean of the last minute: Kokiri Forest 41.0 FPS with the mod
against 40.7 without; Hyrule Field 41.0 against 41.2. The rewrites run in place
there too (11 and 13 stages), but their saving is within run-to-run variation.
