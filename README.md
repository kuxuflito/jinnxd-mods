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
| The Legend of Zelda: Breath of the Wild | [Render Resolution](mods/01007ef00011e000/resolution), 1080p to 2160p | 1.9.0 | MIT |
| The Legend of Zelda: Tears of the Kingdom | [Dynamic FPS](mods/0100f2c0115b6000/dynamic-fps) | 1.4.3 | MIT |
| The Legend of Zelda: Tears of the Kingdom | [Render Resolution](mods/0100f2c0115b6000/resolution), 720p to 2160p | 1.4.3 | MIT |
| The Legend of Zelda: Ocarina of Time (Switch 2) | [Dynamic FPS](mods/0400486024dec000/dynamic-fps) | 1.1.1 | GPL-3.0-or-later |
| The Legend of Zelda: Ocarina of Time (Switch 2) | [Render Resolution](mods/0400486024dec000/resolution), 360p to 1440p | 1.1.1 | GPL-3.0-or-later |
| The Legend of Zelda: Ocarina of Time (Switch 2) | [Network replacement](mods/0400486024dec000/networks), FSR 1 or copy | 1.1.1 | MIT |
| The Legend of Zelda: Ocarina of Time (Switch 2) | [Network on matrix units](mods/0400486024dec000/network-xmx), Intel XMX | 1.1.1 | MIT |
| The Legend of Zelda: Ocarina of Time (Switch 2) | [Faster shaders](mods/0400486024dec000/faster-shaders) | 1.1.1 | MIT |

## Adding a mod

1. Make `mods/<application id>/<mod id>/` with a `mod.toml`, the mod's
   `LICENSE` and its files under `files/` (see [FORMAT.md](FORMAT.md)).
   Give it a `category` from [categories.toml](categories.toml). Alternatives
   of one mod, such as several resolutions, go under `variants/<variant id>/`,
   one folder each, and the menu offers them as one choice.
2. Run `python3 tools/index.py` (Python 3.11 or later) and commit `index.json`
   with the mod.

## Licences

Each mod is under the licence in its own folder. The tools and documents at the
top level are under the MIT licence in [LICENSE](LICENSE). The games these mods
change belong to their owners.
