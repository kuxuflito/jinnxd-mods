# Mod repository format, version 1

This file is the contract between a mod repository and the emulator that reads
it. The emulator's only setting is where the repository is: a base URL such as
`https://raw.githubusercontent.com/kuxuflito/jinnxd-mods/main`, or a local
directory. Every path below is relative to that base. The layout and the files
do not change with the location.

## Layout

```
index.json                              generated from the mod folders, read by the emulator
mods/<application id>/<mod id>/
  mod.toml                              what the mod is and which game builds it fits
  LICENSE                               the mod's licence (hosted mods)
  NOTICE                                further notices the licence requires (optional)
  README.md                             details for people (optional)
  files/exefs/ files/romfs/ files/cheats/
                                        installed as the emulator's mod folder
  sdcard/                               installed into the emulator's SD card root (optional)
  source/                               what the mod is built from (optional, never installed)
```

- `<application id>` is the game's 16-digit application id in lower case, for
  example `01007ef00011e000`. Mods for add-on content sit under the program's id.
- `<mod id>` is lower-case words joined by `-`, unique within the game. It is
  also the name of the installed folder.
- Nothing else may appear in a mod folder.

## mod.toml

| Key | Type | Required | Meaning |
|---|---|---|---|
| `name` | string | yes | Name shown to the user. |
| `version` | string | yes | The mod's version. Opaque: a different string is a different version. |
| `platform` | `"nx"` or `"nx2"` | yes | Switch 1 or Switch 2 game. |
| `distribution` | `"hosted"` or `"link"` | yes | Hosted mods ship their files here. Link entries only point to a page, for mods whose licence does not allow redistribution. |
| `summary` | string | yes | One or two sentences shown to the user. |
| `authors` | list of strings | hosted | Who made the mod. |
| `licence` | SPDX expression | hosted | The licence in `LICENSE`. |
| `url` | string | link | The mod's home page or source. |
| `conflicts` | list of mod ids | no | Mods of the same game that must not be enabled together with this one. Either side listing the other is enough. |
| `[[games]]` | table list | yes | Each game build the mod fits: `version` (display version, such as `"1.9.0"`) and `build_id`. |
| `[settings]` | tables | no | Per-game emulator settings the mod needs, in the layout of the emulator's per-game settings file, for example `[settings.system]` with `vsync = "custom"`. |

`build_id` is the build id of the game's `main` module in upper-case hex, with
trailing zero bytes removed or kept. Two build ids match when one is the other
followed only by zero bytes. Every IPSwitch patch (`@nsobid-` line) and IPS
patch (file name) under `files/exefs/` must target a listed build.

## index.json

`tools/index.py` builds it from the mod folders, and CI fails when it is stale.

```json
{
  "format": 1,
  "mods": [
    {
      "application_id": "01007ef00011e000",
      "id": "dynamic-fps",
      "name": "Dynamic FPS",
      "version": "1.0.0",
      "platform": "nx",
      "distribution": "hosted",
      "summary": "...",
      "authors": ["..."],
      "licence": "MIT",
      "url": null,
      "conflicts": ["60fps"],
      "games": [{ "version": "1.9.0", "build_id": "CD57B23FA4BBAD65803D9788C01821EE" }],
      "settings": { "system": { "vsync": "custom", "custom_refresh_rate": 120 } },
      "files": [
        {
          "source": "mods/01007ef00011e000/dynamic-fps/files/exefs/dynamic_fps_1.9.0.pchtxt",
          "destination": "mod",
          "path": "exefs/dynamic_fps_1.9.0.pchtxt",
          "size": 2306,
          "sha256": "8129cddd..."
        }
      ]
    }
  ]
}
```

Every key is always present; optional values are `null`, `[]` or `{}`. Mods are
sorted by application id, then mod id.

## What the emulator does

1. **Read.** Fetch `index.json` from the base. Refuse an index whose `format`
   is not 1. Ignore keys it does not know.
2. **Match.** Offer a mod when its application id is in the library and one of
   its `games` matches the build id of the installed game's `main`, the update
   included. Show other entries for the game as not fitting the installed
   version.
3. **Install a hosted mod.** Download each file from `<base>/<source>` and
   check its size and SHA-256 before anything is placed. Then:
   - `destination` `"mod"`: the file goes to
     `<mods directory>/contents/<application id>/<mod id>/<path>`. The folder
     is written aside and renamed into place, so an update replaces the old
     version whole.
   - `destination` `"sdcard"`: the file goes to `<SD card root>/<path>`, only
     when no file is there. These are configuration files the mod and the user
     edit; updates and removal leave them alone.
4. **Enable.** Enabling a mod uses the emulator's per-game mod list. Enabling a
   mod disables the mods it conflicts with, and offers its `settings` for the
   game's settings file.
5. **Update.** When the index has a different `version` for an installed mod,
   offer it as an update.
6. **Link entries** are shown with their `url`. Nothing is downloaded.

## Changing the format

New keys that an older emulator can ignore keep format 1. Any other change, such
as a moved file, a renamed key or a new meaning, raises `format`.
