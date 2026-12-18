"""build.py TEXT OUT_PCHTXT [MAX_FPS]

Builds the dynamic frame rate patch for BotW 1.9.0 (main build id CD57B23FA4BBAD65...).
TEXT is the decompressed text segment of the 1.9.0 main NSO (loaded at 0). The hook sites are checked
against the original words before anything is written. The code cave is assembled with llvm-mc.
"""
import os, struct, subprocess, sys, tempfile

TEXT = open(sys.argv[1], 'rb').read()
OUT = sys.argv[2]
MAX_FPS = int(sys.argv[3]) if len(sys.argv) > 3 else 360

BUILD_ID = 'CD57B23FA4BBAD65803D9788C01821EE'
TEXT_END = 0x15a1c64
CAVE = 0x15a1c70          # padding after .text, inside its last page (mapped read-execute)
CAVE_END = 0x15a2000

# Game addresses (main module offsets; SavageWindRecomp tools/game_sites.py, 1.9.0 table, minus 0x7000000000)
VFR_INSTANCE = 0x1e93890  # ksys::VFR * (sead singleton instance)
PAUSE_STATE = 0x1e1611c   # u32: 0 playing, 2 pause menu or map, 4 quick menus
CONTROLLER_STEP = 0x1dad0e0  # float, 1.0: the controllers' hold counter step

# hook sites: offset -> (original word, replacement description)
SITES = {
    'vfr_changed_store': (0x151d474, 0xbd003261),  # str s1, [x19, #0x30]
    'vfr_ratio_store':   (0x151d490, 0xbd003e61),  # str s1, [x19, #0x3c]
    'vfr_hook':          (0x151d494, 0xb9407a68),  # ldr w8, [x19, #0x78]
    'present_interval':  (0x11267c0, 0xd63f0100),  # blr x8 (framework: set present interval, w1)
    'gui_speed':         (0x1280ee4, 0x1e210800),  # fmul s0, s0, s1 (interval x 0.5)
    'snd_floor':         (0x1551004, 0x1e2c1001),  # fmov s1, #0.5
    'arrow_gravity':     (0x5ee734, 0xbd410a81),   # ldr s1, [x20, #0x108]
    'solver_steps':      (0x156f930, 0x1e220822),  # fmul s2, s1, s2
    'demo_arrive':       (0xc711dc, 0x1e292100),   # fcmp s8, s9
    'glide_dec_181c':    (0xc866f0, 0x1e213800),   # fsub s0, s0, s1 (paraglider OverSpeedDec)
    'glide_add_181c':    (0xc86718, 0x1e212800),   # fadd s0, s0, s1
    'glide_dec_1824':    (0xc867b4, 0x1e213800),   # fsub s0, s0, s1
    'glide_add_1824':    (0xc867dc, 0x1e212800),   # fadd s0, s0, s1
    'rail_radius':       (0xc89d4c, 0xbd60f100),   # ldr s0, [x8, #0x20f0] (PlayerRailMove: point radius)
}

def word(a):
    return struct.unpack_from('<I', TEXT, a)[0]

for name, (a, w) in SITES.items():
    assert word(a) == w, f'{name} at {a:#x}: {word(a):#010x}, expected {w:#010x}'
assert len(TEXT) == TEXT_END

def adrp(reg, pc, target):
    imm = (target >> 12) - (pc >> 12)
    assert -(1 << 20) <= imm < (1 << 20)
    imm &= (1 << 21) - 1
    return 0x90000000 | ((imm & 3) << 29) | ((imm >> 2) << 5) | reg

def branch(pc, target, link):
    off = (target - pc) >> 2
    assert -(1 << 25) <= off < (1 << 25)
    return (0x94000000 if link else 0x14000000) | (off & 0x3ffffff)

def lo12(a):
    return a & 0xfff

