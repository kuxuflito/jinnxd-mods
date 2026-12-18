# jinnxd mods

Mods for Switch (`nx`) and Switch 2 (`nx2`) games, in a layout jinnxd can index,
download and enable. [FORMAT.md](FORMAT.md) is the format; the emulator only
needs the repository's base URL:

```
https://raw.githubusercontent.com/kuxuflito/jinnxd-mods/main
```

A fork or a mirror with the same layout works at its own URL.

## Mods

| Game | Mod | Game version | Licence |
|---|---|---|---|
| The Legend of Zelda: Breath of the Wild | [Dynamic FPS](mods/01007ef00011e000/dynamic-fps) | 1.9.0 | MIT |
| The Legend of Zelda: Breath of the Wild | 60 FPS (link only) | 1.9.0 | not redistributable |
| The Legend of Zelda: Breath of the Wild | Resolution patches (link only) | 1.9.0 | no licence published |
| The Legend of Zelda: Tears of the Kingdom | [UltraCam](mods/0100f2c0115b6000/ultracam) | 1.4.3 | CC BY-NC 2.0 |
| The Legend of Zelda: Ocarina of Time (Switch 2) | [FPS Unlock](mods/0400486024dec000/fps-unlock) | 1.1.1 | GPL-3.0-or-later |

## Adding a mod

1. Make `mods/<application id>/<mod id>/` with a `mod.toml`, the mod's
   `LICENSE` and its files under `files/` (see [FORMAT.md](FORMAT.md)).
   Give it a `category` from [categories.toml](categories.toml). Alternatives
   of one mod, such as several resolutions, go under `variants/<variant id>/`,
   one folder each, and the menu offers them as one choice.
   Mods whose licence does not allow redistribution get a link entry instead.
2. Run `python3 tools/index.py` (Python 3.11 or later) and commit `index.json`
   with the mod.

## Licences

Each mod is under the licence in its own folder. The tools and documents at the
top level are under the MIT licence in [LICENSE](LICENSE). The games these mods
change belong to their owners.
