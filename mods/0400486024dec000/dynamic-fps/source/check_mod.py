#!/usr/bin/env python3
"""Static check of the Dynamic FPS pchtxt against the game's main NSO.

- build id of the NSO;
- every hook record's original word, every cave word zero before patching;
- where each patched byte lies (text, padding after text, other);
- disassembly of every patched run with each branch and adrp target classified.

Usage: python3 -I check_mod.py MAIN_NSO PCHTXT DISASSEMBLY_OUT
"""
import os
import re
import struct
import sys

import capstone

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from nso_image import load  # noqa: E402
from records import RECORDS  # noqa: E402

BUILD_ID = "E0F3CCFAF50065AE4EA01EB5AEB13B1A45DA3348"
STEP_ROUTINE_CHANGED = {0x3C46E24, 0x3C46E74, 0x3C46E78, 0x3C46E84}


def parse_pchtxt(path):
    patches = {}
    shift = 0
    enabled = False
    lines = open(path, encoding="ascii").read().splitlines()
    if lines[0] != f"@nsobid-{BUILD_ID}":
        raise SystemExit("pchtxt header does not name the build id")
    for line in lines[1:]:
        if line.startswith("@flag offset_shift"):
            shift = int(line.split()[2], 16)
        elif line.startswith("@enabled"):
            enabled = True
        elif line.startswith("@stop"):
            break
        elif enabled and line and not line.startswith(("#", "@")):
            offset, data = line.split()
            patches[int(offset, 16) + shift - 0x100] = bytes.fromhex(data)
    return patches


def main():
    image, layout = load(sys.argv[1])
    problems = []
    if not layout["build_id"].startswith(BUILD_ID):
        problems.append(f"build id {layout['build_id']}")
    text_start, text_end = layout["text"]
    padding_end = (text_end + 0xFFF) & ~0xFFF
    print(f"text 0x{text_start:x}..0x{text_end:x}, padding to 0x{padding_end:x}, "
          f"rodata 0x{layout['rodata'][0]:x}, data ..0x{layout['data'][1]:x}, "
          f"bss 0x{layout['bss'][0]:x}..0x{layout['bss'][1]:x}")

    patches = parse_pchtxt(sys.argv[2])
    patched = bytearray(image)
    written = set()
    for offset, data in patches.items():
        patched[offset:offset + len(data)] = data
        written.update(range(offset, offset + len(data)))

    in_text = in_padding = elsewhere = 0
    for offset in written:
        if text_start <= offset < text_end:
            in_text += 1
        elif text_end <= offset < padding_end:
            in_padding += 1
        else:
            elsewhere += 1
    print(f"patched bytes: {in_text} in text, {in_padding} in padding after text, {elsewhere} elsewhere")

    hooks = caves = 0
    for offset, data, original, group in RECORDS:
        current = struct.unpack_from("<I", image, offset)[0]
        if original is None:
            caves += 1
            if current != 0:
                problems.append(f"cave word 0x{offset:x} is 0x{current:08x}, not zero ({group})")
        else:
            hooks += 1
            if current != original:
                problems.append(f"hook 0x{offset:x}: 0x{current:08x}, expected 0x{original:08x}")
        if offset + len(data) <= len(patched) and offset not in STEP_ROUTINE_CHANGED \
                and offset != 0x3C46E88 and patched[offset:offset + len(data)] != data:
            problems.append(f"0x{offset:x}: pchtxt differs from the record")
    print(f"records: {hooks} hook words checked against the game, {caves} cave words checked zero")

    # Disassemble every patched run.
    runs = []
    for offset in sorted(written):
        if runs and runs[-1][1] == offset:
            runs[-1][1] = offset + 1
        else:
            runs.append([offset, offset + 1])
    disassembler = capstone.Cs(capstone.CS_ARCH_ARM64, capstone.CS_MODE_ARM)
    disassembler.detail = True
    branch_lines = []
    with open(sys.argv[3], "w", encoding="utf-8") as out:
        for start, end in runs:
            out.write(f"\n== main+0x{start:x}..0x{end:x} ({end - start} bytes)\n")
            for address in range(start, end, 4):
                word = patched[address:address + 4]
                decoded = list(disassembler.disasm(bytes(word), address))
                text = f"{decoded[0].mnemonic} {decoded[0].op_str}" if decoded else f".word 0x{struct.unpack('<I', word)[0]:08x}"
                note = ""
                if decoded:
                    instruction = decoded[0]
                    targets = [op.imm for op in instruction.operands if op.type == capstone.arm64.ARM64_OP_IMM]
                    mnemonic = instruction.mnemonic
                    if (mnemonic in ("b", "bl", "cbz", "cbnz", "tbz", "tbnz") or mnemonic.startswith("b.")) and targets:
                        target = targets[-1]
                        if target in written:
                            where = "patched code"
                        elif text_start <= target < text_end:
                            where = "game text"
                        else:
                            where = "UNPATCHED NON-TEXT"
                            problems.append(f"0x{address:x} {text} -> 0x{target:x} lands outside code")
                        note = f"   -> 0x{target:x} ({where})"
                        branch_lines.append((address, text, target, where))
                    elif mnemonic == "adrp" and targets:
                        page = targets[-1]
                        if layout["bss"][0] <= page < layout["bss"][1] or layout["bss"][0] <= page + 0xFFF < layout["bss"][1] + 0x1000:
                            where = "bss page"
                        elif text_start <= page < padding_end:
                            where = "text page"
                        elif layout["data"][0] <= page < layout["data"][1]:
                            where = "data page"
                        else:
                            where = "other"
                        note = f"   page 0x{page:x} ({where})"
                out.write(f"0x{address:07x}: {bytes(word).hex()}  {text}{note}\n")
    print(f"{len(runs)} patched runs disassembled, {len(branch_lines)} branches")
    for address, text, target, where in branch_lines:
        if where != "patched code" and target not in (address + 4,):
            pass
    if problems:
        print("PROBLEMS:")
        for problem in problems:
            print("  " + problem)
    else:
        print("no problems found")


if __name__ == "__main__":
    main()
