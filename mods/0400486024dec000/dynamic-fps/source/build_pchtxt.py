#!/usr/bin/env python3
# SPDX-License-Identifier: GPL-3.0-or-later
# Derived from Fritchii and Lichii; GPL-3.0-or-later.
"""Writes the Dynamic FPS pchtxt from records.py.

The records are Fritchii's high refresh mode for Ocarina of Time (main build
E0F3CCFA...). The real-time step routine at main+0x3C46E00 is changed to
Lichii's FPS Unlock limits and needs no emulator-written word:
  +0x24  delta cap CNTFRQ/20 (50 ms) -> CNTFRQ/10 (100 ms)
  +0x74  ldr s3, speed scale -> fmov s8, s2 (return the clamped step)
  +0x78  fmul s8, s2, s3 -> nop
  +0x84  upper clamp 3.0 -> 6.0 (six 60 Hz steps = the 100 ms cap)
  +0x88  speed scale word: not written (nothing reads it)

Usage: python3 -I build_pchtxt.py OUT.pchtxt
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from records import RECORDS  # noqa: E402

BUILD_ID = "E0F3CCFAF50065AE4EA01EB5AEB13B1A45DA3348"
NSO_HEADER = 0x100
STEP_ROUTINE = 0x3C46E00


def word_bytes(value):
    return value.to_bytes(4, "little")


# (routine offset, Fritchii's word, the word written here)
STEP_ROUTINE_CHANGES = [
    (0x24, 0xD280028E, 0xD280014E),  # mov x14, #20 -> mov x14, #10
    (0x74, 0x1C0000A3, 0x1E204048),  # ldr s3, +0x88 -> fmov s8, s2
    (0x78, 0x1E230848, 0xD503201F),  # fmul s8, s2, s3 -> nop
    (0x84, 0x40400000, 0x40C00000),  # 3.0f -> 6.0f
]
STEP_ROUTINE_DROPPED = [(0x88, 0x3F800000)]  # speed scale 1.0f


def final_records():
    records = {offset: [data, original, group] for offset, data, original, group in RECORDS}
    for routine_offset, fritchii_word, new_word in STEP_ROUTINE_CHANGES:
        entry = records[STEP_ROUTINE + routine_offset]
        if entry[0] != word_bytes(fritchii_word):
            raise SystemExit(f"step routine +0x{routine_offset:x} is not 0x{fritchii_word:08X}")
        entry[0] = word_bytes(new_word)
    for routine_offset, fritchii_word in STEP_ROUTINE_DROPPED:
        entry = records.pop(STEP_ROUTINE + routine_offset)
        if entry[0] != word_bytes(fritchii_word):
            raise SystemExit(f"step routine +0x{routine_offset:x} is not 0x{fritchii_word:08X}")
    return sorted((offset, *entry) for offset, entry in records.items())


LINE_BYTES = 32


def runs(records):
    """Merges records that follow each other into lines of up to LINE_BYTES."""
    merged = []
    for offset, data, _original, _group in records:
        last = merged[-1] if merged else None
        if last and last[0] + len(last[1]) == offset and len(last[1]) + len(data) <= LINE_BYTES:
            last[1] += data
        else:
            merged.append([offset, bytearray(data)])
    return merged


def main():
    records = final_records()
    lines = [
        f"@nsobid-{BUILD_ID}",
        "# Dynamic FPS for Ocarina of Time (GPL-3.0-or-later, from Fritchii and Lichii)",
        f"@flag offset_shift 0x{NSO_HEADER:x}",
        "@enabled",
    ]
    for offset, data in runs(records):
        lines.append(f"{offset:08X} {data.hex().upper()}")
    lines.append("@stop")
    with open(sys.argv[1], "w", encoding="ascii", newline="\n") as out:
        out.write("\n".join(lines) + "\n")
    print(f"{len(records)} records, {len(runs(records))} lines")


if __name__ == "__main__":
    main()
