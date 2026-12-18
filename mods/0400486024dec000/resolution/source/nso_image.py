#!/usr/bin/env python3
"""Decodes an NSO (LZ4 segments) into its loaded image: text, rodata and data
at their memory offsets, zeros between them. Also returns the segment layout.

Used by check_mod.py; run with python3 -I.
"""
import hashlib
import struct


def lz4_block(source, size):
    out = bytearray()
    position = 0
    while position < len(source):
        token = source[position]
        position += 1
        literal = token >> 4
        if literal == 15:
            while True:
                extra = source[position]
                position += 1
                literal += extra
                if extra != 255:
                    break
        out += source[position:position + literal]
        position += literal
        if position >= len(source):
            break
        distance = source[position] | source[position + 1] << 8
        position += 2
        length = token & 15
        if length == 15:
            while True:
                extra = source[position]
                position += 1
                length += extra
                if extra != 255:
                    break
        length += 4
        start = len(out) - distance
        for index in range(length):
            out.append(out[start + index])
    if len(out) != size:
        raise ValueError(f"LZ4 decoded {len(out)} bytes, expected {size}")
    return bytes(out)


def load(path):
    data = open(path, "rb").read()
    if data[:4] != b"NSO0":
        raise ValueError("not an NSO")
    flags = struct.unpack_from("<I", data, 0x0C)[0]
    segments = []
    for index in range(3):
        file_offset, memory_offset, size = struct.unpack_from("<III", data, 0x10 + index * 0x10)
        stored = struct.unpack_from("<I", data, 0x60 + index * 4)[0] if flags & (1 << index) else size
        raw = data[file_offset:file_offset + stored]
        decoded = lz4_block(raw, size) if flags & (1 << index) else raw
        if flags & (8 << index):
            expected = data[0xA0 + index * 32:0xC0 + index * 32]
            if hashlib.sha256(decoded).digest() != expected:
                raise ValueError(f"segment {index} hash mismatch")
        segments.append((memory_offset, size, decoded))
    bss_size = struct.unpack_from("<I", data, 0x3C)[0]
    end = segments[2][0] + segments[2][1]
    image = bytearray(end)
    for memory_offset, size, decoded in segments:
        image[memory_offset:memory_offset + size] = decoded
    layout = {
        "text": (segments[0][0], segments[0][0] + segments[0][1]),
        "rodata": (segments[1][0], segments[1][0] + segments[1][1]),
        "data": (segments[2][0], end),
        "bss": (end, end + bss_size),
        "build_id": data[0x40:0x60].hex().upper(),
    }
    return bytes(image), layout
