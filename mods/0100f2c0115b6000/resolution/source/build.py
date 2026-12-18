"""build.py MAIN HEAPDEF MOD_DIR

Builds the render resolution variants for Tears of the Kingdom 1.4.3 into MOD_DIR/variants/: an IPSwitch patch of
`main` and, for the variants that need larger heaps, a RomFS patch of the heap table (the offsets, original and new
bytes of its two heap sizes; the game's file itself is not written).

MAIN is the 1.4.3 `main` NSO (`jinnxd extract exefs`) and HEAPDEF is
`System/HeapSize/Product.Nin_NX_NVN.HeapDef.byml.zs` from the 1.4.3 RomFS (`jinnxd extract romfs`). The build id,
the text segment hash, every patched site's original word, the code caves and the heap sizes are checked before
anything is written. Needs Python 3.14 (compression.zstd).
"""
import array, hashlib, math, struct, sys
from compression import zstd
from pathlib import Path

BUILD_ID = '277178B7DBA1B6D4949A84778D4ABC58B31B34F5'
VERSION = '1.4.3'

# (variant id, output and scene width, height): menu order
VARIANTS = [('720p', 1280, 720), ('1080p', 1920, 1080), ('1440p', 2560, 1440), ('1800p', 3200, 1800),
            ('2160p', 3840, 2160)]
GAME_OUTPUT = (1920, 1080)          # the game's docked canvas and swapchain
GAME_SCENE = (1600, 900)            # the game's docked 3D scene at 100 %

# Sites (offsets in the main module image) and their original words.
SWAPCHAIN_WIDTH = (0xbdb578, 0xd280f008)    # mov x8, #0x780: the swapchain size nnMain stores (+0x14)
SWAPCHAIN_HEIGHT = (0xbdb584, 0xf2c08708)   # movk x8, #0x438, lsl #32
PUBLISH = (0x3dcb28, 0xd360fc64)            # lsr x4, x3, #32: the display configuration publishes x3 as its output
SCENE_LOAD = (0x585e38, 0x2946294b)         # ldp w11, w10, [x10, #0x30]: the quality entry's scene width, height
SCENE_WIDTH = (0x585e48, 0x1e220160)        # scvtf s0, w11: scene width, stored at renderer +0xcc4
SCENE_HEIGHT = (0x585e54, 0x1e220140)       # scvtf s0, w10: scene height, stored at renderer +0xcc8
SCENE_BASE = (0x585e64, 0x1e220120)         # scvtf s0, w9: the mode's base width, stored at renderer +0xcc0
DYNAMIC_SCALE = (0x5848a8, 0x2a1703e9)      # mov w9, w23: the dynamic resolution controller returns its tier scale
CAVES = (0x3d9a74, 0x3da654)                # 3-word udf #0 gaps between functions, no branch leads into them

HEAP_DYNAMIC_TEXTURE = ('DynamicTextureAllocatorMem', 113664)   # KiB: render targets, carved from Graphics
HEAP_GRAPHICS = ('Graphics', 201728)


def lz4_block(src, size):
    out = bytearray()
    i = 0
    while i < len(src):
        token = src[i]
        i += 1
        n = token >> 4
        if n == 15:
            while True:
                n += src[i]
                i += 1
                if src[i - 1] != 255:
                    break
        out += src[i:i + n]
        i += n
        if i >= len(src):
            break
        back = src[i] | src[i + 1] << 8
        i += 2
        m = token & 15
        if m == 15:
            while True:
                m += src[i]
                i += 1
                if src[i - 1] != 255:
                    break
        start = len(out) - back
        for k in range(m + 4):
            out.append(out[start + k])
    if len(out) != size:
        sys.exit(f'text segment decompressed to {len(out)} bytes, expected {size}')
    return bytes(out)


def text_segment(path):
    nso = Path(path).read_bytes()
    if nso[:4] != b'NSO0':
        sys.exit(f'{path} is not an NSO')
    build_id = nso[0x40:0x60].rstrip(b'\0').hex().upper()
    if build_id != BUILD_ID:
        sys.exit(f'{path} has build id {build_id}, not 1.4.3 ({BUILD_ID})')
    flags = struct.unpack_from('<I', nso, 0xc)[0]
    file_offset, _, size = struct.unpack_from('<III', nso, 0x10)
    stored = struct.unpack_from('<I', nso, 0x60)[0]
    data = nso[file_offset:file_offset + stored]
    text = lz4_block(data, size) if flags & 1 else data
    if hashlib.sha256(text).digest() != nso[0xa0:0xc0]:
        sys.exit('text segment hash does not match the NSO header')
    return text


def unconditional(word):
    return word >> 26 == 0x05 or (word & 0xfffffc1f) in (0xd65f0000, 0xd61f0000)   # b, ret, br


