"""Evaluates integer expressions of a spirv-cross translation for the 32 lanes of a warp, to prove
at rewrite time how a value differs between lanes.

A value is a sum of unknowns that every lane of the warp shares, each times a constant, plus a
known integer per lane. Each unknown is known to be a multiple of its alignment. Lane-dependent
values come from gl_SubgroupInvocationID and from subgroupShuffle of a value whose lanes are known;
values read from buffers, from workgroup memory at an address all lanes share, or from the
workgroup's IDs are shared unknowns. Anything the evaluator cannot place in that form, such as a
lane-dependent value read from memory, a float, an unknown multiplied by a lane-dependent value or
a call outside the listed built-ins, has no value (None), and the caller keeps the code that does
not depend on it. Integer arithmetic is taken not to wrap, which holds for the workgroup memory
addresses the rewrite proves things about.

Variables are read where a line reads them. A variable assigned once has the value of its
expression where the assignment lies above the read in a block around it, and no value elsewhere. A variable assigned in several places (a loop counter, a running offset) is, at each
read, an unknown of its own plus a lane part that every assignment gives: two reads share the
unknown only when they lie in the same block with no assignment to the variable between them.
"""
import math
import re
import sys

# Expressions nest deeply in long stages.
sys.setrecursionlimit(100000)

LANES = 32
TOKEN = re.compile(r'\s*(?:(\d+\.\d*(?:e[-+]?\d+)?|\d+e[-+]?\d+)|(0x[0-9a-fA-F]+|\d+)(?:ul|u|l)?'
                   r'|([A-Za-z_]\w*)|(<<|>>|<=|>=|==|!=|&&|\|\||[-+*/%&|^~!<>?:()\[\],.]))')
BINARY = {'||': 1, '&&': 2, '|': 3, '^': 4, '&': 5, '==': 6, '!=': 6, '<': 7, '>': 7, '<=': 7,
          '>=': 7, '<<': 8, '>>': 8, '+': 9, '-': 9, '*': 10, '/': 10, '%': 10}
INTEGER_TYPES = ('int', 'uint', 'bool', 'int64_t', 'uint64_t', 'ivec2', 'ivec3', 'ivec4',
                 'uvec2', 'uvec3', 'uvec4')
# Built-in variables whose value every lane of the warp shares.
SHARED_BUILTINS = ('gl_WorkGroupID', 'gl_NumWorkGroups', 'gl_SubgroupID', 'gl_NumSubgroups',
                   'gl_SubgroupSize', 'gl_WorkGroupSize')
# Subgroup operations whose result every lane shares, whatever their operand: reductions and
# votes over the whole warp.
SHARED_RESULTS = ('subgroupBallot', 'subgroupBroadcastFirst', 'subgroupAll', 'subgroupAny',
                  'subgroupAllEqual', 'subgroupAdd', 'subgroupMul', 'subgroupMin', 'subgroupMax',
                  'subgroupAnd', 'subgroupOr', 'subgroupXor')
# Built-in functions without side effects whose result all lanes share when their operands are
# shared. Anything else (atomics, scans, subgroupElect, image and texture reads, the translation's
# own functions) has no value.
PURE = ('abs', 'min', 'max', 'clamp', 'trunc', 'floor', 'ceil', 'round', 'roundEven', 'fract',
        'sign', 'isnan', 'isinf', 'fma', 'sqrt', 'inversesqrt', 'exp', 'exp2', 'log', 'log2', 'pow',
        'mix', 'step', 'dot', 'length', 'any', 'all', 'not', 'bitfieldExtract', 'bitfieldInsert',
        'bitfieldReverse', 'bitCount', 'findLSB', 'findMSB', 'packHalf2x16', 'unpackHalf2x16',
        'packUnorm4x8', 'unpackUnorm4x8', 'float', 'vec2', 'vec3', 'vec4', 'bvec2', 'bvec3',
        'bvec4') + INTEGER_TYPES
# Integer conversions: a bit cast for an integer operand.
INTEGER_CASTS = ('int', 'uint')
FLOAT_BITS_TO_INTEGER = ('floatBitsToInt', 'floatBitsToUint')
INTEGER_BITS_TO_FLOAT = ('intBitsToFloat', 'uintBitsToFloat')
# Built-ins that write some of their operands: the positions of those operands.
OUT_PARAMETERS = {'umulExtended': (2, 3), 'imulExtended': (2, 3), 'uaddCarry': (2,),
                  'usubBorrow': (2,), 'frexp': (1,), 'modf': (1,)}
