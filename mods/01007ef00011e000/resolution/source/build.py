"""build.py TEXT MOD_DIR [DYNAMIC_FPS_PCHTXT]

Writes the render resolution variants of Breath of the Wild 1.9.0 (main build id CD57B23FA4BBAD65...) to
MOD_DIR/variants/<id>/exefs/. TEXT is the decompressed text segment of the 1.9.0 main NSO, loaded at 0
(source/nso.py writes it). Every site's original word is checked before anything is written. With
DYNAMIC_FPS_PCHTXT, the build also fails if a variant writes a word that the Dynamic FPS patch writes.
"""
import re
import struct
import sys
from pathlib import Path

BUILD_ID = 'CD57B23FA4BBAD65803D9788C01821EE'
TEXT_SIZE = 0x15a1c64

# The variants, in menu order: (id, width, height). 1920x1080 is the game's own docked output; its 3D scene is
# 1600x900 at most.
VARIANTS = [
    ('1080p', 1920, 1080),
    ('1440p', 2560, 1440),
    ('1800p', 3200, 1800),
    ('2160p', 3840, 2160),
]

CONSOLE_WIDTH, CONSOLE_HEIGHT = 1920, 1080
# Render target memory added per pixel above 1920x1080 (the game's 3D scene, its reduced copies and the final image
# together), rounded up to the heap granule.
TARGET_BYTES_PER_PIXEL = 96
# Graphics system memory added per pixel above 1920x1080: the window's colour buffers, four bytes each, counted as
# four buffers.
WINDOW_BYTES_PER_PIXEL = 16
HEAP_GRANULE = 0x200000

# Sites: name -> (main offset, original word). Each display size site is a pair: `mov xN, #1920` then
# `movk xN, #1080, lsl #32`, building the {width, height} pair that is stored.
DISPLAY_SIZE_SITES = {
    # The docked display size static (0x1e43dc0), initialised at its first use: twice in nnMain, once in its getter.
    'static_nnmain_a': ((0xc61ee8, 0xd280f009), (0xc61ef4, 0xf2c08709)),
    'static_nnmain_b': ((0xc61f1c, 0xd280f009), (0xc61f28, 0xf2c08709)),
    'static_getter':   ((0x12618b8, 0xd280f009), (0x12618c4, 0xf2c08709)),
    # The framework's display size when the console is docked.
    'docked_display':  ((0x12660d0, 0xd280f008), (0x12660d4, 0xf2c08708)),
}
SITES = {
    # The docked render scale pair stored at +0x1210: {display width, 3D scene width} as floats, 1920.0 and 1600.0.
    # The scene is rendered at display size times scene width / display width, times the dynamic resolution step.
    'scene_display_width': (0x12660bc, 0xd2a89e08),  # mov  x8, #0x44f00000
    'scene_width':         (0x12660c8, 0xf2e89908),  # movk x8, #0x44c8, lsl #48
    # The window crop when docked: nvnWindowSetCrop(0, 0, 1920, 1080).
    'crop_height': (0x12660f0, 0x52808704),  # mov w4, #1080
    'crop_width':  (0x1266104, 0x5280f003),  # mov w3, #1920
    # The shader parameter `uking_dynamic_resolution_ratio`, the scene width over the full scene width. The game
    # divides by a constant picked by the operation mode, 1600.0 or 1280.0, which equals the full scene width only
    # with the console's sizes. Both divisions are replaced by the ratio they stand for.
    'ratio_at_mode_change': (0x1266228, 0x1e201900),  # fdiv s0, s8, s0 (s8: full scene width)
    'ratio_per_frame':      (0x1266938, 0x1e201920),  # fdiv s0, s9, s0 (s9: step s8 times full scene width)
    # Memory. nninitStartup sets the heap; sead's heap manager takes all of it but the 32 MiB malloc block; the
    # framework's first graphics memory block, from which the render targets are allocated, is 115 MiB.
    'memory_heap': (0x71c, 0x52b86000),       # mov w0, #0xc3000000 (nn::os::SetMemoryHeapSize)
    'root_heap':   (0xc617c0, 0x52b82008),    # mov w8, #0xc1000000 (sead::HeapMgr)
    'target_memory': (0x1261704, 0x52a0e60a), # mov w10, #0x7300000 (framework CreateArg +0x48)
    # The 48 MiB heap nnMain makes for the graphics system, which holds the window's colour buffers. Too small, the
    # thread made after the buffers gets no stack (an abort at start, 2560x1440) or a buffer gets no memory (3840x2160).
    'window_memory': (0xc61b14, 0x52a06000),  # mov w0, #0x3000000
}


FMOV_S0_ONE = 0x1e2e1000  # fmov s0, #1.0
FMOV_S0_S8 = 0x1e204100   # fmov s0, s8


def word(text, offset):
    return struct.unpack_from('<I', text, offset)[0]


def mov_x(register, value):
    """movz xN, #value (value below 0x10000)."""
    assert 0 <= value < 0x10000
    return 0xd2800000 | value << 5 | register


def movk_x_lsl32(register, value):
    assert 0 <= value < 0x10000
    return 0xf2c00000 | value << 5 | register


def movz_x_lsl16(register, value):
    assert value & 0xffff == 0 and value < 1 << 32
    return 0xd2a00000 | (value >> 16) << 5 | register


def movk_x_lsl48(register, value):
    assert 0 <= value < 0x10000
    return 0xf2e00000 | value << 5 | register