def branch_targets(words):
    """Every target of a direct branch in the text: b, bl, b.cond, cbz/cbnz, tbz/tbnz."""
    targets = set()
    for i, w in enumerate(words):
        if w >> 26 in (0x05, 0x25):
            off = w & 0x3ffffff
            targets.add(i + (off - (1 << 26) if off >> 25 else off))
        elif (w & 0xff000010) == 0x54000000 or (w & 0x7e000000) == 0x34000000:
            off = (w >> 5) & 0x7ffff
            targets.add(i + (off - (1 << 19) if off >> 18 else off))
        elif (w & 0x7e000000) == 0x36000000:
            off = (w >> 5) & 0x3fff
            targets.add(i + (off - (1 << 14) if off >> 13 else off))
    return targets


def check(text):
    words = array.array('I')
    words.frombytes(text[:len(text) // 4 * 4])
    for name, (at, want) in [('swapchain width', SWAPCHAIN_WIDTH), ('swapchain height', SWAPCHAIN_HEIGHT),
                             ('display publish', PUBLISH), ('scene load', SCENE_LOAD), ('scene width', SCENE_WIDTH),
                             ('scene height', SCENE_HEIGHT), ('scene base', SCENE_BASE),
                             ('dynamic scale', DYNAMIC_SCALE)]:
        if words[at // 4] != want:
            sys.exit(f'{name} at {at:#x} is {words[at // 4]:#010x}, expected {want:#010x}')
    targets = branch_targets(words)
    for cave in CAVES:
        i = cave // 4
        if words[i:i + 3].tolist() != [0, 0, 0] or not unconditional(words[i - 1]) or words[i + 3] == 0:
            sys.exit(f'code cave at {cave:#x} is not a 3-word gap after an unconditional branch')
        if targets & {i, i + 1, i + 2}:
            sys.exit(f'a branch leads into the code cave at {cave:#x}')


def mov_x_imm(rd, value):                    # movz xd, #value
    return 0xd2800000 | value << 5 | rd


def movk_x_imm_high(rd, value):              # movk xd, #value, lsl #32
    return 0xf2c00000 | value << 5 | rd


def b(at, to):
    return 0x14000000 | ((to - at) >> 2) & 0x3ffffff


STR_X3_CANVAS = 0xf9000a63        # str x3, [x19, #0x10]: the display configuration's canvas size
ADD_W10_W9_TIMES_9 = 0x0b090d2a   # add w10, w9, w9, lsl #3
SCVTF_S0_W9 = 0x1e220120          # scvtf s0, w9
SCVTF_S0_W10_OVER_16 = 0x1e02f140   # scvtf s0, w10, #4 (w10 / 16)
MOV_W9_ONE = 0x52a7f009           # mov w9, #0x3f800000 (1.0f)


def patch(width, height):
    """(offset, word, comment) for one variant."""
    words = [
        (SCENE_LOAD[0], ADD_W10_W9_TIMES_9, 'add w10, w9, w9, lsl #3: 9 x the base width, for a 16:9 scene'),
        (SCENE_WIDTH[0], SCVTF_S0_W9, 'scvtf s0, w9: scene width = base width (the scene is the whole canvas)'),
        (SCENE_HEIGHT[0], SCVTF_S0_W10_OVER_16, 'scvtf s0, w10, #4: scene height = base width x 9 / 16'),
        (DYNAMIC_SCALE[0], MOV_W9_ONE, 'mov w9, #1.0: dynamic resolution stays at 100 %'),
    ]
    if (width, height) != GAME_OUTPUT:
        cave1, cave2 = CAVES
        site = PUBLISH[0]
        words += [
            (SWAPCHAIN_WIDTH[0], mov_x_imm(8, width), f'mov x8, #{width}: swapchain width'),
            (SWAPCHAIN_HEIGHT[0], movk_x_imm_high(8, height), f'movk x8, #{height}, lsl #32: swapchain height'),
            (site, b(site, cave1), f'b {cave1:#x}: the display configuration publishes the canvas below'),
            (cave1, mov_x_imm(3, width), f'mov x3, #{width}'),
            (cave1 + 4, movk_x_imm_high(3, height), f'movk x3, #{height}, lsl #32'),
            (cave1 + 8, b(cave1 + 8, cave2), f'b {cave2:#x}'),
            (cave2, STR_X3_CANVAS, 'str x3, [x19, #0x10]: canvas size'),
            (cave2 + 4, PUBLISH[1], 'lsr x4, x3, #32 (the replaced instruction)'),
            (cave2 + 8, b(cave2 + 8, site + 4), f'b {site + 4:#x}: stores x3 as the active output'),
        ]
    return words


def pchtxt(width, height):
    lines = [f'@nsobid-{BUILD_ID}', '',
             f'# The Legend of Zelda Tears of the Kingdom [0100F2C0115B6000] {VERSION} - render resolution '
             f'{width}x{height}', '', '@flag offset_shift 0x100', '', '@enabled']
    for at, word, what in patch(width, height):
        lines.append(f'{at:08X} {struct.pack("<I", word).hex().upper()} // {what}')
    return '\n'.join(lines + ['@stop', ''])


def heap_extra_kib(width, height):
    """Room for the larger render targets: the dynamic texture heap times the canvas's pixels above 1920x1080 plus the
    scene's above 1600x900, rounded up to whole MiB (totk-pc-recomp res_heap_extra_kib)."""
    grow = (max(0.0, width * height / (GAME_OUTPUT[0] * GAME_OUTPUT[1]) - 1)
            + max(0.0, width * height / (GAME_SCENE[0] * GAME_SCENE[1]) - 1))
    size = HEAP_DYNAMIC_TEXTURE[1]
    return math.ceil(size * (1 + grow) / 1024) * 1024 - size if grow else 0


class HeapDef:
    """The BYML (version 7) heap table: a dictionary "Heaps" of dictionaries with an integer "Size" in KiB."""

    def __init__(self, data):
        self.data = bytearray(data)
        if self.data[:2] != b'YB' or self.u32(2) & 0xffff != 7:
            sys.exit('HeapDef is not a little-endian BYML version 7 file')
        self.keys = self.u32(4)
        self.heaps = self.value(self.u32(12), 'Heaps', 0xc1)

    def u32(self, at):
        return struct.unpack_from('<I', self.data, at)[0]

    def key(self, index):
        start = self.keys + self.u32(self.keys + 4 + 4 * index)
        return self.data[start:self.data.index(0, start)].decode()

    def field(self, node, name, kind):
        header = self.u32(node)
        if header & 0xff != 0xc1:
            sys.exit(f'HeapDef node at {node:#x} is not a dictionary')
        for i in range(header >> 8):
            entry = self.u32(node + 4 + 8 * i)
            if self.key(entry & 0xffffff) == name:
                if entry >> 24 != kind:
                    sys.exit(f'HeapDef entry {name} has type {entry >> 24:#x}, expected {kind:#x}')
                return node + 8 + 8 * i
        sys.exit(f'HeapDef has no {name}')

    def value(self, node, name, kind):
        return self.u32(self.field(node, name, kind))

    def grow(self, heap, expected, extra):
        """(offset, original bytes, new bytes) of the write that grows a heap's size by `extra` KiB."""
        at = self.field(self.value(self.heaps, heap, 0xc1), 'Size', 0xd1)
        size = struct.unpack_from('<i', self.data, at)[0]
        if size != expected:
            sys.exit(f'HeapDef {heap} is {size} KiB, expected {expected}')
        return at, struct.pack('<i', size), struct.pack('<i', size + extra)


HEAPDEF_PATH = 'System/HeapSize/Product.Nin_NX_NVN.HeapDef.byml.zs'


def heapdef_patch(writes):
    """The RomFS patch file: the heap table is a plain zstd stream, the writes are offsets in the decoded BYML."""
    lines = ['# Grows DynamicTextureAllocatorMem and its parent Graphics heap (sizes in KiB, little-endian).',
             'encoding = "zstd"']
    for heap, (at, original, new) in writes:
        lines += ['', '[[writes]]', f'# {heap}: {struct.unpack("<i", original)[0]} -> {struct.unpack("<i", new)[0]} KiB',
                  f'offset = {at:#x}', f'original = "{original.hex()}"', f'bytes = "{new.hex()}"']
    return '\n'.join(lines + [''])


def main():
    if len(sys.argv) != 4:
        sys.exit(__doc__)
    text = text_segment(sys.argv[1])
    check(text)
    heapdef = zstd.decompress(Path(sys.argv[2]).read_bytes())
    out = Path(sys.argv[3]) / 'variants'
    for variant, width, height in VARIANTS:
        exefs = out / variant / 'exefs'
        exefs.mkdir(parents=True, exist_ok=True)
        (exefs / f'resolution_{VERSION}.pchtxt').write_text(pchtxt(width, height))
        extra = heap_extra_kib(width, height)
        if extra:
            table = HeapDef(heapdef)
            writes = [(heap, table.grow(heap, size, extra)) for heap, size in (HEAP_DYNAMIC_TEXTURE, HEAP_GRAPHICS)]
            patch = out / variant / 'romfs_patches' / f'{HEAPDEF_PATH}.toml'
            patch.parent.mkdir(parents=True, exist_ok=True)
            patch.write_text(heapdef_patch(writes))
        print(f'{variant}: {width}x{height}, heaps +{extra} KiB')


if __name__ == '__main__':
    main()