# The cave. ADRP words are placed with .inst at fixed indexes and filled in after the first pass.
ASM = f'''
.text
// ksys::VFR::updateInterval, after the game set its ratio (x19 = VFR). Replaces `ldr w8, [x19, #0x78]`.
// +0x30: the low 32 bits of the system tick at the last update (the game's own use of the field is patched out)
// +0x3c: the interval ratio (the time step in console frames, 1 = 1/30 s); +0x40: the last update's ratio
// +0x34: the interval; +0x38: the last interval; +0x28: interval changed; +0x29: the interval is overridden
vfr_hook:
    mrs   x9, cntpct_el0
    ldr   w10, [x19, #0x30]
    str   w9, [x19, #0x30]
    ldr   s0, [x19, #0x40]
adrp_pause:
    .inst 0
    ldr   w11, [x11, #{lo12(PAUSE_STATE)}]
    cbnz  w11, ratio_done              // paused (it updates twice a frame): the ratio stays
    sub   w10, w9, w10
    ucvtf s1, w10
    ldr   s2, ticks_per_frame
    fdiv  s1, s1, s2                   // this frame in console frames
    fmov  s2, #1.5
    fmin  s1, s1, s2                   // a step is 1/20 s at most, as on the console
    fcmp  s0, #0.0
    b.gt  1f
    fmov  s0, s1                       // no usable last ratio: start from this frame
1:  fsub  s2, s1, s0
    fmov  s3, #0.125
    fmadd s0, s2, s3, s0               // ratio += (frame - ratio) / 8
    ldr   s2, least_ratio
    fmax  s0, s0, s2
ratio_done:
    ldrb  w12, [x19, #0x29]
    cbz   w12, 2f
    fmov  s2, #1.0
    fmin  s0, s0, s2                   // stage loading asks for single steps: at most one console frame
2:  str   s0, [x19, #0x3c]
adrp_controller:
    .inst 0
    str   s0, [x16, #{lo12(CONTROLLER_STEP)}]   // held buttons count console frames
    // the interval (2 at 30 fps): 1 above ~44 fps, back to 2 below ~34, 3 below ~23, back to 2 above ~27
    ldr   w13, [x19, #0x38]
    mov   w14, #2
    cmp   w13, #1
    b.ne  3f
    fmov  s2, #0.875
    fcmp  s0, s2
    b.gt  interval_done
    mov   w14, #1
    b     interval_done
3:  cmp   w13, #3
    b.ne  4f
    fmov  s2, #1.125
    fcmp  s0, s2
    b.lt  interval_done
    mov   w14, #3
    b     interval_done
4:  fmov  s2, #0.6875
    fcmp  s0, s2
    b.ge  5f
    mov   w14, #1
    b     interval_done
5:  fmov  s2, #1.3125
    fcmp  s0, s2
    b.le  interval_done
    mov   w14, #3
interval_done:
    str   w14, [x19, #0x34]
    cmp   w14, w13
    cset  w15, ne
    strb  w15, [x19, #0x28]
    ldr   w8, [x19, #0x78]
    ret

// the framework's present interval call: always one vsync per frame
present_interval:
    mov   w1, #1
    br    x8

// the GUI speed: the frame in console frames instead of interval x 0.5
gui_speed:
adrp_gui:
    .inst 0
    ldr   x16, [x16, #{lo12(VFR_INSTANCE)}]
    cbz   x16, 6f
    ldr   s0, [x16, #0x3c]
    ret
6:  fmul  s0, s0, s1
    ret

// the sound frame's floor (x19 = VFR): 0.5 x the frame in console frames instead of 0.5
snd_floor:
    ldr   s1, [x19, #0x3c]
    fmov  s16, #0.5
    fmul  s1, s1, s16
    ret

// an arrow's gravity, added once per update: scaled to the frame in console frames
arrow_gravity:
    ldr   s1, [x20, #0x108]
adrp_arrow:
    .inst 0
    ldr   x16, [x16, #{lo12(VFR_INSTANCE)}]
    cbz   x16, 7f
    ldr   s16, [x16, #0x3c]
    fmul  s1, s1, s16
7:  ret

// the solver's microsteps (s1 delta frame, s2 = 6): 6 / sqrt(delta) from 0.40625 to 1, 1 below it
solver_steps:
    fmov  s16, #1.0
    fcmp  s1, s16
    b.ge  8f
    fcmp  s1, #0.0
    b.le  8f
    fmov  s16, #0.40625
    fcmp  s1, s16
    b.lt  9f
    fsqrt s16, s1
    fdiv  s2, s2, s16
    ret
9:  fmov  s2, #1.0
    ret
8:  fmul  s2, s1, s2
    ret

// a player demo move's arrival (s8 distance left, s9 speed per console frame, s0 delta frame):
// one frame of walking at this frame's length
demo_arrive:
    fmov  s16, s9
    fcmp  s0, #0.0
    b.le  10f
    fmov  s17, #1.0
    fcmp  s0, s17
    b.ge  10f
    fmul  s16, s9, s0
10: fcmp  s8, s16
    ret

// the paraglider's over-speed slowing, once per update: scaled to the frame in console frames
glide_sub:
adrp_glide_sub:
    .inst 0
    ldr   x16, [x16, #{lo12(VFR_INSTANCE)}]
    fmov  s16, s1
    cbz   x16, 11f
    ldr   s16, [x16, #0x3c]
    fmul  s16, s1, s16
11: fsub  s0, s0, s16
    ret
glide_add:
adrp_glide_add:
    .inst 0
    ldr   x16, [x16, #{lo12(VFR_INSTANCE)}]
    fmov  s16, s1
    cbz   x16, 12f
    ldr   s16, [x16, #0x3c]
    fmul  s16, s1, s16
12: fadd  s0, s0, s16
    ret

// a player rail move's point radius (the delta frame, in metres): at least the console's 1 m
rail_radius:
    ldr   s0, [x8, #0x20f0]
    fmov  s16, #1.0
    fmax  s0, s0, s16
    ret

.p2align 2
ticks_per_frame:
    .float 640000.0                    // 19.2 MHz / 30
least_ratio:
    .float {30.0 / MAX_FPS!r}
'''

