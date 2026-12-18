# UltraCam for Tears of the Kingdom 1.4.3

UltraCam 3.0 by MaxLastBreath, from
[NX Optimizer](https://github.com/MaxLastBreath/nx-optimizer) commit
`9781528441`, under CC BY-NC 2.0 (`LICENSE`). Non-commercial use only.

## Changes from the original

UltraCam 3.0 supports up to 1.4.2. It finds its hook sites by pattern search,
and two patterns no longer match 1.4.3. In `subsdk3`, only those two pattern
strings in read-only data changed (80 bytes); no code changed:

- CameraControl: the published 1.4.3 helper
  (`ultracam_totk143_fix.py` in suyu-main, commit `511ea210`).
- ActorCalcs: the last 52 bytes rewritten to 1.4.3's instructions. Without
  this the player hook never installs and the mod reads a null pointer.

The original `subsdk3` SHA-256 is
`3273a1f6cf5af36a5135da74ced66e292e4655174807e883ab4408b73a636fb9`.
`main.npdm` is unchanged. The mod still shows its "unsupported game version"
notice on 1.4.3.

## Settings

`sdcard/UltraCam/TOTK/Config/maxlastbreath.ini` holds the author's defaults:
60 FPS in game and menus, 30 FPS movies. UltraCam fills in the other keys on
first start. For 120 FPS set `MaxFPS` to 120 and give the game a custom refresh
rate of 120. The in-game menu opens with ZL+ZR+left stick or F12.

Use this build on 1.4.3 only; on 1.4.0 to 1.4.2 use the original UltraCam 3.0.
