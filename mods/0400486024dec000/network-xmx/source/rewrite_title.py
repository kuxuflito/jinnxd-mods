#!/usr/bin/env python3
"""Rewrites the dumped translation of a title-screen network stage so that its matrix
multiply-adds run in batches on cooperative matrices (hmma.glsl).

usage: rewrite_title.py TRANSLATION.spv OUT.comp

The translation calls the translator's HMMA.16816.F16 helper once per guest instruction. The calls
form chains, each call adding to the sum of the one before (one layer's output, 8 columns wide,
over the 16-row slices of its inputs). This rewrite removes the calls and, where the stage first
reads a sum, runs every chain started since the last such read: the operands each call read go
into workgroup memory once (the weights once per stage, and A not at all where it is proven to
be rows of the stage's activations, see Plan), two chains that read the same A at every step share one 16-column
matrix multiply-add per step, and the sums stay in registers to the chain's end. The rest of the
stage stays as spirv-cross writes it. Results can differ in the last place, likely because the
device sums each 16-column step at once and rounds to half once, where the translation sums in
order and rounds after each 8 columns.

The first line of OUT.comp lists the translation's float controls, which build.py puts back into
the compiled module. spirv-cross and spirv-dis must be on PATH.
"""
import pathlib
import math
import re
import subprocess
import sys

import lanes

SOURCE = pathlib.Path(__file__).resolve().parent
FLOAT_CONTROLS = ('RoundingModeRTE', 'RoundingModeRTZ', 'DenormPreserve', 'DenormFlushToZero',
                  'SignedZeroInfNanPreserve')
CONTROLS_PREFIX = '// float controls: '
EXTENSIONS = ('#extension GL_KHR_cooperative_matrix : require\n'
              '#extension GL_KHR_memory_scope_semantics : require\n'
              '#extension GL_KHR_shader_subgroup_ballot : require')
HELPER = re.compile(r'^(_\d+) (_\d+)\(' + ', '.join([r'int _\d+'] * 8) + r'\)$')
SHARED = re.compile(r'shared (\w+) (_\d+)(?:\[(\d+)\])?;')
WORD_BYTES = {'uint': 4, 'int': 4, 'float': 4}
# The translator gives each warp 6 words of 32 lanes: a0-a3, b0 and b1.
HELPER_WARP_WORDS = 192
HELPER_PRODUCTS = 64
# The workgroup memory the rewrite lets a stage use, the rewrite's own budget. jinnxd checks each
# module against the device's maxComputeSharedMemorySize when it loads it.
SHARED_BYTES = 49152
MATRIX_WORDS = 128
A, B, C0, C1 = range(4), (4, 5), 6, 7


def split_arguments(text):
    arguments, depth, current = [], 0, ''
    for character in text:
        depth += {'(': 1, ')': -1}.get(character, 0)
        if character == ',' and depth == 0:
            arguments.append(current.strip())
            current = ''
        else:
            current += character
    return arguments + [current.strip()]


class Call:
    def __init__(self, line, result, arguments):
        self.line, self.result, self.arguments = line, result, arguments

    def a(self):
        return tuple(self.arguments[i] for i in A)

    def continues(self):
        """The call whose sum this one adds to, by result name, or None."""
        match = re.fullmatch(r'(_\d+)\._m0', self.arguments[C0])
        if match and self.arguments[C1] == f'{match.group(1)}._m1':
            return match.group(1)
        return None