def assemble(src):
    with tempfile.TemporaryDirectory(dir=os.environ.get('TMPDIR')) as d:
        s, o, b = (os.path.join(d, n) for n in ('cave.s', 'cave.o', 'cave.bin'))
        open(s, 'w').write(src)
        subprocess.run(['llvm-mc', '-triple=aarch64', '-filetype=obj', s, '-o', o], check=True)
        subprocess.run(['llvm-objcopy', '-O', 'binary', '--only-section=.text', o, b], check=True)
        sym = subprocess.run(['llvm-nm', o], check=True, capture_output=True, text=True).stdout
        rel = subprocess.run(['llvm-objdump', '-r', o], check=True, capture_output=True, text=True).stdout
        assert 'R_AARCH64' not in rel, rel
        syms = {}
        for line in sym.splitlines():
            v, t, n = line.split()
            syms[n] = int(v, 16)
        return bytearray(open(b, 'rb').read()), syms

cave, syms = assemble(ASM)
assert CAVE + len(cave) <= CAVE_END, hex(len(cave))
for label, reg, target in (('adrp_pause', 11, PAUSE_STATE), ('adrp_controller', 16, CONTROLLER_STEP),
                           ('adrp_gui', 16, VFR_INSTANCE), ('adrp_arrow', 16, VFR_INSTANCE),
                           ('adrp_glide_sub', 16, VFR_INSTANCE), ('adrp_glide_add', 16, VFR_INSTANCE)):
    at = syms[label]
    assert struct.unpack_from('<I', cave, at)[0] == 0
    struct.pack_into('<I', cave, at, adrp(reg, CAVE + at, target))

NOP = 0xd503201f
hooks = [
    (SITES['vfr_changed_store'][0], NOP, 'nop (str s1, [x19, #0x30]: the field keeps the tick)'),
    (SITES['vfr_ratio_store'][0], NOP, 'nop (str s1, [x19, #0x3c]: the ratio is set by the hook)'),
]
for name, label, link in (('vfr_hook', 'vfr_hook', True), ('present_interval', 'present_interval', True),
                          ('gui_speed', 'gui_speed', True), ('snd_floor', 'snd_floor', True),
                          ('arrow_gravity', 'arrow_gravity', True), ('solver_steps', 'solver_steps', True),
                          ('demo_arrive', 'demo_arrive', True), ('glide_dec_181c', 'glide_sub', True),
                          ('glide_add_181c', 'glide_add', True), ('glide_dec_1824', 'glide_sub', True),
                          ('glide_add_1824', 'glide_add', True), ('rail_radius', 'rail_radius', True)):
    a = SITES[name][0]
    hooks.append((a, branch(a, CAVE + syms[label], link), f'bl {CAVE + syms[label]:#x} ({name})'))

lines = [f'@nsobid-{BUILD_ID}', '',
         f'# The Legend of Zelda Breath of the Wild [01007EF00011E000] 1.9.0 - dynamic frame rate (step floor {MAX_FPS} fps)',
         '', '@flag print_values', '@flag offset_shift 0x100', '', '@enabled']
for a, w, what in hooks:
    lines.append(f'{a:08X} {struct.pack("<I", w).hex().upper()} // {what}')
lines.append(f'// code cave {CAVE:#x}..{CAVE + len(cave):#x}')
for k in range(0, len(cave), 16):
    lines.append(f'{CAVE + k:08X} {cave[k:k + 16].hex().upper()}')
lines += ['@stop', '']
open(OUT, 'w').write('\n'.join(lines))
for n in sorted(syms, key=syms.get):
    print(f'{CAVE + syms[n]:#x} {n}')
print(f'cave {len(cave)} bytes, {len(hooks)} hook words')
