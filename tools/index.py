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
MOD_DIRECTORIES = {"exefs", "romfs", "cheats", "shaders", "romfs_patches"}
ALLOWED_ENTRIES = {"mod.toml", "LICENSE", "NOTICE", "README.md", "files", "variants", "sdcard", "source"}
MAX_FILE_SIZE = 50 * 1024 * 1024
NSOBID = re.compile(r"^@nsobid-([0-9A-Fa-f]+)\s*$", re.MULTILINE)
STAGE_HASH = re.compile(r"[0-9a-f]{64}")
REPLACEMENT_ACTIONS = {"skip", "copy", "upscale", "shader"}
STAGES = {"compute", "vertex", "tessellation-control", "tessellation-evaluation", "geometry", "fragment", "task",
          "mesh"}
SHADER_INTERFACE_VERSION = 1
SPIRV_MAGIC = 0x07230203
SPIRV_HEADER_BYTES = 20
ENCODINGS = {"square-root-linear", "linear", "perceptual", "format"}
FILE_ENCODINGS = {"none", "zstd"}
HEX_BYTES = re.compile(r"(?:[0-9a-fA-F]{2})+")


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


def settings(table, name="settings"):
    """The [settings] table of a mod or a variant: sections of scalar settings."""
    value = table.get("settings", {})
    require(isinstance(value, dict), f"{name} must be a table")
    for section, keys in value.items():
        require(isinstance(keys, dict), f"{name}.{section} must be a table")
        for key, setting in keys.items():
            require(isinstance(setting, (str, int, float, bool)), f"{name}.{section}.{key} must be a scalar")
    return value


def check_handle(rule, key, where):
    handle = rule.get(key)
    require(isinstance(handle, dict) and set(handle) == {"bank", "offset"},
            f"{where}: {key} must be {{ bank, offset }}")
    bank, offset = handle["bank"], handle["offset"]
    require(isinstance(bank, int) and not isinstance(bank, bool) and 0 <= bank <= 255,
            f"{where}: {key}.bank must be 0 to 255")
    require(isinstance(offset, int) and not isinstance(offset, bool) and offset >= 0 and offset % 4 == 0,
            f"{where}: {key}.offset must be a non-negative multiple of 4")


def check_spirv(path, where):
    """A SPIR-V module: whole 32-bit words, a header, the magic number in either byte order."""
    data = path.read_bytes()
    require(len(data) % 4 == 0 and len(data) >= SPIRV_HEADER_BYTES, f"{where}: is not a SPIR-V module")
    require(SPIRV_MAGIC in (int.from_bytes(data[:4], "little"), int.from_bytes(data[:4], "big")),
            f"{where}: is not a SPIR-V module")


def check_replacements(path):
    """shaders/replacements.toml: [[programs]] rules naming stages by stage hash. Returns the module files
    its shader rules name."""
    where = path.name
    document = tomllib.loads(path.read_text(encoding="utf-8"))
    require(set(document) <= {"programs"}, f"{where}: only [[programs]] is allowed")
    programs = document.get("programs", [])
    require(isinstance(programs, list) and programs, f"{where}: needs [[programs]] entries")
    seen = set()
    modules = set()
    for number, rule in enumerate(programs, 1):
        at = f"{where} program {number}"
        require(isinstance(rule, dict), f"{at}: must be a table")
        action = rule.get("action")
        require(action in REPLACEMENT_ACTIONS, f"{at}: action must be one of {sorted(REPLACEMENT_ACTIONS)}")
        image = action in {"copy", "upscale"}
        allowed = {"stage", "hash", "action"}
        if image:
            allowed |= {"input", "output", "input_encoding", "output_encoding"}
        if action == "shader":
            allowed |= {"module", "interface"}
        extra = set(rule) - allowed
        require(not extra, f"{at}: unexpected keys {sorted(extra)}")
        if action == "shader":
            require(rule.get("stage") in STAGES, f"{at}: stage must be one of {sorted(STAGES)}")
            interface = rule.get("interface")
            require(interface == SHADER_INTERFACE_VERSION and not isinstance(interface, bool),
                    f"{at}: interface must be {SHADER_INTERFACE_VERSION}")
            module = rule.get("module")
            require(isinstance(module, str) and module.endswith(".spv") and "/" not in module and "\\" not in module
                    and module not in {".", ".."}, f"{at}: module must be a .spv file name in shaders/")
            require((path.parent / module).is_file(), f"{at}: module {module} is missing")
            check_spirv(path.parent / module, f"{at}: module {module}")
            modules.add(module)
        else:
            require(rule.get("stage") == "compute", f"{at}: stage must be \"compute\" for action {action}")
        stage_hash = rule.get("hash")
        require(isinstance(stage_hash, str) and STAGE_HASH.fullmatch(stage_hash),
                f"{at}: hash must be 64 lower-case hex digits")
        require(stage_hash not in seen, f"{at}: stage {stage_hash} has another rule")
        seen.add(stage_hash)
        if image:
            check_handle(rule, "input", at)
            check_handle(rule, "output", at)
            for key in ("input_encoding", "output_encoding"):
                require(rule.get(key, "format") in ENCODINGS, f"{at}: {key} must be one of {sorted(ENCODINGS)}")
    return modules


