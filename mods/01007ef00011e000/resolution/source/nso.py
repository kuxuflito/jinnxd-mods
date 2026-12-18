"""nso.py MAIN OUT_TEXT: writes the decompressed text segment of an NSO (Switch 1 module), loaded at 0.

Prints the module's build id. Needs only the standard library: the LZ4 block decoder is below.
"""
import struct
import sys


def lz4_block(src, size):
    out = bytearray()
    i = 0
    while i < len(src):
        token = src[i]
        i += 1
        literal = token >> 4
        if literal == 15:
            while True:
                b = src[i]
                i += 1
                literal += b
                if b != 255:
                    break
        out += src[i:i + literal]
        i += literal
        if i >= len(src):
            break
        distance = src[i] | src[i + 1] << 8
        i += 2
        match = (token & 15) + 4
        if match == 19:
            while True:
                b = src[i]
                i += 1
                match += b
                if b != 255:
                    break
        start = len(out) - distance
        for k in range(match):
            out.append(out[start + k])
    assert len(out) == size, (len(out), size)
    return bytes(out)


def text_segment(raw):
    assert raw[:4] == b'NSO0'
    flags = struct.unpack_from('<I', raw, 0xC)[0]
    file_offset, memory_offset, size = struct.unpack_from('<III', raw, 0x10)
    compressed_size = struct.unpack_from('<I', raw, 0x60)[0]
    assert memory_offset == 0
    data = raw[file_offset:file_offset + compressed_size]
    return lz4_block(data, size) if flags & 1 else data


def main():
    raw = open(sys.argv[1], 'rb').read()
    print('build id', raw[0x40:0x60].hex().upper())
    open(sys.argv[2], 'wb').write(text_segment(raw))


if __name__ == '__main__':
    main()
