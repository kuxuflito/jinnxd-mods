"""build.py MAIN MOD_DIR

Builds the dynamic frame rate patch for Tears of the Kingdom 1.4.3 into MOD_DIR/files/exefs/.

MAIN is the 1.4.3 `main` NSO (`jinnxd extract exefs`). The build id, the text segment hash, every patched site's
original word and the code cave's room are checked before anything is written, and no word written here may overlap
a word written by any variant of the Render Resolution mod (MOD_DIR/../resolution). The code cave is assembled with
llvm-mc.
"""
import hashlib, os, re, struct, subprocess, sys, tempfile
from pathlib import Path

BUILD_ID = '277178B7DBA1B6D4949A84778D4ABC58B31B34F5'
VERSION = '1.4.3'
TEXT_SIZE = 0x2bb9c00
CAVE = TEXT_SIZE                # padding after .text, inside its last page (mapped read-execute)
CAVE_END = 0x2bba000            # read-only data starts here

# Game addresses (main module offsets).
FRAME_RATIO = 0x3a22128         # float: the global frame ratio, 1.0 = one 1/30 s step (written once a frame)

# Sites: name -> (offset, original word). The framework's frame function (0x2daa20, x19 = framework) calls the
# present interval controller (0x2db174, x20 = framework +0x200) and then stores the frame ratio.
SITES = {
    'ratio_load':       (0x2daa54, 0xbd425260),  # ldr s0, [x19, #0x250]: the controller's rate, 60 / interval
    'ratio_convert':    (0x2daa6c, 0x5e21d800),  # scvtf s0, s0
    'ratio_divide':     (0x2daa70, 0x1e201820),  # fdiv s0, s1, s0
    'ratio_half':       (0x2daa74, 0x1e2c1001),  # fmov s1, #0.5
    'ratio_scale':      (0x2daa78, 0x1e210800),  # fmul s0, s0, s1 (stored to FRAME_RATIO next)
    'lower_candidate':  (0x2db22c, 0xb940468a),  # ldr w10, [x20, #0x44]: the controller lowers to its stored candidate
    'present_frame':    (0x2db2dc, 0x12001ea1),  # and w1, w21, #0xff: nvnWindowSetPresentInterval from the controller
    'present_window':   (0xbe1bf4, 0x12001c21),  # and w1, w1, #0xff: nvnWindowSetPresentInterval from the window
    'step_producer':    (0x3e5658, 0x1e210808),  # fmul s8, s0, s1: the frame step manager's interval x coefficient
    'equip_cooldown':   (0x2b036c, 0x0f016681),  # movi v1.2s, #0x34, lsl #24 (FLT_EPSILON)
    'cloth_actor':      (0x246eac, 0x1e200940),  # fmul s0, s10, s0: seconds = factor / 30 (ratio slot sp+0x364)
    'cloth_bone':       (0x345904, 0x1e210801),  # fmul s1, s0, s1: seconds = factor / 30 (ratio slot sp+0x114)
    'cloth_call_a':     (0x24944c, 0x94015e7d),  # bl 0x2a0e40 (s2 seconds, s3 ratio)
    'cloth_call_b':     (0x28bc98, 0x9400546a),  # bl 0x2a0e40
    'bounce':           (0x562a64, 0xbd402920),  # ldr s0, [x9, #0x28]: 30 / (ratio x time scale), compared with 100
    'fade_mesh_a':      (0x0a7ac4, 0x1e380008),  # fcvtzs w8, s0: the fade step, trunc(2.1 x ratio)
    'fade_mesh_b':      (0x95dd24, 0x1e380008),  # fcvtzs w8, s0
    'fade_actor_a':     (0x6155e4, 0x1e38000a),  # fcvtzs w10, s0
    'fade_actor_b':     (0x615660, 0x1e38000a),  # fcvtzs w10, s0
    'climb':            (0x1f497f4, 0x1e201001), # fmov s1, #2.0: the upper bound of the climb speed factor
}
CLOTH_UPDATE = 0x2a0e40         # the out-of-line cloth clock update both cloth_call sites call