ASSIGNMENT_OPERATORS = ('<<=', '>>=', '+=', '-=', '*=', '/=', '%=', '&=', '|=', '^=', '=')


class Value:
    """`unknowns` maps each shared unknown, by name, to its factor and alignment; `lanes` holds
    the known part of each lane. `integer` tells an integer from a float or a value of unknown
    type, whose bits the lanes hold only through bit casts."""

    def __init__(self, unknowns, lanes, integer=True):
        self.unknowns = {name: (factor, alignment) for name, (factor, alignment) in unknowns.items()
                         if factor}
        self.lanes = tuple(lanes)
        self.integer = integer

    @staticmethod
    def constant(number):
        return Value({}, [number] * LANES)

    def known(self):
        return not self.unknowns

    def shared(self):
        return len(set(self.lanes)) == 1

    def shared_alignment(self):
        """What the shared part (the unknowns) is always a multiple of; 0 for no shared part."""
        alignment = 0
        for factor, unit in self.unknowns.values():
            alignment = math.gcd(alignment, factor * unit)
        return alignment

    def scaled(self, factor):
        return Value({name: (f * factor, unit) for name, (f, unit) in self.unknowns.items()},
                     [x * factor for x in self.lanes], self.integer)


def tokenize(text):
    tokens, position = [], 0
    text = text.rstrip()
    while position < len(text):
        match = TOKEN.match(text, position)
        if not match:
            raise SyntaxError(text[position:])
        position = match.end()
        floating, integer, name, operator = match.groups()
        if floating:
            tokens.append(('float', floating))
        elif integer:
            tokens.append(('int', int(integer, 0)))
        elif name:
            tokens.append(('name', name))
        else:
            tokens.append(('op', operator))
    return tokens


class Parser:
    """Turns an expression into nested tuples: ('int', n), ('float', text), ('name', n),
    ('call', name, arguments), ('member', base, field), ('index', base, index),
    ('unary', op, operand), ('binary', op, left, right), ('select', condition, true, false)."""

    def __init__(self, text):
        self.tokens = tokenize(text)
        self.position = 0

    def peek(self):
        return self.tokens[self.position] if self.position < len(self.tokens) else (None, None)

    def take(self, operator=None):
        token = self.peek()
        if operator is not None and token != ('op', operator):
            raise SyntaxError(f'expected {operator}')
        self.position += 1
        return token

    def parse(self):
        tree = self.expression()
        if self.position != len(self.tokens):
            raise SyntaxError('trailing tokens')
        return tree

    def expression(self):
        condition = self.binary(1)
        if self.peek() == ('op', '?'):
            self.take()
            true = self.expression()
            self.take(':')
            return ('select', condition, true, self.expression())
        return condition

    def binary(self, level):
        left = self.unary()
        while True:
            kind, operator = self.peek()
            if kind != 'op' or BINARY.get(operator, 0) < level:
                return left
            self.take()
            left = ('binary', operator, left, self.binary(BINARY[operator] + 1))

    def unary(self):
        kind, operator = self.peek()
        if kind == 'op' and operator in '-~!':
            self.take()
            return ('unary', operator, self.unary())
        return self.postfix()

    def postfix(self):
        kind, token = self.take()
        if kind == 'op' and token == '(':
            tree = self.expression()
            self.take(')')
        elif kind in ('int', 'float'):
            tree = (kind, token)
        elif kind == 'name' and self.peek() == ('op', '('):
            self.take()
            arguments = []
            while self.peek() != ('op', ')'):
                arguments.append(self.expression())
                if self.peek() == ('op', ','):
                    self.take()
            self.take(')')
            tree = ('call', token, arguments)
        elif kind == 'name':
            tree = ('name', token)
        else:
            raise SyntaxError(f'unexpected {token}')
        while self.peek() in (('op', '.'), ('op', '[')):
            if self.take()[1] == '.':
                tree = ('member', tree, self.take()[1])
            else:
                tree = ('index', tree, self.expression())
                self.take(']')
        return tree