class Translation:
    """The spirv-cross GLSL of a dumped translation module and the place of its HMMA helper."""

    def __init__(self, module):
        self.module = module
        self.lines = subprocess.run(['spirv-cross', '--vulkan-semantics', module], check=True,
                                    capture_output=True, text=True).stdout.split('\n')
        self.start = next(i for i, line in enumerate(self.lines) if HELPER.match(line))
        self.result, self.helper = HELPER.match(self.lines[self.start]).groups()
        self.end = self.lines.index('}', self.start)
        body = '\n'.join(self.lines[self.start:self.end + 1])
        arrays = set(re.findall(r'\b(_\d+)\[', body))
        if len(arrays) != 1 or body.count('fma(') != HELPER_PRODUCTS:
            sys.exit('the helper does not have the expected shape')
        self.array = arrays.pop()
        self.shared_bytes = 0
        for i, line in enumerate(self.lines):
            match = SHARED.fullmatch(line)
            if match and match.group(2) == self.array:
                self.declaration = i
                self.warps = int(match.group(3)) // HELPER_WARP_WORDS
            elif match:
                self.shared_bytes += WORD_BYTES[match.group(1)] * int(match.group(3) or 1)
                if match.group(3) and match.group(1) == 'uint':
                    self.activations = match.group(2)
        call = re.compile(rf'\s*{self.result} (_\d+) = {self.helper}\((.*)\);$')
        self.calls = [Call(i, match.group(1), split_arguments(match.group(2)))
                      for i, line in enumerate(self.lines) if (match := call.match(line))]

    def controls_line(self):
        """The first line of a rewrite: the translation's float controls."""
        text = subprocess.run(['spirv-dis', self.module], check=True, capture_output=True,
                              text=True).stdout
        modes = []
        for line in text.split('\n'):
            words = line.split()
            if len(words) == 4 and words[0] == 'OpExecutionMode' and words[2] in FLOAT_CONTROLS:
                modes.append(f'{words[2]} {words[3]}')
        return CONTROLS_PREFIX + ', '.join(modes)


class Batch:
    """The chains whose sums the stage first reads at line `flush`, paired where two read the
    same A at every step."""

    def __init__(self, calls, flush):
        self.flush = flush
        by_result = {call.result: call for call in calls}
        following = {call.continues(): call for call in calls if call.continues() in by_result}
        chains = []
        for call in calls:
            if call.continues() in by_result:
                continue
            chain = [call]
            while chain[-1].result in following:
                chain.append(following[chain[-1].result])
            chains.append(chain)
        if sum(map(len, chains)) != len(calls):
            sys.exit(f'the calls before line {flush} do not form chains')
        self.pairs = []
        while chains:
            left = chains.pop(0)
            partner = next((chain for chain in chains if len(chain) == len(left)
                            and all(x.a() == y.a() for x, y in zip(left, chain))), None)
            if partner:
                chains.remove(partner)
            self.pairs.append((left, partner))


def batches(translation):
    """Groups the calls by the line where the stage first reads one of their sums other than
    through a later call's C, or where the block of the calls ends or a nested one starts; the
    batch runs just before that line. Within a batch no operand changes."""
    lines, calls = translation.lines, translation.calls
    at = {call.line: call for call in calls}
    found, pending = [], []
    for i in range(calls[0].line, len(lines)):
        line = lines[i].strip()
        names = {call.result for call in pending}
        read = line
        if i in at:
            continued = at[i].continues()
            read = ' '.join(at[i].arguments[:C0]) + ('' if continued in names else ' '.join(at[i].arguments[C0:]))
        reads = any(name in names for name in re.findall(r'\b(_\d+)\._m[01]\b', read))
        block = line == '{' or line.startswith(('}', 'if ', 'if(', 'else', 'for', 'while', 'do', 'switch'))
        if pending and (reads or block):
            found.append(Batch(pending, i))
            pending = []
        if i in at:
            pending.append(at[i])
            continue
        assigned = re.match(r'\s*(?:\w+ )?(_\d+)(?: (?:[-+*/%&|^]|<<|>>)?= |\+\+|--)', lines[i])
        if assigned and any(re.search(rf'\b{assigned.group(1)}\b', ' '.join(call.arguments))
                            for call in pending):
            sys.exit(f'line {i} changes an operand of a pending call')
    if pending:
        sys.exit('the stage does not read the last sums')
    return found


def warp_words(translation):
    words = (SHARED_BYTES - translation.shared_bytes) // 4 // translation.warps
    return words - words % MATRIX_WORDS


class Load:
    """An A operand that is a word of the stage's activations: the expression of the word's
    index, the line that loads it into `word` and the line that gives it to `operand` as a
    float."""

    def __init__(self, index, line, word, operand, operand_line):
        self.index, self.line, self.word = index, line, word
        self.operand, self.operand_line = operand, operand_line


