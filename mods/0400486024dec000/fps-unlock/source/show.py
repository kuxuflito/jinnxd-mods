#!/usr/bin/env python3
"""Disassembles ranges of the decoded main: show.py MAIN START END [START END ...]"""
import os
import sys

import capstone

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from nso_image import load  # noqa: E402

image, _ = load(sys.argv[1])
disassembler = capstone.Cs(capstone.CS_ARCH_ARM64, capstone.CS_MODE_ARM)
arguments = [int(value, 16) for value in sys.argv[2:]]
for start, end in zip(arguments[::2], arguments[1::2]):
    print(f"-- 0x{start:x}..0x{end:x}")
    for instruction in disassembler.disasm(image[start:end], start):
        print(f"0x{instruction.address:x}: {instruction.mnemonic} {instruction.op_str}")