ASM = f'''
.text
// The framework's frame function, after the present interval controller ran (x19 = framework). Returns the frame
// ratio in s0 for the game's store to FRAME_RATIO. framework +0xd8: the last frame's length in system ticks (the
// game measures it at the end of each frame); +0x200: the controller's minimum present interval.
ratio_update:
    mov   w9, #1
    str   w9, [x19, #0x200]            // the controller may choose one vsync
adrp_ratio_update:
    .inst 0
    ldr   s0, [x10, #{FRAME_RATIO & 0xfff}]   // the ratio of the last frame
    ldr   x9, [x19, #0xd8]
    ucvtf s1, x9
    ldr   s2, ticks_per_ratio
    fdiv  s1, s1, s2                   // the last frame in 1/30 s
    fmov  s2, #7.5
    fcmp  s1, s2
    b.gt  ratio_done                   // longer than 0.25 s (a load, a stall): the ratio stays
    fcmp  s1, #0.0
    b.le  ratio_done
    fmov  s2, #1.5
    fmin  s1, s1, s2                   // a step is at most three vsyncs, 1/20 s, as on the console
    fsub  s1, s1, s0
    fmov  s2, #0.25
    fmadd s0, s1, s2, s0               // ratio += (frame - ratio) / 4
    fmov  s2, #0.125
    fmax  s0, s0, s2                   // at least 1/240 s: shorter steps exhaust the physics solver's memory
ratio_done:
    ret

// The frame step manager's input (s1 = the 0.5 or 1.0 coefficient): the step in 60 Hz vsyncs is 2 x the ratio.
step_producer:
adrp_step_producer:
    .inst 0
    ldr   s0, [x8, #{FRAME_RATIO & 0xfff}]
    fadd  s0, s0, s0
    fmul  s8, s0, s1
    ret

// Hair and cloth clocks: the game builds {{seconds = factor / 30, ratio = factor}} for one 30 Hz frame. Both are
// scaled by the frame ratio.
cloth_actor:                           // s10 factor, s0 = 1/30, ratio slot sp+0x364
adrp_cloth_actor:
    .inst 0
    ldr   s4, [x8, #{FRAME_RATIO & 0xfff}]
    fmul  s4, s4, s10
    str   s4, [sp, #0x364]
    fmul  s0, s4, s0
    ret
cloth_bone:                            // s0 factor, s1 = 1/30, ratio slot sp+0x114
adrp_cloth_bone:
    .inst 0
    ldr   s4, [x8, #{FRAME_RATIO & 0xfff}]
    fmul  s4, s4, s0
    str   s4, [sp, #0x114]
    fmul  s1, s4, s1
    ret
cloth_call:                            // s2 seconds, s3 ratio; a call site, so x16 and v16 are free
adrp_cloth_call:
    .inst 0
    ldr   s16, [x16, #{FRAME_RATIO & 0xfff}]
    fmul  s2, s2, s16
    fmul  s3, s3, s16
cloth_call_tail:
    .inst 0                            // b CLOTH_UPDATE (returns to the site)

// Trampolines scale their push by 0.1 when +0x28 (30 / (ratio x time scale)) is above 100, meant for slow motion.
// +0x28 x +0x38 (the ratio) leaves out the frame rate.
bounce:
    ldr   s0, [x9, #0x28]
    ldr   s1, [x9, #0x38]
    fmul  s0, s0, s1
    ret

// Fades add trunc(2.1 x ratio) to a byte counter each frame, 0 above about 63 FPS: at least 1.
fade_w8:
    fcvtzs w8, s0
    cmp   w8, #1
    csinc w8, w8, wzr, ge
    ret
fade_w10:
    fcvtzs w10, s0
    cmp   w10, #1
    csinc w10, w10, wzr, ge
    ret

// Climbing (s8 = ratio x time scale, s0 = the factor before its clamp to [1, 2]). Below u = 0.5 the factor follows
// 0.66265 / u + 0.4982 + 0.0848 u, at most 8, with u the larger of the frame ratio and s8; from u = 0.5 the game's
// own factor stays.
climb:
adrp_climb:
    .inst 0
    ldr   s2, [x8, #{FRAME_RATIO & 0xfff}]
    fmax  s2, s2, s8
    fmov  s1, #2.0
    fmov  s3, #0.5
    fcmp  s2, s3
    b.ge  climb_done
    ldr   s1, climb_a
    fdiv  s1, s1, s2
    ldr   s3, climb_c
    fmul  s3, s3, s2
    fadd  s1, s1, s3
    ldr   s3, climb_b
    fadd  s3, s1, s3
    fmov  s1, #8.0
    fmin  s3, s3, s1
    fmax  s0, s0, s3
    fmov  s1, #2.0
    fmax  s1, s1, s3
climb_done:
    ret

.p2align 2
ticks_per_ratio:
    .float 640000.0                    // 19.2 MHz / 30
climb_a:
    .float 0.66265
climb_b:
    .float 0.4982
climb_c:
    .float 0.0848
'''

