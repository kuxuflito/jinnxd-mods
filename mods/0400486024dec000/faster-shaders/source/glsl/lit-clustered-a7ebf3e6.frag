#version 450
#if defined(GL_ARB_gpu_shader_int64)
#extension GL_ARB_gpu_shader_int64 : require
#else
#error No extension available for 64-bit integers.
#endif
#extension GL_EXT_buffer_reference2 : require
#extension GL_EXT_nonuniform_qualifier : require
#extension GL_EXT_spirv_intrinsics : require
spirv_execution_mode(extensions = ["SPV_KHR_float_controls"], capabilities = [4466], 4461, 32);
layout(early_fragment_tests) in;

layout(buffer_reference) buffer uintPointer;
layout(buffer_reference) buffer uvec4Pointer;
layout(buffer_reference) buffer _9;
layout(buffer_reference) buffer _10;
layout(buffer_reference) buffer _11;
layout(buffer_reference) buffer _23;
layout(buffer_reference) buffer _26;
layout(buffer_reference) buffer _32;
layout(buffer_reference) buffer _35;

struct _29
{
    uvec4 _m0[4];
};

layout(buffer_reference, buffer_reference_align = 4) buffer uintPointer
{
    uint value;
};

layout(buffer_reference, buffer_reference_align = 16) buffer uvec4Pointer
{
    uvec4 value;
};

layout(buffer_reference, std430) readonly buffer _9
{
    uint _m0;
};

layout(buffer_reference, buffer_reference_align = 8, std430) readonly buffer _10
{
    uint64_t _m0;
};

layout(buffer_reference, std430) readonly buffer _11
{
    uvec4 _m0;
};

layout(buffer_reference, buffer_reference_align = 8, std430) readonly buffer _23
{
    uint64_t _m0[];
};

layout(buffer_reference, buffer_reference_align = 4, std430) readonly buffer _26
{
    uvec4 _m0[4096];
};

layout(buffer_reference, buffer_reference_align = 64, std430) readonly buffer _32
{
    _29 _m0[1024];
};

layout(buffer_reference, buffer_reference_align = 4, std430) readonly buffer _35
{
    uvec4 _m0[110];
};

layout(push_constant, std430) uniform _40_42
{
    uint64_t _m0;
    uint64_t _m1[5];
    uint _m2;
    uint _m3;
    uint _m4;
    uint _m5;
    uint64_t _m6[24];
} _42;

layout(set = 0, binding = 0) uniform texture2D _55[1048576];
layout(set = 1, binding = 0) uniform sampler _60[4096];
layout(set = 4, binding = 0) uniform texture2DArray _65[1048576];
layout(set = 5, binding = 0) uniform textureCube _70[1048576];
layout(set = 6, binding = 0) uniform texture3D _75[1048576];

layout(location = 7) in vec4 _80;
layout(location = 4) in vec4 _81;
layout(location = 3) in vec4 _82;
layout(location = 0) flat in vec4 _83;
layout(location = 10) in vec4 _84;
layout(location = 11) in vec4 _85;
layout(location = 6) in vec4 _86;
layout(location = 5) in vec4 _87;
layout(location = 1) in vec4 _90;
layout(location = 0, index = 0) out vec4 _92;

spirv_instruction(set = "GLSL.std.450", id = 79) float spvNMin(float, float);
spirv_instruction(set = "GLSL.std.450", id = 79) vec2 spvNMin(vec2, vec2);
spirv_instruction(set = "GLSL.std.450", id = 79) vec3 spvNMin(vec3, vec3);
spirv_instruction(set = "GLSL.std.450", id = 79) vec4 spvNMin(vec4, vec4);
spirv_instruction(set = "GLSL.std.450", id = 80) float spvNMax(float, float);
spirv_instruction(set = "GLSL.std.450", id = 80) vec2 spvNMax(vec2, vec2);
spirv_instruction(set = "GLSL.std.450", id = 80) vec3 spvNMax(vec3, vec3);
spirv_instruction(set = "GLSL.std.450", id = 80) vec4 spvNMax(vec4, vec4);
spirv_instruction(set = "GLSL.std.450", id = 81) float spvNClamp(float, float, float);
spirv_instruction(set = "GLSL.std.450", id = 81) vec2 spvNClamp(vec2, vec2, vec2);
spirv_instruction(set = "GLSL.std.450", id = 81) vec3 spvNClamp(vec3, vec3, vec3);
spirv_instruction(set = "GLSL.std.450", id = 81) vec4 spvNClamp(vec4, vec4, vec4);