def parse(text):
    try:
        return Parser(text).parse()
    except (SyntaxError, IndexError):
        return None


def enclosing_blocks(lines):
    """For each line, the blocks around it from the outermost in: (header, line of the brace).
    A line that starts with a closing brace, such as `} while (true);`, closes its block."""
    stack, found = [], []
    for number, line in enumerate(lines):
        text = line.strip()
        found.append(tuple(stack))
        if text == '{':
            stack.append((lines[number - 1].strip(), number))
        elif text.startswith('}'):
            stack.pop()
    return found


def split_assignment(text):
    """The target, operator and source of an assignment statement, or None, None and the text."""
    depth = 0
    for i, character in enumerate(text):
        depth += {'(': 1, '[': 1, ')': -1, ']': -1}.get(character, 0)
        if depth or character != ' ':
            continue
        for operator in ASSIGNMENT_OPERATORS:
            if text.startswith(f' {operator} ', i):
                return text[:i], operator, text[i + len(operator) + 2:]
    return None, None, text


def calls(tree):
    """The calls in `tree`, outermost first."""
    if not isinstance(tree, tuple):
        return []
    found = [tree] if tree[0] == 'call' else []
    for part in tree[1:]:
        for item in part if isinstance(part, list) else [part]:
            found += calls(item)
    return found


def base_name(tree):
    while tree[0] in ('member', 'index'):
        tree = tree[1]
    return tree[1] if tree[0] == 'name' else None


def indexes(tree):
    """The index expressions of a member or element access."""
    found = []
    while tree[0] in ('member', 'index'):
        if tree[0] == 'index':
            found.append(tree[2])
        tree = tree[1]
    return found