def activation_words(translation):
    """The A operands read straight from the stage's other workgroup array, as Loads by operand
    text."""
    definitions = {}
    for number, line in enumerate(translation.lines):
        match = re.match(r'\s*\w+ (_\d+) = (.*);$', line)
        if match:
            definitions[match.group(1)] = (match.group(2), number)
    words = {}
    for call in translation.calls:
        for operand in call.a():
            value = re.fullmatch(r'floatBitsToInt\((_\d+)\)', operand)
            definition = definitions.get(value.group(1)) if value else None
            if not definition:
                continue
            # The operand's float is the loaded word, or a variable that holds it.
            loaded = re.fullmatch(r'uintBitsToFloat\((.*)\)', definition[0])
            source, word = None, None
            if loaded and re.fullmatch(r'_\d+', loaded.group(1)):
                word = loaded.group(1)
                source = definitions.get(word)
            elif loaded:
                source = (loaded.group(1), definition[1])
            match = re.fullmatch(rf'{translation.activations}\[(.*)\]', source[0]) if source else None
            if match:
                words[operand] = Load(match.group(1), source[1], word, value.group(1), definition[1])
    return words


# Cooperative matrix loads need rows that start on 16 bytes.
ROW_ALIGNMENT_BYTES = 16


def row_stride(evaluator, words, a):
    """The distance in words between the rows of A, when its four operands are proven to read a
    16x16 matrix of the activations whose rows lie that far apart and start on 16 bytes, as the
    guest's LDSM reads it: lane 4g + t reads the words at row g and g + 8, columns t and t + 4.
    None otherwise."""
    addresses = []
    for operand in a:
        load = words.get(operand)
        tree = lanes.parse(load.index) if load else None
        # The word is a byte address shifted right by 2.
        if not tree or tree[0] != 'binary' or tree[1] != '>>' or tree[3] != ('int', 2):
            return None
        address = evaluator.evaluate(tree[2], load.line)
        if address is None or not address.integer:
            return None
        addresses.append(address)
    if any(address.unknowns != addresses[0].unknowns for address in addresses):
        return None
    first = addresses[0].lanes[0]
    alignment = math.gcd(addresses[0].shared_alignment(), first)
    stride = addresses[0].lanes[4] - first
    if alignment % ROW_ALIGNMENT_BYTES or stride <= 0 or stride % ROW_ALIGNMENT_BYTES:
        return None
    stride //= 4
    for k, address in enumerate(addresses):
        for lane, byte in enumerate(address.lanes):
            g, t = lane >> 2, lane & 3
            expected = (g + 8 * (k & 1)) * stride + 4 * (k >> 1) + t
            if (byte - first) != 4 * expected:
                return None
    return stride


def reads_in_place(translation, evaluator, words, a, flush):
    """Whether A can be read from the activations where the batch runs instead of where the
    stage loads it: the loads and the batch are in the same block, and nothing between stores to
    the activations, waits at a barrier or changes the operand, the loaded word or a variable the
    load's address reads."""
    store = re.compile(rf'\s*{translation.activations}\[.*\] = |.*\batomic\w*\({translation.activations}\[')
    first = min(words[operand].line for operand in a)
    if any(store.match(line) or 'barrier()' in line for line in translation.lines[first + 1:flush]):
        return False
    for operand in a:
        load = words[operand]
        if not evaluator.blocks[load.line] == evaluator.blocks[load.operand_line] == evaluator.blocks[flush]:
            return False
        since = {name: load.line for name in re.findall(r'\b_\d+\b', load.index)}
        since[load.operand] = load.operand_line
        if load.word:
            since[load.word] = load.line
        for name, start in since.items():
            if any(start < number < flush for number in evaluator.assigned_lines(name)):
                return False
    return True


def weights_of(left, right, s):
    lb = [left[s].arguments[i] for i in B]
    rb = [right[s].arguments[i] for i in B] if right else ['0', '0']
    return (lb[0], rb[0], lb[1], rb[1])