NOP = 0xd503201f
MOV_W1_1 = 0x52800021                   # mov w1, #1
FMOV_S1_WZR = 0x1e2703e1                # fmov s1, wzr

# (site, cave label, link): the sites that branch into the cave
HOOKS = [
    ('ratio_load', 'ratio_update', True), ('step_producer', 'step_producer', True),
    ('cloth_actor', 'cloth_actor', True), ('cloth_bone', 'cloth_bone', True),
    ('cloth_call_a', 'cloth_call', True), ('cloth_call_b', 'cloth_call', True),
    ('bounce', 'bounce', True), ('fade_mesh_a', 'fade_w8', True), ('fade_mesh_b', 'fade_w8', True),
    ('fade_actor_a', 'fade_w10', True), ('fade_actor_b', 'fade_w10', True), ('climb', 'climb', True),
]
WORDS = [
    ('ratio_convert', NOP, 'nop (the ratio comes from ratio_update)'),
    ('ratio_divide', NOP, 'nop'),
    ('ratio_half', NOP, 'nop'),
    ('ratio_scale', NOP, 'nop'),
    ('lower_candidate', NOP, 'nop: the controller lowers the interval when the frame fits'),
    ('present_frame', MOV_W1_1, 'mov w1, #1: present every vsync'),
    ('present_window', MOV_W1_1, 'mov w1, #1: present every vsync'),
    ('equip_cooldown', FMOV_S1_WZR, 'fmov s1, wzr: the equipment cooldown steps until it is not above 0'),
]
ADRPS = [('adrp_ratio_update', 10), ('adrp_step_producer', 8), ('adrp_cloth_actor', 8), ('adrp_cloth_bone', 8),
         ('adrp_cloth_call', 16), ('adrp_climb', 8)]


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
        sys.exit(f'{path} has build id {build_id}, not {VERSION} ({BUILD_ID})')
    flags = struct.unpack_from('<I', nso, 0xc)[0]
    file_offset, memory_offset, size = struct.unpack_from('<III', nso, 0x10)
    ro_memory_offset = struct.unpack_from('<I', nso, 0x24)[0]
    if memory_offset != 0 or size != TEXT_SIZE or ro_memory_offset != CAVE_END:
        sys.exit(f'text segment at {memory_offset:#x}, {size:#x} bytes, read-only data at {ro_memory_offset:#x}: '
                 'not the 1.4.3 layout')
    compressed = struct.unpack_from('<I', nso, 0x60)[0]
    raw = nso[file_offset:file_offset + compressed]
    text = lz4_block(raw, size) if flags & 1 else raw
    if hashlib.sha256(text).digest() != nso[0xa0:0xc0]:
        sys.exit('text segment hash does not match the NSO header')
    return text


def word(text, at):
    return struct.unpack_from('<I', text, at)[0]


def adrp(reg, pc, target):
    imm = (target >> 12) - (pc >> 12)
    assert -(1 << 20) <= imm < (1 << 20)
    imm &= (1 << 21) - 1
    return 0x90000000 | ((imm & 3) << 29) | ((imm >> 2) << 5) | reg


def branch(pc, target, link):
    offset = (target - pc) >> 2
    assert -(1 << 25) <= offset < (1 << 25)
    return (0x94000000 if link else 0x14000000) | (offset & 0x3ffffff)