def check_file_patch(path):
    """romfs_patches/<game path>.toml: byte writes into one decoded game file."""
    where = path.name
    document = tomllib.loads(path.read_text(encoding="utf-8"))
    require(set(document) == {"encoding", "writes"}, f"{where}: needs exactly encoding and [[writes]]")
    require(document["encoding"] in FILE_ENCODINGS, f"{where}: encoding must be one of {sorted(FILE_ENCODINGS)}")
    writes = document["writes"]
    require(isinstance(writes, list) and writes, f"{where}: needs [[writes]] entries")
    spans = []
    for number, write in enumerate(writes, 1):
        at = f"{where} write {number}"
        require(isinstance(write, dict) and set(write) == {"offset", "original", "bytes"},
                f"{at}: has exactly offset, original and bytes")
        offset = write["offset"]
        require(isinstance(offset, int) and not isinstance(offset, bool) and offset >= 0,
                f"{at}: offset must be a non-negative integer")
        for key in ("original", "bytes"):
            require(isinstance(write[key], str) and HEX_BYTES.fullmatch(write[key]),
                    f"{at}: {key} must be hex bytes")
        require(len(write["original"]) == len(write["bytes"]), f"{at}: original and bytes differ in length")
        spans.append((offset, offset + len(write["bytes"]) // 2))
    spans.sort()
    for (_, end), (start, _) in zip(spans, spans[1:]):
        require(end <= start, f"{where}: writes overlap")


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
            if relative.parts[0] == "shaders":
                require(len(relative.parts) == 2 and (relative.name == "replacements.toml" or path.suffix == ".spv"),
                        f"{directory}/{relative}: shaders/ holds replacements.toml and .spv modules only")
                if relative.name == "replacements.toml":
                    modules = check_replacements(path)
                    unused = {p.name for p in path.parent.glob("*.spv")} - modules
                    require(not unused, f"{directory}/shaders: no rule names {sorted(unused)}")
                else:
                    require((path.parent / "replacements.toml").is_file(),
                            f"{directory}/{relative}: no replacements.toml names it")
            if relative.parts[0] == "romfs_patches":
                require(path.suffix == ".toml", f"{directory}/{relative}: romfs_patches/ holds .toml files only")
                check_file_patch(path)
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
        require(isinstance(variant, dict) and {"id", "name"} <= set(variant) <= {"id", "name", "settings"},
                "each [[variants]] entry has id, name and optionally [variants.settings]")
        require(isinstance(variant["id"], str) and MOD_ID.fullmatch(variant["id"]),
                f"variant id {variant['id']!r} must be lower-case words joined by '-'")
        require(isinstance(variant["name"], str) and variant["name"], "variant names are strings")
        result.append({"id": variant["id"], "name": variant["name"],
                       "settings": settings(variant, f"variant {variant['id']} settings")})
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
    known = {"name", "version", "platform", "category", "summary", "authors", "licence",
             "url", "conflicts", "games", "settings", "variants"}
    require(not set(manifest) - known, f"unknown keys {sorted(set(manifest) - known)}")

    platform = text(manifest, "platform")
    require(platform in PLATFORMS, f"platform must be one of {sorted(PLATFORMS)}")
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
        "category": category,
        "summary": text(manifest, "summary"),
        "authors": string_list(manifest, "authors"),
        "licence": text(manifest, "licence"),
        "url": text(manifest, "url", required=False),
        "conflicts": string_list(manifest, "conflicts"),
        "games": games(manifest),
        "settings": settings(manifest),
        "variants": mod_variants,
        "files": files,
    }
    require(entry["authors"], "authors must name who made the mod")
    require((mod_dir / "LICENSE").is_file(), "a LICENSE file is required")
    build_ids = [g["build_id"] for g in entry["games"]]
    if mod_variants:
        require(not (mod_dir / "files").exists(), "a mod has files/ or variants/, not both")
        for variant in mod_variants:
            require(any(f["variant"] == variant["id"] for f in files), f"variant {variant['id']} has no files")
            check_patch_targets(mod_dir / "variants" / variant["id"] / "exefs", build_ids)
    else:
        require(any(f["destination"] == "mod" for f in files), "files/ or variants/ is required")
        check_patch_targets(mod_dir / "files" / "exefs", build_ids)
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
