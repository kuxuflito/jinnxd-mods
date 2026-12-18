#!/usr/bin/env python3
# SPDX-License-Identifier: MIT
"""Checks every mod against FORMAT.md and writes index.json.

    python3 tools/index.py          write index.json
    python3 tools/index.py --check  fail if a mod is invalid or index.json is stale
"""
import hashlib
import json
import re
import sys
import tomllib
from pathlib import Path

FORMAT = 1
ROOT = Path(__file__).resolve().parent.parent
MODS = ROOT / "mods"
INDEX = ROOT / "index.json"
CATEGORIES = ROOT / "categories.toml"

APPLICATION_ID = re.compile(r"[0-9a-f]{16}")
MOD_ID = re.compile(r"[a-z0-9]+(-[a-z0-9]+)*")
BUILD_ID = re.compile(r"(?:[0-9A-F]{2}){8,32}")
PLATFORMS = {"nx", "nx2"}
DISTRIBUTIONS = {"hosted", "link"}
MOD_DIRECTORIES = {"exefs", "romfs", "cheats"}
ALLOWED_ENTRIES = {"mod.toml", "LICENSE", "NOTICE", "README.md", "files", "variants", "sdcard", "source"}
MAX_FILE_SIZE = 50 * 1024 * 1024
NSOBID = re.compile(r"^@nsobid-([0-9A-Fa-f]+)\s*$", re.MULTILINE)


class Invalid(Exception):
    pass


def require(condition, message):
    if not condition:
        raise Invalid(message)


def same_build(a, b):
    """Build ids match when one is the other with trailing zero bytes removed."""
    a, b = a.upper(), b.upper()
    short, long = sorted((a, b), key=len)
    return long.startswith(short) and set(long[len(short):]) <= {"0"}


def string_list(manifest, key):
    value = manifest.get(key, [])
    require(isinstance(value, list) and all(isinstance(v, str) and v for v in value),
            f"{key} must be a list of strings")
    return value


def text(manifest, key, required=True):
    value = manifest.get(key)
    if value is None and not required:
        return None
    require(isinstance(value, str) and value.strip(), f"{key} must be a non-empty string")
    return value


def games(manifest):
    entries = manifest.get("games")
    require(isinstance(entries, list) and entries, "at least one [[games]] entry is required")
    result = []
    for game in entries:
        require(set(game) == {"version", "build_id"}, "each [[games]] entry has version and build_id only")
        require(isinstance(game["version"], str) and game["version"], "games.version must be a string")
        require(isinstance(game["build_id"], str) and BUILD_ID.fullmatch(game["build_id"]),
                f"games.build_id {game['build_id']!r} must be 16 to 64 upper-case hex digits")
        result.append({"version": game["version"], "build_id": game["build_id"]})
    return result


def settings(manifest):
    value = manifest.get("settings", {})
    require(isinstance(value, dict), "settings must be a table")
    for section, keys in value.items():
        require(isinstance(keys, dict), f"settings.{section} must be a table")
        for key, setting in keys.items():
            require(isinstance(setting, (str, int, float, bool)), f"settings.{section}.{key} must be a scalar")
    return value


def file_entries(mod_dir, directory, destination, variant=None):
    entries = []
    root = mod_dir / directory
    if not root.exists():
        return entries
    for path in sorted(p for p in root.rglob("*") if p.is_file()):
        relative = path.relative_to(root)
        if destination == "mod":
            require(relative.parts[0] in MOD_DIRECTORIES,
                    f"{directory}/{relative} is outside {sorted(MOD_DIRECTORIES)}")
        data = path.read_bytes()
        require(len(data) <= MAX_FILE_SIZE, f"{directory}/{relative} is larger than {MAX_FILE_SIZE} bytes")
        entries.append({
            "source": path.relative_to(ROOT).as_posix(),
            "destination": destination,
            "variant": variant,
            "path": relative.as_posix(),
            "size": len(data),
            "sha256": hashlib.sha256(data).hexdigest(),
        })
    return entries


def check_patch_targets(exefs, build_ids):
    if not exefs.exists():
        return
    for patch in exefs.rglob("*.pchtxt"):
        found = NSOBID.findall(patch.read_text(encoding="utf-8"))
        require(found, f"{patch.name} has no @nsobid line")
        for bid in found:
            require(any(same_build(bid, b) for b in build_ids),
                    f"{patch.name} targets build {bid}, which no [[games]] entry lists")
    for patch in exefs.rglob("*.ips"):
        require(any(same_build(patch.stem, b) for b in build_ids),
                f"{patch.name} targets build {patch.stem}, which no [[games]] entry lists")


def read_categories():
    categories = tomllib.loads(CATEGORIES.read_text(encoding="utf-8")).get("categories", [])
    for category in categories:
        require(set(category) == {"id", "name", "exclusive"}, "each category has id, name and exclusive")
        require(MOD_ID.fullmatch(category["id"]), f"category id {category['id']!r} is not lower-case words")
        require(isinstance(category["name"], str) and category["name"], "category names are strings")
        require(isinstance(category["exclusive"], bool), "category exclusive is true or false")
    ids = [c["id"] for c in categories]
    require(ids and len(ids) == len(set(ids)), "categories.toml needs unique category ids")
    return categories