def mov_w(register, value):
    """movz wN, #value: either below 0x10000 or a multiple of 0x10000."""
    if value < 0x10000:
        return 0x52800000 | value << 5 | register
    assert value & 0xffff == 0 and value < 1 << 32
    return 0x52a00000 | (value >> 16) << 5 | register


def register(word_):
    return word_ & 31


def float_bits(value):
    return struct.unpack('<I', struct.pack('<f', value))[0]


def immediate(word_):
    return word_ >> 5 & 0xffff, word_ >> 21 & 3


def memory_extra(width, height, bytes_per_pixel):
    extra = max(0, width * height - CONSOLE_WIDTH * CONSOLE_HEIGHT) * bytes_per_pixel
    return -(-extra // HEAP_GRANULE) * HEAP_GRANULE


def memory_extras(width, height):
    """Bytes added to each memory site; the heap and the root heap carry both graphics additions."""
    target = memory_extra(width, height, TARGET_BYTES_PER_PIXEL)
    window = memory_extra(width, height, WINDOW_BYTES_PER_PIXEL)
    return {'memory_heap': target + window, 'root_heap': target + window, 'target_memory': target,
            'window_memory': window}


def check_sites(text):
    assert len(text) == TEXT_SIZE, f'text segment is {len(text):#x} bytes, expected {TEXT_SIZE:#x}'
    pairs = [site for pair in DISPLAY_SIZE_SITES.values() for site in pair]
    for name, (offset, original) in list(SITES.items()) + [(f'display {o:#x}', (o, w)) for o, w in pairs]:
        assert word(text, offset) == original, f'{name} at {offset:#x}: {word(text, offset):#010x}, expected {original:#010x}'


def variant_patches(width, height):
    """(offset, word, comment) for one variant."""
    patches = []
    for name, ((mov_site, mov_original), (movk_site, movk_original)) in DISPLAY_SIZE_SITES.items():
        r = register(mov_original)
        patches.append((mov_site, mov_x(r, width), f'mov x{r}, #{width} ({name})'))
        patches.append((movk_site, movk_x_lsl32(r, height), f'movk x{r}, #{height}, lsl #32 ({name})'))
    bits = float_bits(float(width))
    assert bits & 0xffff == 0
    offset, original = SITES['scene_display_width']
    patches.append((offset, movz_x_lsl16(register(original), bits), f'mov x8, #{bits:#x} (display width {width}.0)'))
    offset, original = SITES['scene_width']
    patches.append((offset, movk_x_lsl48(register(original), bits >> 16),
                    f'movk x8, #{bits >> 16:#x}, lsl #48 (scene width {width}.0)'))
    offset, _ = SITES['ratio_at_mode_change']
    patches.append((offset, FMOV_S0_ONE, 'fmov s0, #1.0 (scene width over full scene width)'))
    offset, _ = SITES['ratio_per_frame']
    patches.append((offset, FMOV_S0_S8, 'fmov s0, s8 (dynamic resolution step)'))
    offset, original = SITES['crop_height']
    patches.append((offset, mov_w(register(original), height), f'mov w4, #{height} (window crop height)'))
    offset, original = SITES['crop_width']
    patches.append((offset, mov_w(register(original), width), f'mov w3, #{width} (window crop width)'))
    for name, extra in memory_extras(width, height).items():
        if extra:
            offset, original = SITES[name]
            value, shift = immediate(original)
            new = (value << 16 * shift) + extra
            patches.append((offset, mov_w(register(original), new),
                            f'mov w{register(original)}, #{new:#x} ({name})'))
    return sorted(patches)


def dynamic_fps_words(path):
    """The byte ranges the Dynamic FPS patch writes, as (start, end)."""
    ranges = []
    for line in Path(path).read_text().splitlines():
        m = re.fullmatch(r'([0-9A-Fa-f]{8}) ([0-9A-Fa-f]+)', line.split('//')[0].strip())
        if m:
            start = int(m.group(1), 16)
            ranges.append((start, start + len(m.group(2)) // 2))
    assert ranges, path
    return ranges


def pchtxt(variant, width, height, patches):
    lines = [f'@nsobid-{BUILD_ID}', '',
             f'# The Legend of Zelda Breath of the Wild [01007EF00011E000] 1.9.0 - render resolution {width}x{height}',
             '', '@flag print_values', '@flag offset_shift 0x100', '', '@enabled']
    for offset, new, comment in patches:
        lines.append(f'{offset:08X} {struct.pack("<I", new).hex().upper()} // {comment}')
    lines.append('@stop')
    return '\n'.join(lines) + '\n'


def main():
    text = open(sys.argv[1], 'rb').read()
    mod_dir = Path(sys.argv[2])
    check_sites(text)
    taken = dynamic_fps_words(sys.argv[3]) if len(sys.argv) > 3 else []
    for variant, width, height in VARIANTS:
        patches = variant_patches(width, height)
        for offset, _, comment in patches:
            for start, end in taken:
                assert not (offset < end and start < offset + 4), \
                    f'{variant}: {comment} at {offset:#x} overlaps Dynamic FPS {start:#x}..{end:#x}'
        out = mod_dir / 'variants' / variant / 'exefs'
        out.mkdir(parents=True, exist_ok=True)
        (out / f'resolution_{variant}_1.9.0.pchtxt').write_text(pchtxt(variant, width, height, patches))
        extras = ', '.join(f'{name} +{extra >> 20} MiB' for name, extra in memory_extras(width, height).items())
        print(f'{variant}: {len(patches)} words, {extras}')


if __name__ == '__main__':
    main()
