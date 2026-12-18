#!/usr/bin/env python3
# SPDX-License-Identifier: GPL-3.0-or-later
# Mod data derived from Fritchii; GPL-3.0-or-later.
"""Writes one pchtxt per render height from Fritchii's records for Ocarina of
Time (main build E0F3CCFA...), after checking them against the game.

Each variant is Max Resolution (the game's fixed-scale path), the texture pool
patch, and the render scale that path loads (none for 1440p, which keeps the
game's 1.0). The script checks:
- the NSO's build id;
- the original word at every site Fritchii checks, and that every word of the
  texture pool routine is zero (free padding) in the game;
- that no record overlaps a byte the Dynamic FPS mod writes.

Usage: python3 -I build_variants.py FRITCHII_PATCH_MANAGER_CPP MAIN_NSO VARIANTS_DIR
MAIN_NSO is the game's main with its segments decoded (nso_image.py reads it).
"""
import os
import re
import struct
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from nso_image import load  # noqa: E402

BUILD_ID = "E0F3CCFAF50065AE4EA01EB5AEB13B1A45DA3348"
NSO_HEADER = 0x100
FULL_WIDTH, FULL_HEIGHT = 2560, 1440
# The render heights below 1440p, each with its Fritchii record list.
SCALED_HEIGHTS = [360, 540, 720, 810, 900, 1080, 1260]
DYNAMIC_FPS_PCHTXT = os.path.join(
    os.path.dirname(os.path.abspath(__file__)),
    "..", "..", "dynamic-fps", "files", "exefs", "dynamic_fps.pchtxt",
)
PCHTXT_NAME = "render_resolution.pchtxt"


class FritchiiSource:
    def __init__(self, path):
        self.text = open(path, encoding="utf-8").read()

    def search(self, pattern, what):
        match = re.search(pattern, self.text, re.S)
        if not match:
            raise SystemExit(f"{what} not found in Fritchii's source")
        return match

    def integer(self, value):
        """A literal or the value of a `constexpr` integer named `value`."""
        if value.startswith("0x"):
            return int(value, 16)
        match = self.search(
            r"constexpr (?:size_t|u32) " + re.escape(value) + r" = (0x[0-9A-Fa-f]+);", value
        )
        return int(match.group(1), 16)

    def byte_array(self, name):
        """A `constexpr std::array<u8, N>` literal, or a RenderScaleBytes(top) call."""
        scale = re.search(
            r"constexpr std::array<u8, 4> " + re.escape(name)
            + r" = RenderScaleBytes\((0x[0-9A-Fa-f]+)\);", self.text
        )
        if scale:
            return render_scale_instruction(int(scale.group(1), 16)).to_bytes(4, "little")
        match = self.search(
            r"constexpr std::array<u8, (\d+)> " + re.escape(name) + r"\{(.*?)\};", name
        )
        body = re.sub(r"//[^\n]*", "", match.group(2))
        values = [int(x, 16) for x in re.findall(r"0x([0-9A-Fa-f]{2})\b", body)]
        if len(values) != int(match.group(1)):
            raise SystemExit(f"{name}: {len(values)} bytes, declared {match.group(1)}")
        return bytes(values)

    def records(self, name):
        """The BuiltinPatchRecord list `name`: (offset, bytes, original word or None)."""
        body = self.search(r"constexpr std::array " + re.escape(name) + r"\{(.*?)\n\};", name)
        records = []
        for record in re.finditer(r"BuiltinPatchRecord\{(.*?)\}", body.group(1), re.S):
            fields = dict(re.findall(r"\.(\w+) = (\w+)", record.group(1)))
            original = None
            if fields.get("checked") == "true":
                original = self.integer(fields["original"])
            records.append((self.integer(fields["module_offset"]),
                            self.byte_array(fields["bytes"]), original))
        if not records:
            raise SystemExit(f"{name} has no records")
        return records


def render_scale_instruction(float_top):
    """mov w9, #float_top, lsl #16: Fritchii's RenderScaleBytes."""
    return 0x52A00009 | (float_top << 5)


