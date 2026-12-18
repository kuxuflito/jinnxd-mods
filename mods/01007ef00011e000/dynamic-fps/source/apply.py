"""apply.py TEXT PCHTXT OUT: writes TEXT (padded to its page) with a pchtxt's module-offset patches applied."""
import sys, re
t = bytearray(open(sys.argv[1], 'rb').read()); t += bytes(-len(t) % 0x1000)
on = False
for line in open(sys.argv[2]):
    line = line.split('//')[0].strip()
    if line == '@enabled': on = True; continue
    if line == '@stop': on = False; continue
    m = re.fullmatch(r'([0-9A-Fa-f]{8}) ([0-9A-Fa-f]+)', line)
    if on and m:
        a = int(m.group(1), 16); b = bytes.fromhex(m.group(2)); t[a:a + len(b)] = b
open(sys.argv[3], 'wb').write(t)
