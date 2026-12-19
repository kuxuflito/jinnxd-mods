// The in-play network's three layers as cooperative matrix multiply-adds, for rewrite.py.
//
// The workgroup computes a 64x32 luma map from the 58x34 luma tile the prologue left in _55
// (half precision, row stride 72 halves). 32 units each read a 16x16 window at (6j, 6w) and give
// the 8x8 block at (8j, 8w) of the map, which the epilogue reads from _55 with a row stride of 88
// halves. With L a unit's window (rows = y), the layers are
//     Y1 = relu(A1 Lt B1 + A2 Lt B2)
//     Y2 = relu(A3 Y1t B3 + A4 Y1t B4)
//     Y3 = A5 Y2t B5 + A6 Y2t B6,  block = (rows 0-7 of Y3)t
// with 16x16 weight matrices, except B5 and B6, which are 16x8. The guest keeps the weights in
// guest memory at bank 0 offset 0xb0 as HMMA.16816 fragments, 32 lanes of 16 bytes per matrix;
// net_stage_weights() unpacks them into plain row-major matrices in workgroup memory.
//
// Matrices are 8x16 (A, accumulators) and 16x16 (B), the device's half-precision shape; a 16-row
// product takes two A tiles. A product of three matrices goes through workgroup memory once,
// since an accumulator cannot be used as an A operand directly. Each of the 4 subgroups (the
// stage runs with 32-lane subgroups, as its translation requires) takes 8 units and runs each
// step of a layer for all 8 before the next step, so the steps' latencies overlap.

#define NET_A coopmat<float16_t, gl_ScopeSubgroup, 8, 16, gl_MatrixUseA>
#define NET_B coopmat<float16_t, gl_ScopeSubgroup, 16, 16, gl_MatrixUseB>
#define NET_C coopmat<float16_t, gl_ScopeSubgroup, 8, 16, gl_MatrixUseAccumulator>
#define NET_ROWS gl_CooperativeMatrixLayoutRowMajor
#define NET_COLUMNS gl_CooperativeMatrixLayoutColumnMajor

const uint NET_MATRIX = 256u;
const uint NET_LANES = 32u;
const uint NET_SUBGROUPS = 4u;
const uint NET_BATCH = 8u;
// Per unit: two 16x16 matrices, the operand and the layer's first product, then the second.
const uint NET_UNIT_SCRATCH = 2u * NET_MATRIX;
const uint NET_LUMA_STRIDE = 72u;
const uint NET_MAP_STRIDE = 88u;
const uint NET_MAP_WIDTH = 64u;
const uint NET_MAP_HEIGHT = 32u;
// Guest byte offsets of A1..A6, then B1..B6.
const uint NET_FRAGMENTS[12] = uint[12](0x0u, 0x400u, 0x800u, 0xc00u, 0x1000u, 0x1400u,
                                        0x200u, 0x600u, 0xa00u, 0xe00u, 0x1200u, 0x1600u);

// The weights, then, once every subgroup holds them, the luma map before it moves into _55.
shared float16_t net_weights[12u * NET_MATRIX];
shared float16_t net_scratch[NET_SUBGROUPS * NET_BATCH * NET_UNIT_SCRATCH];

// Reads 16 bytes of guest memory at `address` through the segment table.
uvec4 net_guest_read(uint64_t address)
{
    uvec4 table = _37(_44._m0)._m0[108u];
    uint64_t segments = (uint64_t(table.y) << 32u) | uint64_t(table.x);
    uint64_t base = _10(segments + ((address >> 30u) & 1023ul) * 16ul)._m0;
    return uvec4Pointer(base + (address & 1073741823ul)).value;
}

// Unpacks the weight fragments into row-major matrices: A1..A6 at 0..5, B1..B6 at 6..11. A lane
// of an A fragment holds rows g and g+8, columns 2t, 2t+1, 2t+8, 2t+9 (g = lane / 4, t = lane % 4);
// a lane of a B fragment holds rows 2t, 2t+1, 2t+8, 2t+9 of columns g and g+8. B5 and B6 hold
// columns 0-7 only; their columns 8-15 are zero.
void net_stage_weights()
{
    uvec4 address = _34(_44._m6[0u])._m0[2u]._m0[3];
    uint64_t weights = (uint64_t(address.y) << 32u) | uint64_t(address.x);
    for (uint i = gl_LocalInvocationIndex; i < 12u * 32u; i += gl_WorkGroupSize.x)
    {
        uint matrix = i >> 5u;
        uint lane = i & 31u;
        uint g = lane >> 2u;
        uint t = lane & 3u;
        uvec4 words = net_guest_read(weights + uint64_t(NET_FRAGMENTS[matrix] + lane * 16u));
        bool right = matrix >= 6u;
        uint registers = matrix >= 10u ? 2u : 4u;
        [[unroll]] for (uint k = 0u; k < 8u; ++k)
        {
            uint q = k >> 1u;
            uint half_index = k & 1u;
            float16_t value = float16_t(unpackHalf2x16(words[q])[half_index]);
            uint row, column;
            if (right)
            {
                row = 2u * t + 8u * (q & 1u) + half_index;
                column = g + 8u * (q >> 1u);
                if (q >= registers)
                {
                    value = float16_t(0.0);
                }
            }
            else
            {
                row = g + 8u * (q & 1u);
                column = 2u * t + 8u * (q >> 1u) + half_index;
            }
            net_weights[matrix * NET_MATRIX + row * 16u + column] = value;
        }
    }
}

void net_subgroup_sync()
{
    subgroupMemoryBarrierShared();
    subgroupBarrier();
}

