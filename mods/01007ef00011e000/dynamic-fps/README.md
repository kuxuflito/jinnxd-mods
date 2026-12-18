# Dynamic FPS for Breath of the Wild 1.9.0

The game runs at the emulator's frame limit (up to 240) and keeps game time tied
to real time. Below 20 FPS the game slows down, as on the console.

## How it works

- The framework's present interval is forced to one vsync, so the emulator's
  frame limit paces the game.
- Each frame, `ksys::VFR::updateInterval` takes the measured frame time from the
  system tick and sets the time step to its exponential average (weight 1/8).
  Each frame counts for at most 1/20 s, as on the console. The step stays fixed
  while paused, and is at most 1 during loads.
- Per-update constants that assume 30 or 60 FPS follow the step: GUI speed,
  the sound frame floor, arrow gravity, Havok solver substeps, demo arrival,
  paraglider slowing, rail radius and the controller hold step.

Enable it instead of the 60 FPS patch, never with it. It does not overlap the
resolution patches.

## Settings

Set a custom refresh rate for the game, for example 120 (its `mod.toml` suggests
this). With console pacing the game stays at its own 30 FPS.

## Known limits

- Some cutscenes and scripted events count frames: lower the limit to 30 for
  that scene. Master Kohga's entrance freezes above 30 FPS.
- Above about 120 FPS some physics bodies fall asleep mid-move (Ree Dahee
  Shrine ball), and physics puzzles such as chains, a chest lifted by Cryonis
  and the Sand Seal can misbehave.
- Moving platforms can jolt; shield-surf jumps can lose their boost at 120 FPS.
- Menus and events run at the chosen rate; some events end a little sooner than
  on the console.

## Rebuilding

`source/build.py TEXT OUT_PCHTXT [MAX_FPS]` takes the decompressed text segment
of the 1.9.0 `main`, checks every hook site's original word and assembles the
code cave with `llvm-mc`. `source/apply.py` applies a pchtxt to a text segment
for disassembly checks.

## Credits

Facts and formulas from SavageWindRecomp (MIT, see `NOTICE`): the frame time
model and field layout, the 1.9.0 addresses of the sites above and the known
limits.