class Plan:
    """Where each batch finds its operands in the warp's workgroup memory.

    The weights (B) a stage loads once into registers go into workgroup memory once, at the
    first batch that uses them, in slots kept for the whole stage; a later batch stores them
    again only where that first store has not run whenever it runs. Each A proven to be rows of
    the activations is read where it is. Other operands are stored per batch after the sums."""

    def __init__(self, translation, found):
        self.translation = translation
        self.batches = found
        self.budget = warp_words(translation)
        evaluator = lanes.Evaluator(translation.lines)
        words = activation_words(translation)
        self.strides = {}
        for batch in found:
            for left, _ in batch.pairs:
                for call in left:
                    a = call.a()
                    if (a, batch.flush) in self.strides:
                        continue
                    stride = row_stride(evaluator, words, a)
                    if stride and reads_in_place(translation, evaluator, words, a, batch.flush):
                        self.strides[(a, batch.flush)] = (stride, words[a[0]].index)
        largest = max(len(batch.pairs) for batch in found)
        room = (self.budget - (largest + 2) * MATRIX_WORDS) // MATRIX_WORDS
        held = []
        for batch in found:
            for left, right in batch.pairs:
                for s in range(len(left)):
                    weights = weights_of(left, right, s)
                    if weights not in held and len(held) < room and all(
                            weights_held(evaluator, operand) for operand in weights):
                        held.append(weights)
        self.slots = {weights: i * MATRIX_WORDS for i, weights in enumerate(held)}
        self.sums_start = len(held) * MATRIX_WORDS
        stored = {}
        self.stores = []
        for batch in found:
            mine = []
            for left, right in batch.pairs:
                for s in range(len(left)):
                    weights = weights_of(left, right, s)
                    if weights not in self.slots or weights in mine:
                        continue
                    if not any(evaluator.runs_before(at, batch.flush)
                               for at in stored.get(weights, ())):
                        mine.append(weights)
                        stored.setdefault(weights, []).append(batch.flush)
            self.stores.append(mine)


def weights_held(evaluator, operand):
    """Whether the operand is a variable assigned once, which the stage holds unchanged."""
    return operand == '0' or (re.fullmatch(r'_\d+', operand) is not None
                              and len(evaluator.assigned_lines(operand)) == 1
                              and operand in evaluator.assignments)


