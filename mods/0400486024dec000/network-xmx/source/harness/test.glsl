// The test half of the harness's compute stage; make_test.py puts the translation's HMMA helper
// (reference_hmma) and hmma.glsl before it.
//
// Each warp runs chains of `chain_length` multiply-adds twice: through the translation's helper,
// one call per step and 8-column half, and as rewrite_title.py runs them, the two halves as one
// 16-column chain on cooperative matrices. The inputs are like the title network's: activations
// from 0 to 8, weights from -0.25 to 0.25 and starting sums from -2 to 2. Each lane writes how far
// its results are from the translation's.

const uint TRIALS = 16u;
const uint SUM = 0u;
const uint A_MATRIX = 128u;
const uint B_MATRIX = 256u;

layout(push_constant, std430) uniform Parameters
{
    uint seed;
    uint chain_length;
} parameters;

struct Difference
{
    float largest;
    float squared;
    float largest_value;
    uint differing;
    uint compared;
};

layout(set = 0, binding = 0, std430) buffer Results
{
    Difference lanes[];
} results;

uint hash(uint x)
{
    uint state = x * 747796405u + 2891336453u;
    uint word = ((state >> ((state >> 28u) + 4u)) ^ state) * 277803737u;
    return (word >> 22u) ^ word;
}

// A word of two halves from `low` to `high`.
int random_word(uint key, float low, float high)
{
    uint r = hash(key);
    vec2 unit = vec2(float(r & 0xffffu), float(r >> 16u)) / 65536.0;
    return int(packHalf2x16(mix(vec2(low), vec2(high), unit)));
}

void compare(inout Difference difference, int reference, int matrix)
{
    vec2 r = unpackHalf2x16(uint(reference));
    vec2 m = unpackHalf2x16(uint(matrix));
    for (uint part = 0u; part < 2u; ++part)
    {
        float error = abs(r[part] - m[part]);
        difference.largest = max(difference.largest, error);
        difference.squared += error * error;
        difference.largest_value = max(difference.largest_value, abs(r[part]));
        difference.differing += uint(r[part] != m[part]);
        difference.compared += 1u;
    }
}

void main()
{
    uint lane = gl_SubgroupInvocationID & 31u;
    uint warp = gl_WorkGroupID.x * HMMA_WARPS + gl_SubgroupID;
    uint base = hmma_warp_base();
    Difference difference = Difference(0.0, 0.0, 0.0, 0u, 0u);
    for (uint trial = 0u; trial < TRIALS; ++trial)
    {
        uint key = hash(parameters.seed ^ hash(warp ^ hash(trial ^ hash(lane))));
        int c[4];
        for (uint i = 0u; i < 4u; ++i)
        {
            c[i] = random_word(key ^ hash(i), -2.0, 2.0);
        }
        HMMA_RESULT left = HMMA_RESULT(c[0], c[1]);
        HMMA_RESULT right = HMMA_RESULT(c[2], c[3]);
        hmma_sync();
        hmma_store(base + SUM, c[0], c[1], c[2], c[3]);
        hmma_sync();
        HMMA_SUM top;
        HMMA_SUM bottom;
        hmma_load_sum(top, bottom, base + SUM);
        for (uint step = 0u; step < parameters.chain_length; ++step)
        {
            int w[8];
            for (uint i = 0u; i < 8u; ++i)
            {
                uint word_key = key ^ hash(step * 8u + i + 16u);
                w[i] = i < 4u ? random_word(word_key, 0.0, 8.0) : random_word(word_key, -0.25, 0.25);
            }
            left = reference_hmma(w[0], w[1], w[2], w[3], w[4], w[5], left._m0, left._m1);
            right = reference_hmma(w[0], w[1], w[2], w[3], w[6], w[7], right._m0, right._m1);
            hmma_sync();
            hmma_store(base + A_MATRIX, w[0], w[1], w[2], w[3]);
            hmma_store(base + B_MATRIX, w[4], w[6], w[5], w[7]);
            hmma_sync();
            hmma_step(top, bottom, base + A_MATRIX, base + B_MATRIX);
        }
        hmma_sync();
        hmma_store_sum(top, bottom, base + SUM);
        hmma_sync();
        HMMA_RESULT matrix_left = hmma_result(base + SUM, false);
        HMMA_RESULT matrix_right = hmma_result(base + SUM, true);
        compare(difference, left._m0, matrix_left._m0);
        compare(difference, left._m1, matrix_left._m1);
        compare(difference, right._m0, matrix_right._m0);
        compare(difference, right._m1, matrix_right._m1);
    }
    results.lanes[gl_WorkGroupID.x * gl_WorkGroupSize.x * gl_WorkGroupSize.y + gl_LocalInvocationIndex] = difference;
}
