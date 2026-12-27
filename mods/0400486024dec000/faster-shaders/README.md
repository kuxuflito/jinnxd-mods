# Faster shaders for Ocarina of Time (Switch 2) 1.1.1

The game's lit materials, terrain, grass, leaves, shadow mask and fog passes are
among the costliest stages of a frame. This mod runs sixteen of their stages as
rewritten SPIR-V modules through jinnxd's `shader` replacement rules. Each
rewrite computes what the game's shader computes, within float rounding, with
fewer instructions and samples, and the grass and leaf stages without register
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
patched ANV with jinnxd's Mesa fixes, one run each, mean of the last minute:
Kokiri Forest 61.0 FPS with the mod against 60.2 without (11 stages in place,
no grass drawn); Hyrule Field 65.0 against 63.5 (13 stages in place, the three
grass stages among them), about 0.36 ms of the frame. With Network on matrix
units as well, Hyrule Field gives 71.9 against 70.4 for that mod alone. These
runs and the laptop's used version 0.1.0.

Version 0.1.1 fixes grass blades that turned white for single frames on the
Apex Air. In the tall grass of Hyrule Field at night, docked, with Network on
matrix units on in every run, two runs each gave 62.7 and 63.6 FPS with it
against 61.4 and 62.1 without.

Version 0.1.2 has the three grass stages written anew and adds the two stages
that draw the leaves of Kokiri Forest. On the Apex Air, in Hyrule Field's grass
by day, handheld mode, 24 W, with Network on matrix units and Dynamic FPS on in
every run, the new grass stages gave 57.6 FPS on average over four runs, those
of 0.1.1 gave 56.6 over three and the game's own grass stages 55.5 over two. The
leaf stages run less than half the instructions but gave no measurable gain in
Kokiri Forest. On the RX 6800M both scenes run with every stage drawn there in
place, and the grass and leaves come out the same bit for bit as with the stages
they replace.