class Evaluator:
    """Values of the integer expressions of one translation's lines."""

    def __init__(self, lines):
        self.lines = lines
        self.blocks = enclosing_blocks(lines)
        self.types = {}
        self.type_names = set()
        # Whole assignments by variable: (line, expression tree).
        self.assignments = {}
        # Writes to a part of a variable, or as an out operand, by variable: (line, trees that
        # must be shared), or (line, None) for a write the evaluator cannot follow.
        self.writes = {}
        self.shared_names = set()
        # The out and inout parameters of the translation's own functions, by name.
        self.functions = {}
        function = re.compile(r'\w+ (_\d+)\((.*)\)')
        for line in lines:
            if (match := function.fullmatch(line)):
                parameters = [p.strip() for p in match.group(2).split(',') if p.strip()]
                self.functions[match.group(1)] = tuple(
                    i for i, p in enumerate(parameters) if p.startswith(('out ', 'inout ')))
        self.scan()
        self.values = {}
        self.alignments = {}
        self.lane_parts = {}
        self.pending = set()
        self.reads = 0

    def scan(self):
        declaration = re.compile(r'\s*(?:precise )?(\w+) (_\d+)(?:\[\d+\])?(?: = .*)?;$')
        type_name = re.compile(r'(?:layout\(.*\) )?(?:readonly |writeonly )*(?:struct|buffer) (\w+)(?:;)?')
        # Workgroup arrays and uniform blocks: an element every lane reads at the same index is
        # shared.
        shared_name = re.compile(r'shared \w+ (_\d+)(?:\[\d+\])?;|\} (_\d+);')
        for number, line in enumerate(self.lines):
            text = line.strip()
            if (match := type_name.fullmatch(text)):
                self.type_names.add(match.group(1))
                continue
            if (match := shared_name.fullmatch(text)):
                self.shared_names.add(match.group(1) or match.group(2))
                continue
            if (match := declaration.fullmatch(line)) and match.group(1) not in ('return',):
                self.types[match.group(2)] = match.group(1)
            self.scan_statement(number, text)

    def scan_statement(self, number, text):
        if not text.endswith(';') or text.startswith(('return', 'break', 'continue')):
            return
        text = re.sub(r'^(?:precise )?\w+ (?=_\d+ = )', '', text[:-1])
        step = re.fullmatch(r'(_\d+)(\+\+|--)', text) or re.fullmatch(r'(\+\+|--)(_\d+)', text)
        if step:
            name = step.group(1) if step.group(1).startswith('_') else step.group(2)
            operator = '+' if '++' in text else '-'
            self.assign(number, name, ('binary', operator, ('name', name), ('int', 1)))
            return
        target, operator, source = split_assignment(text)
        source_tree = parse(source)
        self.scan_calls(number, source_tree)
        if target is None:
            return
        target_tree = parse(target)
        if target_tree is None or source_tree is None:
            name = re.match(r'(_\d+)', target)
            if name:
                self.writes.setdefault(name.group(1), []).append((number, None))
            return
        if operator != '=':
            source_tree = ('binary', operator[:-1], target_tree, source_tree)
        if target_tree[0] == 'name':
            self.assign(number, target_tree[1], source_tree)
        elif (name := base_name(target_tree)):
            self.writes.setdefault(name, []).append((number, [source_tree] + indexes(target_tree)))

    def scan_calls(self, number, tree):
        """Records what calls in `tree` write: the out operands of built-ins and of the
        translation's own functions (which the evaluator does not follow), and every operand of a
        function it has no definition of."""
        for call in calls(tree):
            name, arguments = call[1], call[2]
            if name in OUT_PARAMETERS:
                ins = [argument for i, argument in enumerate(arguments)
                       if i not in OUT_PARAMETERS[name]]
                for i in OUT_PARAMETERS[name]:
                    if i < len(arguments) and (base := base_name(arguments[i])):
                        self.writes.setdefault(base, []).append(
                            (number, ins + indexes(arguments[i])))
            elif re.fullmatch(r'_\d+', name) and name not in self.type_names:
                outs = self.functions.get(name, range(len(arguments)))
                for i in outs:
                    if i < len(arguments) and (base := base_name(arguments[i])):
                        self.writes.setdefault(base, []).append((number, None))

    def assign(self, number, name, tree):
        self.assignments.setdefault(name, []).append((number, tree))

    def assigned_lines(self, name):
        """The lines that assign or write any part of `name`."""
        return ([number for number, _ in self.assignments.get(name, ())]
                + [number for number, _ in self.writes.get(name, ())])

    def set_once(self, name):
        """Whether `name` is a flag that starts false and is only ever set to true, as the
        translation keeps whether the stage has stopped: once a block guarded by its being false
        runs, every earlier block guarded the same way on the way there has run."""
        assigned = [tree for _, tree in self.assignments.get(name, ())]
        return (bool(assigned) and not self.writes.get(name)
                and assigned[0] == ('name', 'false')
                and all(tree == ('name', 'true') for tree in assigned[1:]))

    def runs_before(self, start, end):
        """Whether code at line `start` has run whenever line `end`, below it, is reached: the
        blocks around `start` that do not hold `end` are each guarded by a set-once flag being
        false, and `end` lies in a block with the same guard."""
        outer, inner = self.blocks[start], self.blocks[end]
        shared = 0
        while shared < min(len(outer), len(inner)) and outer[shared] == inner[shared]:
            shared += 1
        guards = {header for header, _ in inner[shared:]}
        for header, _ in outer[shared:]:
            flag = re.fullmatch(r'if \(!(_\d+)\)', header)
            if not flag or not self.set_once(flag.group(1)) or header not in guards:
                return False
        return True

    def integer_type(self, name):
        return self.types.get(name) in INTEGER_TYPES

    def variable(self, name, line):
        """The value of `name` where line `line` reads it."""
        assigned = self.assignments.get(name, ())
        written = self.writes.get(name, ())
        if assigned and written or not (assigned or written):
            return None
        if len(assigned) == 1:
            # The assignment holds where it has run whenever the read is reached (runs_before).
            # A read above it in a loop sees the previous iteration's value.
            number = assigned[0][0]
            if not written and number < line and self.runs_before(number, line):
                return self.assigned_once(name)
            return None
        alignment = self.alignment(name)
        if alignment is None:
            return None
        previous = max((number for number in self.assigned_lines(name) if number < line),
                       default=-1)
        key = f'{name}@{previous}@{self.blocks[line][-1:]}'
        lanes = self.lane_parts[name]
        return Value({key: (1, alignment)}, lanes, self.integer_type(name))

    def assigned_once(self, name):
        if name in self.values:
            return self.values[name]
        if name in self.pending:
            return None
        self.pending.add(name)
        number, tree = self.assignments[name][0]
        value = self.evaluate(tree, number)
        if value is not None:
            value = Value(value.unknowns, value.lanes, self.integer_type(name))
        self.pending.discard(name)
        self.values[name] = value
        return value

    def alignment(self, name):
        """For a variable assigned in several places, or written in parts: what its shared part is
        a multiple of (0 when it has none), with its lane part in `lane_parts`; None when the
        assignments disagree on the lane part or have no value."""
        if name in self.alignments:
            return self.alignments[name]
        if name in self.pending:
            return None
        self.pending.add(name)
        alignment, lanes = self.settle(name)
        self.pending.discard(name)
        self.alignments[name] = alignment
        self.lane_parts[name] = lanes
        return alignment

    def settle(self, name):
        written = self.writes.get(name, ())
        if written:
            # Written in parts: a shared unknown when everything written into it is shared.
            for number, parts in written:
                if parts is None:
                    return None, None
                for part in parts:
                    value = self.evaluate(part, number)
                    if value is None or not value.shared():
                        return None, None
            return 1, (0,) * LANES
        # Tries the variable as a shared unknown of alignment `guess` plus the lane part `lanes`
        # until every assignment gives them back. A read of the variable while its assignments
        # are evaluated takes the guess.
        trees = self.assignments[name]
        lanes, guess = (0,) * LANES, 0
        for _ in range(8):
            # What is worked out against a guess is forgotten afterwards.
            saved = (dict(self.values), dict(self.alignments), dict(self.lane_parts), self.pending)
            self.lane_parts[name] = lanes
            self.alignments[name] = guess
            self.pending = {name}
            results = [self.evaluate(tree, number) for number, tree in trees]
            self.values, self.alignments, self.lane_parts, self.pending = saved
            if None in results or not all(result.integer for result in results):
                return None, None
            parts = {tuple(x - result.lanes[0] for x in result.lanes) for result in results}
            if len(parts) != 1:
                return None, None
            found = parts.pop()
            alignment = 0
            for result in results:
                alignment = math.gcd(alignment, result.shared_alignment(),
                                     result.lanes[0] - found[0])
            if found == lanes and alignment == guess:
                return alignment, lanes
            lanes, guess = found, alignment if found == lanes else 0
        return None, None

    def evaluate(self, tree, line):
        if tree is None:
            return None
        kind = tree[0]
        if kind == 'int':
            return Value.constant(tree[1])
        if kind == 'float':
            return self.unknown(tree, False)
        if kind == 'name':
            if tree[1] == 'gl_SubgroupInvocationID':
                return Value({}, range(LANES))
            if tree[1] in SHARED_BUILTINS:
                return self.unknown(tree)
            if tree[1] in ('true', 'false'):
                return Value.constant(int(tree[1] == 'true'))
            if tree[1] in self.pending and tree[1] in self.alignments:
                # A read of the variable whose assignments are being settled.
                return Value({tree[1]: (1, self.alignments[tree[1]])},
                             self.lane_parts[tree[1]], self.integer_type(tree[1]))
            return self.variable(tree[1], line)
        if kind in ('member', 'index'):
            base = tree
            while base[0] in ('member', 'index'):
                base = base[1]
            parts = indexes(tree)
            if base[0] != 'name' or base[1] not in SHARED_BUILTINS + tuple(self.shared_names):
                # A local variable or a pointer: its value must be shared too.
                parts.append(base)
            return self.shared_or_none(tree, line, parts)
        if kind == 'call':
            return self.call(tree, line)
        if kind == 'unary':
            operand = self.evaluate(tree[2], line)
            if operand is None:
                return None
            if tree[1] == '-' and operand.integer:
                return operand.scaled(-1)
            operation = {'-': lambda x: -x, '~': lambda x: ~x, '!': lambda x: int(not x)}[tree[1]]
            return self.lane_by_lane(tree, [operand], operation)
        if kind == 'binary':
            return self.binary(tree, line)
        if kind == 'select':
            parts = [self.evaluate(part, line) for part in tree[1:]]
            if None in parts:
                return None
            condition, true, false = parts
            if not condition.known() or not (true.known() and false.known()):
                return self.shared_or_none(tree, line, [], parts)
            lanes = [(true if condition.lanes[lane] else false).lanes[lane] for lane in range(LANES)]
            return Value({}, lanes, true.integer and false.integer)
        return None

    def unknown(self, tree, integer=True):
        # Each read is its own unknown: the same text read twice may read different values.
        self.reads += 1
        return Value({f'{self.reads}:{tree!r}': (1, 1)}, [0] * LANES, integer)

    def shared_or_none(self, tree, line, parts, values=None):
        """A new shared unknown for `tree` when every part is shared by all lanes."""
        values = values or [self.evaluate(part, line) for part in parts]
        if all(value is not None and value.shared() for value in values):
            return self.unknown(tree, False)
        return None

    def call(self, tree, line):
        name, arguments = tree[1], tree[2]
        if name in SHARED_RESULTS:
            return self.unknown(tree)
        values = [self.evaluate(argument, line) for argument in arguments]
        if None in values:
            return None
        if len(values) == 1:
            value = values[0]
            if name in INTEGER_CASTS and value.integer:
                if not value.known():
                    return value
                if name == 'uint':
                    return Value({}, [x & 0xFFFFFFFF for x in value.lanes])
                return Value({}, [x - (1 << 32) if x & 0x80000000 else x for x in
                                  (y & 0xFFFFFFFF for y in value.lanes)])
            if name in FLOAT_BITS_TO_INTEGER:
                return Value(value.unknowns, value.lanes, True)
            if name in INTEGER_BITS_TO_FLOAT:
                return Value(value.unknowns, value.lanes, False)
        if name in ('subgroupShuffle', 'subgroupBroadcast'):
            source, index = values
            if not index.known() or not index.integer or any(not 0 <= i < LANES for i in index.lanes):
                return None
            return Value(source.unknowns, [source.lanes[i] for i in index.lanes], source.integer)
        if name in PURE or name in self.type_names:
            if name == 'abs' and values[0].known() and values[0].integer:
                return Value({}, [abs(x) for x in values[0].lanes])
            if all(value.shared() for value in values):
                return self.unknown(tree, name in INTEGER_TYPES)
        return None

    def binary(self, tree, line):
        operator = tree[1]
        left, right = self.evaluate(tree[2], line), self.evaluate(tree[3], line)
        if left is None or right is None:
            return None
        if not (left.integer and right.integer):
            return self.shared_or_none(tree, line, [], [left, right])
        if operator in '+-':
            sign = 1 if operator == '+' else -1
            unknowns = dict(left.unknowns)
            for name, (factor, unit) in right.unknowns.items():
                unknowns[name] = (unknowns.get(name, (0, unit))[0] + sign * factor, unit)
            return Value(unknowns, [x + sign * y for x, y in zip(left.lanes, right.lanes)])
        constant = lambda value: value.known() and value.shared()
        if operator == '*' and (constant(left) or constant(right)):
            factor, other = (left.lanes[0], right) if constant(left) else (right.lanes[0], left)
            return other.scaled(factor)
        if operator == '<<' and constant(right) and not left.known():
            return left.scaled(1 << right.lanes[0])
        operations = {
            '*': lambda x, y: x * y, '&': lambda x, y: x & y, '|': lambda x, y: x | y,
            '^': lambda x, y: x ^ y, '<<': lambda x, y: x << y, '>>': lambda x, y: x >> y,
            '<': lambda x, y: int(x < y), '>': lambda x, y: int(x > y),
            '<=': lambda x, y: int(x <= y), '>=': lambda x, y: int(x >= y),
            '==': lambda x, y: int(x == y), '!=': lambda x, y: int(x != y),
            '&&': lambda x, y: int(bool(x) and bool(y)), '||': lambda x, y: int(bool(x) or bool(y))}
        if operator not in operations:
            return self.shared_or_none(tree, line, [], [left, right])
        return self.lane_by_lane(tree, [left, right], operations[operator])

    def lane_by_lane(self, tree, values, operation):
        if all(value.known() and value.integer for value in values):
            return Value({}, [operation(*lane) for lane in zip(*(value.lanes for value in values))])
        if all(value.shared() for value in values):
            return self.unknown(tree, all(value.integer for value in values))
        return None