def variants(manifest, mod_dir):
    """The [[variants]] entries, which must name exactly the folders in variants/."""
    entries = manifest.get("variants", [])
    require(isinstance(entries, list), "variants must be a [[variants]] list")
    result = []
    for variant in entries:
        require(set(variant) == {"id", "name"}, "each [[variants]] entry has id and name only")
        require(isinstance(variant["id"], str) and MOD_ID.fullmatch(variant["id"]),
                f"variant id {variant['id']!r} must be lower-case words joined by '-'")
        require(isinstance(variant["name"], str) and variant["name"], "variant names are strings")
        result.append({"id": variant["id"], "name": variant["name"]})
    root = mod_dir / "variants"
    folders = sorted(p.name for p in root.iterdir()) if root.exists() else []
    listed = [v["id"] for v in result]
    require(len(listed) == len(set(listed)), "variant ids must be unique")
    require(sorted(listed) == folders, f"[[variants]] {listed} must match the folders in variants/ {folders}")
    require(len(result) != 1, "a mod with variants needs at least two")
    return result


def read_mod(application_id, mod_dir, category_ids):
    require(MOD_ID.fullmatch(mod_dir.name), "the mod directory name must be lower-case words joined by '-'")
    extra = {p.name for p in mod_dir.iterdir()} - ALLOWED_ENTRIES
    require(not extra, f"unexpected entries {sorted(extra)}")
    manifest = tomllib.loads((mod_dir / "mod.toml").read_text(encoding="utf-8"))
    known = {"name", "version", "platform", "distribution", "category", "summary", "authors", "licence",
             "url", "conflicts", "games", "settings", "variants"}
    require(not set(manifest) - known, f"unknown keys {sorted(set(manifest) - known)}")

    platform = text(manifest, "platform")
    require(platform in PLATFORMS, f"platform must be one of {sorted(PLATFORMS)}")
    distribution = text(manifest, "distribution")
    require(distribution in DISTRIBUTIONS, f"distribution must be one of {sorted(DISTRIBUTIONS)}")
    category = text(manifest, "category")
    require(category in category_ids, f"category must be one of {category_ids} (categories.toml)")
    mod_variants = variants(manifest, mod_dir)
    files = file_entries(mod_dir, "files", "mod")
    for variant in mod_variants:
        files += file_entries(mod_dir, f"variants/{variant['id']}", "mod", variant["id"])
    files += file_entries(mod_dir, "sdcard", "sdcard")
    entry = {
        "application_id": application_id,
        "id": mod_dir.name,
        "name": text(manifest, "name"),
        "version": text(manifest, "version"),
        "platform": platform,
        "distribution": distribution,
        "category": category,
        "summary": text(manifest, "summary"),
        "authors": string_list(manifest, "authors"),
        "licence": text(manifest, "licence", required=False),
        "url": text(manifest, "url", required=distribution == "link"),
        "conflicts": string_list(manifest, "conflicts"),
        "games": games(manifest),
        "settings": settings(manifest),
        "variants": mod_variants,
        "files": files,
    }
    if distribution == "hosted":
        require(entry["licence"], "a hosted mod needs a licence")
        require(entry["authors"], "a hosted mod needs authors")
        require((mod_dir / "LICENSE").is_file(), "a hosted mod needs a LICENSE file")
        build_ids = [g["build_id"] for g in entry["games"]]
        if mod_variants:
            require(not (mod_dir / "files").exists(), "a mod has files/ or variants/, not both")
            for variant in mod_variants:
                require(any(f["variant"] == variant["id"] for f in files), f"variant {variant['id']} has no files")
                check_patch_targets(mod_dir / "variants" / variant["id"] / "exefs", build_ids)
        else:
            require(any(f["destination"] == "mod" for f in files), "a hosted mod needs files/ or variants/")
            check_patch_targets(mod_dir / "files" / "exefs", build_ids)
    else:
        require(not files, "a link entry has no files/, variants/ or sdcard/")
    return entry


def build_index():
    mods, errors = [], []
    try:
        categories = read_categories()
    except (Invalid, OSError, tomllib.TOMLDecodeError) as error:
        return None, [f"categories.toml: {error}"]
    category_ids = [c["id"] for c in categories]
    for app_dir in sorted(p for p in MODS.iterdir() if p.is_dir()):
        if not APPLICATION_ID.fullmatch(app_dir.name):
            errors.append(f"mods/{app_dir.name}: not a lower-case 16-digit application id")
            continue
        app_mods = []
        for mod_dir in sorted(p for p in app_dir.iterdir() if p.is_dir()):
            try:
                app_mods.append(read_mod(app_dir.name, mod_dir, category_ids))
            except (Invalid, OSError, tomllib.TOMLDecodeError) as error:
                errors.append(f"{mod_dir.relative_to(ROOT).as_posix()}: {error}")
        ids = {m["id"] for m in app_mods}
        for mod in app_mods:
            for other in mod["conflicts"]:
                if other not in ids or other == mod["id"]:
                    errors.append(f"mods/{app_dir.name}/{mod['id']}: conflict {other!r} is not another mod of this game")
        mods.extend(app_mods)
    return {"format": FORMAT, "categories": categories, "mods": mods}, errors


def main():
    check = sys.argv[1:] == ["--check"]
    if sys.argv[1:] not in ([], ["--check"]):
        sys.exit(__doc__)
    index, errors = build_index()
    for error in errors:
        print(f"error: {error}", file=sys.stderr)
    if errors:
        sys.exit(1)
    rendered = json.dumps(index, indent=2, ensure_ascii=False) + "\n"
    if check:
        if not INDEX.exists() or INDEX.read_text(encoding="utf-8") != rendered:
            sys.exit("error: index.json is stale; run python3 tools/index.py and commit it")
        print(f"{len(index['mods'])} mods, index.json is current")
    else:
        INDEX.write_text(rendered, encoding="utf-8", newline="\n")
        print(f"wrote index.json with {len(index['mods'])} mods")


if __name__ == "__main__":
    main()