void main()
{
    uint64_t _382 = _23(_42._m1[1u])._m0[8u];
    uint64_t _386 = _23(_42._m1[1u])._m0[9u];
    uint _387 = uint(_386);
    uint64_t _389 = _23(_42._m1[1u])._m0[10u];
    uint _390 = uint(_389);
    uint64_t _392 = _23(_42._m1[1u])._m0[11u];
    uint _393 = uint(_392);
    uint64_t _395 = _23(_42._m1[1u])._m0[12u];
    uint _396 = uint(_395);
    uint64_t _398 = _23(_42._m1[1u])._m0[13u];
    uint _399 = uint(_398);
    uint64_t _401 = _23(_42._m1[1u])._m0[14u];
    uint _402 = uint(_401);
    uint64_t _404 = _23(_42._m1[1u])._m0[15u];
    uint _405 = uint(_404);
    uint64_t _408 = _23(_42._m1[1u])._m0[16u];
    uint _409 = uint(_408);
    uint64_t _412 = _23(_42._m1[1u])._m0[17u];
    uint _413 = uint(_412);
    uint64_t _416 = _23(_42._m1[1u])._m0[18u];
    uint _417 = uint(_416);
    bool _310 = false;
    bool _272 = false;
    bool _273 = false;
    uint _432 = _35(_42._m0)._m0[12u].x;
    float _436 = gl_FragCoord.x / uintBitsToFloat(_432);
    uint _443 = _35(_42._m0)._m0[10u].x;
    float _450 = _436 + (-uintBitsToFloat(_443));
    uint _459 = _35(_42._m0)._m0[12u].x;
    float _463 = gl_FragCoord.y / uintBitsToFloat(_459);
    uint _470 = _35(_42._m0)._m0[10u].y;
    float _477 = _463 + (-uintBitsToFloat(_470));
    float _487 = _80.x * gl_FragCoord.w;
    float _498 = _80.z * gl_FragCoord.w;
    float _508 = _80.y * gl_FragCoord.w;
    float _513 = 1.0 / gl_FragCoord.w;
    _29 _517 = _32(_42._m6[10u])._m0[4u];
    float _522 = _450 * uintBitsToFloat(_517._m0[2].z);
    float _525 = dFdxCoarse(_522);
    float _528 = dFdyCoarse(_522);
    float _531 = dFdxCoarse(_522);
    float _534 = dFdyCoarse(_522);
    _29 _538 = _32(_42._m6[10u])._m0[4u];
    float _543 = _477 * uintBitsToFloat(_538._m0[2].w);
    float _546 = dFdxCoarse(_543);
    float _549 = dFdyCoarse(_543);
    float _552 = dFdxCoarse(_543);
    float _555 = dFdyCoarse(_543);
    float _559 = _80.x;
    float _563 = _80.z;
    uint _571 = _396 >> 20u;
    uint _572 = uint(int(_396) & 1048575);
    float _590 = isnan(_522) ? 0.0 : _522;
    float _592 = isnan(_543) ? 0.0 : _543;
    vec2 _593 = vec2(_590, _592);
    vec2 _594 = dFdxCoarse(_593);
    vec2 _595 = dFdyCoarse(_593);
    vec4 _597 = texture(nonuniformEXT(sampler2D(_55[(_572 <= 1048575u) ? _572 : 1048575u], _60[(_571 <= 4095u) ? _571 : 4095u])), vec2(_590, _592));
    float _598 = _597.x;
    float _599 = _597.y;
    float _604 = _80.y;
    float _607 = roundEven(_563);
    float _625 = isnan(_607) ? 0.0 : intBitsToFloat((_607 >= 65536.0) ? 65535 : ((_607 < 0.0) ? 0 : int(uint(_607))));
    uint _628 = _387 >> 20u;
    uint _629 = uint(int(_387) & 1048575);
    float _646 = float(int(floatBitsToUint(_625)));
    float _648 = isnan(_559) ? 0.0 : _559;
    float _650 = isnan(_604) ? 0.0 : _604;
    vec2 _653 = vec2(_648, _650);
    vec2 _654 = dFdxCoarse(_653);
    vec2 _655 = dFdyCoarse(_653);
    vec4 _657 = texture(nonuniformEXT(sampler2DArray(_65[(_629 <= 1048575u) ? _629 : 1048575u], _60[(_628 <= 4095u) ? _628 : 4095u])), vec3(_648, _650, isnan(_646) ? 0.0 : _646));
    float _658 = _657.x;
    float _659 = _657.y;
    float _660 = _657.z;
    uint _664 = _393 >> 20u;
    uint _665 = uint(int(_393) & 1048575);
    float _680 = float(int(floatBitsToUint(_625)));
    float _682 = isnan(_559) ? 0.0 : _559;
    float _684 = isnan(_604) ? 0.0 : _604;
    vec2 _687 = vec2(_682, _684);
    vec2 _688 = dFdxCoarse(_687);
    vec2 _689 = dFdyCoarse(_687);
    vec4 _691 = texture(nonuniformEXT(sampler2DArray(_65[(_665 <= 1048575u) ? _665 : 1048575u], _60[(_664 <= 4095u) ? _664 : 4095u])), vec3(_682, _684, isnan(_680) ? 0.0 : _680));
    float _692 = _691.x;
    uint _696 = _390 >> 20u;
    uint _697 = uint(int(_390) & 1048575);
    float _712 = float(int(floatBitsToUint(_625)));
    float _714 = isnan(_559) ? 0.0 : _559;
    float _716 = isnan(_604) ? 0.0 : _604;
    vec2 _719 = vec2(_714, _716);
    vec2 _720 = dFdxCoarse(_719);
    vec2 _721 = dFdyCoarse(_719);
    vec2 _724 = texture(nonuniformEXT(sampler2DArray(_65[(_697 <= 1048575u) ? _697 : 1048575u], _60[(_696 <= 4095u) ? _696 : 4095u])), vec3(_714, _716, isnan(_712) ? 0.0 : _712)).xy;
    float _735 = _81.y * gl_FragCoord.w;
    float _745 = _81.z * gl_FragCoord.w;
    float _755 = _81.x * gl_FragCoord.w;
    float _765 = _82.y * gl_FragCoord.w;
    float _775 = _82.x * gl_FragCoord.w;
    _29 _778 = _32(_42._m6[11u])._m0[1u];
    _29 _782 = _32(_42._m6[10u])._m0[0u];
    float _787 = uintBitsToFloat(_778._m0[0].y) * uintBitsToFloat(_782._m0[0].y);
    _29 _790 = _32(_42._m6[11u])._m0[1u];
    _29 _794 = _32(_42._m6[10u])._m0[0u];
    float _799 = uintBitsToFloat(_790._m0[0].y) * uintBitsToFloat(_794._m0[1].y);
    _29 _802 = _32(_42._m6[11u])._m0[1u];
    _29 _806 = _32(_42._m6[10u])._m0[0u];
    float _811 = uintBitsToFloat(_802._m0[0].y) * uintBitsToFloat(_806._m0[2].y);
    _29 _817 = _32(_42._m6[11u])._m0[1u];
    _29 _821 = _32(_42._m6[10u])._m0[0u];
    _29 _830 = _32(_42._m6[11u])._m0[1u];
    _29 _834 = _32(_42._m6[10u])._m0[0u];
    _29 _843 = _32(_42._m6[11u])._m0[1u];
    _29 _847 = _32(_42._m6[10u])._m0[0u];
    float _863 = _82.z * gl_FragCoord.w;
    _29 _866 = _32(_42._m6[11u])._m0[1u];
    _29 _870 = _32(_42._m6[10u])._m0[0u];
    _29 _879 = _32(_42._m6[11u])._m0[1u];
    _29 _883 = _32(_42._m6[10u])._m0[0u];
    _29 _892 = _32(_42._m6[11u])._m0[1u];
    _29 _896 = _32(_42._m6[10u])._m0[0u];
    float _912 = _84.y * gl_FragCoord.w;
    _29 _915 = _32(_42._m6[10u])._m0[0u];
    float _920 = fma(uintBitsToFloat(_866._m0[0].z), uintBitsToFloat(_870._m0[0].z), fma(uintBitsToFloat(_817._m0[0].x), uintBitsToFloat(_821._m0[0].x), _787)) + uintBitsToFloat(_915._m0[0].w);
    _29 _924 = _32(_42._m6[10u])._m0[0u];
    float _929 = fma(uintBitsToFloat(_879._m0[0].z), uintBitsToFloat(_883._m0[1].z), fma(uintBitsToFloat(_830._m0[0].x), uintBitsToFloat(_834._m0[1].x), _799)) + uintBitsToFloat(_924._m0[1].w);
    _29 _932 = _32(_42._m6[10u])._m0[0u];
    float _937 = fma(uintBitsToFloat(_892._m0[0].z), uintBitsToFloat(_896._m0[2].z), fma(uintBitsToFloat(_843._m0[0].x), uintBitsToFloat(_847._m0[2].x), _811)) + uintBitsToFloat(_932._m0[2].w);
    float _947 = _84.x * gl_FragCoord.w;
    float _957 = _85.x * gl_FragCoord.w;
    float _967 = _86.x * gl_FragCoord.w;
    float _977 = _84.z * gl_FragCoord.w;
    float _987 = _86.y * gl_FragCoord.w;
    float _997 = _86.z * gl_FragCoord.w;
    float _1007 = _87.x * gl_FragCoord.w;
    float _1017 = _85.y * gl_FragCoord.w;
    float _1027 = _85.z * gl_FragCoord.w;
    float _1031 = _81.y;
    float _1035 = _81.z;
    float _1039 = _81.x;
    _29 _1042 = _32(_42._m6[10u])._m0[0u];
    float _1047 = _1031 * uintBitsToFloat(_1042._m0[2].y);
    _29 _1050 = _32(_42._m6[10u])._m0[0u];
    float _1055 = _1031 * uintBitsToFloat(_1050._m0[0].y);
    _29 _1058 = _32(_42._m6[10u])._m0[0u];
    float _1063 = _1031 * uintBitsToFloat(_1058._m0[1].y);
    float _1067 = _82.y;
    _29 _1070 = _32(_42._m6[10u])._m0[0u];
    _29 _1079 = _32(_42._m6[10u])._m0[0u];
    _29 _1088 = _32(_42._m6[10u])._m0[0u];
    float _1098 = _82.x;
    _29 _1101 = _32(_42._m6[10u])._m0[0u];
    _29 _1110 = _32(_42._m6[10u])._m0[0u];
    _29 _1119 = _32(_42._m6[10u])._m0[0u];
    bool _1132 = uint(floatBitsToInt(_83.x) & 32768) != 0u;
    float _1135 = _937 + fma(_1035, uintBitsToFloat(_1101._m0[2].z), fma(_1039, uintBitsToFloat(_1070._m0[2].x), _1047));
    float _1139 = _920 + fma(_1035, uintBitsToFloat(_1110._m0[0].z), fma(_1039, uintBitsToFloat(_1079._m0[0].x), _1055));
    float _1143 = _929 + fma(_1035, uintBitsToFloat(_1119._m0[1].z), fma(_1039, uintBitsToFloat(_1088._m0[1].x), _1063));
    float _1147 = _82.z;
    float _1151 = _84.y;
    _29 _1154 = _32(_42._m6[11u])._m0[1u];
    float _1159 = _1031 + uintBitsToFloat(_1154._m0[0].y);
    _29 _1163 = _32(_42._m6[10u])._m0[8u];
    float _1168 = _1143 * uintBitsToFloat(_1163._m0[3].y);
    _29 _1172 = _32(_42._m6[10u])._m0[9u];
    float _1177 = _1143 * uintBitsToFloat(_1172._m0[3].y);
    _29 _1181 = _32(_42._m6[10u])._m0[9u];
    float _1186 = _1143 * uintBitsToFloat(_1181._m0[0].y);
    _29 _1190 = _32(_42._m6[10u])._m0[9u];
    float _1195 = _1143 * uintBitsToFloat(_1190._m0[1].y);
    _29 _1199 = _32(_42._m6[10u])._m0[8u];
    _29 _1209 = _32(_42._m6[10u])._m0[9u];
    _29 _1219 = _32(_42._m6[10u])._m0[10u];
    float _1224 = _1143 * uintBitsToFloat(_1219._m0[0].y);
    _29 _1228 = _32(_42._m6[10u])._m0[9u];
    _29 _1238 = _32(_42._m6[10u])._m0[8u];
    _29 _1248 = _32(_42._m6[10u])._m0[9u];
    _29 _1258 = _32(_42._m6[10u])._m0[9u];
    float _1263 = _1143 * uintBitsToFloat(_1258._m0[2].y);
    _29 _1267 = _32(_42._m6[10u])._m0[10u];
    float _1273 = fma(_1139, uintBitsToFloat(_1267._m0[0].x), _1224);
    _29 _1277 = _32(_42._m6[10u])._m0[9u];
    _29 _1287 = _32(_42._m6[10u])._m0[9u];
    _29 _1297 = _32(_42._m6[10u])._m0[9u];
    float _1307 = _84.x;
    float _1311 = _85.x;
    float _1315 = _86.x;
    float _1319 = _84.z;
    _29 _1323 = _32(_42._m6[10u])._m0[10u];
    float _1333 = _86.y;
    float _1337 = _86.z;
    float _1341 = _87.x;
    float _1345 = _85.y;
    float _1349 = _85.z;
    _29 _1352 = _32(_42._m6[11u])._m0[1u];
    float _1357 = _1039 + uintBitsToFloat(_1352._m0[0].x);
    _29 _1360 = _32(_42._m6[11u])._m0[1u];
    float _1365 = _1035 + uintBitsToFloat(_1360._m0[0].z);
    _29 _1369 = _32(_42._m6[10u])._m0[9u];
    _29 _1379 = _32(_42._m6[10u])._m0[9u];
    _29 _1389 = _32(_42._m6[10u])._m0[3u];
    _29 _1398 = _32(_42._m6[10u])._m0[3u];
    float _1403 = _597.z + uintBitsToFloat(_1398._m0[0].w);
    float _1420 = (-_1159) + _1403;
    float _1427 = _1143 * _1143;
    _29 _1431 = _32(_42._m6[10u])._m0[3u];
    float _1436 = _1067 * uintBitsToFloat(_1431._m0[0].y);
    float _1441 = spvNMin(spvNMax(0.0, _597.w), 4.599999904632568359375);
    _29 _1449 = _32(_42._m6[10u])._m0[3u];
    float _1458 = trunc(_1441);
    int _1477 = isnan(_1458) ? 0 : ((_1458 >= 2147483648.0) ? 2147483647 : ((_1458 < (-2147483648.0)) ? int(0x80000000) : int(_1458)));
    float _1478 = (spvNMin(-_1135, _599) > spvNMax(_598, uintBitsToFloat(_1389._m0[2].x))) ? _1420 : 0.0;
    _29 _1486 = _32(_42._m6[10u])._m0[3u];
    float _97 = _1273;
    if (!_1132)
    {
        _97 = _660;
    }
    float _1499 = inversesqrt(fma(_1135, _1135, fma(_1139, _1139, _1427)));
    float _1503 = _1143 * _1499;
    float _1507 = _1139 * _1499;
    float _1511 = _1135 * _1499;
    _29 _1514 = _32(_42._m6[10u])._m0[3u];
    float _1519 = _1503 * uintBitsToFloat(_1514._m0[0].y);
    _29 _1523 = _32(_42._m6[10u])._m0[2u];
    float _1528 = _1503 * uintBitsToFloat(_1523._m0[3].y);
    _29 _1532 = _32(_42._m6[10u])._m0[3u];
    float _1537 = _1503 * uintBitsToFloat(_1532._m0[1].y);
    _29 _1540 = _32(_42._m6[10u])._m0[3u];
    float _1546 = fma(_1507, uintBitsToFloat(_1540._m0[0].x), _1519);
    _29 _1550 = _32(_42._m6[10u])._m0[2u];
    _29 _1560 = _32(_42._m6[10u])._m0[3u];
    float _98 = _1528;
    if (!_1132)
    {
        _98 = _658;
    }
    _29 _1573 = _32(_42._m6[10u])._m0[3u];
    float _1579 = fma(_1511, uintBitsToFloat(_1573._m0[0].z), _1546);
    _29 _1583 = _32(_42._m6[10u])._m0[2u];
    float _1589 = fma(_1511, uintBitsToFloat(_1583._m0[3].z), fma(_1507, uintBitsToFloat(_1550._m0[3].x), _1528));
    _29 _1593 = _32(_42._m6[10u])._m0[3u];
    float _1599 = fma(_1511, uintBitsToFloat(_1593._m0[1].z), fma(_1507, uintBitsToFloat(_1560._m0[1].x), _1537));
    float _99 = _1546;
    if (!_1132)
    {
        _99 = _659;
    }
    float _100 = _98;
    float _101 = _99;
    float _102 = _97;
    if (_1132)
    {
        int _1613 = (floatBitsToInt(_83.x) & 4095) * 144;
        int _1617 = int(floatBitsToUint(_83.x) >> 16u) & 255;
        uint _1622 = uint(_1613 + 172) >> 2u;
        uint _1626 = _26(_42._m6[15u])._m0[_1622 >> 2u][_1622 & 3u];
        float _1629 = float(uint(_1617));
        float _1634 = _1629 * 0.0039215688593685626983642578125;
        uint _1640 = uint(_1613 + 200) >> 2u;
        uint _1644 = _26(_42._m6[15u])._m0[_1640 >> 2u][_1640 & 3u];
        bool _1647 = uintBitsToFloat(_1626) > 0.0;
        bool _1659 = ((uintBitsToFloat(_1644) <= 0.0) || isnan(uintBitsToFloat(_1644))) && (!_1647);
        float _103 = _98;
        if (_1659)
        {
            _103 = _658;
        }
        float _104 = intBitsToFloat(_1617);
        if (_1659)
        {
            _104 = _659;
        }
        float _105 = _97;
        if (_1659)
        {
            _105 = _660;
        }
        _100 = _103;
        _101 = _104;
        _102 = _105;
        if (!((!_1647) && ((uintBitsToFloat(_1644) <= 0.0) || isnan(uintBitsToFloat(_1644)))))
        {
            float _1676 = trunc(_563);
            int _1692 = isnan(_1676) ? 0 : ((_1676 >= 4294967296.0) ? (-1) : ((_1676 < 0.0) ? 0 : int(uint(_1676))));
            int _1695 = _1613 + 128;
            uint _1697 = uint(_1695) >> 2u;
            uint _1701 = _26(_42._m6[15u])._m0[_1697 >> 2u][_1697 & 3u];
            uint _1707 = bitfieldExtract(_1701, int(uint((_1695 & 3) << 3)), int(8u));
            bool _1712 = (uintBitsToFloat(_1626) > 0.0) || isnan(uintBitsToFloat(_1626));
            float _1715 = _659 * _659;
            bool _1721 = (uintBitsToFloat(_1644) > 0.0) || isnan(uintBitsToFloat(_1644));
            float _1725 = fma(_658, _658, _1715);
            float _106 = _103;
            if (!_1712)
            {
                _106 = 0.0;
            }
            int _1737 = _1692 << 7;
            float _107 = _1725;
            if (!_1712)
            {
                _107 = 0.0;
            }
            uint _1743 = uint(_1737) >> 2u;
            uint _1747 = _26(_382)._m0[_1743 >> 2u][_1743 & 3u];
            uint _1752 = uint(int(_1743) + 1);
            uint _1756 = _26(_382)._m0[_1752 >> 2u][_1752 & 3u];
            uint _1761 = uint(_1737 + 8) >> 2u;
            uint _1765 = _26(_382)._m0[_1761 >> 2u][_1761 & 3u];
            float _1769 = uintBitsToFloat(_1756) * uintBitsToFloat(_1756);
            float _1774 = fma(uintBitsToFloat(_1747), uintBitsToFloat(_1747), _1769);
            float _108 = _106;
            float _109 = _107;
            float _110 = intBitsToFloat(_1692);
            float _111 = _1774;
            float _112 = _1769;
            if (_1712)
            {
                uint _1788 = uint(_1613 + 180) >> 2u;
                uint _1792 = _26(_42._m6[15u])._m0[_1788 >> 2u][_1788 & 3u];
                uint _1798 = uint(_1613 + 184) >> 2u;
                uint _1802 = _26(_42._m6[15u])._m0[_1798 >> 2u][_1798 & 3u];
                uint _1808 = uint(_1613 + 176) >> 2u;
                uint _1812 = _26(_42._m6[15u])._m0[_1808 >> 2u][_1808 & 3u];
                bool _1820 = (uintBitsToFloat(_1792) > 0.5) || isnan(uintBitsToFloat(_1792));
                float _1825 = (!_1820) ? (-uintBitsToFloat(_1802)) : uintBitsToFloat(_1802);
                float _113 = uintBitsToFloat(_1792);
                if (_1820)
                {
                    float _1831 = uintBitsToFloat(_1792) + (-0.5);
                    _113 = _1831;
                }
                bool _1842 = uint(int(_1707) & 4) != 0u;
                float _1846 = _113 * 2.0;
                float _1860 = spvNClamp(fma(_1825, -_1846, fma(_1634, _1825, 1.0)), 0.0, 1.0);
                float _1865 = (_1842 ? (-1000.0) : 1000.0) * uintBitsToFloat(_1812);
                float _1874 = (-_1860) + 1.0;
                float _1881 = (_1842 ? 0.0 : 1000.0) + (-_1865);
                float _1886 = uintBitsToFloat(_1626) * 10.0;
                float _1895 = _1886 * sqrt(_1860);
                _108 = _1895;
                _109 = fma(_1874, _1881, _1865);
                _110 = _1860;
                _111 = _1874;
                _112 = _1881;
            }
            float _114 = _112;
            if (!_1721)
            {
                _114 = 0.0;
            }
            float _1908 = fma(_660, _660, _1725) * fma(uintBitsToFloat(_1765), uintBitsToFloat(_1765), _1774);
            float _115 = _111;
            if (!_1721)
            {
                _115 = 0.0;
            }
            float _116 = _114;
            float _117 = _115;
            float _118 = _110;
            float _119 = _83.x;
            float _120 = uintBitsToFloat(_1644);
            float _121 = _1629;
            if (_1721)
            {
                uint _1920 = uint(_1613 + 208) >> 2u;
                uint _1924 = _26(_42._m6[15u])._m0[_1920 >> 2u][_1920 & 3u];
                uint _1928 = uint(int(_1920) + 1);
                uint _1932 = _26(_42._m6[15u])._m0[_1928 >> 2u][_1928 & 3u];
                float _1936 = float(bitfieldExtract(floatBitsToUint(_83.x), int(24u), int(8u)));
                float _1939 = uintBitsToFloat(_1644) * 10.0;
                uint _1945 = uint(_1613 + 204) >> 2u;
                uint _1949 = _26(_42._m6[15u])._m0[_1945 >> 2u][_1945 & 3u];
                float _1952 = _1936 * 0.0039215688593685626983642578125;
                float _1958 = (-uintBitsToFloat(_1924)) + 0.5;
                float _1963 = fma(_1952, _1958, uintBitsToFloat(_1924));
                bool _1977 = (_1963 > 0.5) || isnan(_1963);
                float _1979 = fma(-_1634, _1936, _1629) * 0.0039215688593685626983642578125;
                float _1985 = (!_1977) ? (-uintBitsToFloat(_1932)) : uintBitsToFloat(_1932);
                float _122 = _1963;
                if (_1977)
                {
                    float _1993 = _1963 + (-0.5);
                    _122 = _1993;
                }
                bool _1999 = uint(int(_1707) & 8) != 0u;
                float _2001 = _122 * 2.0;
                float _2015 = spvNClamp(fma(_1985, -_2001, fma(_1979, _1985, 1.0)), 0.0, 1.0);
                float _2020 = (_1999 ? (-1000.0) : 1000.0) * uintBitsToFloat(_1949);
                float _2030 = (_1999 ? 0.0 : 1000.0) + (-_2020);
                float _2036 = (-_2015) + 1.0;
                float _2041 = fma(_2036, _2030, _2020);
                float _2048 = (-_2041) + ((!_1999) ? 0.0 : 1000.0);
                float _2057 = _1939 * sqrt(_2015);
                _116 = _2057;
                _117 = fma(_1952, _2048, _2041);
                _118 = _2015;
                _119 = _2020;
                _120 = _1939;
                _121 = _2048;
            }
            bool _2072 = (_108 > 0.0) || isnan(_108);
            float _2075 = _659 * uintBitsToFloat(_1756);
            float _2085 = fma(_660, uintBitsToFloat(_1765), fma(_658, uintBitsToFloat(_1747), _2075));
            float _123 = _121;
            if (!_2072)
            {
                _123 = 0.0;
            }
            float _124 = _120;
            if (!_2072)
            {
                _124 = 0.0;
            }
            float _2097 = _2085 * inversesqrt(_1908);
            float _125 = _119;
            if (!_2072)
            {
                _125 = 0.0;
            }
            float _126 = _123;
            float _127 = _124;
            float _128 = _125;
            float _129 = _118;
            float _130 = _2085;
            float _131 = _109;
            if (_2072)
            {
                uint _2114 = uint(_1613 + 160) >> 2u;
                uint _2118 = _26(_42._m6[15u])._m0[_2114 >> 2u][_2114 & 3u];
                uint _2122 = uint(int(_2114) + 1);
                uint _2126 = _26(_42._m6[15u])._m0[_2122 >> 2u][_2122 & 3u];
                float _2138 = log2(abs(_2097)) * abs(_109);
                uint _2144 = uint(_1613 + 168) >> 2u;
                uint _2148 = _26(_42._m6[15u])._m0[_2144 >> 2u][_2144 & 3u];
                float _2151 = exp2(_2138);
                float _2158 = (-uintBitsToFloat(_1747)) + uintBitsToFloat(_2118);
                float _2165 = (-uintBitsToFloat(_1756)) + uintBitsToFloat(_2126);
                float _132 = _2151;
                if (!((_109 >= 0.0) || isnan(_109)))
                {
                    float _2174 = (-_2151) + 1.0;
                    _132 = _2174;
                }
                float _2179 = _108 * _132;
                float _2186 = (-uintBitsToFloat(_1765)) + uintBitsToFloat(_2148);
                float _2190 = _2158 * _2179;
                float _2194 = _2165 * _2179;
                float _2198 = _2186 * _2179;
                _126 = _2190;
                _127 = _2194;
                _128 = _2198;
                _129 = _2158;
                _130 = _2165;
                _131 = _2179;
            }
            bool _2210 = (_116 > 0.0) || isnan(_116);
            float _133 = _131;
            if (!_2210)
            {
                _133 = _126;
            }
            float _134 = _108;
            if (!_2210)
            {
                _134 = _127;
            }
            float _135 = _130;
            if (!_2210)
            {
                _135 = _128;
            }
            float _136 = _134;
            float _137 = _133;
            float _138 = _135;
            float _139 = _129;
            if (_2210)
            {
                uint _2235 = uint(_1613 + 188) >> 2u;
                uint _2239 = _26(_42._m6[15u])._m0[_2235 >> 2u][_2235 & 3u];
                float _2248 = _126 + uintBitsToFloat(_1747);
                float _2252 = _127 + uintBitsToFloat(_1756);
                float _2259 = log2(abs(_2097)) * abs(_117);
                float _2263 = _128 + uintBitsToFloat(_1765);
                uint _2269 = uint(_1613 + 192) >> 2u;
                uint _2273 = _26(_42._m6[15u])._m0[_2269 >> 2u][_2269 & 3u];
                uint _2277 = uint(int(_2269) + 1);
                uint _2281 = _26(_42._m6[15u])._m0[_2277 >> 2u][_2277 & 3u];
                float _2284 = exp2(_2259);
                float _2291 = (-_2248) + uintBitsToFloat(_2239);
                float _140 = _2284;
                if (!((_117 >= 0.0) || isnan(_117)))
                {
                    float _2300 = (-_2284) + 1.0;
                    _140 = _2300;
                }
                float _2305 = _116 * _140;
                float _2312 = (-_2252) + uintBitsToFloat(_2273);
                float _2319 = (-_2263) + uintBitsToFloat(_2281);
                _136 = fma(_2312, _2305, _127);
                _137 = fma(_2291, _2305, _126);
                _138 = fma(_2319, _2305, _128);
                _139 = uintBitsToFloat(_2273);
            }
            float _2342 = _659 + _136;
            float _2345 = spvNClamp(_2342, 0.0, 1.0);
            float _2349 = _658 + _137;
            float _2352 = spvNClamp(_2349, 0.0, 1.0);
            float _2356 = _660 + _138;
            float _2359 = spvNClamp(_2356, 0.0, 1.0);
            float _2364 = _2345 * 0.586610972881317138671875;
            float _2370 = fma(_2352, 0.298911988735198974609375, _2364);
            float _2376 = fma(_2359, 0.114477999508380889892578125, _2370);
            bool _2384 = (_2376 > 0.00999999977648258209228515625) || isnan(_2376);
            float _141 = _136;
            if (!_2384)
            {
                _141 = 0.023411743342876434326171875;
            }
            float _142 = _2370;
            if (!_2384)
            {
                _142 = 0.023411743342876434326171875;
            }
            float _143 = _137;
            if (!_2384)
            {
                _143 = 0.023411743342876434326171875;
            }
            _100 = _141;
            _101 = _142;
            _102 = _143;
            if (_2384)
            {
                bool _2406 = (_2376 >= 0.013411744497716426849365234375) || isnan(_2376);
                bool _2410 = _2376 > 0.87099683284759521484375;
                float _144 = _658;
                if (!_2406)
                {
                    float _2415 = 1.0 / _2376;
                    _144 = _2415;
                }
                float _145 = _141;
                if (_2406)
                {
                    _145 = _2352;
                }
                float _146 = _142;
                if (_2406)
                {
                    _146 = _2345;
                }
                float _147 = _143;
                if (_2406)
                {
                    _147 = _2359;
                }
                float _148 = _139;
                if (_2410)
                {
                    float _2430 = 1.0 / _2376;
                    _148 = _2430;
                }
                float _149 = _144;
                if (!_2406)
                {
                    float _2438 = _144 * 0.023411743342876434326171875;
                    _149 = _2438;
                }
                float _150 = _145;
                if (!_2406)
                {
                    float _2446 = _2352 * _149;
                    _150 = _2446;
                }
                float _151 = _146;
                if (!_2406)
                {
                    float _2454 = _2345 * _149;
                    _151 = _2454;
                }
                float _152 = _147;
                if (!_2406)
                {
                    float _2462 = _2359 * _149;
                    _152 = _2462;
                }
                float _153 = _149;
                if (_2410)
                {
                    float _2470 = _148 * 0.86099684238433837890625;
                    _153 = _2470;
                }
                float _154 = _150;
                if (_2410)
                {
                    float _2477 = _153 * _150;
                    _154 = _2477;
                }
                float _155 = _151;
                if (_2410)
                {
                    float _2484 = _153 * _151;
                    _155 = _2484;
                }
                float _156 = _152;
                if (_2410)
                {
                    float _2491 = _153 * _152;
                    _156 = _2491;
                }
                _100 = _154;
                _101 = _155;
                _102 = _156;
            }
        }
    }
    _29 _2499 = _32(_42._m6[10u])._m0[9u];
    float _2504 = fma(_1135, uintBitsToFloat(_1287._m0[1].z), fma(_1139, uintBitsToFloat(_1248._m0[1].x), _1195)) + uintBitsToFloat(_2499._m0[1].w);
    _29 _2508 = _32(_42._m6[10u])._m0[10u];
    float _2513 = fma(_1135, uintBitsToFloat(_1323._m0[0].z), _1273) + uintBitsToFloat(_2508._m0[0].w);
    _29 _2517 = _32(_42._m6[10u])._m0[8u];
    float _2522 = fma(_1135, uintBitsToFloat(_1238._m0[3].z), fma(_1139, uintBitsToFloat(_1199._m0[3].x), _1168)) + uintBitsToFloat(_2517._m0[3].w);
    _29 _2526 = _32(_42._m6[10u])._m0[9u];
    float _2531 = fma(_1135, uintBitsToFloat(_1277._m0[0].z), fma(_1139, uintBitsToFloat(_1228._m0[0].x), _1186)) + uintBitsToFloat(_2526._m0[0].w);
    _29 _2535 = _32(_42._m6[10u])._m0[9u];
    float _2540 = fma(_1135, uintBitsToFloat(_1369._m0[2].z), fma(_1139, uintBitsToFloat(_1297._m0[2].x), _1263)) + uintBitsToFloat(_2535._m0[2].w);
    _29 _2544 = _32(_42._m6[10u])._m0[9u];
    float _2549 = fma(_1135, uintBitsToFloat(_1379._m0[3].z), fma(_1139, uintBitsToFloat(_1209._m0[3].x), _1177)) + uintBitsToFloat(_2544._m0[3].w);
    float _2552 = 1.0 / _2504;
    float _2555 = 1.0 / _2513;
    float _2559 = _2522 * _2552;
    float _2563 = _2531 * _2552;
    float _2567 = _2540 * _2555;
    float _2571 = _2549 * _2555;
    uint _2576 = _405 >> 20u;
    uint _2577 = uint(int(_405) & 1048575);
    float _2591 = isnan(_2559) ? 0.0 : _2559;
    float _2593 = isnan(_2563) ? 0.0 : _2563;
    vec2 _2594 = vec2(_2591, _2593);
    vec2 _2595 = dFdxCoarse(_2594);
    vec2 _2596 = dFdyCoarse(_2594);
    uint _2604 = _402 >> 20u;
    uint _2605 = uint(int(_402) & 1048575);
    vec3 _2626 = textureGrad(nonuniformEXT(sampler2D(_55[(_2605 <= 1048575u) ? _2605 : 1048575u], _60[(_2604 <= 4095u) ? _2604 : 4095u])), vec2(_522, _543), vec2(_525, _546), vec2(_528, _549)).yzw;
    uint _2632 = _409 >> 20u;
    uint _2633 = uint(int(_409) & 1048575);
    float _2647 = isnan(_2567) ? 0.0 : _2567;
    float _2649 = isnan(_2571) ? 0.0 : _2571;
    vec2 _2650 = vec2(_2647, _2649);
    vec2 _2651 = dFdxCoarse(_2650);
    vec2 _2652 = dFdyCoarse(_2650);
    uint _2659 = _417 >> 20u;
    uint _2660 = uint(int(_417) & 1048575);
    vec4 _2680 = textureGrad(nonuniformEXT(sampler2D(_55[(_2660 <= 1048575u) ? _2660 : 1048575u], _60[(_2659 <= 4095u) ? _2659 : 4095u])), vec2(_522, _543), vec2(_531, _552), vec2(_534, _555));
    float _2683 = _2680.z;
    float _2684 = _2680.w;
    _29 _2688 = _32(_42._m6[10u])._m0[37u];
    float _2693 = _1135 * uintBitsToFloat(_2688._m0[3].x);
    _29 _2697 = _32(_42._m6[10u])._m0[37u];
    bool _2704 = _1478 > 0.0;
    float _2710 = _543 * float(int(_2697._m0[0].x));
    _29 _2714 = _32(_42._m6[10u])._m0[37u];
    float _2721 = trunc(_2710);
    float _2737 = _522 * float(int(_2714._m0[1].y));
    float _157 = _2540;
    if (!_2704)
    {
        _29 _2743 = _32(_42._m6[13u])._m0[1u];
        _157 = uintBitsToFloat(_2743._m0[1].x);
    }
    float _2749 = log2(spvNMax(_2693, 1.0));
    float _2752 = trunc(_2737);
    float _2769 = _2749 * 0.693147182464599609375;
    float _158 = _2749;
    if (!_2704)
    {
        _29 _2776 = _32(_42._m6[13u])._m0[1u];
        _158 = uintBitsToFloat(_2776._m0[1].z);
    }
    _29 _2783 = _32(_42._m6[10u])._m0[37u];
    float _2788 = _2769 * uintBitsToFloat(_2783._m0[2].w);
    float _159 = _2769;
    if (!_2704)
    {
        _29 _2795 = _32(_42._m6[13u])._m0[1u];
        _159 = uintBitsToFloat(_2795._m0[1].y);
    }
    float _2801 = trunc(_2788);
    float _160 = _157;
    float _161 = _159;
    float _162 = _158;
    if (_2704)
    {
        int _2818 = _1477 << 5;
        _29 _2821 = _32(_42._m6[13u])._m0[5u];
        float _2828 = 1.0 / (-uintBitsToFloat(_2821._m0[3].y));
        uint _2834 = uint(_2818 + 736) >> 2u;
        uint _2838 = _26(_42._m6[13u])._m0[_2834 >> 2u][_2834 & 3u];
        uint _2844 = uint(_2818 + 720) >> 2u;
        uint _2848 = _26(_42._m6[13u])._m0[_2844 >> 2u][_2844 & 3u];
        uint _2852 = uint(int(_2844) + 1);
        uint _2856 = _26(_42._m6[13u])._m0[_2852 >> 2u][_2852 & 3u];
        float _2860 = _1478 * _2828;
        uint _2866 = uint(_2818 + 728) >> 2u;
        uint _2870 = _26(_42._m6[13u])._m0[_2866 >> 2u][_2866 & 3u];
        float _2874 = _2860 * uintBitsToFloat(_2838);
        float _2881 = _2874 * (-uintBitsToFloat(_2848));
        float _2888 = _2874 * (-uintBitsToFloat(_2856));
        float _2898 = _2874 * (-uintBitsToFloat(_2870));
        _29 _2907 = _32(_42._m6[13u])._m0[1u];
        float _2912 = exp2(_2881) * uintBitsToFloat(_2907._m0[1].x);
        _29 _2915 = _32(_42._m6[13u])._m0[1u];
        float _2920 = exp2(_2888) * uintBitsToFloat(_2915._m0[1].y);
        _29 _2923 = _32(_42._m6[13u])._m0[1u];
        float _2928 = exp2(_2898) * uintBitsToFloat(_2923._m0[1].z);
        _160 = _2912;
        _161 = _2920;
        _162 = _2928;
    }
    _29 _2940 = _32(_42._m6[10u])._m0[37u];
    _29 _2950 = _32(_42._m6[10u])._m0[37u];
    _29 _2957 = _32(_42._m6[10u])._m0[37u];
    _29 _2975 = _32(_42._m6[10u])._m0[37u];
    _29 _2983 = _32(_42._m6[10u])._m0[37u];
    _29 _2991 = _32(_42._m6[10u])._m0[37u];
    _29 _2998 = _32(_42._m6[10u])._m0[37u];
    int _3004 = ((((min(max(0, (isnan(_2801) ? 0 : ((_2801 >= 2147483648.0) ? 2147483647 : ((_2801 < (-2147483648.0)) ? int(0x80000000) : int(_2801))))), (int(_2957._m0[1].z) + (-1))) * int(_2983._m0[0].y)) + ((min(max(0, (isnan(_2721) ? 0 : ((_2721 >= 2147483648.0) ? 2147483647 : ((_2721 < (-2147483648.0)) ? int(0x80000000) : int(_2721))))), (int(_2950._m0[0].x) + (-1))) * int(_2975._m0[1].y)) + min(max(0, (isnan(_2752) ? 0 : ((_2752 >= 2147483648.0) ? 2147483647 : ((_2752 < (-2147483648.0)) ? int(0x80000000) : int(_2752))))), (int(_2940._m0[1].y) + (-1))))) * int(_2991._m0[0].w)) + int(_2998._m0[0].z)) << 2;
    _29 _3007 = _32(_42._m6[8u])._m0[20u];
    int _3011 = _3004 + int(_3007._m0[1].x);
    _29 _3020 = _32(_42._m6[8u])._m0[20u];
    uint _3025 = uint(_3011);
    uint _3039 = _35(_42._m0)._m0[108u].x;
    uint _3045 = _35(_42._m0)._m0[108u].y;
    uint64_t _3056 = _10(((uint64_t(_3045) << 32u) | uint64_t(_3039)) + (uint64_t(((uint(int(_3020._m0[1].y) + (int((uint(_3011) < uint(_3004)) ? 4294967295u : 0u) & 1)) << 2u) | (_3025 >> 30u)) & 1023u) * 16ul))._m0;
    uint _3062 = uintPointer(_3056 + uint64_t(_3025 & 1073741823u)).value;
    float _3066 = _1067 * _1315;
    float _3070 = _1147 * _1333;
    float _3074 = _1098 * _1337;
    float _3082 = fma(_1098, _1333, -_3066);
    int _3084 = _3004 + 4;
    float _3090 = fma(_724.y, 2.007874011993408203125, -1.007874011993408203125);
    float _3098 = fma(_1067, _1337, -_3070);
    float _3106 = fma(_1147, _1315, -_3074);
    float _3110 = _1315 * _3082;
    float _3113 = fma(_724.x, 2.007874011993408203125, -1.007874011993408203125);
    float _3117 = _3090 * _3090;
    float _3121 = _1337 * _3106;
    float _3129 = fma(_1337, _3098, -_3110);
    float _3141 = _1333 * _3098;
    float _3149 = fma(_1333, _3082, -_3121);
    float _3153 = _3129 * _3129;
    float _3159 = (-fma(_3113, _3113, _3117)) + 1.0;
    float _3170 = fma(_1315, _3106, -_3141);
    bool _3176 = (_598 != 0.0) || isnan(_598);
    _29 _3184 = _32(_42._m6[12u])._m0[12u];
    float _3189 = _2626.z * uintBitsToFloat(_3184._m0[2].z);
    float _3197 = _2626.y * 6.283185482025146484375;
    float _3205 = sqrt(spvNClamp(_3159, 0.0, 1.0));
    float _3209 = _1341 * _3090;
    float _3215 = (-_2680.x) + 1.0;
    float _3221 = (-_2680.y) + 1.0;
    float _3227 = (-texture(nonuniformEXT(sampler2D(_55[(_2633 <= 1048575u) ? _2633 : 1048575u], _60[(_2632 <= 4095u) ? _2632 : 4095u])), vec2(_2647, _2649)).x) + 1.0;
    float _3233 = (-texture(nonuniformEXT(sampler2D(_55[(_2577 <= 1048575u) ? _2577 : 1048575u], _60[(_2576 <= 4095u) ? _2576 : 4095u])), vec2(_2591, _2593)).x) + 1.0;
    _29 _3236 = _32(_42._m6[8u])._m0[20u];
    int _3240 = _3084 + int(_3236._m0[1].x);
    _29 _3248 = _32(_42._m6[8u])._m0[20u];
    uint _3253 = uint(_3240);
    uint _3263 = _35(_42._m0)._m0[108u].x;
    uint _3268 = _35(_42._m0)._m0[108u].y;
    uint64_t _3278 = _10(((uint64_t(_3268) << 32u) | uint64_t(_3263)) + (uint64_t(((uint(int(_3248._m0[1].y) + (int((uint(_3240) < uint(_3084)) ? 4294967295u : 0u) & 1)) << 2u) | (_3253 >> 30u)) & 1023u) * 16ul))._m0;
    uint _3283 = uintPointer(_3278 + uint64_t(_3253 & 1073741823u)).value;
    float _3284 = uintBitsToFloat(_3283);
    float _3286 = inversesqrt(fma(_3170, _3170, fma(_3149, _3149, _3153)));
    float _3290 = _3098 * _3209;
    float _3294 = _3106 * _3209;
    float _3298 = _3082 * _3209;
    float _3326 = _100 * 1.2000000476837158203125;
    float _3334 = fma(_1098, _3205, fma(_1315, _3113, _3290));
    float _3339 = fma(_1067, _3205, fma(_1333, _3113, _3294));
    float _3344 = fma(_1147, _3205, fma(_1337, _3113, _3298));
    float _3347 = 0.0 + _101;
    float _3359 = _102 * 0.800000011920928955078125;
    float _3375 = _3129 * _3286;
    float _3386 = _3149 * _3286;
    float _3388 = (uint(floatBitsToInt(uintBitsToFloat(gl_FrontFacing ? 4294967295u : 0u)) & 1) != 0u) ? 0.0 : 2.0;
    float _3391 = _3339 * _3375;
    float _3395 = _3170 * _3286;
    float _3408 = fma(fma(spvNClamp(_3347, 0.0, 1.0), 0.37999999523162841796875, -_101), 0.77499997615814208984375, _101);
    float _3417 = fma(fma(spvNClamp(_3326, 0.0, 1.0), 0.37999999523162841796875, -_100), 0.77499997615814208984375, _100);
    float _3421 = _3375 * _3388;
    float _3425 = fma(fma(spvNClamp(_3359, 0.0, 1.0), 0.37999999523162841796875, -_102), 0.77499997615814208984375, _102);
    float _3430 = fma(_3344, _3395, fma(_3334, _3386, _3391));
    float _3434 = _3386 * _3388;
    float _3438 = _3395 * _3388;
    float _3443 = _3408 * 0.586600005626678466796875;
    float _3451 = fma(-_3421, _3430, _3339);
    float _3459 = fma(-_3434, _3430, _3334);
    float _3467 = fma(-_3438, _3430, _3344);
    float _3477 = _3451 * _3451;
    float _3482 = _3417 + 0.014999999664723873138427734375;
    float _3485 = _3408 + 0.014999999664723873138427734375;
    float _3491 = fma(_3425, 0.1143999993801116943359375, fma(_3417, 0.29890000820159912109375, _3443));
    float _3507 = _1067 * _3375;
    float _3525 = _3491 * 77.0238037109375;
    float _3531 = _3425 + 0.014999999664723873138427734375;
    float _3539 = inversesqrt(fma(_3467, _3467, fma(_3459, _3459, _3477)));
    float _3545 = (-spvNClamp(_3525, 0.0, 1.0)) + 1.0;
    float _3552 = (-_3408) + spvNMin(_3485, _101);
    float _3561 = fma(_1147, _3395, fma(_1098, _3386, _3507));
    float _3568 = (-_3417) + spvNMin(_3482, _100);
    float _3573 = fma(_3545, _3552, _3408);
    float _3583 = spvNClamp(fma(_3491, 7.77405452728271484375, -6.77405452728271484375), 0.0, 1.0);
    float _3590 = (-_3425) + spvNMin(_3531, _102);
    float _3595 = fma(_3545, _3568, _3417);
    float _3600 = _3573 + (-0.100000001490116119384765625);
    float _3613 = fma(_3545, _3590, _3425);
    float _3616 = _3595 + (-0.100000001490116119384765625);
    float _3623 = _1319 + (-_1349);
    float _3631 = _3451 * _3539;
    float _3635 = _3459 * _3539;
    float _3639 = _3467 * _3539;
    _29 _3646 = _32(_42._m6[10u])._m0[3u];
    float _3651 = _3631 * uintBitsToFloat(_3646._m0[0].y);
    float _3658 = (-_3573) + spvNMax(_3600, _101);
    float _3665 = _1151 + (-_1345);
    bool _3667 = ((_599 > (-_1135)) && (!_3176)) || ((_598 < (-_1135)) && _3176);
    _29 _3669 = _32(_42._m6[10u])._m0[3u];
    _29 _3691 = _32(_42._m6[10u])._m0[3u];
    float _3697 = fma(_3639, uintBitsToFloat(_3691._m0[0].z), fma(_3635, uintBitsToFloat(_3669._m0[0].x), _3651));
    float _3704 = _1307 + (-_1311);
    _29 _3708 = _32(_42._m6[13u])._m0[13u];
    float _3716 = _3613 + (-0.100000001490116119384765625);
    float _3719 = 0.0 + _3697;
    float _3722 = spvNClamp(_3719, 0.0, 1.0);
    float _3725 = fma(_3697, 0.5, 0.5);
    float _3732 = (-_3595) + spvNMax(_3616, _100);
    float _3739 = (-_3635) + fma(-_3434, _3561, _1098);
    float _3743 = _3722 * _3722;
    float _3763 = _3743 * 0.20000000298023223876953125;
    float _3774 = (!_3667) ? 0.0 : 1.0;
    float _3778 = _3197 * 0.15915493667125701904296875;
    float _3783 = fma(_1307, _3763, fma(_3725, _3704, _1311));
    float _3788 = fma(_1151, _3763, fma(_3725, _3665, _1345));
    float _3793 = fma(_1319, _3763, fma(_3725, _3623, _1349));
    _29 _3799 = _32(_42._m6[10u])._m0[2u];
    float _3804 = _3631 * uintBitsToFloat(_3799._m0[3].y);
    float _3823 = (-_3774) + 1.0;
    _29 _3826 = _32(_42._m6[10u])._m0[2u];
    float _3839 = (-_3613) + spvNMax(_3716, _102);
    float _3846 = (-_3639) + fma(-_3438, _3561, _1147);
    _29 _3850 = _32(_42._m6[13u])._m0[13u];
    float _3855 = spvNMax(spvNMax(0.0, _3189), spvNMax(spvNMax(0.0, _2626.x), uintBitsToFloat(_3708._m0[3].y))) + uintBitsToFloat(_3850._m0[3].w);
    float _3858 = spvNClamp(_3855, 0.0, 1.0);
    float _3870 = (-_3631) + fma(-_3421, _3561, _1067);
    float _3874 = _3858 * _3823;
    float _3877 = _3778 * 6.283185482025146484375;
    _29 _3883 = _32(_42._m6[10u])._m0[3u];
    float _3888 = _3631 * uintBitsToFloat(_3883._m0[1].y);
    _29 _3891 = _32(_42._m6[10u])._m0[2u];
    float _3897 = fma(_3639, uintBitsToFloat(_3891._m0[3].z), fma(_3635, uintBitsToFloat(_3826._m0[3].x), _3804));
    _29 _3911 = _32(_42._m6[13u])._m0[13u];
    float _3916 = _3189 * uintBitsToFloat(_3911._m0[3].z);
    _29 _3919 = _32(_42._m6[10u])._m0[3u];
    float _3932 = spvNClamp(fma(_3874, 1.8181817531585693359375, -0.8181817531585693359375), 0.0, 1.0) * 0.5;
    float _3935 = _3778 * 6.283185482025146484375;
    _29 _3941 = _32(_42._m6[10u])._m0[3u];
    float _3947 = fma(_3639, uintBitsToFloat(_3941._m0[1].z), fma(_3635, uintBitsToFloat(_3919._m0[1].x), _3888));
    float _3956 = fma(_3932, _3846, _3639);
    float _3961 = fma(_3932, _3739, _3635);
    float _3966 = fma(_3932, _3870, _3631);
    float _3976 = _90.x * gl_FragCoord.w;
    _29 _3979 = _32(_42._m6[10u])._m0[0u];
    float _3987 = _3956 * (-uintBitsToFloat(_3979._m0[0].y));
    _29 _3990 = _32(_42._m6[10u])._m0[0u];
    float _3998 = _3961 * (-uintBitsToFloat(_3990._m0[1].y));
    _29 _4001 = _32(_42._m6[10u])._m0[0u];
    float _4009 = _3966 * (-uintBitsToFloat(_4001._m0[2].y));
    float _4013 = _3916 * cos(_3877);
    _29 _4016 = _32(_42._m6[10u])._m0[0u];
    float _4028 = fma(_3961, -uintBitsToFloat(_4016._m0[2].y), -_3987);
    _29 _4031 = _32(_42._m6[10u])._m0[0u];
    float _4043 = fma(_3966, -uintBitsToFloat(_4031._m0[0].y), -_3998);
    _29 _4046 = _32(_42._m6[10u])._m0[0u];
    float _4058 = fma(_3956, -uintBitsToFloat(_4046._m0[1].y), -_4009);
    float _4062 = _3956 * _4028;
    float _4066 = _3961 * _4043;
    float _4070 = _3916 * sin(_3935);
    float _4095 = _3966 * _4058;
    float _4110 = fma(fma(_3956, _4058, -_4066), _4070, fma(_4028, _4013, _3966));
    float _4123 = fma(fma(_3966, _4043, -_4062), _4070, fma(_4058, _4013, _3961));
    _29 _4127 = _32(_42._m6[13u])._m0[15u];
    _29 _4135 = _32(_42._m6[13u])._m0[15u];
    float _4140 = uintBitsToFloat(_4135._m0[0].w) + (-uintBitsToFloat(_4127._m0[0].z));
    float _4144 = _4110 * _4110;
    float _4149 = fma(fma(_3961, _4028, -_4095), _4070, fma(_4043, _4013, _3956));
    float _4152 = 1.0 / _4140;
    _29 _4163 = _32(_42._m6[13u])._m0[15u];
    float _4171 = (-_1135) + (-uintBitsToFloat(_4163._m0[0].z));
    float _4177 = spvNClamp(fma(spvNMax(_3774, _3858), 1.8181817531585693359375, -0.8181817531585693359375), 0.0, 1.0);
    float _4184 = fma(_3583, _3732, _3595) + (-_100);
    float _4196 = fma(_3583, _3658, _3573) + (-_101);
    float _4200 = _90.x;
    float _4213 = (-spvNMax(_3215, _3221)) + 1.0;
    float _4218 = fma(_4177, _4184, _100);
    float _4221 = inversesqrt(fma(_4149, _4149, fma(_4123, _4123, _4144)));
    float _4226 = fma(_4177, _4196, _101);
    float _4230 = _1589 * _3897;
    float _4237 = _4171 * _4152;
    float _4247 = (-_692) + fma(_692, 0.300000011920928955078125, 0.100000001490116119384765625);
    float _4250 = 0.0 + _3874;
    _29 _4260 = _32(_42._m6[13u])._m0[15u];
    float _4268 = (-_1135) + (-uintBitsToFloat(_4260._m0[1].x));
    float _4275 = fma(_3583, _3839, _3613) + (-_102);
    float _4291 = fma(spvNClamp(_4250, 0.0, 1.0), _4247, _692);
    _29 _4295 = _32(_42._m6[13u])._m0[15u];
    float _4300 = _4268 * uintBitsToFloat(_4295._m0[1].y);
    float _4308 = fma(_4177, _4275, _102);
    float _4314 = (-_2684) + 1.0;
    _29 _4318 = _32(_42._m6[10u])._m0[10u];
    float _4323 = _3227 * uintBitsToFloat(_4318._m0[1].y);
    float _4327 = _4110 * _4221;
    float _4331 = _4123 * _4221;
    float _4335 = _4149 * _4221;
    _29 _4339 = _32(_42._m6[10u])._m0[10u];
    float _4344 = spvNClamp(_4300, 0.0, 1.0) * uintBitsToFloat(_4339._m0[1].x);
    float _4348 = _1503 * _4327;
    float _4376 = fma(fma(spvNClamp(_4237, 0.0, 1.0), _4314, _2684), 0.75, 0.25);
    float _4382 = (-spvNClamp(fma(_4344, _3233, _4323), 0.0, 1.0)) + 1.0;
    float _4387 = fma(_1511, _4335, fma(_1507, _4331, _4348));
    float _4395 = fma(-_1599, _3947, fma(-_1579, _3697, -_4230));
    float _4402 = _4200 * _4376;
    float _4406 = _4387 + _4387;
    _29 _4409 = _32(_42._m6[14u])._m0[0u];
    float _4421 = 0.0 + _4395;
    float _4424 = spvNClamp(_4421, 0.0, 1.0);
    float _4428 = fma(_2683, 0.800000011920928955078125, 0.20000000298023223876953125) * _4402;
    float _4436 = fma(_4327, -_4406, _1503);
    float _4444 = fma(_4331, -_4406, _1507);
    float _4452 = fma(_4335, -_4406, _1511);
    float _4456 = _4291 * _4291;
    _29 _4459 = _32(_42._m6[10u])._m0[2u];
    float _4464 = _4436 * uintBitsToFloat(_4459._m0[3].y);
    _29 _4467 = _32(_42._m6[10u])._m0[3u];
    float _4472 = _4436 * uintBitsToFloat(_4467._m0[0].y);
    _29 _4475 = _32(_42._m6[10u])._m0[3u];
    float _4480 = _4436 * uintBitsToFloat(_4475._m0[1].y);
    _29 _4483 = _32(_42._m6[14u])._m0[0u];
    float _4488 = spvNClamp(fma(spvNMin(spvNMin(_4213, 1.0), 1.0), _4382, uintBitsToFloat(_4409._m0[0].z)), 0.0, 1.0) * uintBitsToFloat(_4483._m0[0].y);
    _29 _4491 = _32(_42._m6[10u])._m0[2u];
    _29 _4500 = _32(_42._m6[10u])._m0[3u];
    _29 _4509 = _32(_42._m6[10u])._m0[3u];
    _29 _4518 = _32(_42._m6[10u])._m0[2u];
    float _4524 = fma(_4452, uintBitsToFloat(_4518._m0[3].z), fma(_4444, uintBitsToFloat(_4491._m0[3].x), _4464));
    _29 _4527 = _32(_42._m6[10u])._m0[3u];
    float _4533 = fma(_4452, uintBitsToFloat(_4527._m0[0].z), fma(_4444, uintBitsToFloat(_4500._m0[0].x), _4472));
    _29 _4536 = _32(_42._m6[10u])._m0[3u];
    float _4542 = fma(_4452, uintBitsToFloat(_4536._m0[1].z), fma(_4444, uintBitsToFloat(_4509._m0[1].x), _4480));
    _29 _4547 = _32(_42._m6[13u])._m0[28u];
    int _4554 = min(int(_3062), int(_4547._m0[1].x)) + 1;
    float _163;
    float _164;
    float _165;
    float _166;
    float _167;
    float _168;
    float _169;
    float _170;
    float _171;
    float _172;
    if (!(_4554 > 0))
    {
        _163 = 1.0;
        _164 = 0.0;
        _165 = 0.0;
        _166 = 0.0;
        _167 = 0.0;
        _168 = 0.0;
        _169 = 0.0;
        _170 = 0.0;
        _171 = 0.0;
        _172 = 0.0;
    }
    else
    {
        int _174 = 0;
        float _175 = 0.0;
        float _176 = 0.0;
        float _177 = 0.0;
        float _178 = 0.0;
        float _179 = 0.0;
        float _180 = 0.0;
        float _181 = 0.0;
        float _182 = 0.0;
        float _183 = 0.0;
        float _184 = 0.0;
        float _185 = 1.0;
        float _186 = 0.0;
        float _187 = 0.0;
        float _188 = 0.0;
        float _189 = 0.0;
        float _190 = 0.0;
        float _191 = 0.0;
        float _192 = 0.0;
        float _193 = 0.0;
        float _194 = 0.0;
        float _195 = 0.0;
        float _196 = 0.0;
        float _197 = 0.0;
        float _198 = 0.0;
        float _199 = 0.0;
        float _200 = 0.0;
        float _201 = 0.0;
        float _202 = 0.0;
        float _203 = 0.0;
        float _204 = 0.0;
        float _205 = 0.0;
        float _206 = 0.0;
        float _207 = 0.0;
        float _208 = 0.0;
        float _209 = 0.0;
        float _210 = 0.0;
        float _211 = 0.0;
        float _212 = 0.0;
        int _213;
        float _214;
        float _215;
        float _216;
        float _217;
        float _218;
        float _219;
        float _220;
        float _221;
        float _222;
        float _223;
        float _224;
        float _225;
        float _226;
        float _227;
        int _228;
        float _229;
        float _230;
        float _231;
        float _232;
        float _233;
        float _234;
        float _235;
        float _236;
        float _237;
        float _238;
        float _239;
        float _240;
        float _241;
        float _242;
        float _243;
        float _244;
        float _245;
        float _246;
        float _247;
        float _248;
        float _249;
        float _250;
        float _251;
        float _252;
        float _253;
        float _254;
        float _255;
        float _256;
        int _257;
        int _258;
        float _279;
        float _281;
        float _283;
        float _285;
        float _286;
        float _287;
        float _288;
        bool _289;
        int _291;
        float _301;
        float _302;
        float _303;
        float _304;
        float _305;
        float _306;
        float _307;
        float _308;
        float _309;
        // The sun: the first iteration of the light loop.
        {
            bool _4605 = false;
            if (!_4605)
            {
                _29 _4614 = _32(_42._m6[13u])._m0[5u];
                float _4622 = (-_1579) + (-uintBitsToFloat(_4614._m0[3].y));
                _29 _4629 = _32(_42._m6[13u])._m0[5u];
                float _4637 = (-_1589) + (-uintBitsToFloat(_4629._m0[3].x));
                _29 _4644 = _32(_42._m6[13u])._m0[5u];
                float _4652 = (-_1599) + (-uintBitsToFloat(_4644._m0[3].z));
                float _4656 = _4622 * _4622;
                float _4669 = inversesqrt(fma(_4652, _4652, fma(_4637, _4637, _4656)));
                float _4673 = _4622 * _4669;
                float _4677 = _4637 * _4669;
                float _4681 = _4652 * _4669;
                _29 _4684 = _32(_42._m6[13u])._m0[5u];
                float _4692 = _3697 * (-uintBitsToFloat(_4684._m0[3].y));
                float _4696 = _3697 * _4673;
                _29 _4699 = _32(_42._m6[13u])._m0[5u];
                float _4707 = _4673 * (-uintBitsToFloat(_4699._m0[3].y));
                _29 _4715 = _32(_42._m6[13u])._m0[5u];
                _29 _4735 = _32(_42._m6[13u])._m0[5u];
                _29 _4747 = _32(_42._m6[13u])._m0[5u];
                _29 _4762 = _32(_42._m6[13u])._m0[5u];
                float _4771 = fma(_3947, -uintBitsToFloat(_4762._m0[3].z), fma(_3897, -uintBitsToFloat(_4735._m0[3].x), _4692));
                float _4774 = 0.0 + _4771;
                _213 = 1;
                _29 _4780 = _32(_42._m6[13u])._m0[1u];
                _214 = uintBitsToFloat(_4780._m0[0].x);
                _29 _4785 = _32(_42._m6[13u])._m0[1u];
                _215 = uintBitsToFloat(_4785._m0[0].y);
                _29 _4790 = _32(_42._m6[13u])._m0[1u];
                _216 = uintBitsToFloat(_4790._m0[0].z);
                _217 = spvNClamp(_4774, 0.0, 1.0);
                _218 = _4424;
                _219 = spvNClamp(fma(_3947, _4681, fma(_3897, _4677, _4696)), 0.0, 1.0);
                _220 = spvNClamp(fma(_4681, -uintBitsToFloat(_4747._m0[3].z), fma(_4677, -uintBitsToFloat(_4715._m0[3].x), _4707)), 0.0, 1.0);
                _221 = _160;
                _222 = 1.0;
                _223 = _4771;
                _224 = _4488;
                _225 = _161;
                _226 = _162;
                _227 = 1.0;
                _228 = floatBitsToInt(_185);
                _229 = _199;
                _230 = _200;
                _231 = _201;
                _232 = _202;
                _233 = _203;
                _234 = _204;
                _235 = _205;
                _236 = _206;
                _237 = _207;
                _238 = _208;
                _239 = _209;
                _240 = _210;
                _241 = _211;
                _242 = _212;
            }
            else
            {
                _29 _4801 = _32(_42._m6[10u])._m0[37u];
                int _4806 = (((floatBitsToInt(_3284) + 1073741823) + _174) + int(_4801._m0[1].x)) << 2;
                _29 _4808 = _32(_42._m6[8u])._m0[20u];
                int _4812 = _4806 + int(_4808._m0[1].x);
                _29 _4820 = _32(_42._m6[8u])._m0[20u];
                uint _4825 = uint(_4812);
                uint _4835 = _35(_42._m0)._m0[108u].x;
                uint _4840 = _35(_42._m0)._m0[108u].y;
                uint64_t _4850 = _10(((uint64_t(_4840) << 32u) | uint64_t(_4835)) + (uint64_t(((uint(int(_4820._m0[1].y) + (int((uint(_4812) < uint(_4806)) ? 4294967295u : 0u) & 1)) << 2u) | (_4825 >> 30u)) & 1023u) * 16ul))._m0;
                uint _4855 = uintPointer(_4850 + uint64_t(_4825 & 1073741823u)).value;
                float _4856 = uintBitsToFloat(_4855);
                int _4862 = (floatBitsToInt(_4856) * 96) + 16;
                _29 _4865 = _32(_42._m6[8u])._m0[20u];
                int _4869 = _4862 + int(_4865._m0[2].x);
                _29 _4878 = _32(_42._m6[8u])._m0[20u];
                uint _4883 = uint(_4869);
                uint _4893 = _35(_42._m0)._m0[108u].x;
                uint _4898 = _35(_42._m0)._m0[108u].y;
                uint64_t _4908 = _10(((uint64_t(_4898) << 32u) | uint64_t(_4893)) + (uint64_t(((uint(int(_4878._m0[2].y) + (int((uint(_4869) < uint(_4862)) ? 4294967295u : 0u) & 1)) << 2u) | (_4883 >> 30u)) & 1023u) * 16ul))._m0;
                uint _4913 = uintPointer(_4908 + uint64_t(_4883 & 1073741823u)).value;
                if (!(_4913 != 5u))
                {
                    _213 = 0;
                    _214 = _198;
                    _215 = _197;
                    _216 = _196;
                    _217 = _195;
                    _218 = _194;
                    _219 = _193;
                    _220 = _192;
                    _221 = _191;
                    _222 = _190;
                    _223 = _189;
                    _224 = _188;
                    _225 = _187;
                    _226 = _186;
                    _227 = _175;
                    _228 = floatBitsToInt(_185);
                    _229 = _199;
                    _230 = _200;
                    _231 = _201;
                    _232 = _202;
                    _233 = _203;
                    _234 = _204;
                    _235 = _205;
                    _236 = _206;
                    _237 = _207;
                    _238 = _208;
                    _239 = _209;
                    _240 = _210;
                    _241 = _211;
                    _242 = _212;
                }
                else
                {
                    int _4925 = (floatBitsToInt(_4856) * 96) + 32;
                    int _4928 = _4925 + 64;
                    int _4929 = _4925 + 16;
                    int _4930 = _4925 + 32;
                    int _4932 = _4925 + 48;
                    _29 _4934 = _32(_42._m6[8u])._m0[20u];
                    int _4938 = _4928 + int(_4934._m0[2].x);
                    _29 _4946 = _32(_42._m6[8u])._m0[20u];
                    int _4951 = _4938 + 4;
                    uint _4959 = uint(_4951);
                    uint _4969 = _35(_42._m0)._m0[108u].x;
                    uint _4974 = _35(_42._m0)._m0[108u].y;
                    uint64_t _4984 = _10(((uint64_t(_4974) << 32u) | uint64_t(_4969)) + (uint64_t(((uint((int(_4946._m0[2].y) + (int((uint(_4938) < uint(_4928)) ? 4294967295u : 0u) & 1)) + (int((uint(_4951) < uint(_4938)) ? 4294967295u : 0u) & 1)) << 2u) | (_4959 >> 30u)) & 1023u) * 16ul))._m0;
                    uint _4989 = uintPointer(_4984 + uint64_t(_4959 & 1073741823u)).value;
                    _29 _4992 = _32(_42._m6[8u])._m0[20u];
                    int _4996 = _4925 + int(_4992._m0[2].x);
                    _29 _5004 = _32(_42._m6[8u])._m0[20u];
                    uint _5009 = uint(_4996);
                    uint _5019 = _35(_42._m0)._m0[108u].x;
                    uint _5024 = _35(_42._m0)._m0[108u].y;
                    uint64_t _5034 = _10(((uint64_t(_5024) << 32u) | uint64_t(_5019)) + (uint64_t(((uint(int(_5004._m0[2].y) + (int((uint(_4996) < uint(_4925)) ? 4294967295u : 0u) & 1)) << 2u) | (_5009 >> 30u)) & 1023u) * 16ul))._m0;
                    uvec4 _5039 = uvec4Pointer(_5034 + uint64_t(_5009 & 1073741823u)).value;
                    float _5044 = uintBitsToFloat(_5039.x);
                    float _5045 = uintBitsToFloat(_5039.y);
                    float _5046 = uintBitsToFloat(_5039.z);
                    _29 _5049 = _32(_42._m6[8u])._m0[20u];
                    int _5053 = _4929 + int(_5049._m0[2].x);
                    _29 _5061 = _32(_42._m6[8u])._m0[20u];
                    uint _5066 = uint(_5053);
                    uint _5076 = _35(_42._m0)._m0[108u].x;
                    uint _5081 = _35(_42._m0)._m0[108u].y;
                    uint64_t _5091 = _10(((uint64_t(_5081) << 32u) | uint64_t(_5076)) + (uint64_t(((uint(int(_5061._m0[2].y) + (int((uint(_5053) < uint(_4929)) ? 4294967295u : 0u) & 1)) << 2u) | (_5066 >> 30u)) & 1023u) * 16ul))._m0;
                    uvec4 _5096 = uvec4Pointer(_5091 + uint64_t(_5066 & 1073741823u)).value;
                    float _5104 = uintBitsToFloat(_5096.w);
                    _29 _5106 = _32(_42._m6[8u])._m0[20u];
                    int _5110 = _4930 + int(_5106._m0[2].x);
                    _29 _5118 = _32(_42._m6[8u])._m0[20u];
                    uint _5123 = uint(_5110);
                    uint _5133 = _35(_42._m0)._m0[108u].x;
                    uint _5138 = _35(_42._m0)._m0[108u].y;
                    uint64_t _5148 = _10(((uint64_t(_5138) << 32u) | uint64_t(_5133)) + (uint64_t(((uint(int(_5118._m0[2].y) + (int((uint(_5110) < uint(_4930)) ? 4294967295u : 0u) & 1)) << 2u) | (_5123 >> 30u)) & 1023u) * 16ul))._m0;
                    uvec4 _5153 = uvec4Pointer(_5148 + uint64_t(_5123 & 1073741823u)).value;
                    _29 _5163 = _32(_42._m6[8u])._m0[20u];
                    int _5167 = _4932 + int(_5163._m0[2].x);
                    _29 _5175 = _32(_42._m6[8u])._m0[20u];
                    uint _5180 = uint(_5167);
                    uint _5190 = _35(_42._m0)._m0[108u].x;
                    uint _5195 = _35(_42._m0)._m0[108u].y;
                    uint64_t _5205 = _10(((uint64_t(_5195) << 32u) | uint64_t(_5190)) + (uint64_t(((uint(int(_5175._m0[2].y) + (int((uint(_5167) < uint(_4932)) ? 4294967295u : 0u) & 1)) << 2u) | (_5180 >> 30u)) & 1023u) * 16ul))._m0;
                    uvec4 _5210 = uvec4Pointer(_5205 + uint64_t(_5180 & 1073741823u)).value;
                    if (!(_4913 != 0u))
                    {
                        float _5228 = _1159 + (-uintBitsToFloat(_5096.y));
                        float _5235 = _1357 + (-uintBitsToFloat(_5096.x));
                        float _5242 = _1365 + (-uintBitsToFloat(_5096.z));
                        float _5246 = _5228 * _5228;
                        float _5256 = fma(_5242, _5242, fma(_5235, _5235, _5246));
                        float _5259 = inversesqrt(_5256);
                        float _5263 = _5228 * _5259;
                        float _5267 = _5235 * _5259;
                        float _5271 = _5242 * _5259;
                        float _5274 = sqrt(_5256);
                        float _5284 = (-_1579) + (-_5263);
                        float _5294 = (-_1589) + (-_5267);
                        float _5304 = (-_1599) + (-_5271);
                        float _5311 = _3697 * (-_5263);
                        float _5315 = _5284 * _5284;
                        float _5336 = fma(_3947, -_5271, fma(_3897, -_5267, _5311));
                        float _5350 = uintBitsToFloat(_5039.w) * _5274;
                        float _5353 = 0.0 + _5336;
                        float _5359 = inversesqrt(fma(_5304, _5304, fma(_5294, _5294, _5315)));
                        float _5368 = _5350 * _5350;
                        float _5378 = spvNClamp(fma(-_5368, _5368, 1.0), 0.0, 1.0);
                        float _5381 = 1.0 / fma(uintBitsToFloat(_5153.z), _5256, fma(uintBitsToFloat(_5153.y), _5274, uintBitsToFloat(_5153.x)));
                        float _5385 = _5378 * _5378;
                        float _5389 = _5284 * _5359;
                        float _5393 = _5294 * _5359;
                        float _5397 = _5304 * _5359;
                        float _5401 = _3697 * _5389;
                        float _5408 = _5263 * (-_5389);
                        float _5412 = _5385 * _5381;
                        _243 = _5263;
                        _244 = _5045;
                        _245 = _5267;
                        _246 = 1.0;
                        _247 = _5271;
                        _248 = _5044;
                        _249 = _5046;
                        _250 = _5336;
                        _251 = _5412;
                        _252 = _4424;
                        _253 = spvNClamp(_5353, 0.0, 1.0);
                        _254 = spvNClamp(fma(_3947, _5397, fma(_3897, _5393, _5401)), 0.0, 1.0);
                        _255 = spvNClamp(fma(-_5271, _5397, fma(-_5267, _5393, _5408)), 0.0, 1.0);
                        _256 = _5412;
                        _257 = floatBitsToInt(_185);
                        _258 = 1;
                    }
                    else
                    {
                        if (!(_4913 != 1u))
                        {
                            float _5457 = _1159 + (-uintBitsToFloat(_5096.y));
                            float _5464 = _1357 + (-uintBitsToFloat(_5096.x));
                            float _5471 = _1365 + (-uintBitsToFloat(_5096.z));
                            float _5474 = 1.0 / uintBitsToFloat(_4989);
                            float _5478 = _5457 * _5457;
                            float _5488 = fma(_5471, _5471, fma(_5464, _5464, _5478));
                            float _5491 = inversesqrt(_5488);
                            float _5494 = sqrt(_5488);
                            float _5498 = _5457 * _5491;
                            float _5502 = _5464 * _5491;
                            float _5506 = _5471 * _5491;
                            float _5516 = (-_1579) + (-_5498);
                            float _5526 = (-_1589) + (-_5502);
                            float _5530 = uintBitsToFloat(_5210.y) * _5498;
                            float _5540 = (-_1599) + (-_5506);
                            float _5544 = _5516 * _5516;
                            float _5553 = _5494 * _5474;
                            float _5556 = spvNClamp(_5553, 0.0, 1.0);
                            float _5566 = fma(uintBitsToFloat(_5210.z), _5506, fma(uintBitsToFloat(_5210.x), _5502, _5530));
                            float _5570 = _5556 * _5556;
                            bool _5592 = ((_5566 >= uintBitsToFloat(_5153.w)) || isnan(_5566)) || isnan(uintBitsToFloat(_5153.w));
                            float _5595 = _5570 * _5570;
                            float _5598 = inversesqrt(fma(_5540, _5540, fma(_5526, _5526, _5544)));
                            float _5602 = _5570 * _5595;
                            float _5606 = _5516 * _5598;
                            float _259 = _5516;
                            if (!_5592)
                            {
                                _259 = 0.0;
                            }
                            float _260 = _259;
                            if (_5592)
                            {
                                bool _5622 = ((uintBitsToFloat(_5096.w) >= _5566) || isnan(uintBitsToFloat(_5096.w))) || isnan(_5566);
                                float _261 = _5104;
                                if (_5622)
                                {
                                    float _5630 = uintBitsToFloat(_5096.w) + (-uintBitsToFloat(_5153.w));
                                    _261 = _5630;
                                }
                                float _262 = uintBitsToFloat(_5153.w);
                                if (_5622)
                                {
                                    float _5640 = (-uintBitsToFloat(_5153.w)) + _5566;
                                    _262 = _5640;
                                }
                                float _263 = _259;
                                if (_5622)
                                {
                                    float _5646 = 1.0 / _261;
                                    _263 = _5646;
                                }
                                float _264 = _262;
                                if (_5622)
                                {
                                    float _5653 = _262 * _263;
                                    _264 = spvNClamp(_5653, 0.0, 1.0);
                                }
                                float _265 = _263;
                                if (!_5622)
                                {
                                    _265 = 1.0;
                                }
                                float _266 = _5570;
                                if (_5622)
                                {
                                    _266 = log2(abs(_264));
                                }
                                float _267 = _266;
                                if (_5622)
                                {
                                    float _5676 = uintBitsToFloat(_5210.w) * _266;
                                    _267 = _5676;
                                }
                                float _268 = _265;
                                if (_5622)
                                {
                                    _268 = exp2(_267);
                                }
                                _260 = _268;
                            }
                            bool _5687 = _260 > 0.0;
                            float _5690 = _5526 * _5598;
                            float _5694 = _3697 * _5606;
                            float _5701 = _5498 * (-_5606);
                            float _5705 = _5540 * _5598;
                            float _5709 = _5602 * fma(_5556, -6.0, 7.0);
                            float _5753 = _3697 * (-_5498);
                            float _269 = _5566;
                            if (!_5687)
                            {
                                _269 = 0.0;
                            }
                            float _270 = _269;
                            if (_5687)
                            {
                                float _5769 = uintBitsToFloat(_5039.w) * _5494;
                                float _5778 = _5769 * _5769;
                                float _5781 = 1.0 / fma(uintBitsToFloat(_5153.z), _5488, fma(uintBitsToFloat(_5153.y), _5494, uintBitsToFloat(_5153.x)));
                                float _5791 = spvNClamp(fma(-_5778, _5778, 1.0), 0.0, 1.0);
                                float _5795 = _5791 * _5791;
                                float _5799 = _5795 * _5781;
                                float _5803 = _5799 * _260;
                                _270 = _5803;
                            }
                            float _5816 = (((uintBitsToFloat(_4989) != 0.0) || isnan(uintBitsToFloat(_4989))) ? _5709 : 1.0) * _270;
                            float _5824 = fma(_3947, -_5506, fma(_3897, -_5502, _5753));
                            float _5827 = 0.0 + _5824;
                            _243 = _5498;
                            _244 = _5045;
                            _245 = _5502;
                            _246 = 1.0;
                            _247 = _5506;
                            _248 = _5044;
                            _249 = _5046;
                            _250 = _5824;
                            _251 = _5816;
                            _252 = _4424;
                            _253 = spvNClamp(_5827, 0.0, 1.0);
                            _254 = spvNClamp(fma(_3947, _5705, fma(_3897, _5690, _5694)), 0.0, 1.0);
                            _255 = spvNClamp(fma(-_5506, _5705, fma(-_5502, _5690, _5701)), 0.0, 1.0);
                            _256 = _5816;
                            _257 = floatBitsToInt(_185);
                            _258 = 1;
                        }
                        else
                        {
                            if (!(_4913 != 2u))
                            {
                                float _5843 = _1159 + (-uintBitsToFloat(_5096.y));
                                float _5850 = _1357 + (-uintBitsToFloat(_5096.x));
                                float _5857 = _1365 + (-uintBitsToFloat(_5096.z));
                                float _5860 = _4395 * 2.0;
                                float _5864 = _5843 * _5843;
                                float _5869 = fma(_3897, _5860, _1589);
                                float _5879 = fma(_3947, _5860, _1599);
                                float _5884 = fma(_5857, _5857, fma(_5850, _5850, _5864));
                                float _5887 = inversesqrt(_5884);
                                float _5890 = sqrt(_5884);
                                float _5894 = _5850 * _5887;
                                float _5898 = _5843 * _5887;
                                float _5902 = _5857 * _5887;
                                float _5907 = fma(_3697, _5860, _1579);
                                float _5911 = _5890 * _5894;
                                float _5915 = _5890 * _5898;
                                float _5919 = _5890 * _5902;
                                float _5923 = uintBitsToFloat(_5039.w) * _5890;
                                float _5927 = _5911 * _5869;
                                float _5931 = _5923 * _5923;
                                float _5952 = spvNClamp(fma(-_5931, _5931, 1.0), 0.0, 1.0);
                                float _5960 = fma(-_5919, _5879, fma(-_5915, _5907, -_5927));
                                float _5965 = fma(_5907, _5960, _5915);
                                float _5970 = fma(_5869, _5960, _5911);
                                float _5975 = fma(_5879, _5960, _5919);
                                float _5979 = _5965 * _5965;
                                float _5996 = uintBitsToFloat(_5096.w) * sqrt(fma(_5975, _5975, fma(_5970, _5970, _5979)));
                                float _6000 = uintBitsToFloat(_5096.w) * _5890;
                                float _6003 = 1.0 / _6000;
                                float _6006 = 1.0 / _5996;
                                float _6018 = 1.0 / spvNClamp(fma(_6003, 0.3333333432674407958984375, _4456), 0.0, 1.0);
                                float _6021 = 0.0 + _6006;
                                float _6024 = spvNClamp(_6021, 0.0, 1.0);
                                float _6032 = fma(_5965, _6024, -_5915);
                                float _6040 = fma(_5970, _6024, -_5911);
                                float _6048 = fma(_5975, _6024, -_5919);
                                float _6052 = _6032 * _6032;
                                float _6061 = _4456 * _6018;
                                float _6070 = _6061 * _6061;
                                float _6073 = inversesqrt(fma(_6048, _6048, fma(_6040, _6040, _6052)));
                                float _6077 = _6032 * _6073;
                                float _6081 = _6040 * _6073;
                                float _6085 = _6048 * _6073;
                                float _6088 = spvNMax(_6000, 1.0);
                                float _6095 = (-_1579) + _6077;
                                float _6102 = (-_1589) + _6081;
                                float _6109 = (-_1599) + _6085;
                                float _6113 = _3697 * _6077;
                                float _6117 = _6095 * _6095;
                                float _6121 = _6088 * _6088;
                                float _6125 = _5952 * _5952;
                                float _6138 = 1.0 / _6121;
                                float _6158 = _3697 * (-_5898);
                                float _6169 = inversesqrt(fma(_6109, _6109, fma(_6102, _6102, _6117)));
                                float _6181 = _6125 * _6138;
                                float _6185 = _6070 * _6181;
                                float _6189 = _6095 * _6169;
                                float _6193 = _6102 * _6169;
                                float _6197 = _6109 * _6169;
                                float _6201 = _6077 * _6189;
                                float _6205 = _3697 * _6189;
                                _243 = _5898;
                                _244 = _5045;
                                _245 = _5894;
                                _246 = 1.0;
                                _247 = _5902;
                                _248 = _5044;
                                _249 = _5046;
                                _250 = fma(_3947, -_5902, fma(_3897, -_5894, _6158));
                                _251 = _6181;
                                _252 = _4424;
                                _253 = spvNClamp(fma(_3947, _6085, fma(_3897, _6081, _6113)), 0.0, 1.0);
                                _254 = spvNClamp(fma(_3947, _6197, fma(_3897, _6193, _6205)), 0.0, 1.0);
                                _255 = spvNClamp(fma(_6085, _6197, fma(_6081, _6193, _6201)), 0.0, 1.0);
                                _256 = _6185;
                                _257 = floatBitsToInt(_185);
                                _258 = 1;
                            }
                            else
                            {
                                uint _6243 = uint(int(min(uint(floatBitsToInt(uintBitsToFloat(_4913)) + (-100)), 4u)) << 2) >> 2u;
                                uint _6247 = _26(_42._m6[9u])._m0[_6243 >> 2u][_6243 & 3u];
                                if (!(_6247 == 14992u))
                                {
                                    _272 = _6247 == 17888u;
                                    if (!_272)
                                    {
                                        _273 = _6247 == 16464u;
                                        if (!_273)
                                        {
                                            uint _6276 = _35(_42._m0)._m0[100u].x;
                                            float _6277 = uintBitsToFloat(_6276);
                                            int _274 = floatBitsToInt(_1478);
                                            int _275 = floatBitsToInt(_101);
                                            int _276 = floatBitsToInt(_100);
                                            int _277 = floatBitsToInt(_1599);
                                            if (_6276 != 0u)
                                            {
                                                int _6286 = floatBitsToInt(_6277) & 255;
                                                int _278 = floatBitsToInt(_1478);
                                                if (uint(_6286) != 0u)
                                                {
                                                    int _6301 = (123 - _6286) << 23;
                                                    float _6308 = spvNClamp(_1478, 0.0, 1.0) * uintBitsToFloat(uint((_6286 + 131) << 23));
                                                    float _6311 = floor(_6308);
                                                    if (uint(_6286) > 10u)
                                                    {
                                                        float _6321 = _6311 * 0.0625;
                                                        float _6324 = floor(_6321);
                                                        float _6331 = _6321 + (-_6324);
                                                        float _6336 = _6311 * uintBitsToFloat(uint(_6301));
                                                        float _6343 = _6331 + (-_6336);
                                                        float _6346 = _6343 + (-0.5);
                                                        float _6353 = _6324 + ceil(_6346);
                                                        _279 = _6353;
                                                    }
                                                    else
                                                    {
                                                        float _6356 = _6311 * 0.0625;
                                                        float _6359 = _6356 + (-0.5);
                                                        float _6364 = _6311 * uintBitsToFloat(uint(_6301));
                                                        float _6371 = _6359 + (-_6364);
                                                        _279 = ceil(_6371);
                                                    }
                                                    float _6384 = _279 / float(uint((1 << _6286) - 1));
                                                    _278 = floatBitsToInt(_6384);
                                                }
                                                int _6389 = floatBitsToInt(_6277) & 255;
                                                int _280 = floatBitsToInt(_101);
                                                if (uint(_6389) != 0u)
                                                {
                                                    int _6398 = (123 - _6389) << 23;
                                                    float _6405 = spvNClamp(_101, 0.0, 1.0) * uintBitsToFloat(uint((_6389 + 131) << 23));
                                                    float _6408 = floor(_6405);
                                                    if (uint(_6389) > 10u)
                                                    {
                                                        float _6416 = _6408 * 0.0625;
                                                        float _6419 = floor(_6416);
                                                        float _6426 = _6416 + (-_6419);
                                                        float _6431 = _6408 * uintBitsToFloat(uint(_6398));
                                                        float _6438 = _6426 + (-_6431);
                                                        float _6441 = _6438 + (-0.5);
                                                        float _6448 = _6419 + ceil(_6441);
                                                        _281 = _6448;
                                                    }
                                                    else
                                                    {
                                                        float _6451 = _6408 * 0.0625;
                                                        float _6454 = _6451 + (-0.5);
                                                        float _6459 = _6408 * uintBitsToFloat(uint(_6398));
                                                        float _6466 = _6454 + (-_6459);
                                                        _281 = ceil(_6466);
                                                    }
                                                    float _6479 = _281 / float(uint((1 << _6389) - 1));
                                                    _280 = floatBitsToInt(_6479);
                                                }
                                                int _6484 = floatBitsToInt(_6277) & 255;
                                                int _282 = floatBitsToInt(_100);
                                                if (uint(_6484) != 0u)
                                                {
                                                    int _6493 = (123 - _6484) << 23;
                                                    float _6500 = spvNClamp(_100, 0.0, 1.0) * uintBitsToFloat(uint((_6484 + 131) << 23));
                                                    float _6503 = floor(_6500);
                                                    if (uint(_6484) > 10u)
                                                    {
                                                        float _6511 = _6503 * 0.0625;
                                                        float _6514 = floor(_6511);
                                                        float _6521 = _6511 + (-_6514);
                                                        float _6526 = _6503 * uintBitsToFloat(uint(_6493));
                                                        float _6533 = _6521 + (-_6526);
                                                        float _6536 = _6533 + (-0.5);
                                                        float _6543 = _6514 + ceil(_6536);
                                                        _283 = _6543;
                                                    }
                                                    else
                                                    {
                                                        float _6546 = _6503 * 0.0625;
                                                        float _6549 = _6546 + (-0.5);
                                                        float _6554 = _6503 * uintBitsToFloat(uint(_6493));
                                                        float _6561 = _6549 + (-_6554);
                                                        _283 = ceil(_6561);
                                                    }
                                                    float _6574 = _283 / float(uint((1 << _6484) - 1));
                                                    _282 = floatBitsToInt(_6574);
                                                }
                                                int _6580 = int(_6276 >> 8u) & 255;
                                                int _284 = floatBitsToInt(_1599);
                                                if (uint(_6580) != 0u)
                                                {
                                                    if (uint(_6580) == 2u)
                                                    {
                                                        float _6597 = spvNClamp(_1599, 0.0, 1.0) * 16384.0;
                                                        float _6600 = floor(_6597);
                                                        float _6603 = _6600 * 0.0625;
                                                        float _6606 = _6603 + (-0.5);
                                                        float _6611 = _6600 * 6.103515625e-05;
                                                        float _6618 = _6606 + (-_6611);
                                                        float _6621 = ceil(_6618);
                                                        float _6629 = 0.0 + ((_6621 < 192.0) ? 0.0 : 1.0);
                                                        float _6638 = _6629 + ((_6621 < 512.0) ? 0.0 : 1.0);
                                                        float _6647 = _6638 + ((_6621 < 832.0) ? 0.0 : 1.0);
                                                        float _6652 = _6647 / 3.0;
                                                        _284 = floatBitsToInt(_6652);
                                                    }
                                                    else
                                                    {
                                                        int _6658 = (123 - _6580) << 23;
                                                        float _6665 = spvNClamp(_1599, 0.0, 1.0) * uintBitsToFloat(uint((_6580 + 131) << 23));
                                                        float _6668 = floor(_6665);
                                                        if (uint(_6580) > 10u)
                                                        {
                                                            float _6676 = _6668 * 0.0625;
                                                            float _6679 = floor(_6676);
                                                            float _6686 = _6676 + (-_6679);
                                                            float _6691 = _6668 * uintBitsToFloat(uint(_6658));
                                                            float _6698 = _6686 + (-_6691);
                                                            float _6701 = _6698 + (-0.5);
                                                            float _6708 = _6679 + ceil(_6701);
                                                            _285 = _6708;
                                                        }
                                                        else
                                                        {
                                                            float _6711 = _6668 * 0.0625;
                                                            float _6714 = _6711 + (-0.5);
                                                            float _6719 = _6668 * uintBitsToFloat(uint(_6658));
                                                            float _6726 = _6714 + (-_6719);
                                                            _285 = ceil(_6726);
                                                        }
                                                        float _6739 = _285 / float(uint((1 << _6580) - 1));
                                                        _284 = floatBitsToInt(_6739);
                                                    }
                                                }
                                                _274 = _278;
                                                _275 = _280;
                                                _276 = _282;
                                                _277 = _284;
                                            }
                                            _92.x = uintBitsToFloat(uint(_274));
                                            _92.y = uintBitsToFloat(uint(_275));
                                            _92.z = uintBitsToFloat(uint(_276));
                                            _92.w = uintBitsToFloat(uint(_277));
                                            return;
                                        }
                                    }
                                }
                                if (!_272)
                                {
                                    if (!_273)
                                    {
                                        float _6772 = _1159 + (-uintBitsToFloat(_5096.y));
                                        float _6779 = _1357 + (-uintBitsToFloat(_5096.x));
                                        float _6786 = _1365 + (-uintBitsToFloat(_5096.z));
                                        float _6789 = _4395 * 2.0;
                                        float _6793 = _6772 * _6772;
                                        float _6798 = fma(_3897, _6789, _1589);
                                        float _6808 = fma(_3947, _6789, _1599);
                                        float _6813 = fma(_6786, _6786, fma(_6779, _6779, _6793));
                                        float _6816 = inversesqrt(_6813);
                                        float _6819 = sqrt(_6813);
                                        float _6823 = _6779 * _6816;
                                        float _6827 = _6772 * _6816;
                                        float _6831 = _6786 * _6816;
                                        float _6836 = fma(_3697, _6789, _1579);
                                        float _6840 = _6819 * _6823;
                                        float _6844 = _6819 * _6827;
                                        float _6848 = _6819 * _6831;
                                        float _6855 = (-uintBitsToFloat(_4989)) + _6819;
                                        float _6859 = _6840 * _6798;
                                        float _6875 = spvNMax(_6855, 0.001000000047497451305389404296875);
                                        float _6883 = fma(-_6848, _6808, fma(-_6844, _6836, -_6859));
                                        float _6892 = fma(_6836, _6883, _6844);
                                        float _6897 = fma(_6798, _6883, _6840);
                                        float _6902 = fma(_6808, _6883, _6848);
                                        float _6906 = _6892 * _6892;
                                        float _6909 = 1.0 / fma(_6875, _6875, 1.0);
                                        float _6926 = uintBitsToFloat(_5096.w) * sqrt(fma(_6902, _6902, fma(_6897, _6897, _6906)));
                                        float _6930 = uintBitsToFloat(_5096.w) * _6819;
                                        float _6933 = 1.0 / _6926;
                                        float _6936 = 1.0 / _6930;
                                        float _6939 = 0.0 + _6933;
                                        float _6942 = spvNClamp(_6939, 0.0, 1.0);
                                        float _6950 = fma(_6892, _6942, -_6844);
                                        float _6958 = fma(_6897, _6942, -_6840);
                                        float _6966 = fma(_6902, _6942, -_6848);
                                        float _6970 = _6950 * _6950;
                                        float _6985 = 1.0 / spvNClamp(fma(_6936, 0.3333333432674407958984375, _4456), 0.0, 1.0);
                                        float _6993 = inversesqrt(fma(_6966, _6966, fma(_6958, _6958, _6970)));
                                        float _6997 = uintBitsToFloat(_5039.w) * _6819;
                                        float _7011 = _6997 * _6997;
                                        float _7022 = _4456 * _6985;
                                        float _7032 = spvNClamp(fma(-_7011, _7011, 1.0), 0.0, 1.0);
                                        float _7036 = fma(spvNClamp(fma(_4291, 2.1276595592498779296875, -0.063829787075519561767578125), 0.0, 1.0), 0.670000016689300537109375, 0.02999999932944774627685546875) * _6909;
                                        float _7040 = _7022 * _7022;
                                        float _7044 = _7032 * _7032;
                                        float _7048 = _6950 * _6993;
                                        float _7052 = _6958 * _6993;
                                        float _7056 = _6966 * _6993;
                                        float _7060 = _7040 * _7036;
                                        float _7067 = (-_1579) + _7048;
                                        float _7074 = (-_1589) + _7052;
                                        float _7081 = (-_1599) + _7056;
                                        float _7085 = _3697 * _7048;
                                        float _7089 = _7067 * _7067;
                                        float _7093 = _7044 * _7060;
                                        float _7097 = _7044 * _6909;
                                        float _7114 = _3697 * (-_6827);
                                        float _7146 = inversesqrt(fma(_7081, _7081, fma(_7074, _7074, _7089)));
                                        float _7150 = _7067 * _7146;
                                        float _7154 = _7074 * _7146;
                                        float _7158 = _7081 * _7146;
                                        float _7162 = _7048 * _7150;
                                        float _7166 = _3697 * _7150;
                                        _243 = _6827;
                                        _244 = _5045;
                                        _245 = _6823;
                                        _246 = 1.0;
                                        _247 = _6831;
                                        _248 = _5044;
                                        _249 = _5046;
                                        _250 = fma(_3947, -_6831, fma(_3897, -_6823, _7114));
                                        _251 = _7097;
                                        _252 = _4424;
                                        _253 = spvNClamp(fma(_3947, _7056, fma(_3897, _7052, _7085)), 0.0, 1.0);
                                        _254 = spvNClamp(fma(_3947, _7158, fma(_3897, _7154, _7166)), 0.0, 1.0);
                                        _255 = spvNClamp(fma(_7056, _7158, fma(_7052, _7154, _7162)), 0.0, 1.0);
                                        _256 = _7093;
                                        _257 = floatBitsToInt(_185);
                                        _258 = 1;
                                    }
                                }
                                if ((false || _273) || _272)
                                {
                                    if (!_272)
                                    {
                                        _273 = false;
                                        float _7211 = (-0.0) + unpackHalf2x16(_5039.z).y;
                                        float _7217 = (-0.0) + unpackHalf2x16(_5096.x).y;
                                        float _7223 = (-0.0) + unpackHalf2x16(_5039.x).y;
                                        float _7227 = _1159 * _7211;
                                        float _7233 = (-0.0) + unpackHalf2x16(_5039.z).x;
                                        float _7237 = _1159 * _7217;
                                        float _7243 = (-0.0) + unpackHalf2x16(_5096.x).x;
                                        float _7247 = _1159 * _7223;
                                        float _7253 = (-0.0) + unpackHalf2x16(_5039.x).x;
                                        float _7264 = (-0.0) + unpackHalf2x16(_5039.w).x;
                                        float _7275 = (-0.0) + unpackHalf2x16(_5096.y).x;
                                        float _7286 = (-0.0) + unpackHalf2x16(_5039.y).x;
                                        float _7297 = (-0.0) + unpackHalf2x16(_5039.w).y;
                                        float _7308 = (-0.0) + unpackHalf2x16(_5096.y).y;
                                        float _7319 = (-0.0) + unpackHalf2x16(_5039.y).y;
                                        float _7323 = _7297 + fma(_1365, _7264, fma(_1357, _7233, _7227));
                                        float _7327 = _7308 + fma(_1365, _7275, fma(_1357, _7243, _7237));
                                        float _7331 = _7319 + fma(_1365, _7286, fma(_1357, _7253, _7247));
                                        float _7337 = abs(_7323) * 2.0;
                                        _286 = _7337;
                                        float _7343 = abs(_7327) * 2.0;
                                        _287 = _7343;
                                        float _7349 = abs(_7331) * 2.0;
                                        _288 = _7349;
                                        _289 = ((_288 <= 1.0) && (!((_286 > 1.0) || isnan(_286)))) && (_287 <= 1.0);
                                    }
                                    if ((!_289) && (!_272))
                                    {
                                        _243 = 0.0;
                                        _244 = 0.0;
                                        _245 = 0.0;
                                        _246 = 0.0;
                                        _247 = 0.0;
                                        _248 = 0.0;
                                        _249 = 0.0;
                                        _250 = 0.0;
                                        _251 = 0.0;
                                        _252 = 0.0;
                                        _253 = 0.0;
                                        _254 = 0.0;
                                        _255 = 0.0;
                                        _256 = 0.0;
                                        _257 = floatBitsToInt(_185);
                                        _258 = 0;
                                    }
                                    else
                                    {
                                        if (!_272)
                                        {
                                            float _7385 = (-uintBitsToFloat(_5153.x)) + 1.0;
                                            float _7402 = float(int(_5096.z >> 8u) & 255);
                                            float _7408 = float(floatBitsToInt(uintBitsToFloat(_5096.z)) & 255);
                                            float _7417 = (-_7402) + float(int(_5096.w >> 8u) & 255);
                                            float _7426 = (-_7408) + float(floatBitsToInt(_5104) & 255);
                                            float _7429 = float(int(_5096.z >> 16u) & 255);
                                            float _7432 = _7417 * 0.0039215688593685626983642578125;
                                            float _7438 = _7426 * 0.0039215688593685626983642578125;
                                            float _7457 = (-_7429) + float(int(_5096.w >> 16u) & 255);
                                            float _7460 = 1.0 / _7432;
                                            float _7468 = _7457 * 0.0039215688593685626983642578125;
                                            float _7471 = 1.0 / _7438;
                                            float _7474 = 1.0 / _7468;
                                            float _7478 = fma(_7402, -0.0039215688593685626983642578125, _286) * _7460;
                                            float _7481 = spvNClamp(_7478, 0.0, 1.0);
                                            float _7485 = _7481 * _7481;
                                            float _7489 = fma(_7408, -0.0039215688593685626983642578125, _288) * _7471;
                                            float _7492 = spvNClamp(_7489, 0.0, 1.0);
                                            float _7501 = fma(_7429, -0.0039215688593685626983642578125, _287) * _7474;
                                            float _7504 = spvNClamp(_7501, 0.0, 1.0);
                                            float _7515 = 0.0 + sqrt(fma(_7504, _7504, fma(_7492, _7492, _7485)));
                                            _243 = 0.0;
                                            _244 = 0.0;
                                            _245 = 0.0;
                                            _246 = 0.0;
                                            _247 = 0.0;
                                            _248 = 0.0;
                                            _249 = 0.0;
                                            _250 = 0.0;
                                            _251 = 0.0;
                                            _252 = 0.0;
                                            _253 = 0.0;
                                            _254 = 0.0;
                                            _255 = 0.0;
                                            _256 = 0.0;
                                            _257 = floatBitsToInt(fma(spvNClamp(_7515, 0.0, 1.0), _7385, uintBitsToFloat(_5153.x)));
                                            _258 = 0;
                                        }
                                        if (false || _272)
                                        {
                                            _272 = false;
                                            bool _7531 = _4913 != 103u;
                                            int _290 = floatBitsToInt(uintBitsToFloat(_6247)) >> 31;
                                            if (_7531)
                                            {
                                                _290 = 0;
                                            }
                                            _243 = _212;
                                            _244 = _211;
                                            _245 = _210;
                                            _246 = _209;
                                            _247 = _208;
                                            _248 = _207;
                                            _249 = _206;
                                            _250 = _205;
                                            _251 = _204;
                                            _252 = _203;
                                            _253 = _202;
                                            _254 = _201;
                                            _255 = _200;
                                            _256 = _199;
                                            _257 = floatBitsToInt(_185);
                                            _258 = _290;
                                            if (!_7531)
                                            {
                                                float _7544 = _1159 + (-uintBitsToFloat(_5096.y));
                                                float _7551 = _1357 + (-uintBitsToFloat(_5096.x));
                                                float _7558 = _1365 + (-uintBitsToFloat(_5096.z));
                                                float _7561 = 1.0 / uintBitsToFloat(_5153.w);
                                                float _7565 = _7544 * _7544;
                                                float _7579 = uintBitsToFloat(_5153.y) * _7544;
                                                float _7587 = inversesqrt(fma(_7558, _7558, fma(_7551, _7551, _7565)));
                                                float _7596 = fma(uintBitsToFloat(_5153.z), _7558, fma(uintBitsToFloat(_5153.x), _7551, _7579)) * _7561;
                                                float _7599 = spvNClamp(_7596, 0.0, 1.0);
                                                float _7621 = (-_1159) + fma(uintBitsToFloat(_5153.y), _7599, uintBitsToFloat(_5096.y));
                                                float _7625 = _7544 * _7587;
                                                float _7629 = _7551 * _7587;
                                                float _7633 = _7558 * _7587;
                                                float _7640 = (-_1357) + fma(uintBitsToFloat(_5153.x), _7599, uintBitsToFloat(_5096.x));
                                                float _7650 = (-_1579) + (-_7625);
                                                float _7660 = (-_1589) + (-_7629);
                                                float _7664 = _7621 * _7621;
                                                float _7671 = (-_1365) + fma(uintBitsToFloat(_5153.z), _7599, uintBitsToFloat(_5096.z));
                                                float _7675 = _7650 * _7650;
                                                float _7685 = (-_1599) + (-_7633);
                                                float _7710 = spvNMax(fma(_7671, _7671, fma(_7640, _7640, _7664)), 9.9999997473787516355514526367188e-05);
                                                float _7713 = inversesqrt(fma(_7685, _7685, fma(_7660, _7660, _7675)));
                                                float _7719 = inversesqrt(_7710);
                                                float _7723 = _7650 * _7713;
                                                float _7727 = _7660 * _7713;
                                                float _7731 = _7685 * _7713;
                                                float _7735 = _3697 * _7723;
                                                float _7739 = uintBitsToFloat(_5039.w) * sqrt(_7710);
                                                float _7746 = _7625 * (-_7723);
                                                float _7755 = _7739 * _7739;
                                                float _7775 = _7621 * _7719;
                                                float _7790 = _7640 * _7719;
                                                float _7800 = spvNClamp(fma(-_7755, _7755, 1.0), 0.0, 1.0);
                                                float _7804 = _3697 * _7775;
                                                float _7811 = _3697 * (-_7625);
                                                float _7815 = _7671 * _7719;
                                                float _7819 = _7719 * _7719;
                                                float _7828 = _7800 * _7800;
                                                float _7845 = _7819 * _7828;
                                                _243 = _7625;
                                                _244 = _5045;
                                                _245 = _7629;
                                                _246 = 1.0;
                                                _247 = _7633;
                                                _248 = _5044;
                                                _249 = _5046;
                                                _250 = fma(_3947, _7815, fma(_3897, _7790, _7804));
                                                _251 = _7845;
                                                _252 = _4424;
                                                _253 = spvNClamp(fma(_3947, -_7633, fma(_3897, -_7629, _7811)), 0.0, 1.0);
                                                _254 = spvNClamp(fma(_3947, _7731, fma(_3897, _7727, _7735)), 0.0, 1.0);
                                                _255 = spvNClamp(fma(-_7633, _7731, fma(-_7629, _7727, _7746)), 0.0, 1.0);
                                                _256 = 0.0;
                                                _257 = floatBitsToInt(_185);
                                                _258 = 1;
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                    _29 _7876 = _32(_42._m6[10u])._m0[0u];
                    float _7881 = _243 * uintBitsToFloat(_7876._m0[0].y);
                    _29 _7884 = _32(_42._m6[10u])._m0[0u];
                    float _7889 = _243 * uintBitsToFloat(_7884._m0[1].y);
                    _29 _7892 = _32(_42._m6[10u])._m0[0u];
                    float _7897 = _243 * uintBitsToFloat(_7892._m0[2].y);
                    _29 _7900 = _32(_42._m6[10u])._m0[0u];
                    _29 _7909 = _32(_42._m6[10u])._m0[0u];
                    _29 _7918 = _32(_42._m6[10u])._m0[0u];
                    _29 _7927 = _32(_42._m6[10u])._m0[0u];
                    _29 _7936 = _32(_42._m6[10u])._m0[0u];
                    _29 _7945 = _32(_42._m6[10u])._m0[0u];
                    _213 = _258;
                    _214 = fma(_247, uintBitsToFloat(_7927._m0[0].z), fma(_245, uintBitsToFloat(_7900._m0[0].x), _7881));
                    _215 = fma(_247, uintBitsToFloat(_7936._m0[1].z), fma(_245, uintBitsToFloat(_7909._m0[1].x), _7889));
                    _216 = fma(_247, uintBitsToFloat(_7945._m0[2].z), fma(_245, uintBitsToFloat(_7918._m0[2].x), _7897));
                    _217 = _253;
                    _218 = _252;
                    _219 = _254;
                    _220 = _255;
                    _221 = _248;
                    _222 = _251;
                    _223 = _250;
                    _224 = _246;
                    _225 = _244;
                    _226 = _249;
                    _227 = _256;
                    _228 = _257;
                    _229 = _256;
                    _230 = _255;
                    _231 = _254;
                    _232 = _253;
                    _233 = _252;
                    _234 = _251;
                    _235 = _250;
                    _236 = _249;
                    _237 = _248;
                    _238 = _247;
                    _239 = _246;
                    _240 = _245;
                    _241 = _244;
                    _242 = _243;
                }
            }
            _291 = _228;
            float _292 = _179;
            float _293 = _183;
            float _294 = _182;
            float _295 = _178;
            float _296 = _177;
            float _297 = _176;
            float _298 = _184;
            float _299 = _181;
            float _300 = _180;
            if (uint(_213 & 1) != 0u)
            {
                float _7990 = _1507 * _214;
                _29 _7994 = _32(_42._m6[12u])._m0[5u];
                float _7998 = 1.0 / uintBitsToFloat(_7994._m0[1].y);
                float _8001 = fma(_4291, 0.5, 0.5);
                float _8004 = _8001 * 0.5;
                float _8008 = _8004 * _8001;
                float _8025 = (-_8008) + 1.0;
                float _8047 = _4456 * _4456;
                float _8053 = 1.0 / fma(_8025, _218, _8008);
                float _8071 = 1.0 / fma(_8025, _217, _8008);
                float _8085 = 1.0 / spvNMax(fma(fma(_8047, _219, -_219), _219, 1.0), 9.9999999747524270787835121154785e-07);
                float _8088 = _8071 * 0.25;
                float _8092 = _8088 * _8053;
                float _8103 = log2(abs(spvNMin(spvNMax(fma(-_1511, _216, fma(-_1503, _215, -_7990)), 0.001000000047497451305389404296875), 1.0))) * _7998;
                float _8107 = fma(_220, -5.554729938507080078125, -6.9831600189208984375) * _220;
                _29 _8117 = _32(_42._m6[12u])._m0[5u];
                float _8122 = (-1.0) + uintBitsToFloat(_8117._m0[1].y);
                float _8126 = _4456 * _8085;
                float _8130 = _8122 * _8122;
                float _8134 = _8126 * _8126;
                float _8142 = _8134 * 0.3183098733425140380859375;
                float _8151 = _8142 * spvNMax(0.0, _8092);
                float _8160 = _8151 * _217;
                _29 _8177 = _32(_42._m6[12u])._m0[5u];
                float _8181 = 1.0 + uintBitsToFloat(_8177._m0[1].y);
                float _8185 = fma(exp2(_8107), 0.959999978542327880859375, 0.039999999105930328369140625) * _8160;
                float _8189 = _221 * _222;
                float _8193 = _8181 * fma(_8130, -0.4000000059604644775390625, 0.4000000059604644775390625);
                _29 _8196 = _32(_42._m6[12u])._m0[5u];
                _29 _8206 = _32(_42._m6[12u])._m0[5u];
                float _8211 = _223 + uintBitsToFloat(_8206._m0[2].w);
                float _8214 = spvNClamp(_8211, 0.0, 1.0);
                float _8217 = fma(_8130, uintBitsToFloat(_8196._m0[1].y), _8193) * 6.283185482025146484375;
                float _8223 = (-_8214) + 1.0;
                _29 _8226 = _32(_42._m6[12u])._m0[5u];
                float _8235 = 1.0 / _8217;
                float _8239 = _8214 * fma(_8223, uintBitsToFloat(_8226._m0[3].x), _8214);
                _29 _8242 = _32(_42._m6[12u])._m0[5u];
                float _8246 = 1.0 + uintBitsToFloat(_8242._m0[2].w);
                float _8249 = 1.0 / _8246;
                float _8256 = _8181 * _8235;
                float _8258 = _4605 ? _4428 : 1.0;
                float _8261 = fma(_8130, exp2(_8103), fma(_8130, -0.20000000298023223876953125, 0.20000000298023223876953125)) * _8256;
                float _8264 = 0.0 + _223;
                float _8267 = spvNClamp(_8264, 0.0, 1.0);
                float _8271 = spvNMin(_8239, 1.0) * _8249;
                float _8275 = _8267 + _100;
                float _8282 = _8267 + _101;
                float _8289 = _8267 + _102;
                _29 _8296 = _32(_42._m6[12u])._m0[5u];
                float _8301 = _8261 * uintBitsToFloat(_8296._m0[1].x);
                float _8305 = _8271 * spvNClamp(_8275, 0.0, 1.0);
                float _8309 = _8271 * spvNClamp(_8282, 0.0, 1.0);
                float _8313 = _8271 * spvNClamp(_8289, 0.0, 1.0);
                _29 _8316 = _32(_42._m6[12u])._m0[5u];
                float _8323 = 1.0 + (-uintBitsToFloat(_8316._m0[1].x));
                float _8330 = _4218 * _8305;
                float _8334 = _4226 * _8309;
                float _8338 = _4308 * _8313;
                float _8342 = spvNClamp(_8323, 0.0, 1.0) * _8258;
                float _8346 = _8189 * _8342;
                float _8350 = _8330 * _8346;
                float _8353 = _224 * 0.3183098733425140380859375;
                float _8362 = _225 * _222;
                float _8366 = _8362 * _8342;
                float _8370 = _8334 * _8366;
                float _8374 = _226 * _222;
                float _8383 = _8374 * _8342;
                float _8387 = _8374 * _102;
                float _8391 = _8338 * _8383;
                _29 _8394 = _32(_42._m6[12u])._m0[12u];
                float _8401 = 1.0 + (-uintBitsToFloat(_8394._m0[2].x));
                float _8405 = _8258 * _227;
                float _8409 = _8387 * _8301;
                float _8418 = _4488 + _8401;
                float _8425 = _8185 * _8405;
                float _8428 = (!_4605) ? spvNClamp(_8418, 0.0, 1.0) : 1.0;
                float _8431 = _8189 * _100;
                float _8435 = _8362 * _101;
                float _8439 = _224 * _8425;
                float _8443 = _8428 * _8301;
                _292 = fma(_8409, _8428, _179);
                _293 = fma(_8435, _8443, _183);
                _294 = fma(_8431, _8443, _182);
                _295 = fma(_8391, _8353, _178);
                _296 = fma(_8370, _8353, _177);
                _297 = fma(_8350, _8353, _176);
                _298 = fma(_226, _8439, _184);
                _299 = fma(_225, _8439, _181);
                _300 = fma(_221, _8439, _180);
            }
            _301 = _292;
            _302 = _293;
            _303 = _294;
            _304 = _295;
            _305 = _296;
            _306 = _297;
            _307 = _298;
            _308 = _299;
            _309 = _300;
        }
        int _8484 = _174 + 1;
        _310 = _8484 >= _4554;
        if (!_310)
        {
            _174 = _8484;
            _175 = _227;
            _176 = _306;
            _177 = _305;
            _178 = _304;
            _179 = _301;
            _180 = _309;
            _181 = _308;
            _182 = _303;
            _183 = _302;
            _184 = _307;
            _185 = intBitsToFloat(_291);
            _186 = _226;
            _187 = _225;
            _188 = _224;
            _189 = _223;
            _190 = _222;
            _191 = _221;
            _192 = _220;
            _193 = _219;
            _194 = _218;
            _195 = _217;
            _196 = _216;
            _197 = _215;
            _198 = _214;
            _199 = _229;
            _200 = _230;
            _201 = _231;
            _202 = _232;
            _203 = _233;
            _204 = _234;
            _205 = _235;
            _206 = _236;
            _207 = _237;
            _208 = _238;
            _209 = _239;
            _210 = _240;
            _211 = _241;
            _212 = _242;
            do
            {
                bool _4605 = true;
                if (!_4605)
                {
                    _29 _4614 = _32(_42._m6[13u])._m0[5u];
                    float _4622 = (-_1579) + (-uintBitsToFloat(_4614._m0[3].y));
                    _29 _4629 = _32(_42._m6[13u])._m0[5u];
                    float _4637 = (-_1589) + (-uintBitsToFloat(_4629._m0[3].x));
                    _29 _4644 = _32(_42._m6[13u])._m0[5u];
                    float _4652 = (-_1599) + (-uintBitsToFloat(_4644._m0[3].z));
                    float _4656 = _4622 * _4622;
                    float _4669 = inversesqrt(fma(_4652, _4652, fma(_4637, _4637, _4656)));
                    float _4673 = _4622 * _4669;
                    float _4677 = _4637 * _4669;
                    float _4681 = _4652 * _4669;
                    _29 _4684 = _32(_42._m6[13u])._m0[5u];
                    float _4692 = _3697 * (-uintBitsToFloat(_4684._m0[3].y));
                    float _4696 = _3697 * _4673;
                    _29 _4699 = _32(_42._m6[13u])._m0[5u];
                    float _4707 = _4673 * (-uintBitsToFloat(_4699._m0[3].y));
                    _29 _4715 = _32(_42._m6[13u])._m0[5u];
                    _29 _4735 = _32(_42._m6[13u])._m0[5u];
                    _29 _4747 = _32(_42._m6[13u])._m0[5u];
                    _29 _4762 = _32(_42._m6[13u])._m0[5u];
                    float _4771 = fma(_3947, -uintBitsToFloat(_4762._m0[3].z), fma(_3897, -uintBitsToFloat(_4735._m0[3].x), _4692));
                    float _4774 = 0.0 + _4771;
                    _213 = 1;
                    _29 _4780 = _32(_42._m6[13u])._m0[1u];
                    _214 = uintBitsToFloat(_4780._m0[0].x);
                    _29 _4785 = _32(_42._m6[13u])._m0[1u];
                    _215 = uintBitsToFloat(_4785._m0[0].y);
                    _29 _4790 = _32(_42._m6[13u])._m0[1u];
                    _216 = uintBitsToFloat(_4790._m0[0].z);
                    _217 = spvNClamp(_4774, 0.0, 1.0);
                    _218 = _4424;
                    _219 = spvNClamp(fma(_3947, _4681, fma(_3897, _4677, _4696)), 0.0, 1.0);
                    _220 = spvNClamp(fma(_4681, -uintBitsToFloat(_4747._m0[3].z), fma(_4677, -uintBitsToFloat(_4715._m0[3].x), _4707)), 0.0, 1.0);
                    _221 = _160;
                    _222 = 1.0;
                    _223 = _4771;
                    _224 = _4488;
                    _225 = _161;
                    _226 = _162;
                    _227 = 1.0;
                    _228 = floatBitsToInt(_185);
                    _229 = _199;
                    _230 = _200;
                    _231 = _201;
                    _232 = _202;
                    _233 = _203;
                    _234 = _204;
                    _235 = _205;
                    _236 = _206;
                    _237 = _207;
                    _238 = _208;
                    _239 = _209;
                    _240 = _210;
                    _241 = _211;
                    _242 = _212;
                }
                else
                {
                    _29 _4801 = _32(_42._m6[10u])._m0[37u];
                    int _4806 = (((floatBitsToInt(_3284) + 1073741823) + _174) + int(_4801._m0[1].x)) << 2;
                    _29 _4808 = _32(_42._m6[8u])._m0[20u];
                    int _4812 = _4806 + int(_4808._m0[1].x);
                    _29 _4820 = _32(_42._m6[8u])._m0[20u];
                    uint _4825 = uint(_4812);
                    uint _4835 = _35(_42._m0)._m0[108u].x;
                    uint _4840 = _35(_42._m0)._m0[108u].y;
                    uint64_t _4850 = _10(((uint64_t(_4840) << 32u) | uint64_t(_4835)) + (uint64_t(((uint(int(_4820._m0[1].y) + (int((uint(_4812) < uint(_4806)) ? 4294967295u : 0u) & 1)) << 2u) | (_4825 >> 30u)) & 1023u) * 16ul))._m0;
                    uint _4855 = uintPointer(_4850 + uint64_t(_4825 & 1073741823u)).value;
                    float _4856 = uintBitsToFloat(_4855);
                    int _4862 = (floatBitsToInt(_4856) * 96) + 16;
                    _29 _4865 = _32(_42._m6[8u])._m0[20u];
                    int _4869 = _4862 + int(_4865._m0[2].x);
                    _29 _4878 = _32(_42._m6[8u])._m0[20u];
                    uint _4883 = uint(_4869);
                    uint _4893 = _35(_42._m0)._m0[108u].x;
                    uint _4898 = _35(_42._m0)._m0[108u].y;
                    uint64_t _4908 = _10(((uint64_t(_4898) << 32u) | uint64_t(_4893)) + (uint64_t(((uint(int(_4878._m0[2].y) + (int((uint(_4869) < uint(_4862)) ? 4294967295u : 0u) & 1)) << 2u) | (_4883 >> 30u)) & 1023u) * 16ul))._m0;
                    uint _4913 = uintPointer(_4908 + uint64_t(_4883 & 1073741823u)).value;
                    if (!(_4913 != 5u))
                    {
                        _213 = 0;
                        _214 = _198;
                        _215 = _197;
                        _216 = _196;
                        _217 = _195;
                        _218 = _194;
                        _219 = _193;
                        _220 = _192;
                        _221 = _191;
                        _222 = _190;
                        _223 = _189;
                        _224 = _188;
                        _225 = _187;
                        _226 = _186;
                        _227 = _175;
                        _228 = floatBitsToInt(_185);
                        _229 = _199;
                        _230 = _200;
                        _231 = _201;
                        _232 = _202;
                        _233 = _203;
                        _234 = _204;
                        _235 = _205;
                        _236 = _206;
                        _237 = _207;
                        _238 = _208;
                        _239 = _209;
                        _240 = _210;
                        _241 = _211;
                        _242 = _212;
                    }
                    else
                    {
                        int _4925 = (floatBitsToInt(_4856) * 96) + 32;
                        int _4928 = _4925 + 64;
                        int _4929 = _4925 + 16;
                        int _4930 = _4925 + 32;
                        int _4932 = _4925 + 48;
                        _29 _4934 = _32(_42._m6[8u])._m0[20u];
                        int _4938 = _4928 + int(_4934._m0[2].x);
                        _29 _4946 = _32(_42._m6[8u])._m0[20u];
                        int _4951 = _4938 + 4;
                        uint _4959 = uint(_4951);
                        uint _4969 = _35(_42._m0)._m0[108u].x;
                        uint _4974 = _35(_42._m0)._m0[108u].y;
                        uint64_t _4984 = _10(((uint64_t(_4974) << 32u) | uint64_t(_4969)) + (uint64_t(((uint((int(_4946._m0[2].y) + (int((uint(_4938) < uint(_4928)) ? 4294967295u : 0u) & 1)) + (int((uint(_4951) < uint(_4938)) ? 4294967295u : 0u) & 1)) << 2u) | (_4959 >> 30u)) & 1023u) * 16ul))._m0;
                        uint _4989 = uintPointer(_4984 + uint64_t(_4959 & 1073741823u)).value;
                        _29 _4992 = _32(_42._m6[8u])._m0[20u];
                        int _4996 = _4925 + int(_4992._m0[2].x);
                        _29 _5004 = _32(_42._m6[8u])._m0[20u];
                        uint _5009 = uint(_4996);
                        uint _5019 = _35(_42._m0)._m0[108u].x;
                        uint _5024 = _35(_42._m0)._m0[108u].y;
                        uint64_t _5034 = _10(((uint64_t(_5024) << 32u) | uint64_t(_5019)) + (uint64_t(((uint(int(_5004._m0[2].y) + (int((uint(_4996) < uint(_4925)) ? 4294967295u : 0u) & 1)) << 2u) | (_5009 >> 30u)) & 1023u) * 16ul))._m0;
                        uvec4 _5039 = uvec4Pointer(_5034 + uint64_t(_5009 & 1073741823u)).value;
                        float _5044 = uintBitsToFloat(_5039.x);
                        float _5045 = uintBitsToFloat(_5039.y);
                        float _5046 = uintBitsToFloat(_5039.z);
                        _29 _5049 = _32(_42._m6[8u])._m0[20u];
                        int _5053 = _4929 + int(_5049._m0[2].x);
                        _29 _5061 = _32(_42._m6[8u])._m0[20u];
                        uint _5066 = uint(_5053);
                        uint _5076 = _35(_42._m0)._m0[108u].x;
                        uint _5081 = _35(_42._m0)._m0[108u].y;
                        uint64_t _5091 = _10(((uint64_t(_5081) << 32u) | uint64_t(_5076)) + (uint64_t(((uint(int(_5061._m0[2].y) + (int((uint(_5053) < uint(_4929)) ? 4294967295u : 0u) & 1)) << 2u) | (_5066 >> 30u)) & 1023u) * 16ul))._m0;
                        uvec4 _5096 = uvec4Pointer(_5091 + uint64_t(_5066 & 1073741823u)).value;
                        float _5104 = uintBitsToFloat(_5096.w);
                        _29 _5106 = _32(_42._m6[8u])._m0[20u];
                        int _5110 = _4930 + int(_5106._m0[2].x);
                        _29 _5118 = _32(_42._m6[8u])._m0[20u];
                        uint _5123 = uint(_5110);
                        uint _5133 = _35(_42._m0)._m0[108u].x;
                        uint _5138 = _35(_42._m0)._m0[108u].y;
                        uint64_t _5148 = _10(((uint64_t(_5138) << 32u) | uint64_t(_5133)) + (uint64_t(((uint(int(_5118._m0[2].y) + (int((uint(_5110) < uint(_4930)) ? 4294967295u : 0u) & 1)) << 2u) | (_5123 >> 30u)) & 1023u) * 16ul))._m0;
                        uvec4 _5153 = uvec4Pointer(_5148 + uint64_t(_5123 & 1073741823u)).value;
                        _29 _5163 = _32(_42._m6[8u])._m0[20u];
                        int _5167 = _4932 + int(_5163._m0[2].x);
                        _29 _5175 = _32(_42._m6[8u])._m0[20u];
                        uint _5180 = uint(_5167);
                        uint _5190 = _35(_42._m0)._m0[108u].x;
                        uint _5195 = _35(_42._m0)._m0[108u].y;
                        uint64_t _5205 = _10(((uint64_t(_5195) << 32u) | uint64_t(_5190)) + (uint64_t(((uint(int(_5175._m0[2].y) + (int((uint(_5167) < uint(_4932)) ? 4294967295u : 0u) & 1)) << 2u) | (_5180 >> 30u)) & 1023u) * 16ul))._m0;
                        uvec4 _5210 = uvec4Pointer(_5205 + uint64_t(_5180 & 1073741823u)).value;
                        if (!(_4913 != 0u))
                        {
                            float _5228 = _1159 + (-uintBitsToFloat(_5096.y));
                            float _5235 = _1357 + (-uintBitsToFloat(_5096.x));
                            float _5242 = _1365 + (-uintBitsToFloat(_5096.z));
                            float _5246 = _5228 * _5228;
                            float _5256 = fma(_5242, _5242, fma(_5235, _5235, _5246));
                            float _5259 = inversesqrt(_5256);
                            float _5263 = _5228 * _5259;
                            float _5267 = _5235 * _5259;
                            float _5271 = _5242 * _5259;
                            float _5274 = sqrt(_5256);
                            float _5284 = (-_1579) + (-_5263);
                            float _5294 = (-_1589) + (-_5267);
                            float _5304 = (-_1599) + (-_5271);
                            float _5311 = _3697 * (-_5263);
                            float _5315 = _5284 * _5284;
                            float _5336 = fma(_3947, -_5271, fma(_3897, -_5267, _5311));
                            float _5350 = uintBitsToFloat(_5039.w) * _5274;
                            float _5353 = 0.0 + _5336;
                            float _5359 = inversesqrt(fma(_5304, _5304, fma(_5294, _5294, _5315)));
                            float _5368 = _5350 * _5350;
                            float _5378 = spvNClamp(fma(-_5368, _5368, 1.0), 0.0, 1.0);
                            float _5381 = 1.0 / fma(uintBitsToFloat(_5153.z), _5256, fma(uintBitsToFloat(_5153.y), _5274, uintBitsToFloat(_5153.x)));
                            float _5385 = _5378 * _5378;
                            float _5389 = _5284 * _5359;
                            float _5393 = _5294 * _5359;
                            float _5397 = _5304 * _5359;
                            float _5401 = _3697 * _5389;
                            float _5408 = _5263 * (-_5389);
                            float _5412 = _5385 * _5381;
                            _243 = _5263;
                            _244 = _5045;
                            _245 = _5267;
                            _246 = 1.0;
                            _247 = _5271;
                            _248 = _5044;
                            _249 = _5046;
                            _250 = _5336;
                            _251 = _5412;
                            _252 = _4424;
                            _253 = spvNClamp(_5353, 0.0, 1.0);
                            _254 = spvNClamp(fma(_3947, _5397, fma(_3897, _5393, _5401)), 0.0, 1.0);
                            _255 = spvNClamp(fma(-_5271, _5397, fma(-_5267, _5393, _5408)), 0.0, 1.0);
                            _256 = _5412;
                            _257 = floatBitsToInt(_185);
                            _258 = 1;
                        }
                        else
                        {
                            if (!(_4913 != 1u))
                            {
                                float _5457 = _1159 + (-uintBitsToFloat(_5096.y));
                                float _5464 = _1357 + (-uintBitsToFloat(_5096.x));
                                float _5471 = _1365 + (-uintBitsToFloat(_5096.z));
                                float _5474 = 1.0 / uintBitsToFloat(_4989);
                                float _5478 = _5457 * _5457;
                                float _5488 = fma(_5471, _5471, fma(_5464, _5464, _5478));
                                float _5491 = inversesqrt(_5488);
                                float _5494 = sqrt(_5488);
                                float _5498 = _5457 * _5491;
                                float _5502 = _5464 * _5491;
                                float _5506 = _5471 * _5491;
                                float _5516 = (-_1579) + (-_5498);
                                float _5526 = (-_1589) + (-_5502);
                                float _5530 = uintBitsToFloat(_5210.y) * _5498;
                                float _5540 = (-_1599) + (-_5506);
                                float _5544 = _5516 * _5516;
                                float _5553 = _5494 * _5474;
                                float _5556 = spvNClamp(_5553, 0.0, 1.0);
                                float _5566 = fma(uintBitsToFloat(_5210.z), _5506, fma(uintBitsToFloat(_5210.x), _5502, _5530));
                                float _5570 = _5556 * _5556;
                                bool _5592 = ((_5566 >= uintBitsToFloat(_5153.w)) || isnan(_5566)) || isnan(uintBitsToFloat(_5153.w));
                                float _5595 = _5570 * _5570;
                                float _5598 = inversesqrt(fma(_5540, _5540, fma(_5526, _5526, _5544)));
                                float _5602 = _5570 * _5595;
                                float _5606 = _5516 * _5598;
                                float _259 = _5516;
                                if (!_5592)
                                {
                                    _259 = 0.0;
                                }
                                float _260 = _259;
                                if (_5592)
                                {
                                    bool _5622 = ((uintBitsToFloat(_5096.w) >= _5566) || isnan(uintBitsToFloat(_5096.w))) || isnan(_5566);
                                    float _261 = _5104;
                                    if (_5622)
                                    {
                                        float _5630 = uintBitsToFloat(_5096.w) + (-uintBitsToFloat(_5153.w));
                                        _261 = _5630;
                                    }
                                    float _262 = uintBitsToFloat(_5153.w);
                                    if (_5622)
                                    {
                                        float _5640 = (-uintBitsToFloat(_5153.w)) + _5566;
                                        _262 = _5640;
                                    }
                                    float _263 = _259;
                                    if (_5622)
                                    {
                                        float _5646 = 1.0 / _261;
                                        _263 = _5646;
                                    }
                                    float _264 = _262;
                                    if (_5622)
                                    {
                                        float _5653 = _262 * _263;
                                        _264 = spvNClamp(_5653, 0.0, 1.0);
                                    }
                                    float _265 = _263;
                                    if (!_5622)
                                    {
                                        _265 = 1.0;
                                    }
                                    float _266 = _5570;
                                    if (_5622)
                                    {
                                        _266 = log2(abs(_264));
                                    }
                                    float _267 = _266;
                                    if (_5622)
                                    {
                                        float _5676 = uintBitsToFloat(_5210.w) * _266;
                                        _267 = _5676;
                                    }
                                    float _268 = _265;
                                    if (_5622)
                                    {
                                        _268 = exp2(_267);
                                    }
                                    _260 = _268;
                                }
                                bool _5687 = _260 > 0.0;
                                float _5690 = _5526 * _5598;
                                float _5694 = _3697 * _5606;
                                float _5701 = _5498 * (-_5606);
                                float _5705 = _5540 * _5598;
                                float _5709 = _5602 * fma(_5556, -6.0, 7.0);
                                float _5753 = _3697 * (-_5498);
                                float _269 = _5566;
                                if (!_5687)
                                {
                                    _269 = 0.0;
                                }
                                float _270 = _269;
                                if (_5687)
                                {
                                    float _5769 = uintBitsToFloat(_5039.w) * _5494;
                                    float _5778 = _5769 * _5769;
                                    float _5781 = 1.0 / fma(uintBitsToFloat(_5153.z), _5488, fma(uintBitsToFloat(_5153.y), _5494, uintBitsToFloat(_5153.x)));
                                    float _5791 = spvNClamp(fma(-_5778, _5778, 1.0), 0.0, 1.0);
                                    float _5795 = _5791 * _5791;
                                    float _5799 = _5795 * _5781;
                                    float _5803 = _5799 * _260;
                                    _270 = _5803;
                                }
                                float _5816 = (((uintBitsToFloat(_4989) != 0.0) || isnan(uintBitsToFloat(_4989))) ? _5709 : 1.0) * _270;
                                float _5824 = fma(_3947, -_5506, fma(_3897, -_5502, _5753));
                                float _5827 = 0.0 + _5824;
                                _243 = _5498;
                                _244 = _5045;
                                _245 = _5502;
                                _246 = 1.0;
                                _247 = _5506;
                                _248 = _5044;
                                _249 = _5046;
                                _250 = _5824;
                                _251 = _5816;
                                _252 = _4424;
                                _253 = spvNClamp(_5827, 0.0, 1.0);
                                _254 = spvNClamp(fma(_3947, _5705, fma(_3897, _5690, _5694)), 0.0, 1.0);
                                _255 = spvNClamp(fma(-_5506, _5705, fma(-_5502, _5690, _5701)), 0.0, 1.0);
                                _256 = _5816;
                                _257 = floatBitsToInt(_185);
                                _258 = 1;
                            }
                            else
                            {
                                if (!(_4913 != 2u))
                                {
                                    float _5843 = _1159 + (-uintBitsToFloat(_5096.y));
                                    float _5850 = _1357 + (-uintBitsToFloat(_5096.x));
                                    float _5857 = _1365 + (-uintBitsToFloat(_5096.z));
                                    float _5860 = _4395 * 2.0;
                                    float _5864 = _5843 * _5843;
                                    float _5869 = fma(_3897, _5860, _1589);
                                    float _5879 = fma(_3947, _5860, _1599);
                                    float _5884 = fma(_5857, _5857, fma(_5850, _5850, _5864));
                                    float _5887 = inversesqrt(_5884);
                                    float _5890 = sqrt(_5884);
                                    float _5894 = _5850 * _5887;
                                    float _5898 = _5843 * _5887;
                                    float _5902 = _5857 * _5887;
                                    float _5907 = fma(_3697, _5860, _1579);
                                    float _5911 = _5890 * _5894;
                                    float _5915 = _5890 * _5898;
                                    float _5919 = _5890 * _5902;
                                    float _5923 = uintBitsToFloat(_5039.w) * _5890;
                                    float _5927 = _5911 * _5869;
                                    float _5931 = _5923 * _5923;
                                    float _5952 = spvNClamp(fma(-_5931, _5931, 1.0), 0.0, 1.0);
                                    float _5960 = fma(-_5919, _5879, fma(-_5915, _5907, -_5927));
                                    float _5965 = fma(_5907, _5960, _5915);
                                    float _5970 = fma(_5869, _5960, _5911);
                                    float _5975 = fma(_5879, _5960, _5919);
                                    float _5979 = _5965 * _5965;
                                    float _5996 = uintBitsToFloat(_5096.w) * sqrt(fma(_5975, _5975, fma(_5970, _5970, _5979)));
                                    float _6000 = uintBitsToFloat(_5096.w) * _5890;
                                    float _6003 = 1.0 / _6000;
                                    float _6006 = 1.0 / _5996;
                                    float _6018 = 1.0 / spvNClamp(fma(_6003, 0.3333333432674407958984375, _4456), 0.0, 1.0);
                                    float _6021 = 0.0 + _6006;
                                    float _6024 = spvNClamp(_6021, 0.0, 1.0);
                                    float _6032 = fma(_5965, _6024, -_5915);
                                    float _6040 = fma(_5970, _6024, -_5911);
                                    float _6048 = fma(_5975, _6024, -_5919);
                                    float _6052 = _6032 * _6032;
                                    float _6061 = _4456 * _6018;
                                    float _6070 = _6061 * _6061;
                                    float _6073 = inversesqrt(fma(_6048, _6048, fma(_6040, _6040, _6052)));
                                    float _6077 = _6032 * _6073;
                                    float _6081 = _6040 * _6073;
                                    float _6085 = _6048 * _6073;
                                    float _6088 = spvNMax(_6000, 1.0);
                                    float _6095 = (-_1579) + _6077;
                                    float _6102 = (-_1589) + _6081;
                                    float _6109 = (-_1599) + _6085;
                                    float _6113 = _3697 * _6077;
                                    float _6117 = _6095 * _6095;
                                    float _6121 = _6088 * _6088;
                                    float _6125 = _5952 * _5952;
                                    float _6138 = 1.0 / _6121;
                                    float _6158 = _3697 * (-_5898);
                                    float _6169 = inversesqrt(fma(_6109, _6109, fma(_6102, _6102, _6117)));
                                    float _6181 = _6125 * _6138;
                                    float _6185 = _6070 * _6181;
                                    float _6189 = _6095 * _6169;
                                    float _6193 = _6102 * _6169;
                                    float _6197 = _6109 * _6169;
                                    float _6201 = _6077 * _6189;
                                    float _6205 = _3697 * _6189;
                                    _243 = _5898;
                                    _244 = _5045;
                                    _245 = _5894;
                                    _246 = 1.0;
                                    _247 = _5902;
                                    _248 = _5044;
                                    _249 = _5046;
                                    _250 = fma(_3947, -_5902, fma(_3897, -_5894, _6158));
                                    _251 = _6181;
                                    _252 = _4424;
                                    _253 = spvNClamp(fma(_3947, _6085, fma(_3897, _6081, _6113)), 0.0, 1.0);
                                    _254 = spvNClamp(fma(_3947, _6197, fma(_3897, _6193, _6205)), 0.0, 1.0);
                                    _255 = spvNClamp(fma(_6085, _6197, fma(_6081, _6193, _6201)), 0.0, 1.0);
                                    _256 = _6185;
                                    _257 = floatBitsToInt(_185);
                                    _258 = 1;
                                }
                                else
                                {
                                    uint _6243 = uint(int(min(uint(floatBitsToInt(uintBitsToFloat(_4913)) + (-100)), 4u)) << 2) >> 2u;
                                    uint _6247 = _26(_42._m6[9u])._m0[_6243 >> 2u][_6243 & 3u];
                                    if (!(_6247 == 14992u))
                                    {
                                        _272 = _6247 == 17888u;
                                        if (!_272)
                                        {
                                            _273 = _6247 == 16464u;
                                            if (!_273)
                                            {
                                                uint _6276 = _35(_42._m0)._m0[100u].x;
                                                float _6277 = uintBitsToFloat(_6276);
                                                int _274 = floatBitsToInt(_1478);
                                                int _275 = floatBitsToInt(_101);
                                                int _276 = floatBitsToInt(_100);
                                                int _277 = floatBitsToInt(_1599);
                                                if (_6276 != 0u)
                                                {
                                                    int _6286 = floatBitsToInt(_6277) & 255;
                                                    int _278 = floatBitsToInt(_1478);
                                                    if (uint(_6286) != 0u)
                                                    {
                                                        int _6301 = (123 - _6286) << 23;
                                                        float _6308 = spvNClamp(_1478, 0.0, 1.0) * uintBitsToFloat(uint((_6286 + 131) << 23));
                                                        float _6311 = floor(_6308);
                                                        if (uint(_6286) > 10u)
                                                        {
                                                            float _6321 = _6311 * 0.0625;
                                                            float _6324 = floor(_6321);
                                                            float _6331 = _6321 + (-_6324);
                                                            float _6336 = _6311 * uintBitsToFloat(uint(_6301));
                                                            float _6343 = _6331 + (-_6336);
                                                            float _6346 = _6343 + (-0.5);
                                                            float _6353 = _6324 + ceil(_6346);
                                                            _279 = _6353;
                                                        }
                                                        else
                                                        {
                                                            float _6356 = _6311 * 0.0625;
                                                            float _6359 = _6356 + (-0.5);
                                                            float _6364 = _6311 * uintBitsToFloat(uint(_6301));
                                                            float _6371 = _6359 + (-_6364);
                                                            _279 = ceil(_6371);
                                                        }
                                                        float _6384 = _279 / float(uint((1 << _6286) - 1));
                                                        _278 = floatBitsToInt(_6384);
                                                    }
                                                    int _6389 = floatBitsToInt(_6277) & 255;
                                                    int _280 = floatBitsToInt(_101);
                                                    if (uint(_6389) != 0u)
                                                    {
                                                        int _6398 = (123 - _6389) << 23;
                                                        float _6405 = spvNClamp(_101, 0.0, 1.0) * uintBitsToFloat(uint((_6389 + 131) << 23));
                                                        float _6408 = floor(_6405);
                                                        if (uint(_6389) > 10u)
                                                        {
                                                            float _6416 = _6408 * 0.0625;
                                                            float _6419 = floor(_6416);
                                                            float _6426 = _6416 + (-_6419);
                                                            float _6431 = _6408 * uintBitsToFloat(uint(_6398));
                                                            float _6438 = _6426 + (-_6431);
                                                            float _6441 = _6438 + (-0.5);
                                                            float _6448 = _6419 + ceil(_6441);
                                                            _281 = _6448;
                                                        }
                                                        else
                                                        {
                                                            float _6451 = _6408 * 0.0625;
                                                            float _6454 = _6451 + (-0.5);
                                                            float _6459 = _6408 * uintBitsToFloat(uint(_6398));
                                                            float _6466 = _6454 + (-_6459);
                                                            _281 = ceil(_6466);
                                                        }
                                                        float _6479 = _281 / float(uint((1 << _6389) - 1));
                                                        _280 = floatBitsToInt(_6479);
                                                    }
                                                    int _6484 = floatBitsToInt(_6277) & 255;
                                                    int _282 = floatBitsToInt(_100);
                                                    if (uint(_6484) != 0u)
                                                    {
                                                        int _6493 = (123 - _6484) << 23;
                                                        float _6500 = spvNClamp(_100, 0.0, 1.0) * uintBitsToFloat(uint((_6484 + 131) << 23));
                                                        float _6503 = floor(_6500);
                                                        if (uint(_6484) > 10u)
                                                        {
                                                            float _6511 = _6503 * 0.0625;
                                                            float _6514 = floor(_6511);
                                                            float _6521 = _6511 + (-_6514);
                                                            float _6526 = _6503 * uintBitsToFloat(uint(_6493));
                                                            float _6533 = _6521 + (-_6526);
                                                            float _6536 = _6533 + (-0.5);
                                                            float _6543 = _6514 + ceil(_6536);
                                                            _283 = _6543;
                                                        }
                                                        else
                                                        {
                                                            float _6546 = _6503 * 0.0625;
                                                            float _6549 = _6546 + (-0.5);
                                                            float _6554 = _6503 * uintBitsToFloat(uint(_6493));
                                                            float _6561 = _6549 + (-_6554);
                                                            _283 = ceil(_6561);
                                                        }
                                                        float _6574 = _283 / float(uint((1 << _6484) - 1));
                                                        _282 = floatBitsToInt(_6574);
                                                    }
                                                    int _6580 = int(_6276 >> 8u) & 255;
                                                    int _284 = floatBitsToInt(_1599);
                                                    if (uint(_6580) != 0u)
                                                    {
                                                        if (uint(_6580) == 2u)
                                                        {
                                                            float _6597 = spvNClamp(_1599, 0.0, 1.0) * 16384.0;
                                                            float _6600 = floor(_6597);
                                                            float _6603 = _6600 * 0.0625;
                                                            float _6606 = _6603 + (-0.5);
                                                            float _6611 = _6600 * 6.103515625e-05;
                                                            float _6618 = _6606 + (-_6611);
                                                            float _6621 = ceil(_6618);
                                                            float _6629 = 0.0 + ((_6621 < 192.0) ? 0.0 : 1.0);
                                                            float _6638 = _6629 + ((_6621 < 512.0) ? 0.0 : 1.0);
                                                            float _6647 = _6638 + ((_6621 < 832.0) ? 0.0 : 1.0);
                                                            float _6652 = _6647 / 3.0;
                                                            _284 = floatBitsToInt(_6652);
                                                        }
                                                        else
                                                        {
                                                            int _6658 = (123 - _6580) << 23;
                                                            float _6665 = spvNClamp(_1599, 0.0, 1.0) * uintBitsToFloat(uint((_6580 + 131) << 23));
                                                            float _6668 = floor(_6665);
                                                            if (uint(_6580) > 10u)
                                                            {
                                                                float _6676 = _6668 * 0.0625;
                                                                float _6679 = floor(_6676);
                                                                float _6686 = _6676 + (-_6679);
                                                                float _6691 = _6668 * uintBitsToFloat(uint(_6658));
                                                                float _6698 = _6686 + (-_6691);
                                                                float _6701 = _6698 + (-0.5);
                                                                float _6708 = _6679 + ceil(_6701);
                                                                _285 = _6708;
                                                            }
                                                            else
                                                            {
                                                                float _6711 = _6668 * 0.0625;
                                                                float _6714 = _6711 + (-0.5);
                                                                float _6719 = _6668 * uintBitsToFloat(uint(_6658));
                                                                float _6726 = _6714 + (-_6719);
                                                                _285 = ceil(_6726);
                                                            }
                                                            float _6739 = _285 / float(uint((1 << _6580) - 1));
                                                            _284 = floatBitsToInt(_6739);
                                                        }
                                                    }
                                                    _274 = _278;
                                                    _275 = _280;
                                                    _276 = _282;
                                                    _277 = _284;
                                                }
                                                _92.x = uintBitsToFloat(uint(_274));
                                                _92.y = uintBitsToFloat(uint(_275));
                                                _92.z = uintBitsToFloat(uint(_276));
                                                _92.w = uintBitsToFloat(uint(_277));
                                                return;
                                            }
                                        }
                                    }
                                    if (!_272)
                                    {
                                        if (!_273)
                                        {
                                            float _6772 = _1159 + (-uintBitsToFloat(_5096.y));
                                            float _6779 = _1357 + (-uintBitsToFloat(_5096.x));
                                            float _6786 = _1365 + (-uintBitsToFloat(_5096.z));
                                            float _6789 = _4395 * 2.0;
                                            float _6793 = _6772 * _6772;
                                            float _6798 = fma(_3897, _6789, _1589);
                                            float _6808 = fma(_3947, _6789, _1599);
                                            float _6813 = fma(_6786, _6786, fma(_6779, _6779, _6793));
                                            float _6816 = inversesqrt(_6813);
                                            float _6819 = sqrt(_6813);
                                            float _6823 = _6779 * _6816;
                                            float _6827 = _6772 * _6816;
                                            float _6831 = _6786 * _6816;
                                            float _6836 = fma(_3697, _6789, _1579);
                                            float _6840 = _6819 * _6823;
                                            float _6844 = _6819 * _6827;
                                            float _6848 = _6819 * _6831;
                                            float _6855 = (-uintBitsToFloat(_4989)) + _6819;
                                            float _6859 = _6840 * _6798;
                                            float _6875 = spvNMax(_6855, 0.001000000047497451305389404296875);
                                            float _6883 = fma(-_6848, _6808, fma(-_6844, _6836, -_6859));
                                            float _6892 = fma(_6836, _6883, _6844);
                                            float _6897 = fma(_6798, _6883, _6840);
                                            float _6902 = fma(_6808, _6883, _6848);
                                            float _6906 = _6892 * _6892;
                                            float _6909 = 1.0 / fma(_6875, _6875, 1.0);
                                            float _6926 = uintBitsToFloat(_5096.w) * sqrt(fma(_6902, _6902, fma(_6897, _6897, _6906)));
                                            float _6930 = uintBitsToFloat(_5096.w) * _6819;
                                            float _6933 = 1.0 / _6926;
                                            float _6936 = 1.0 / _6930;
                                            float _6939 = 0.0 + _6933;
                                            float _6942 = spvNClamp(_6939, 0.0, 1.0);
                                            float _6950 = fma(_6892, _6942, -_6844);
                                            float _6958 = fma(_6897, _6942, -_6840);
                                            float _6966 = fma(_6902, _6942, -_6848);
                                            float _6970 = _6950 * _6950;
                                            float _6985 = 1.0 / spvNClamp(fma(_6936, 0.3333333432674407958984375, _4456), 0.0, 1.0);
                                            float _6993 = inversesqrt(fma(_6966, _6966, fma(_6958, _6958, _6970)));
                                            float _6997 = uintBitsToFloat(_5039.w) * _6819;
                                            float _7011 = _6997 * _6997;
                                            float _7022 = _4456 * _6985;
                                            float _7032 = spvNClamp(fma(-_7011, _7011, 1.0), 0.0, 1.0);
                                            float _7036 = fma(spvNClamp(fma(_4291, 2.1276595592498779296875, -0.063829787075519561767578125), 0.0, 1.0), 0.670000016689300537109375, 0.02999999932944774627685546875) * _6909;
                                            float _7040 = _7022 * _7022;
                                            float _7044 = _7032 * _7032;
                                            float _7048 = _6950 * _6993;
                                            float _7052 = _6958 * _6993;
                                            float _7056 = _6966 * _6993;
                                            float _7060 = _7040 * _7036;
                                            float _7067 = (-_1579) + _7048;
                                            float _7074 = (-_1589) + _7052;
                                            float _7081 = (-_1599) + _7056;
                                            float _7085 = _3697 * _7048;
                                            float _7089 = _7067 * _7067;
                                            float _7093 = _7044 * _7060;
                                            float _7097 = _7044 * _6909;
                                            float _7114 = _3697 * (-_6827);
                                            float _7146 = inversesqrt(fma(_7081, _7081, fma(_7074, _7074, _7089)));
                                            float _7150 = _7067 * _7146;
                                            float _7154 = _7074 * _7146;
                                            float _7158 = _7081 * _7146;
                                            float _7162 = _7048 * _7150;
                                            float _7166 = _3697 * _7150;
                                            _243 = _6827;
                                            _244 = _5045;
                                            _245 = _6823;
                                            _246 = 1.0;
                                            _247 = _6831;
                                            _248 = _5044;
                                            _249 = _5046;
                                            _250 = fma(_3947, -_6831, fma(_3897, -_6823, _7114));
                                            _251 = _7097;
                                            _252 = _4424;
                                            _253 = spvNClamp(fma(_3947, _7056, fma(_3897, _7052, _7085)), 0.0, 1.0);
                                            _254 = spvNClamp(fma(_3947, _7158, fma(_3897, _7154, _7166)), 0.0, 1.0);
                                            _255 = spvNClamp(fma(_7056, _7158, fma(_7052, _7154, _7162)), 0.0, 1.0);
                                            _256 = _7093;
                                            _257 = floatBitsToInt(_185);
                                            _258 = 1;
                                        }
                                    }
                                    if ((false || _273) || _272)
                                    {
                                        if (!_272)
                                        {
                                            _273 = false;
                                            float _7211 = (-0.0) + unpackHalf2x16(_5039.z).y;
                                            float _7217 = (-0.0) + unpackHalf2x16(_5096.x).y;
                                            float _7223 = (-0.0) + unpackHalf2x16(_5039.x).y;
                                            float _7227 = _1159 * _7211;
                                            float _7233 = (-0.0) + unpackHalf2x16(_5039.z).x;
                                            float _7237 = _1159 * _7217;
                                            float _7243 = (-0.0) + unpackHalf2x16(_5096.x).x;
                                            float _7247 = _1159 * _7223;
                                            float _7253 = (-0.0) + unpackHalf2x16(_5039.x).x;
                                            float _7264 = (-0.0) + unpackHalf2x16(_5039.w).x;
                                            float _7275 = (-0.0) + unpackHalf2x16(_5096.y).x;
                                            float _7286 = (-0.0) + unpackHalf2x16(_5039.y).x;
                                            float _7297 = (-0.0) + unpackHalf2x16(_5039.w).y;
                                            float _7308 = (-0.0) + unpackHalf2x16(_5096.y).y;
                                            float _7319 = (-0.0) + unpackHalf2x16(_5039.y).y;
                                            float _7323 = _7297 + fma(_1365, _7264, fma(_1357, _7233, _7227));
                                            float _7327 = _7308 + fma(_1365, _7275, fma(_1357, _7243, _7237));
                                            float _7331 = _7319 + fma(_1365, _7286, fma(_1357, _7253, _7247));
                                            float _7337 = abs(_7323) * 2.0;
                                            _286 = _7337;
                                            float _7343 = abs(_7327) * 2.0;
                                            _287 = _7343;
                                            float _7349 = abs(_7331) * 2.0;
                                            _288 = _7349;
                                            _289 = ((_288 <= 1.0) && (!((_286 > 1.0) || isnan(_286)))) && (_287 <= 1.0);
                                        }
                                        if ((!_289) && (!_272))
                                        {
                                            _243 = 0.0;
                                            _244 = 0.0;
                                            _245 = 0.0;
                                            _246 = 0.0;
                                            _247 = 0.0;
                                            _248 = 0.0;
                                            _249 = 0.0;
                                            _250 = 0.0;
                                            _251 = 0.0;
                                            _252 = 0.0;
                                            _253 = 0.0;
                                            _254 = 0.0;
                                            _255 = 0.0;
                                            _256 = 0.0;
                                            _257 = floatBitsToInt(_185);
                                            _258 = 0;
                                        }
                                        else
                                        {
                                            if (!_272)
                                            {
                                                float _7385 = (-uintBitsToFloat(_5153.x)) + 1.0;
                                                float _7402 = float(int(_5096.z >> 8u) & 255);
                                                float _7408 = float(floatBitsToInt(uintBitsToFloat(_5096.z)) & 255);
                                                float _7417 = (-_7402) + float(int(_5096.w >> 8u) & 255);
                                                float _7426 = (-_7408) + float(floatBitsToInt(_5104) & 255);
                                                float _7429 = float(int(_5096.z >> 16u) & 255);
                                                float _7432 = _7417 * 0.0039215688593685626983642578125;
                                                float _7438 = _7426 * 0.0039215688593685626983642578125;
                                                float _7457 = (-_7429) + float(int(_5096.w >> 16u) & 255);
                                                float _7460 = 1.0 / _7432;
                                                float _7468 = _7457 * 0.0039215688593685626983642578125;
                                                float _7471 = 1.0 / _7438;
                                                float _7474 = 1.0 / _7468;
                                                float _7478 = fma(_7402, -0.0039215688593685626983642578125, _286) * _7460;
                                                float _7481 = spvNClamp(_7478, 0.0, 1.0);
                                                float _7485 = _7481 * _7481;
                                                float _7489 = fma(_7408, -0.0039215688593685626983642578125, _288) * _7471;
                                                float _7492 = spvNClamp(_7489, 0.0, 1.0);
                                                float _7501 = fma(_7429, -0.0039215688593685626983642578125, _287) * _7474;
                                                float _7504 = spvNClamp(_7501, 0.0, 1.0);
                                                float _7515 = 0.0 + sqrt(fma(_7504, _7504, fma(_7492, _7492, _7485)));
                                                _243 = 0.0;
                                                _244 = 0.0;
                                                _245 = 0.0;
                                                _246 = 0.0;
                                                _247 = 0.0;
                                                _248 = 0.0;
                                                _249 = 0.0;
                                                _250 = 0.0;
                                                _251 = 0.0;
                                                _252 = 0.0;
                                                _253 = 0.0;
                                                _254 = 0.0;
                                                _255 = 0.0;
                                                _256 = 0.0;
                                                _257 = floatBitsToInt(fma(spvNClamp(_7515, 0.0, 1.0), _7385, uintBitsToFloat(_5153.x)));
                                                _258 = 0;
                                            }
                                            if (false || _272)
                                            {
                                                _272 = false;
                                                bool _7531 = _4913 != 103u;
                                                int _290 = floatBitsToInt(uintBitsToFloat(_6247)) >> 31;
                                                if (_7531)
                                                {
                                                    _290 = 0;
                                                }
                                                _243 = _212;
                                                _244 = _211;
                                                _245 = _210;
                                                _246 = _209;
                                                _247 = _208;
                                                _248 = _207;
                                                _249 = _206;
                                                _250 = _205;
                                                _251 = _204;
                                                _252 = _203;
                                                _253 = _202;
                                                _254 = _201;
                                                _255 = _200;
                                                _256 = _199;
                                                _257 = floatBitsToInt(_185);
                                                _258 = _290;
                                                if (!_7531)
                                                {
                                                    float _7544 = _1159 + (-uintBitsToFloat(_5096.y));
                                                    float _7551 = _1357 + (-uintBitsToFloat(_5096.x));
                                                    float _7558 = _1365 + (-uintBitsToFloat(_5096.z));
                                                    float _7561 = 1.0 / uintBitsToFloat(_5153.w);
                                                    float _7565 = _7544 * _7544;
                                                    float _7579 = uintBitsToFloat(_5153.y) * _7544;
                                                    float _7587 = inversesqrt(fma(_7558, _7558, fma(_7551, _7551, _7565)));
                                                    float _7596 = fma(uintBitsToFloat(_5153.z), _7558, fma(uintBitsToFloat(_5153.x), _7551, _7579)) * _7561;
                                                    float _7599 = spvNClamp(_7596, 0.0, 1.0);
                                                    float _7621 = (-_1159) + fma(uintBitsToFloat(_5153.y), _7599, uintBitsToFloat(_5096.y));
                                                    float _7625 = _7544 * _7587;
                                                    float _7629 = _7551 * _7587;
                                                    float _7633 = _7558 * _7587;
                                                    float _7640 = (-_1357) + fma(uintBitsToFloat(_5153.x), _7599, uintBitsToFloat(_5096.x));
                                                    float _7650 = (-_1579) + (-_7625);
                                                    float _7660 = (-_1589) + (-_7629);
                                                    float _7664 = _7621 * _7621;
                                                    float _7671 = (-_1365) + fma(uintBitsToFloat(_5153.z), _7599, uintBitsToFloat(_5096.z));
                                                    float _7675 = _7650 * _7650;
                                                    float _7685 = (-_1599) + (-_7633);
                                                    float _7710 = spvNMax(fma(_7671, _7671, fma(_7640, _7640, _7664)), 9.9999997473787516355514526367188e-05);
                                                    float _7713 = inversesqrt(fma(_7685, _7685, fma(_7660, _7660, _7675)));
                                                    float _7719 = inversesqrt(_7710);
                                                    float _7723 = _7650 * _7713;
                                                    float _7727 = _7660 * _7713;
                                                    float _7731 = _7685 * _7713;
                                                    float _7735 = _3697 * _7723;
                                                    float _7739 = uintBitsToFloat(_5039.w) * sqrt(_7710);
                                                    float _7746 = _7625 * (-_7723);
                                                    float _7755 = _7739 * _7739;
                                                    float _7775 = _7621 * _7719;
                                                    float _7790 = _7640 * _7719;
                                                    float _7800 = spvNClamp(fma(-_7755, _7755, 1.0), 0.0, 1.0);
                                                    float _7804 = _3697 * _7775;
                                                    float _7811 = _3697 * (-_7625);
                                                    float _7815 = _7671 * _7719;
                                                    float _7819 = _7719 * _7719;
                                                    float _7828 = _7800 * _7800;
                                                    float _7845 = _7819 * _7828;
                                                    _243 = _7625;
                                                    _244 = _5045;
                                                    _245 = _7629;
                                                    _246 = 1.0;
                                                    _247 = _7633;
                                                    _248 = _5044;
                                                    _249 = _5046;
                                                    _250 = fma(_3947, _7815, fma(_3897, _7790, _7804));
                                                    _251 = _7845;
                                                    _252 = _4424;
                                                    _253 = spvNClamp(fma(_3947, -_7633, fma(_3897, -_7629, _7811)), 0.0, 1.0);
                                                    _254 = spvNClamp(fma(_3947, _7731, fma(_3897, _7727, _7735)), 0.0, 1.0);
                                                    _255 = spvNClamp(fma(-_7633, _7731, fma(-_7629, _7727, _7746)), 0.0, 1.0);
                                                    _256 = 0.0;
                                                    _257 = floatBitsToInt(_185);
                                                    _258 = 1;
                                                }
                                            }
                                        }
                                    }
                                }
                            }
                        }
                        _29 _7876 = _32(_42._m6[10u])._m0[0u];
                        float _7881 = _243 * uintBitsToFloat(_7876._m0[0].y);
                        _29 _7884 = _32(_42._m6[10u])._m0[0u];
                        float _7889 = _243 * uintBitsToFloat(_7884._m0[1].y);
                        _29 _7892 = _32(_42._m6[10u])._m0[0u];
                        float _7897 = _243 * uintBitsToFloat(_7892._m0[2].y);
                        _29 _7900 = _32(_42._m6[10u])._m0[0u];
                        _29 _7909 = _32(_42._m6[10u])._m0[0u];
                        _29 _7918 = _32(_42._m6[10u])._m0[0u];
                        _29 _7927 = _32(_42._m6[10u])._m0[0u];
                        _29 _7936 = _32(_42._m6[10u])._m0[0u];
                        _29 _7945 = _32(_42._m6[10u])._m0[0u];
                        _213 = _258;
                        _214 = fma(_247, uintBitsToFloat(_7927._m0[0].z), fma(_245, uintBitsToFloat(_7900._m0[0].x), _7881));
                        _215 = fma(_247, uintBitsToFloat(_7936._m0[1].z), fma(_245, uintBitsToFloat(_7909._m0[1].x), _7889));
                        _216 = fma(_247, uintBitsToFloat(_7945._m0[2].z), fma(_245, uintBitsToFloat(_7918._m0[2].x), _7897));
                        _217 = _253;
                        _218 = _252;
                        _219 = _254;
                        _220 = _255;
                        _221 = _248;
                        _222 = _251;
                        _223 = _250;
                        _224 = _246;
                        _225 = _244;
                        _226 = _249;
                        _227 = _256;
                        _228 = _257;
                        _229 = _256;
                        _230 = _255;
                        _231 = _254;
                        _232 = _253;
                        _233 = _252;
                        _234 = _251;
                        _235 = _250;
                        _236 = _249;
                        _237 = _248;
                        _238 = _247;
                        _239 = _246;
                        _240 = _245;
                        _241 = _244;
                        _242 = _243;
                    }
                }
                _291 = _228;
                float _292 = _179;
                float _293 = _183;
                float _294 = _182;
                float _295 = _178;
                float _296 = _177;
                float _297 = _176;
                float _298 = _184;
                float _299 = _181;
                float _300 = _180;
                if (uint(_213 & 1) != 0u)
                {
                    float _7990 = _1507 * _214;
                    _29 _7994 = _32(_42._m6[12u])._m0[5u];
                    float _7998 = 1.0 / uintBitsToFloat(_7994._m0[1].y);
                    float _8001 = fma(_4291, 0.5, 0.5);
                    float _8004 = _8001 * 0.5;
                    float _8008 = _8004 * _8001;
                    float _8025 = (-_8008) + 1.0;
                    float _8047 = _4456 * _4456;
                    float _8053 = 1.0 / fma(_8025, _218, _8008);
                    float _8071 = 1.0 / fma(_8025, _217, _8008);
                    float _8085 = 1.0 / spvNMax(fma(fma(_8047, _219, -_219), _219, 1.0), 9.9999999747524270787835121154785e-07);
                    float _8088 = _8071 * 0.25;
                    float _8092 = _8088 * _8053;
                    float _8103 = log2(abs(spvNMin(spvNMax(fma(-_1511, _216, fma(-_1503, _215, -_7990)), 0.001000000047497451305389404296875), 1.0))) * _7998;
                    float _8107 = fma(_220, -5.554729938507080078125, -6.9831600189208984375) * _220;
                    _29 _8117 = _32(_42._m6[12u])._m0[5u];
                    float _8122 = (-1.0) + uintBitsToFloat(_8117._m0[1].y);
                    float _8126 = _4456 * _8085;
                    float _8130 = _8122 * _8122;
                    float _8134 = _8126 * _8126;
                    float _8142 = _8134 * 0.3183098733425140380859375;
                    float _8151 = _8142 * spvNMax(0.0, _8092);
                    float _8160 = _8151 * _217;
                    _29 _8177 = _32(_42._m6[12u])._m0[5u];
                    float _8181 = 1.0 + uintBitsToFloat(_8177._m0[1].y);
                    float _8185 = fma(exp2(_8107), 0.959999978542327880859375, 0.039999999105930328369140625) * _8160;
                    float _8189 = _221 * _222;
                    float _8193 = _8181 * fma(_8130, -0.4000000059604644775390625, 0.4000000059604644775390625);
                    _29 _8196 = _32(_42._m6[12u])._m0[5u];
                    _29 _8206 = _32(_42._m6[12u])._m0[5u];
                    float _8211 = _223 + uintBitsToFloat(_8206._m0[2].w);
                    float _8214 = spvNClamp(_8211, 0.0, 1.0);
                    float _8217 = fma(_8130, uintBitsToFloat(_8196._m0[1].y), _8193) * 6.283185482025146484375;
                    float _8223 = (-_8214) + 1.0;
                    _29 _8226 = _32(_42._m6[12u])._m0[5u];
                    float _8235 = 1.0 / _8217;
                    float _8239 = _8214 * fma(_8223, uintBitsToFloat(_8226._m0[3].x), _8214);
                    _29 _8242 = _32(_42._m6[12u])._m0[5u];
                    float _8246 = 1.0 + uintBitsToFloat(_8242._m0[2].w);
                    float _8249 = 1.0 / _8246;
                    float _8256 = _8181 * _8235;
                    float _8258 = _4605 ? _4428 : 1.0;
                    float _8261 = fma(_8130, exp2(_8103), fma(_8130, -0.20000000298023223876953125, 0.20000000298023223876953125)) * _8256;
                    float _8264 = 0.0 + _223;
                    float _8267 = spvNClamp(_8264, 0.0, 1.0);
                    float _8271 = spvNMin(_8239, 1.0) * _8249;
                    float _8275 = _8267 + _100;
                    float _8282 = _8267 + _101;
                    float _8289 = _8267 + _102;
                    _29 _8296 = _32(_42._m6[12u])._m0[5u];
                    float _8301 = _8261 * uintBitsToFloat(_8296._m0[1].x);
                    float _8305 = _8271 * spvNClamp(_8275, 0.0, 1.0);
                    float _8309 = _8271 * spvNClamp(_8282, 0.0, 1.0);
                    float _8313 = _8271 * spvNClamp(_8289, 0.0, 1.0);
                    _29 _8316 = _32(_42._m6[12u])._m0[5u];
                    float _8323 = 1.0 + (-uintBitsToFloat(_8316._m0[1].x));
                    float _8330 = _4218 * _8305;
                    float _8334 = _4226 * _8309;
                    float _8338 = _4308 * _8313;
                    float _8342 = spvNClamp(_8323, 0.0, 1.0) * _8258;
                    float _8346 = _8189 * _8342;
                    float _8350 = _8330 * _8346;
                    float _8353 = _224 * 0.3183098733425140380859375;
                    float _8362 = _225 * _222;
                    float _8366 = _8362 * _8342;
                    float _8370 = _8334 * _8366;
                    float _8374 = _226 * _222;
                    float _8383 = _8374 * _8342;
                    float _8387 = _8374 * _102;
                    float _8391 = _8338 * _8383;
                    _29 _8394 = _32(_42._m6[12u])._m0[12u];
                    float _8401 = 1.0 + (-uintBitsToFloat(_8394._m0[2].x));
                    float _8405 = _8258 * _227;
                    float _8409 = _8387 * _8301;
                    float _8418 = _4488 + _8401;
                    float _8425 = _8185 * _8405;
                    float _8428 = (!_4605) ? spvNClamp(_8418, 0.0, 1.0) : 1.0;
                    float _8431 = _8189 * _100;
                    float _8435 = _8362 * _101;
                    float _8439 = _224 * _8425;
                    float _8443 = _8428 * _8301;
                    _292 = fma(_8409, _8428, _179);
                    _293 = fma(_8435, _8443, _183);
                    _294 = fma(_8431, _8443, _182);
                    _295 = fma(_8391, _8353, _178);
                    _296 = fma(_8370, _8353, _177);
                    _297 = fma(_8350, _8353, _176);
                    _298 = fma(_226, _8439, _184);
                    _299 = fma(_225, _8439, _181);
                    _300 = fma(_221, _8439, _180);
                }
                _301 = _292;
                _302 = _293;
                _303 = _294;
                _304 = _295;
                _305 = _296;
                _306 = _297;
                _307 = _298;
                _308 = _299;
                _309 = _300;
                int _8484 = _174 + 1;
                _310 = _8484 >= _4554;
                if (_310)
                {
                    break;
                }
                _174 = _8484;
                _175 = _227;
                _176 = _306;
                _177 = _305;
                _178 = _304;
                _179 = _301;
                _180 = _309;
                _181 = _308;
                _182 = _303;
                _183 = _302;
                _184 = _307;
                _185 = intBitsToFloat(_291);
                _186 = _226;
                _187 = _225;
                _188 = _224;
                _189 = _223;
                _190 = _222;
                _191 = _221;
                _192 = _220;
                _193 = _219;
                _194 = _218;
                _195 = _217;
                _196 = _216;
                _197 = _215;
                _198 = _214;
                _199 = _229;
                _200 = _230;
                _201 = _231;
                _202 = _232;
                _203 = _233;
                _204 = _234;
                _205 = _235;
                _206 = _236;
                _207 = _237;
                _208 = _238;
                _209 = _239;
                _210 = _240;
                _211 = _241;
                _212 = _242;
            } while (true);
        }
        _310 = false;
        _163 = intBitsToFloat(_291);
        _164 = _309;
        _165 = _308;
        _166 = _307;
        _167 = _306;
        _168 = _305;
        _169 = _304;
        _170 = _303;
        _171 = _302;
        _172 = _301;
    }
    _29 _8535 = _32(_42._m6[13u])._m0[24u];
    float _8540 = _4291 * uintBitsToFloat(_8535._m0[1].x);
    float _8567 = 1.0 / spvNMax(abs(_4542), spvNMax(abs(_4524), abs(_4533)));
    float _8570 = 1.0 / spvNMax(abs(_3947), spvNMax(abs(_3897), abs(_3697)));
    float _8574 = _4524 * _8567;
    float _8578 = _4533 * _8567;
    float _8585 = _4542 * (-_8567);
    uint _8589 = _413 >> 20u;
    uint _8590 = uint(int(_413) & 1048575);
    vec4 _8613 = textureLod(nonuniformEXT(samplerCube(_70[(_8590 <= 1048575u) ? _8590 : 1048575u], _60[(_8589 <= 4095u) ? _8589 : 4095u])), vec3(isnan(_8574) ? 0.0 : _8574, isnan(_8578) ? 0.0 : _8578, isnan(_8585) ? 0.0 : _8585), _8540);
    float _8620 = _3897 * _8570;
    float _8624 = _3697 * _8570;
    float _8631 = _3947 * (-_8570);
    uint _8635 = _413 >> 20u;
    _29 _8637 = _32(_42._m6[13u])._m0[24u];
    uint _8640 = uint(int(_413) & 1048575);
    vec4 _8662 = textureLod(nonuniformEXT(samplerCube(_70[(_8640 <= 1048575u) ? _8640 : 1048575u], _60[(_8635 <= 4095u) ? _8635 : 4095u])), vec3(isnan(_8620) ? 0.0 : _8620, isnan(_8624) ? 0.0 : _8624, isnan(_8631) ? 0.0 : _8631), uintBitsToFloat(_8637._m0[1].x));
    float _8671 = (-_4291) + 1.0;
    float _8675 = _4428 * _163;
    float _8679 = _8671 * _8671;
    float _8690 = _8679 * _8679;
    _29 _8694 = _32(_42._m6[13u])._m0[17u];
    float _8699 = _8675 * uintBitsToFloat(_8694._m0[0].x);
    float _8709 = _2683 * _4376;
    float _8740 = _8690 * fma(_8690, 1.894999980926513671875, -0.16879999637603759765625);
    float _8750 = _4200 * _8709;
    _29 _8770 = _32(_42._m6[13u])._m0[18u];
    _29 _8778 = _32(_42._m6[13u])._m0[18u];
    float _8783 = (-uintBitsToFloat(_8770._m0[2].z)) + uintBitsToFloat(_8778._m0[1].z);
    float _8786 = 0.0 + spvNMin(_8740, fma(_4424, fma(_4424, fma(_4424, -5.068999767303466796875, 8.40400028228759765625), -4.853000164031982421875), 0.990299999713897705078125));
    float _8789 = spvNClamp(_8786, 0.0, 1.0);
    _29 _8801 = _32(_42._m6[13u])._m0[18u];
    _29 _8809 = _32(_42._m6[13u])._m0[18u];
    float _8814 = (-uintBitsToFloat(_8801._m0[2].x)) + uintBitsToFloat(_8809._m0[1].x);
    _29 _8817 = _32(_42._m6[13u])._m0[18u];
    float _8830 = (-_8789) + spvNClamp(fma(_4424, fma(_4424, 0.19390000402927398681640625, fma(_8690, 1.4040000438690185546875, -0.522800028324127197265625)), fma(_8690, fma(_8690, fma(_8690, 2.6610000133514404296875, -3.6029999256134033203125), 1.69900000095367431640625), 0.604499995708465576171875)), 0.0, 1.0);
    _29 _8834 = _32(_42._m6[13u])._m0[18u];
    _29 _8842 = _32(_42._m6[13u])._m0[18u];
    float _8847 = (-uintBitsToFloat(_8834._m0[2].y)) + uintBitsToFloat(_8842._m0[1].y);
    _29 _8859 = _32(_42._m6[13u])._m0[18u];
    _29 _8868 = _32(_42._m6[13u])._m0[18u];
    _29 _8900 = _32(_42._m6[10u])._m0[16u];
    float _8905 = log2(abs(_8613.w)) * uintBitsToFloat(_8900._m0[0].y);
    _29 _8911 = _32(_42._m6[10u])._m0[16u];
    float _8916 = log2(abs(_8662.w)) * uintBitsToFloat(_8911._m0[0].y);
    _29 _8923 = _32(_42._m6[10u])._m0[16u];
    float _8928 = exp2(_8905) * uintBitsToFloat(_8923._m0[0].x);
    float _8932 = _4218 * fma(_3783, _8699, fma(_3725, _8814, uintBitsToFloat(_8859._m0[2].x)));
    float _8936 = fma(_8830, 0.039999999105930328369140625, _8789) * _8928;
    float _8940 = _8750 * _8936;
    float _8944 = _8613.z * _8936;
    _29 _8947 = _32(_42._m6[13u])._m0[17u];
    float _8954 = (-uintBitsToFloat(_8947._m0[0].x)) + 1.0;
    _29 _8957 = _32(_42._m6[10u])._m0[16u];
    float _8962 = exp2(_8916) * uintBitsToFloat(_8957._m0[0].x);
    float _8966 = _8613.x * _8940;
    float _8970 = _8613.y * _8940;
    _29 _8973 = _32(_42._m6[14u])._m0[0u];
    float _8978 = _8954 * uintBitsToFloat(_8973._m0[2].x);
    float _8982 = _8662.x * _8962;
    float _8986 = _8662.y * _8962;
    float _8990 = _8662.z * _8962;
    float _8994 = _8750 * _8978;
    float _8998 = _4218 * _8982;
    float _9002 = _4308 * fma(_3793, _8699, fma(_3725, _8783, uintBitsToFloat(_8817._m0[2].z)));
    float _9006 = _4308 * _8990;
    float _9010 = _4226 * fma(_3788, _8699, fma(_3725, _8847, uintBitsToFloat(_8868._m0[2].y)));
    float _9014 = _4226 * _8986;
    float _9019 = fma(_8998, _8994, _8932);
    float _9024 = fma(_9006, _8994, _9002);
    _29 _9027 = _32(_42._m6[14u])._m0[0u];
    float _9032 = _8966 * uintBitsToFloat(_9027._m0[2].y);
    float _9037 = fma(_9014, _8994, _9010);
    _29 _9040 = _32(_42._m6[14u])._m0[0u];
    float _9045 = _8970 * uintBitsToFloat(_9040._m0[2].y);
    float _9049 = _8944 * _8750;
    float _311 = _8970;
    if (!_3667)
    {
        _311 = _9032;
    }
    _29 _9056 = _32(_42._m6[14u])._m0[0u];
    float _9061 = _9049 * uintBitsToFloat(_9056._m0[2].y);
    float _312 = _8750;
    if (!_3667)
    {
        _312 = _9037;
    }
    float _313 = _8966;
    if (!_3667)
    {
        _313 = _9045;
    }
    float _314 = _9019;
    float _315 = _312;
    float _316 = _9024;
    float _317 = _164;
    float _318 = _165;
    float _319 = _166;
    float _320 = _311;
    float _321 = _313;
    float _322 = _9061;
    if (_3667)
    {
        _29 _9075 = _32(_42._m6[13u])._m0[18u];
        _29 _9080 = _32(_42._m6[13u])._m0[18u];
        float _9086 = fma(_1365, uintBitsToFloat(_9075._m0[3].w), uintBitsToFloat(_9080._m0[3].z));
        _29 _9089 = _32(_42._m6[13u])._m0[18u];
        _29 _9094 = _32(_42._m6[13u])._m0[18u];
        float _9100 = fma(_1357, uintBitsToFloat(_9089._m0[3].w), uintBitsToFloat(_9094._m0[3].x));
        _29 _9103 = _32(_42._m6[13u])._m0[18u];
        _29 _9108 = _32(_42._m6[13u])._m0[18u];
        float _9114 = fma(_1159, uintBitsToFloat(_9103._m0[3].w), uintBitsToFloat(_9108._m0[3].y));
        uint _9119 = _399 >> 20u;
        uint _9120 = uint(int(_399) & 1048575);
        float _9136 = isnan(_9100) ? 0.0 : _9100;
        float _9138 = isnan(_9114) ? 0.0 : _9114;
        float _9140 = isnan(_9086) ? 0.0 : _9086;
        vec3 _9141 = vec3(_9136, _9138, _9140);
        vec3 _9146 = texture(nonuniformEXT(sampler3D(_75[(_9120 <= 1048575u) ? _9120 : 1048575u], _60[(_9119 <= 4095u) ? _9119 : 4095u])), vec3(_9136, _9138, _9140)).xyz;
        int _9150 = _1477 << 5;
        float _9152 = _1441 + 9.9999997473787516355514526367188e-05;
        _29 _9160 = _32(_42._m6[13u])._m0[19u];
        float _9165 = (-_1159) + uintBitsToFloat(_9160._m0[3].x);
        uint _9171 = uint(_9150 + 740) >> 2u;
        uint _9175 = _26(_42._m6[13u])._m0[_9171 >> 2u][_9171 & 3u];
        _29 _9182 = _32(_42._m6[13u])._m0[14u];
        float _9187 = _3788 * uintBitsToFloat(_9182._m0[0].y);
        _29 _9190 = _32(_42._m6[13u])._m0[14u];
        float _9195 = _3783 * uintBitsToFloat(_9190._m0[0].y);
        float _9203 = _4488 + (-1.0);
        float _9206 = _9187 * 0.586610972881317138671875;
        _29 _9209 = _32(_42._m6[13u])._m0[14u];
        float _9214 = _3793 * uintBitsToFloat(_9209._m0[0].y);
        uint _9218 = uint(_9150 + 720) >> 2u;
        uint _9222 = _26(_42._m6[13u])._m0[_9218 >> 2u][_9218 & 3u];
        uint _9226 = uint(int(_9218) + 1);
        uint _9230 = _26(_42._m6[13u])._m0[_9226 >> 2u][_9226 & 3u];
        float _9233 = fma(_1147, uintBitsToFloat(_1486._m0[0].z), fma(_1098, uintBitsToFloat(_1449._m0[0].x), _1436)) + 1.0;
        _29 _9244 = _32(_42._m6[13u])._m0[19u];
        float _9249 = _4218 * uintBitsToFloat(_9244._m0[0].x);
        _29 _9253 = _32(_42._m6[13u])._m0[19u];
        float _9258 = _4226 * uintBitsToFloat(_9253._m0[0].y);
        _29 _9262 = _32(_42._m6[13u])._m0[19u];
        float _9267 = _4308 * uintBitsToFloat(_9262._m0[0].z);
        uint _9275 = uint(_9150 + 728) >> 2u;
        uint _9279 = _26(_42._m6[13u])._m0[_9275 >> 2u][_9275 & 3u];
        float _9286 = _9152 + (-floor(_9152));
        float _9294 = (!(_9286 >= 0.5)) ? _1478 : _9165;
        _29 _9297 = _32(_42._m6[13u])._m0[19u];
        float _9305 = _9294 * 2.0;
        float _9315 = fma(floor(fma(_1441, 2.0, 0.00019999999494757503271102905273438)), -0.5, _9152) * 10.0;
        float _9319 = _1478 * uintBitsToFloat(_9175);
        float _9325 = 0.0 + (-_9294);
        float _9333 = _9294 * 0.0476190485060214996337890625;
        float _9346 = (-spvNClamp(_9333, 0.0, 1.0)) + 1.0;
        float _9353 = _9319 * (-uintBitsToFloat(_9222));
        float _9360 = _9319 * (-uintBitsToFloat(_9230));
        float _9364 = spvNMax(spvNClamp(_9325, 0.0, 1.0), spvNClamp(_9305, 0.0, 1.0)) * _9346;
        float _9367 = exp2(_9353);
        float _9374 = _9319 * (-uintBitsToFloat(_9279));
        float _9377 = exp2(_9360);
        float _9381 = _9364 * fma(_9203, uintBitsToFloat(_9297._m0[0].w), 1.0);
        float _9384 = fma(_9214, 0.114477999508380889892578125, fma(_9195, 0.298911988735198974609375, _9206)) + (-1.0);
        float _9388 = spvNClamp(_9233, 0.0, 1.0) * _9381;
        _29 _9391 = _32(_42._m6[13u])._m0[17u];
        float _9399 = exp2(_9374);
        float _9403 = _9019 * _9367;
        float _9407 = fma(_9384, uintBitsToFloat(_9391._m0[0].x), 1.0) * _9388;
        float _9411 = _9032 * _9367;
        float _9415 = _9315 * _9407;
        float _9419 = _9037 * _9377;
        float _9423 = _9045 * _9377;
        float _9427 = _9024 * _9399;
        float _9431 = _9061 * _9399;
        float _9435 = _9146.x * _9249;
        float _9439 = _9146.y * _9258;
        float _9443 = _9146.z * _9267;
        _314 = _9403;
        _315 = _9419;
        _316 = _9427;
        _317 = fma(_9435, _9415, _164);
        _318 = fma(_9439, _9415, _165);
        _319 = fma(_9443, _9415, _166);
        _320 = _9411;
        _321 = _9423;
        _322 = _9431;
    }
    float _9471 = _167 + _314;
    float _9475 = _168 + _315;
    float _9479 = _169 + _316;
    _29 _9483 = _32(_42._m6[12u])._m0[6u];
    float _9488 = _657.w * uintBitsToFloat(_9483._m0[2].w);
    float _9492 = _9471 + _317;
    float _9496 = _9475 + _318;
    float _9500 = _9479 + _319;
    float _9504 = _9492 + _320;
    float _9508 = _9496 + _321;
    float _9512 = _9500 + _322;
    float _9516 = _9504 + _170;
    float _9520 = _9508 + _171;
    float _9524 = _9512 + _172;
    uint _9530 = _35(_42._m0)._m0[100u].x;
    float _9531 = uintBitsToFloat(_9530);
    int _323 = floatBitsToInt(_9516);
    int _324 = floatBitsToInt(_9520);
    int _325 = floatBitsToInt(_9524);
    int _326 = floatBitsToInt(_9488);
    if (_9530 != 0u)
    {
        int _9540 = floatBitsToInt(_9531) & 255;
        int _327 = floatBitsToInt(_9516);
        if (uint(_9540) != 0u)
        {
            int _9549 = (123 - _9540) << 23;
            float _9556 = spvNClamp(_9516, 0.0, 1.0) * uintBitsToFloat(uint((_9540 + 131) << 23));
            float _9559 = floor(_9556);
            float _328;
            if (uint(_9540) > 10u)
            {
                float _9567 = _9559 * 0.0625;
                float _9570 = floor(_9567);
                float _9577 = _9567 + (-_9570);
                float _9582 = _9559 * uintBitsToFloat(uint(_9549));
                float _9589 = _9577 + (-_9582);
                float _9592 = _9589 + (-0.5);
                float _9599 = _9570 + ceil(_9592);
                _328 = _9599;
            }
            else
            {
                float _9602 = _9559 * 0.0625;
                float _9605 = _9602 + (-0.5);
                float _9610 = _9559 * uintBitsToFloat(uint(_9549));
                float _9617 = _9605 + (-_9610);
                _328 = ceil(_9617);
            }
            float _9630 = _328 / float(uint((1 << _9540) - 1));
            _327 = floatBitsToInt(_9630);
        }
        int _9635 = floatBitsToInt(_9531) & 255;
        int _329 = floatBitsToInt(_9520);
        if (uint(_9635) != 0u)
        {
            int _9644 = (123 - _9635) << 23;
            float _9651 = spvNClamp(_9520, 0.0, 1.0) * uintBitsToFloat(uint((_9635 + 131) << 23));
            float _9654 = floor(_9651);
            float _330;
            if (uint(_9635) > 10u)
            {
                float _9662 = _9654 * 0.0625;
                float _9665 = floor(_9662);
                float _9672 = _9662 + (-_9665);
                float _9677 = _9654 * uintBitsToFloat(uint(_9644));
                float _9684 = _9672 + (-_9677);
                float _9687 = _9684 + (-0.5);
                float _9694 = _9665 + ceil(_9687);
                _330 = _9694;
            }
            else
            {
                float _9697 = _9654 * 0.0625;
                float _9700 = _9697 + (-0.5);
                float _9705 = _9654 * uintBitsToFloat(uint(_9644));
                float _9712 = _9700 + (-_9705);
                _330 = ceil(_9712);
            }
            float _9725 = _330 / float(uint((1 << _9635) - 1));
            _329 = floatBitsToInt(_9725);
        }
        int _9730 = floatBitsToInt(_9531) & 255;
        int _331 = floatBitsToInt(_9524);
        if (uint(_9730) != 0u)
        {
            int _9739 = (123 - _9730) << 23;
            float _9746 = spvNClamp(_9524, 0.0, 1.0) * uintBitsToFloat(uint((_9730 + 131) << 23));
            float _9749 = floor(_9746);
            float _332;
            if (uint(_9730) > 10u)
            {
                float _9757 = _9749 * 0.0625;
                float _9760 = floor(_9757);
                float _9767 = _9757 + (-_9760);
                float _9772 = _9749 * uintBitsToFloat(uint(_9739));
                float _9779 = _9767 + (-_9772);
                float _9782 = _9779 + (-0.5);
                float _9789 = _9760 + ceil(_9782);
                _332 = _9789;
            }
            else
            {
                float _9792 = _9749 * 0.0625;
                float _9795 = _9792 + (-0.5);
                float _9800 = _9749 * uintBitsToFloat(uint(_9739));
                float _9807 = _9795 + (-_9800);
                _332 = ceil(_9807);
            }
            float _9820 = _332 / float(uint((1 << _9730) - 1));
            _331 = floatBitsToInt(_9820);
        }
        int _9826 = int(_9530 >> 8u) & 255;
        int _333 = floatBitsToInt(_9488);
        if (uint(_9826) != 0u)
        {
            if (uint(_9826) == 2u)
            {
                float _9841 = spvNClamp(_9488, 0.0, 1.0) * 16384.0;
                float _9844 = floor(_9841);
                float _9847 = _9844 * 0.0625;
                float _9850 = _9847 + (-0.5);
                float _9853 = _9844 * 6.103515625e-05;
                float _9860 = _9850 + (-_9853);
                float _9863 = ceil(_9860);
                float _9869 = 0.0 + ((_9863 < 192.0) ? 0.0 : 1.0);
                float _9876 = _9869 + ((_9863 < 512.0) ? 0.0 : 1.0);
                float _9883 = _9876 + ((_9863 < 832.0) ? 0.0 : 1.0);
                float _9886 = _9883 / 3.0;
                _333 = floatBitsToInt(_9886);
            }
            else
            {
                int _9892 = (123 - _9826) << 23;
                float _9899 = spvNClamp(_9488, 0.0, 1.0) * uintBitsToFloat(uint((_9826 + 131) << 23));
                float _9902 = floor(_9899);
                float _334;
                if (uint(_9826) > 10u)
                {
                    float _9910 = _9902 * 0.0625;
                    float _9913 = floor(_9910);
                    float _9920 = _9910 + (-_9913);
                    float _9925 = _9902 * uintBitsToFloat(uint(_9892));
                    float _9932 = _9920 + (-_9925);
                    float _9935 = _9932 + (-0.5);
                    float _9942 = _9913 + ceil(_9935);
                    _334 = _9942;
                }
                else
                {
                    float _9945 = _9902 * 0.0625;
                    float _9948 = _9945 + (-0.5);
                    float _9953 = _9902 * uintBitsToFloat(uint(_9892));
                    float _9960 = _9948 + (-_9953);
                    _334 = ceil(_9960);
                }
                float _9973 = _334 / float(uint((1 << _9826) - 1));
                _333 = floatBitsToInt(_9973);
            }
        }
        _323 = _327;
        _324 = _329;
        _325 = _331;
        _326 = _333;
    }
    _92.x = uintBitsToFloat(uint(_323));
    _92.y = uintBitsToFloat(uint(_324));
    _92.z = uintBitsToFloat(uint(_325));
    _92.w = uintBitsToFloat(uint(_326));
}