def emit(plan, number):
    """The GLSL that runs batch `number` of `plan`, and the words of workgroup memory it uses."""
    batch, budget = plan.batches[number], plan.budget
    indent = '        '
    inner = indent + '    '
    out = []
    finals = [chain[-1] for pair in batch.pairs for chain in pair if chain]
    out += [f'{indent}HMMA_RESULT {call.result};' for call in finals]
    out.append(f'{indent}{{')
    out.append(f'{inner}uint hmma_base = hmma_warp_base();')
    sums = [plan.sums_start + p * MATRIX_WORDS for p in range(len(batch.pairs))]
    work_start = plan.sums_start + len(batch.pairs) * MATRIX_WORDS
    if work_start + 2 * MATRIX_WORDS > budget:
        sys.exit('a batch has more chains than workgroup memory holds')
    in_place = {}
    for left, _ in batch.pairs:
        for call in left:
            a = call.a()
            if (a, batch.flush) in plan.strides and a not in in_place:
                stride, word = plan.strides[(a, batch.flush)]
                in_place[a] = (len(in_place), stride)
                out.append(f'{inner}uint a{in_place[a][0]}_row = subgroupBroadcast({word}, 0u);')
    # Steps in order of pairs, then cut into chunks that fit after the sums.
    chunks, used = [], work_start
    steps = [(p, s) for p, (left, _) in enumerate(batch.pairs) for s in range(len(left))]
    while steps:
        slots, chunk, a_slots, b_slots = work_start, [], {}, {}
        for p, s in steps:
            left, right = batch.pairs[p]
            a, weights = left[s].a(), weights_of(left, right, s)
            new_a = a not in in_place and a not in a_slots
            new_b = weights not in plan.slots and weights not in b_slots
            need = MATRIX_WORDS * (new_a + new_b)
            if slots + need > budget:
                break
            if new_a:
                a_slots[a] = slots
                slots += MATRIX_WORDS
            if new_b:
                b_slots[weights] = slots
                slots += MATRIX_WORDS
            chunk.append((p, s, a, weights))
        if not chunk:
            sys.exit('a step does not fit in workgroup memory')
        steps = steps[len(chunk):]
        used = max(used, slots)
        chunks.append((chunk, a_slots, b_slots))

    out.append(f'{inner}hmma_sync();')
    for weights in plan.stores[number]:
        out.append(f'{inner}hmma_store(hmma_base + {plan.slots[weights]}u, {", ".join(weights)});')
    for p, (left, right) in enumerate(batch.pairs):
        out.append(f'{inner}HMMA_SUM sum{p}_top;')
        out.append(f'{inner}HMMA_SUM sum{p}_bottom;')
        rc = (right[0].arguments[C0], right[0].arguments[C1]) if right else ('0', '0')
        out.append(f'{inner}hmma_store(hmma_base + {sums[p]}u, {left[0].arguments[C0]}, '
                   f'{left[0].arguments[C1]}, {rc[0]}, {rc[1]});')
    for index, (chunk, a_slots, b_slots) in enumerate(chunks):
        if index:
            out.append(f'{inner}hmma_sync();')
        for a, slot in a_slots.items():
            out.append(f'{inner}hmma_store(hmma_base + {slot}u, {", ".join(a)});')
        for weights, slot in b_slots.items():
            out.append(f'{inner}hmma_store(hmma_base + {slot}u, {", ".join(weights)});')
        out.append(f'{inner}hmma_sync();')
        if index == 0:
            for p in range(len(batch.pairs)):
                out.append(f'{inner}hmma_load_sum(sum{p}_top, sum{p}_bottom, hmma_base + {sums[p]}u);')
        for p, s, a, weights in chunk:
            b = plan.slots.get(weights, b_slots.get(weights))
            if a in in_place:
                row, stride = in_place[a]
                out.append(f'{inner}hmma_step_rows(sum{p}_top, sum{p}_bottom, a{row}_row, {stride}u, '
                           f'hmma_base + {b}u);')
            else:
                out.append(f'{inner}hmma_step(sum{p}_top, sum{p}_bottom, hmma_base + {a_slots[a]}u, '
                           f'hmma_base + {b}u);')
    out.append(f'{inner}hmma_sync();')
    for p in range(len(batch.pairs)):
        out.append(f'{inner}hmma_store_sum(sum{p}_top, sum{p}_bottom, hmma_base + {sums[p]}u);')
    out.append(f'{inner}hmma_sync();')
    for p, (left, right) in enumerate(batch.pairs):
        out.append(f'{inner}{left[-1].result} = hmma_result(hmma_base + {sums[p]}u, false);')
        if right:
            out.append(f'{inner}{right[-1].result} = hmma_result(hmma_base + {sums[p]}u, true);')
    out.append(f'{indent}}}')
    return out, used


def main():
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    translation = Translation(sys.argv[1])
    plan = Plan(translation, batches(translation))
    lines = list(translation.lines)
    for call in translation.calls:
        lines[call.line] = None
    lines[translation.declaration] = None
    words = 0
    # From the last batch back, so that the lines of the earlier ones keep their places.
    for number in reversed(range(len(plan.batches))):
        code, batch_words = emit(plan, number)
        words = max(words, batch_words)
        flush = plan.batches[number].flush
        lines[flush:flush] = code
    helper = (f'#define HMMA_WARPS {translation.warps}u\n#define HMMA_WARP_WORDS {words}u\n'
              f'#define HMMA_RESULT {translation.result}\n#define HMMA_ACTIVATIONS {translation.activations}\n' + (SOURCE / 'hmma.glsl').read_text())
    lines[translation.start:translation.end + 1] = [helper] + [None] * (translation.end - translation.start)
    out = [line for line in lines if line is not None]
    layout = next(i for i, line in enumerate(out) if line.startswith('layout(local_size_x'))
    out.insert(layout, EXTENSIONS)
    out.insert(0, translation.controls_line())
    pathlib.Path(sys.argv[2]).write_text('\n'.join(out))


if __name__ == '__main__':
    main()