def scale_of(record_bytes):
    instruction = int.from_bytes(record_bytes, "little")
    float_top = (instruction >> 5) & 0xFFFF
    return struct.unpack("<f", struct.pack("<I", float_top << 16))[0]


def written_bytes(pchtxt_path):
    """Every main offset an IPSwitch pchtxt writes."""
    written = set()
    shift = 0
    enabled = False
    for line in open(pchtxt_path, encoding="ascii").read().splitlines():
        if line.startswith("@flag offset_shift"):
            shift = int(line.split()[2], 16)
        elif line.startswith("@enabled"):
            enabled = True
        elif line.startswith("@stop"):
            break
        elif enabled and line and not line.startswith(("#", "@")):
            offset, data = line.split()
            start = int(offset, 16) + shift - NSO_HEADER
            written.update(range(start, start + len(bytes.fromhex(data))))
    return written


def check(records, image, dynamic_fps_bytes):
    problems = []
    for offset, data, original in records:
        if original is not None:
            current = struct.unpack_from("<I", image, offset)[0]
            if current != original:
                problems.append(f"main+0x{offset:x} holds 0x{current:08x}, expected 0x{original:08x}")
        elif any(image[offset:offset + len(data)]):
            problems.append(f"main+0x{offset:x}..0x{offset + len(data):x} is not free padding")
        if dynamic_fps_bytes.intersection(range(offset, offset + len(data))):
            problems.append(f"main+0x{offset:x} overlaps the Dynamic FPS mod")
    return problems


def write_pchtxt(path, title, records):
    lines = [
        f"@nsobid-{BUILD_ID}",
        f"# {title} for Ocarina of Time (GPL-3.0-or-later, from Fritchii)",
        f"@flag offset_shift 0x{NSO_HEADER:x}",
        "@enabled",
    ]
    for offset, data, _original in sorted(records):
        lines.append(f"{offset:08X} {data.hex().upper()}")
    lines.append("@stop")
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w", encoding="ascii", newline="\n") as out:
        out.write("\n".join(lines) + "\n")


def main():
    fritchii = FritchiiSource(sys.argv[1])
    image, layout = load(sys.argv[2])
    variants_dir = sys.argv[3]
    if not layout["build_id"].startswith(BUILD_ID):
        raise SystemExit(f"main build id {layout['build_id']} is not {BUILD_ID}")
    base = fritchii.records("MAX_RESOLUTION_RECORDS") + fritchii.records("TEXTURE_POOL_RECORDS")
    variants = [(FULL_HEIGHT, 1.0, base)]
    for height in SCALED_HEIGHTS:
        scale_records = fritchii.records(f"RENDER_{height}_RECORDS")
        scale = scale_of(scale_records[0][1])
        if round(FULL_HEIGHT * scale) != height:
            raise SystemExit(f"RENDER_{height}_RECORDS scales 1440 to {FULL_HEIGHT * scale}")
        variants.append((height, scale, base + scale_records))
    one = fritchii.integer("RENDER_SCALE_ONE")
    if one != render_scale_instruction(0x3F80):
        raise SystemExit("RENDER_SCALE_ONE is not mov w9, #0x3f800000")

    dynamic_fps_bytes = written_bytes(DYNAMIC_FPS_PCHTXT)
    problems = []
    for height, scale, records in sorted(variants):
        offsets = [offset for offset, _data, _original in records]
        if len(set(offsets)) != len(offsets):
            problems.append(f"{height}p: two records write the same offset")
        problems += [f"{height}p: {problem}" for problem in check(records, image, dynamic_fps_bytes)]
        width = round(FULL_WIDTH * scale)
        path = os.path.join(variants_dir, f"{height}p", "exefs", PCHTXT_NAME)
        write_pchtxt(path, f"Render resolution {width}x{height}", records)
        print(f"{height}p: scale {scale}, {width}x{height}, {len(records)} records")
    if problems:
        for problem in problems:
            print("PROBLEM: " + problem)
        raise SystemExit(1)
    print("every original word matches, the routine's words are free, no overlap with Dynamic FPS")


if __name__ == "__main__":
    main()