def assemble(source):
    with tempfile.TemporaryDirectory(dir=os.environ.get('TMPDIR')) as d:
        s, o, b = (os.path.join(d, n) for n in ('cave.s', 'cave.o', 'cave.bin'))
        Path(s).write_text(source)
        subprocess.run(['llvm-mc', '-triple=aarch64', '-filetype=obj', s, '-o', o], check=True)
        subprocess.run(['llvm-objcopy', '-O', 'binary', '--only-section=.text', o, b], check=True)
        relocations = subprocess.run(['llvm-objdump', '-r', o], check=True, capture_output=True, text=True).stdout
        if 'R_AARCH64' in relocations:
            sys.exit(f'the cave has relocations:\n{relocations}')
        symbols = {}
        for line in subprocess.run(['llvm-nm', o], check=True, capture_output=True, text=True).stdout.splitlines():
            value, _, name = line.split()
            symbols[name] = int(value, 16)
        return bytearray(Path(b).read_bytes()), symbols


def resolution_writes(mod_dir):
    """{offset: variant}: every byte the Render Resolution mod's variants write in main."""
    writes = {}
    files = sorted((mod_dir.parent / 'resolution' / 'variants').glob('*/exefs/*.pchtxt'))
    if not files:
        sys.exit(f'no Render Resolution patches under {mod_dir.parent / "resolution"}')
    for path in files:
        enabled = False
        for line in path.read_text().splitlines():
            line = line.split('//')[0].strip()
            if line.startswith('@nsobid-') and line[8:].upper().rstrip('0') != BUILD_ID.rstrip('0'):
                break
            if line == '@enabled':
                enabled = True
            elif line == '@stop':
                enabled = False
            elif enabled and (m := re.fullmatch(r'([0-9A-Fa-f]{8}) ([0-9A-Fa-f]+)', line)):
                at = int(m.group(1), 16)
                for k in range(len(m.group(2)) // 2):
                    writes[at + k] = path.parts[-3]
    return writes


def main():
    text = text_segment(sys.argv[1])
    mod_dir = Path(sys.argv[2]).resolve()
    for name, (at, original) in SITES.items():
        if word(text, at) != original:
            sys.exit(f'{name} at {at:#x}: {word(text, at):#010x}, expected {original:#010x}')

    cave, symbols = assemble(ASM)
    if CAVE + len(cave) > CAVE_END:
        sys.exit(f'the cave needs {len(cave)} bytes, {CAVE_END - CAVE} are free')
    for label, reg in ADRPS:
        at = symbols[label]
        struct.pack_into('<I', cave, at, adrp(reg, CAVE + at, FRAME_RATIO))
    tail = symbols['cloth_call_tail']
    struct.pack_into('<I', cave, tail, branch(CAVE + tail, CLOTH_UPDATE, False))

    writes = [(SITES[name][0], value, what) for name, value, what in WORDS]
    for name, label, link in HOOKS:
        at, target = SITES[name][0], CAVE + symbols[label]
        writes.append((at, branch(at, target, link), f'bl {target:#x} ({name})'))
    writes.sort()
    cave_lines = [(CAVE + k, cave[k:k + 16]) for k in range(0, len(cave), 16)]

    taken = resolution_writes(mod_dir)
    ranges = [(at, 4) for at, _, _ in writes] + [(at, len(chunk)) for at, chunk in cave_lines]
    for at, size in ranges:
        for k in range(size):
            if at + k in taken:
                sys.exit(f'{at + k:#x} is also written by the Render Resolution variant {taken[at + k]}')

    lines = [f'@nsobid-{BUILD_ID}', '',
             f'# The Legend of Zelda Tears of the Kingdom [0100F2C0115B6000] {VERSION} - dynamic frame rate', '',
             '@flag offset_shift 0x100', '', '@enabled']
    for at, value, what in writes:
        lines.append(f'{at:08X} {struct.pack("<I", value).hex().upper()} // {what}')
    lines.append(f'// code cave {CAVE:#x}..{CAVE + len(cave):#x}')
    for at, chunk in cave_lines:
        lines.append(f'{at:08X} {chunk.hex().upper()}')
    lines += ['@stop', '']
    out = mod_dir / 'files' / 'exefs' / f'dynamic_fps_{VERSION}.pchtxt'
    out.write_text('\n'.join(lines))
    print(f'{out}: {len(writes)} site words, cave {len(cave)} bytes; no overlap with {len(taken)} '
          'Render Resolution bytes')


main()
