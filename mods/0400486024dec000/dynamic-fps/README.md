# Dynamic FPS for Ocarina of Time (Switch 2) 1.1.1

The game keeps real-time speed from 10 FPS up to the emulator's frame limit.
Below 10 FPS it slows down.

## Sources

- [Fritchii](https://github.com/Frizti/Fritchii), branch `oot-gather-fix`,
  commit `16396c8813`, `src/core/file_sys/patch_manager.cpp`: everything its
  "High refresh rate" mode applies (the high refresh, pickup counter and fix
  records).
- [Lichii](https://github.com/zortos293/Lichii), branch `nx2`, commit
  `aa891540a8`: the step limits (clamp 0.02 to 6.0, 100 ms delta cap).
- Dark's Dynamic FPS routine, on which the frame step routine is based;
  Fritchii and Lichii bundle it with his permission.

Licensed GPL-3.0-or-later (`LICENSE`), as its sources are.

## Settings

- Above 60 FPS, give the game a custom refresh rate (its `mod.toml` suggests
  120) or unbounded pacing. 120 to 144 is the safer range; very high
  unbounded rates are untested upstream.
- At 60 or below nothing needs setting.

## Known limits

- Fritchii still calls the mode experimental.
- The step helper has 15 slots; when more counters update in one frame, a new
  counter runs fast for that frame.
- The step lags sudden frame-time changes by a few frames.
- It writes code into padding between `main+0x3C463A0` and `0x3C47000`,
  leaving `main+0x3C46F10..0x3C46F1C` free (the Render Resolution mod's
  texture pool routine sits there). Other code mods that write elsewhere in
  that range collide with it.

## Rebuilding

From `source/`:

```
python3 -I extract_records.py <Fritchii>/src/core/file_sys/patch_manager.cpp records.py
python3 -I build_pchtxt.py ../files/exefs/dynamic_fps.pchtxt
```

`check_mod.py` checks the patch against a decoded `main` and needs capstone.
