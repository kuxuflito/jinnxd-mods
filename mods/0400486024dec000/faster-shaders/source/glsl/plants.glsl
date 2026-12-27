// The first words of the stage's block, copied into the pushed block: the device addresses of its
// constant banks, then of its storage buffers
#define word_0 _42._m6[16u]
#define word_1 _42._m6[17u]
#define word_2 _42._m6[18u]
#define word_3 _42._m6[19u]
#define word_4 _42._m6[20u]
#define word_5 _42._m6[21u]

// Guest memory is mapped in 1 GiB segments, each found through a table of host addresses. A record
// is looked up once; only the part of one that runs into the next segment needs that segment's
// address too.
const uint SEGMENT_BYTES = 1u << 30;

struct Record
{
    uint64_t segment;
    uint64_t next_segment;
    uint offset;
};

uint64_t segment_address(uint64_t address)
{
    uint64_t table = packUint2x32(_35(_42._m0)._m0[108u].xy);
    return _10(table + uint64_t(uint(address >> 30) & 1023u) * 16ul)._m0;
}

Record guest_record(uint64_t address, uint bytes)
{
    Record record;
    record.offset = uint(address) & (SEGMENT_BYTES - 1u);
    record.segment = segment_address(address);
    record.next_segment = record.segment;
    if (record.offset > SEGMENT_BYTES - bytes)
    {
        record.next_segment = segment_address(address + SEGMENT_BYTES) - SEGMENT_BYTES;
    }
    return record;
}

uint64_t record_address(Record record, uint at)
{
    uint offset = record.offset + at;
    return (offset < SEGMENT_BYTES ? record.segment : record.next_segment) + offset;
}

uint read_uint(Record record, uint at) { return uintPointer(record_address(record, at)).value; }
uvec2 read_uvec2(Record record, uint at) { return uvec2Pointer(record_address(record, at)).value; }
uvec4 read_uvec4(Record record, uint at) { return uvec4Pointer(record_address(record, at)).value; }

// How many of the draw's `blades` this workgroup grows, at `each` a workgroup
uint blades_here(uint blades, uint each)
{
    uint first = gl_WorkGroupID.x * each;
    return blades > first ? min(blades - first, each) : 0u;
}

// A light probe is 128 bytes: flags in its fourth word and seven vectors of coefficients from byte
// 16. A blade is lit by the eight around it.
const uint PROBE_BYTES = 128u;
const uint PROBES = 8u;
const uint COEFFICIENTS = 7u;

layout(buffer_reference, buffer_reference_align = 16, std430) readonly buffer Probe
{
    uvec3 unused;
    uint flags;
    vec4 coefficients[COEFFICIENTS];
};

// A probe serves plants on one side of a boundary, which its second flag names
float probe_weight(uint flags, uint side, float share)
{
    precise float lit = share * ((flags & 1u) != 0u ? 1.0 : 9.9999997473787516355514526367188e-06);
    precise float weight = lit * (((flags >> 1) & 1u) != side ? 9.9999997473787516355514526367188e-06 : 1.0);
    return weight;
}

// Sums the weighted coefficients probe by probe, so that none stay live past their probe's step.
// `shares` become the probes' weights.
void sum_probes(uint64_t probes, uint places[PROBES], uint side, inout float shares[PROBES], out vec4 light[COEFFICIENTS])
{
    uint offset = uint(probes) & (SEGMENT_BYTES - 1u);
    uint room = offset > SEGMENT_BYTES - PROBE_BYTES ? 0u : (SEGMENT_BYTES - PROBE_BYTES - offset) / 16u + 1u;
    uint furthest = 0u;
    for (uint n = 0u; n < PROBES; n++)
    {
        furthest = max(furthest, places[n]);
    }
    if (furthest < room)
    {
        uint64_t first = segment_address(probes) + offset;
        for (uint n = 0u; n < PROBES; n++)
        {
            Probe probe = Probe(first + places[n] * 16u);
            shares[n] = probe_weight(probe.flags, side, shares[n]);
            for (uint i = 0u; i < COEFFICIENTS; i++)
            {
                precise vec4 only = probe.coefficients[i] * shares[n];
                light[i] = n == 0u ? only : fma(probe.coefficients[i], vec4(shares[n]), light[i]);
            }
        }
    }
    else
    {
        // The probes run into another segment
        [[unroll]] for (uint n = 0u; n < PROBES; n++)
        {
            Record probe = guest_record(probes + uint64_t(places[n]) * 16ul, PROBE_BYTES);
            shares[n] = probe_weight(read_uint(probe, 12u), side, shares[n]);
            for (uint i = 0u; i < COEFFICIENTS; i++)
            {
                vec4 coefficients = uintBitsToFloat(read_uvec4(probe, 16u + 16u * i));
                precise vec4 only = coefficients * shares[n];
                light[i] = n == 0u ? only : fma(coefficients, vec4(shares[n]), light[i]);
            }
        }
    }
}