// Where rows 8r..8r+7 of A(matrix + 1) are in the left weights: A5 and A6 keep rows 0-7 only.
uint net_left(uint matrix, uint row)
{
    return matrix < 4u ? 2u * matrix + row : 4u + matrix;
}

// One layer for the subgroup's units, whose scratch starts at `scratch`: from each unit's operand
// X (its first matrix, rows-first, read columns-first), the unit's first matrix receives
// Y = A(2l+1) X B(2l+1) + A(2l+2) X B(2l+2) for layer l, rows 0-7 only when `rows` is 1, with
// negative results zero when `relu`.
void net_layer(uint scratch, NET_A left[10], NET_B right[6], uint layer, uint rows, bool relu)
{
    NET_B x[NET_BATCH];
    [[unroll]] for (uint b = 0u; b < NET_BATCH; ++b)
    {
        coopMatLoad(x[b], net_scratch, scratch + b * NET_UNIT_SCRATCH, 16u, NET_COLUMNS);
    }
    net_subgroup_sync();
    [[unroll]] for (uint b = 0u; b < NET_BATCH; ++b)
    {
        uint unit = scratch + b * NET_UNIT_SCRATCH;
        [[unroll]] for (uint row = 0u; row < rows; ++row)
        {
            NET_C product_a = coopMatMulAdd(left[net_left(2u * layer, row)], x[b], NET_C(0.0));
            NET_C product_b = coopMatMulAdd(left[net_left(2u * layer + 1u, row)], x[b], NET_C(0.0));
            coopMatStore(product_a, net_scratch, unit + row * 128u, 16u, NET_ROWS);
            coopMatStore(product_b, net_scratch, unit + NET_MATRIX + row * 128u, 16u, NET_ROWS);
        }
    }
    net_subgroup_sync();
    [[unroll]] for (uint b = 0u; b < NET_BATCH; ++b)
    {
        uint unit = scratch + b * NET_UNIT_SCRATCH;
        NET_A products[4];
        [[unroll]] for (uint row = 0u; row < rows; ++row)
        {
            coopMatLoad(products[row], net_scratch, unit + row * 128u, 16u, NET_ROWS);
            coopMatLoad(products[2u + row], net_scratch, unit + NET_MATRIX + row * 128u, 16u, NET_ROWS);
        }
        [[unroll]] for (uint row = 0u; row < rows; ++row)
        {
            NET_C y = coopMatMulAdd(products[row], right[2u * layer], NET_C(0.0));
            y = coopMatMulAdd(products[2u + row], right[2u * layer + 1u], y);
            if (relu)
            {
                for (int i = 0; i < y.length(); ++i)
                {
                    y[i] = max(y[i], float16_t(0.0));
                }
            }
            coopMatStore(y, net_scratch, unit + row * 128u, 16u, NET_ROWS);
        }
    }
    net_subgroup_sync();
}

// Writes the luma map of the workgroup into _55 from the luma tile in _55.
void net_layers()
{
    NET_A left[10];
    NET_B right[6];
    [[unroll]] for (uint matrix = 0u; matrix < 6u; ++matrix)
    {
        [[unroll]] for (uint row = 0u; row < (matrix < 4u ? 2u : 1u); ++row)
        {
            coopMatLoad(left[net_left(matrix, row)], net_weights, matrix * NET_MATRIX + row * 128u, 16u, NET_ROWS);
        }
        coopMatLoad(right[matrix], net_weights, (6u + matrix) * NET_MATRIX, 16u, NET_ROWS);
    }
    uint lane = gl_SubgroupInvocationID;
    uint first = gl_SubgroupID * NET_BATCH;
    uint scratch = first * NET_UNIT_SCRATCH;
    // Each window, rows-first; loading it columns-first gives its transpose.
    [[unroll]] for (uint k = 0u; k < NET_BATCH * NET_MATRIX / NET_LANES; ++k)
    {
        uint e = k * NET_LANES + lane;
        uint unit = first + e / NET_MATRIX;
        uint element = e % NET_MATRIX;
        uint index = (6u * (unit >> 3u) + (element >> 4u)) * NET_LUMA_STRIDE + 6u * (unit & 7u) + (element & 15u);
        net_scratch[scratch + (e / NET_MATRIX) * NET_UNIT_SCRATCH + element] =
            float16_t(unpackHalf2x16(_55[index >> 1u])[index & 1u]);
    }
    net_subgroup_sync();
    net_layer(scratch, left, right, 0u, 2u, true);
    net_layer(scratch, left, right, 1u, 2u, true);
    net_layer(scratch, left, right, 2u, 1u, false);
    // Every subgroup holds the weights and has read its windows from _55.
    barrier();
    [[unroll]] for (uint k = 0u; k < NET_BATCH * 64u / NET_LANES; ++k)
    {
        uint e = k * NET_LANES + lane;
        uint unit = first + e / 64u;
        uint y = (e % 64u) >> 3u;
        uint x = e & 7u;
        net_weights[(8u * (unit >> 3u) + y) * NET_MAP_WIDTH + 8u * (unit & 7u) + x] =
            net_scratch[scratch + (e / 64u) * NET_UNIT_SCRATCH + x * 16u + y];
    }
    barrier();
    for (uint i = gl_LocalInvocationIndex; i < NET_MAP_HEIGHT * NET_MAP_WIDTH / 2u; i += gl_WorkGroupSize.x)
    {
        uint y = i / (NET_MAP_WIDTH / 2u);
        uint x = 2u * (i % (NET_MAP_WIDTH / 2u));
        _55[(y * NET_MAP_STRIDE + x) >> 1u] =
            packHalf2x16(vec2(net_weights[y * NET_MAP_WIDTH + x], net_weights[y * NET_MAP_WIDTH + x + 1u]));
    }
}
