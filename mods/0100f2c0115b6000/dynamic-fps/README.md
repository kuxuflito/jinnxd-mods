# Dynamic FPS for Tears of the Kingdom 1.4.3

The game presents at the emulator's frame limit and keeps game time tied to
real time at any rate. Use it with the Render Resolution mod to choose the
frame rate and the resolution separately.

## How it works

All sites are in the 1.4.3 `main` (`exefs/dynamic_fps_1.4.3.pchtxt`). The new
code sits in a code cave in the padding after the text segment.

- **Presenting.** Both calls of `nvnWindowSetPresentInterval` pass one vsync,
  so the emulator's frame limit paces the game. The game's present interval
  controller may also choose one vsync: its minimum is set to 1 every frame,
  and it lowers its interval as soon as a frame fits again.
- **Frame step.** At the end of each frame the game measures the frame's
  length in system ticks. At the start of the next frame the mod sets the
  global frame ratio (1.0 = one step of 1/30 s) to an exponential average of
  these lengths (weight 1/4) instead of the controller's whole-vsync value. The
  frame step manager, which drives game time, takes twice this ratio as its
  interval in 60 Hz vsyncs. A frame longer than 0.25 s, such as a load, leaves
  the ratio as it was.
- **Code that assumes 30 or 60 FPS:**
  - Hair and cloth: their clocks are scaled by the frame ratio (two
    inlined sites and two calls of the shared update).
  - Fades of distant and LOD meshes and of actors: they add
    trunc(2.1 x ratio) to a counter each frame, which is 0 above about 63 FPS
    and leaves objects invisible. The step is at least 1.
  - Trampolines: their slow-motion check compares 30 / time scale, without
    the frame rate.
  - Equipment changes: the cooldown is stepped until it is not above 0, so a
    fractional step cannot leave a remainder that locks weapons and shields.
  - Climbing: below a ratio of 0.5 (above 60 FPS) the climb speed factor
    follows 0.66265 / r + 0.4982 + 0.0848 r, at most 8, so Link climbs at the
    console's speed. At 60 FPS and below the game's own factor stays.

## Settings

The mod suggests a custom refresh rate of 120 (`vsync = "custom"`). Any other
custom rate, or unbounded pacing up to 240 FPS, also keeps game speed. With
console pacing the game presents at up to 60 FPS.

## Low and high frame rates

- **Below 30 FPS.** On the console the controller presents every second or
  third vsync, so a step is at most 1/20 s: game time follows real time down
  to 20 FPS and slows down below it. The mod caps each frame at 1/20 s in the
  same way.
- **Above 240 FPS.** A step is at least 1/240 s: shorter steps make the
  game's physics run out of memory or crash. Above 240 FPS the game runs slow.

## Known limits

- Fades of distant objects run up to twice as fast at 120 FPS and four
  times as fast at 240, because the step is a whole number.
- Not tested: cutscenes, movies, menus with timed holds, combat, physics
  puzzles, handheld mode and areas heavier than Gisa Crater.
- Enable it instead of any other frame rate patch for the game, never with
  one.

## Rebuilding

`source/build.py MAIN MOD_DIR` takes the 1.4.3 `main` NSO
(`jinnxd extract exefs`). Before it writes `files/exefs/`, it checks:

- the build id and the text segment layout and hash;
- every site's original word;
- the room for the code cave;
- that no byte it writes is also written by a variant of the Render Resolution
  mod (`../resolution`).

It assembles the cave with `llvm-mc`.

## Credits

Facts and formulas from totk-pc-recomp and MacNativeGames (MIT, see `NOTICE`):
- the game's frame timing model;
- the 1.4.3 sites above;
- the shortest step the physics survives;
- the climbing fit.

The patches are written here.
