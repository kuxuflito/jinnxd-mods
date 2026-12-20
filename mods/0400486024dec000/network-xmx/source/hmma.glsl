// Workgroup memory and helpers for the title stages' matrix multiply-adds on cooperative matrices,
// for rewrite_title.py.
//
// The translation runs the guest's HMMA.16816.F16, D = A B + C with A 16x16, B 16x8 and C, D 16x8
// in half precision, through a helper that exchanges the warp's fragments through workgroup memory
// and sums each element in lane arithmetic. A lane holds the mma.m16n8k16 fragments: with
// g = lane / 4 and t = lane % 4, A rows g and g+8 at columns 2t, 2t+1 (a0, a1) and 2t+8, 2t+9
// (a2, a3), B rows 2t, 2t+1 (b0) and 2t+8, 2t+9 (b1) of column g, and C and D rows g (c0) and g+8
// (c1) at columns 2t, 2t+1.
//
// rewrite_title.py runs the multiply-adds of a stage in batches instead. Two chains of
// multiply-adds that read the same A at every step (two 8-column halves of one layer's output)
// run as one 16-column chain: their B side by side make a 16x16 B and their sums one 16x16
// accumulator, which stays in registers for the whole chain. Each lane stores its fragments into
// the warp's workgroup memory as 16x16 matrices of halves, 8 words a row: the weights (B) once
// per stage, the sums and A once per batch. Where A is proven to be rows of the stage's
// activations, the device reads it from there.

#define HMMA_HALF_A coopmat<float16_t, gl_ScopeSubgroup, 8, 16, gl_MatrixUseA>
#define HMMA_B coopmat<float16_t, gl_ScopeSubgroup, 16, 16, gl_MatrixUseB>
#define HMMA_SUM coopmat<float16_t, gl_ScopeSubgroup, 8, 16, gl_MatrixUseAccumulator>

const uint HMMA_ROW_WORDS = 8u;
// The second 8-row tile of a matrix.
const uint HMMA_TILE_WORDS = 64u;
shared uint hmma_words[HMMA_WARPS * HMMA_WARP_WORDS];

// The first word of the calling lane's warp. jinnxd runs translated stages in subgroups of 32
// lanes, so a warp is a subgroup, and distinct subgroup IDs give warps distinct words.
uint hmma_warp_base()
{
    return gl_SubgroupID * HMMA_WARP_WORDS;
}

void hmma_sync()
{
    subgroupMemoryBarrierShared();
    subgroupBarrier();
}

// Stores four fragment words of the lane into the matrix at `matrix`: rows g and g+8 of columns
// 2t, 2t+1 (`top`, `bottom`) and of columns 2t+8, 2t+9 (`top_right`, `bottom_right`). An A
// fragment is a0-a3 in that order. The left and right chains' C (c0, c1 each) fill the columns
// 0-7 and 8-15 of a sum. B goes in transposed, so its columns are rows: the left chain's b0 and
// b1 are `top` and `top_right`, the right chain's `bottom` and `bottom_right`.
void hmma_store(uint matrix, int top, int bottom, int top_right, int bottom_right)
{
    uint lane = gl_SubgroupInvocationID & 31u;
    uint word = matrix + (lane >> 2u) * HMMA_ROW_WORDS + (lane & 3u);
    uint below = 8u * HMMA_ROW_WORDS;
    hmma_words[word] = uint(top);
    hmma_words[word + below] = uint(bottom);
    hmma_words[word + 4u] = uint(top_right);
    hmma_words[word + below + 4u] = uint(bottom_right);
}

// The D fragment of the left (`right` false) or right chain from the sum at `matrix`. Adding +0
// turns a -0 result into +0, as the translation does.
HMMA_RESULT hmma_result(uint matrix, bool right)
{
    uint lane = gl_SubgroupInvocationID & 31u;
    uint word = matrix + (lane >> 2u) * HMMA_ROW_WORDS + (lane & 3u) + (right ? 4u : 0u);
    precise vec2 top = unpackHalf2x16(hmma_words[word]) + vec2(0.0);
    precise vec2 bottom = unpackHalf2x16(hmma_words[word + 8u * HMMA_ROW_WORDS]) + vec2(0.0);
    return HMMA_RESULT(int(packHalf2x16(top)), int(packHalf2x16(bottom)));
}

void hmma_load_sum(out HMMA_SUM top, out HMMA_SUM bottom, uint matrix)
{
    coopMatLoad(top, hmma_words, matrix, HMMA_ROW_WORDS, gl_CooperativeMatrixLayoutRowMajor);
    coopMatLoad(bottom, hmma_words, matrix + HMMA_TILE_WORDS, HMMA_ROW_WORDS, gl_CooperativeMatrixLayoutRowMajor);
}

void hmma_store_sum(HMMA_SUM top, HMMA_SUM bottom, uint matrix)
{
    coopMatStore(top, hmma_words, matrix, HMMA_ROW_WORDS, gl_CooperativeMatrixLayoutRowMajor);
    coopMatStore(bottom, hmma_words, matrix + HMMA_TILE_WORDS, HMMA_ROW_WORDS, gl_CooperativeMatrixLayoutRowMajor);
}

// One step of a chain: the sum's two 8-row tiles take A at `a` times B at `b`.
void hmma_step(inout HMMA_SUM top, inout HMMA_SUM bottom, uint a, uint b)
{
    HMMA_HALF_A a_top;
    HMMA_HALF_A a_bottom;
    HMMA_B weights;
    coopMatLoad(a_top, hmma_words, a, HMMA_ROW_WORDS, gl_CooperativeMatrixLayoutRowMajor);
    coopMatLoad(a_bottom, hmma_words, a + HMMA_TILE_WORDS, HMMA_ROW_WORDS, gl_CooperativeMatrixLayoutRowMajor);
    coopMatLoad(weights, hmma_words, b, HMMA_ROW_WORDS, gl_CooperativeMatrixLayoutColumnMajor);
    top = coopMatMulAdd(a_top, weights, top);
    bottom = coopMatMulAdd(a_bottom, weights, bottom);
}

// One step of a chain with A read from the stage's activations, rows `stride` words apart from
// word `row`.
void hmma_step_rows(inout HMMA_SUM top, inout HMMA_SUM bottom, uint row, uint stride, uint b)
{
    HMMA_HALF_A a_top;
    HMMA_HALF_A a_bottom;
    HMMA_B weights;
    coopMatLoad(a_top, HMMA_ACTIVATIONS, row, stride, gl_CooperativeMatrixLayoutRowMajor);
    coopMatLoad(a_bottom, HMMA_ACTIVATIONS, row + 8u * stride, stride, gl_CooperativeMatrixLayoutRowMajor);
    coopMatLoad(weights, hmma_words, b, HMMA_ROW_WORDS, gl_CooperativeMatrixLayoutColumnMajor);
    top = coopMatMulAdd(a_top, weights, top);
    bottom = coopMatMulAdd(a_bottom, weights, bottom);
}
