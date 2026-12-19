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

layout(buffer_reference, buffer_reference_align = 4) buffer uvec4Pointer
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

layout(location = 4) in vec4 _80;
layout(location = 7) in vec4 _81;
layout(location = 3) in vec4 _82;
layout(location = 0) flat in vec4 _83;
layout(location = 10) in vec4 _84;
layout(location = 11) in vec4 _85;
layout(location = 1) in vec4 _86;
layout(location = 0, index = 0) out vec4 _88;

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
    uint64_t _277 = _23(_42._m1[1u])._m0[8u];
    uint64_t _281 = _23(_42._m1[1u])._m0[9u];
    uint _282 = uint(_281);
    uint64_t _284 = _23(_42._m1[1u])._m0[10u];
    uint _285 = uint(_284);
    uint64_t _287 = _23(_42._m1[1u])._m0[11u];
    uint _288 = uint(_287);
    uint64_t _290 = _23(_42._m1[1u])._m0[12u];
    uint _291 = uint(_290);
    uint64_t _293 = _23(_42._m1[1u])._m0[13u];
    uint _294 = uint(_293);
    uint64_t _296 = _23(_42._m1[1u])._m0[14u];
    uint _297 = uint(_296);
    uint64_t _299 = _23(_42._m1[1u])._m0[15u];
    uint _300 = uint(_299);
    uint64_t _303 = _23(_42._m1[1u])._m0[16u];
    uint _304 = uint(_303);
    bool _205 = false;
    bool _174 = false;
    bool _175 = false;
    float _319 = _80.y * gl_FragCoord.w;
    float _329 = _80.x * gl_FragCoord.w;
    float _340 = _80.z * gl_FragCoord.w;
    uint _350 = _35(_42._m0)._m0[12u].x;
    float _354 = gl_FragCoord.y / uintBitsToFloat(_350);
    uint _361 = _35(_42._m0)._m0[10u].y;
    float _368 = _354 + (-uintBitsToFloat(_361));
    float _378 = _81.x * gl_FragCoord.w;
    _29 _382 = _32(_42._m6[11u])._m0[1u];
    _29 _386 = _32(_42._m6[10u])._m0[0u];
    float _391 = uintBitsToFloat(_382._m0[0].y) * uintBitsToFloat(_386._m0[1].y);
    _29 _394 = _32(_42._m6[11u])._m0[1u];
    _29 _398 = _32(_42._m6[10u])._m0[0u];
    float _403 = uintBitsToFloat(_394._m0[0].y) * uintBitsToFloat(_398._m0[0].y);
    _29 _406 = _32(_42._m6[11u])._m0[1u];
    _29 _410 = _32(_42._m6[10u])._m0[0u];
    float _415 = uintBitsToFloat(_406._m0[0].y) * uintBitsToFloat(_410._m0[2].y);
    float _425 = _81.z * gl_FragCoord.w;
    _29 _428 = _32(_42._m6[11u])._m0[1u];
    _29 _432 = _32(_42._m6[10u])._m0[0u];
    _29 _441 = _32(_42._m6[11u])._m0[1u];
    _29 _445 = _32(_42._m6[10u])._m0[0u];
    _29 _454 = _32(_42._m6[11u])._m0[1u];
    _29 _458 = _32(_42._m6[10u])._m0[0u];
    float _474 = _81.y * gl_FragCoord.w;
    _29 _478 = _32(_42._m6[11u])._m0[1u];
    _29 _482 = _32(_42._m6[10u])._m0[0u];
    _29 _491 = _32(_42._m6[11u])._m0[1u];
    _29 _495 = _32(_42._m6[10u])._m0[0u];
    _29 _504 = _32(_42._m6[11u])._m0[1u];
    _29 _508 = _32(_42._m6[10u])._m0[0u];
    _29 _518 = _32(_42._m6[10u])._m0[0u];
    float _523 = fma(uintBitsToFloat(_478._m0[0].z), uintBitsToFloat(_482._m0[1].z), fma(uintBitsToFloat(_428._m0[0].x), uintBitsToFloat(_432._m0[1].x), _391)) + uintBitsToFloat(_518._m0[1].w);
    _29 _526 = _32(_42._m6[10u])._m0[0u];
    float _531 = fma(uintBitsToFloat(_491._m0[0].z), uintBitsToFloat(_495._m0[0].z), fma(uintBitsToFloat(_441._m0[0].x), uintBitsToFloat(_445._m0[0].x), _403)) + uintBitsToFloat(_526._m0[0].w);
    _29 _534 = _32(_42._m6[10u])._m0[0u];
    float _539 = fma(uintBitsToFloat(_504._m0[0].z), uintBitsToFloat(_508._m0[2].z), fma(uintBitsToFloat(_454._m0[0].x), uintBitsToFloat(_458._m0[2].x), _415)) + uintBitsToFloat(_534._m0[2].w);
    float _544 = 1.0 / gl_FragCoord.w;
    _29 _548 = _32(_42._m6[10u])._m0[4u];
    float _553 = _368 * uintBitsToFloat(_548._m0[2].w);
    float _557 = _80.y;
    float _561 = _80.x;
    float _565 = _80.z;
    float _569 = _81.x;
    _29 _572 = _32(_42._m6[10u])._m0[0u];
    float _577 = _557 * uintBitsToFloat(_572._m0[1].y);
    _29 _580 = _32(_42._m6[10u])._m0[0u];
    float _585 = _557 * uintBitsToFloat(_580._m0[2].y);
    _29 _588 = _32(_42._m6[10u])._m0[0u];
    float _593 = _557 * uintBitsToFloat(_588._m0[0].y);
    float _597 = _81.z;
    _29 _600 = _32(_42._m6[10u])._m0[0u];
    _29 _609 = _32(_42._m6[10u])._m0[0u];
    _29 _618 = _32(_42._m6[10u])._m0[0u];
    _29 _627 = _32(_42._m6[10u])._m0[0u];
    float _636 = roundEven(_597);
    _29 _657 = _32(_42._m6[10u])._m0[0u];
    float _667 = _523 + fma(_565, uintBitsToFloat(_627._m0[1].z), fma(_561, uintBitsToFloat(_600._m0[1].x), _577));
    _29 _670 = _32(_42._m6[10u])._m0[0u];
    uint _685 = _35(_42._m0)._m0[12u].x;
    float _689 = gl_FragCoord.x / uintBitsToFloat(_685);
    uint _696 = _35(_42._m0)._m0[10u].x;
    float _703 = _689 + (-uintBitsToFloat(_696));
    float _707 = _531 + fma(_565, uintBitsToFloat(_657._m0[0].z), fma(_561, uintBitsToFloat(_618._m0[0].x), _593));
    _29 _711 = _32(_42._m6[10u])._m0[9u];
    float _716 = _667 * uintBitsToFloat(_711._m0[2].y);
    float _720 = _539 + fma(_565, uintBitsToFloat(_670._m0[2].z), fma(_561, uintBitsToFloat(_609._m0[2].x), _585));
    _29 _724 = _32(_42._m6[10u])._m0[10u];
    float _729 = _667 * uintBitsToFloat(_724._m0[0].y);
    _29 _733 = _32(_42._m6[10u])._m0[9u];
    float _738 = _667 * uintBitsToFloat(_733._m0[1].y);
    _29 _742 = _32(_42._m6[10u])._m0[9u];
    _29 _752 = _32(_42._m6[10u])._m0[9u];
    float _757 = _667 * uintBitsToFloat(_752._m0[3].y);
    _29 _761 = _32(_42._m6[10u])._m0[10u];
    _29 _771 = _32(_42._m6[10u])._m0[9u];
    _29 _781 = _32(_42._m6[10u])._m0[9u];
    _29 _791 = _32(_42._m6[10u])._m0[9u];
    _29 _801 = _32(_42._m6[10u])._m0[10u];
    _29 _811 = _32(_42._m6[10u])._m0[9u];
    _29 _821 = _32(_42._m6[10u])._m0[9u];
    float _826 = fma(_720, uintBitsToFloat(_781._m0[2].z), fma(_707, uintBitsToFloat(_742._m0[2].x), _716)) + uintBitsToFloat(_821._m0[2].w);
    _29 _830 = _32(_42._m6[10u])._m0[9u];
    _29 _840 = _32(_42._m6[10u])._m0[10u];
    float _845 = fma(_720, uintBitsToFloat(_801._m0[0].z), fma(_707, uintBitsToFloat(_761._m0[0].x), _729)) + uintBitsToFloat(_840._m0[0].w);
    _29 _849 = _32(_42._m6[10u])._m0[9u];
    float _854 = fma(_720, uintBitsToFloat(_811._m0[1].z), fma(_707, uintBitsToFloat(_771._m0[1].x), _738)) + uintBitsToFloat(_849._m0[1].w);
    _29 _858 = _32(_42._m6[10u])._m0[8u];
    float _863 = _667 * uintBitsToFloat(_858._m0[3].y);
    _29 _867 = _32(_42._m6[10u])._m0[9u];
    float _872 = _667 * uintBitsToFloat(_867._m0[0].y);
    _29 _876 = _32(_42._m6[10u])._m0[9u];
    float _881 = fma(_720, uintBitsToFloat(_830._m0[3].z), fma(_707, uintBitsToFloat(_791._m0[3].x), _757)) + uintBitsToFloat(_876._m0[3].w);
    float _884 = 1.0 / _845;
    _29 _888 = _32(_42._m6[10u])._m0[8u];
    _29 _898 = _32(_42._m6[10u])._m0[9u];
    _29 _908 = _32(_42._m6[10u])._m0[8u];
    _29 _918 = _32(_42._m6[10u])._m0[9u];
    float _927 = 1.0 / _854;
    _29 _931 = _32(_42._m6[10u])._m0[8u];
    float _936 = fma(_720, uintBitsToFloat(_908._m0[3].z), fma(_707, uintBitsToFloat(_888._m0[3].x), _863)) + uintBitsToFloat(_931._m0[3].w);
    _29 _940 = _32(_42._m6[10u])._m0[4u];
    float _945 = _703 * uintBitsToFloat(_940._m0[2].z);
    _29 _949 = _32(_42._m6[10u])._m0[9u];
    float _954 = fma(_720, uintBitsToFloat(_918._m0[0].z), fma(_707, uintBitsToFloat(_898._m0[0].x), _872)) + uintBitsToFloat(_949._m0[0].w);
    float _958 = _826 * _884;
    float _962 = _881 * _884;
    uint _970 = _285 >> 20u;
    uint _971 = uint(int(_285) & 1048575);
    float _988 = isnan(_945) ? 0.0 : _945;
    float _990 = isnan(_553) ? 0.0 : _553;
    vec2 _991 = vec2(_988, _990);
    vec2 _992 = dFdxCoarse(_991);
    vec2 _993 = dFdyCoarse(_991);
    vec4 _995 = texture(nonuniformEXT(sampler2D(_55[(_971 <= 1048575u) ? _971 : 1048575u], _60[(_970 <= 4095u) ? _970 : 4095u])), vec2(_988, _990));
    float _996 = _995.x;
    float _997 = _995.y;
    float _1002 = _81.y;
    float _1006 = _936 * _927;
    float _1010 = _954 * _927;
    uint _1015 = _294 >> 20u;
    uint _1016 = uint(int(_294) & 1048575);
    float _1030 = isnan(_1006) ? 0.0 : _1006;
    float _1032 = isnan(_1010) ? 0.0 : _1010;
    vec2 _1033 = vec2(_1030, _1032);
    vec2 _1034 = dFdxCoarse(_1033);
    vec2 _1035 = dFdyCoarse(_1033);
    uint _1043 = _297 >> 20u;
    uint _1044 = uint(int(_297) & 1048575);
    float _1058 = isnan(_958) ? 0.0 : _958;
    float _1060 = isnan(_962) ? 0.0 : _962;
    vec2 _1061 = vec2(_1058, _1060);
    vec2 _1062 = dFdxCoarse(_1061);
    vec2 _1063 = dFdyCoarse(_1061);
    uint _1071 = _291 >> 20u;
    uint _1072 = uint(int(_291) & 1048575);
    float _1086 = isnan(_945) ? 0.0 : _945;
    float _1088 = isnan(_553) ? 0.0 : _553;
    vec2 _1089 = vec2(_1086, _1088);
    vec2 _1090 = dFdxCoarse(_1089);
    vec2 _1091 = dFdyCoarse(_1089);
    vec3 _1095 = texture(nonuniformEXT(sampler2D(_55[(_1072 <= 1048575u) ? _1072 : 1048575u], _60[(_1071 <= 4095u) ? _1071 : 4095u])), vec2(_1086, _1088)).yzw;
    uint _1101 = _282 >> 20u;
    uint _1102 = uint(int(_282) & 1048575);
    float _1118 = float(int(floatBitsToUint(isnan(_636) ? 0.0 : intBitsToFloat((_636 >= 65536.0) ? 65535 : ((_636 < 0.0) ? 0 : int(uint(_636)))))));
    float _1120 = isnan(_569) ? 0.0 : _569;
    float _1122 = isnan(_1002) ? 0.0 : _1002;
    vec2 _1125 = vec2(_1120, _1122);
    vec2 _1126 = dFdxCoarse(_1125);
    vec2 _1127 = dFdyCoarse(_1125);
    vec3 _1130 = texture(nonuniformEXT(sampler2DArray(_65[(_1102 <= 1048575u) ? _1102 : 1048575u], _60[(_1101 <= 4095u) ? _1101 : 4095u])), vec3(_1120, _1122, isnan(_1118) ? 0.0 : _1118)).xyz;
    uint _1137 = _304 >> 20u;
    uint _1138 = uint(int(_304) & 1048575);
    float _1152 = isnan(_945) ? 0.0 : _945;
    float _1154 = isnan(_553) ? 0.0 : _553;
    vec2 _1155 = vec2(_1152, _1154);
    vec2 _1156 = dFdxCoarse(_1155);
    vec2 _1157 = dFdyCoarse(_1155);
    vec4 _1159 = texture(nonuniformEXT(sampler2D(_55[(_1138 <= 1048575u) ? _1138 : 1048575u], _60[(_1137 <= 4095u) ? _1137 : 4095u])), vec2(_1152, _1154));
    float _1162 = _1159.z;
    float _1163 = _1159.w;
    float _1172 = _82.y * gl_FragCoord.w;
    float _1182 = _82.x * gl_FragCoord.w;
    float _1192 = _82.z * gl_FragCoord.w;
    float _1198 = 0.0 + _1002;
    float _1201 = spvNClamp(_1198, 0.0, 1.0);
    float _1211 = _84.z * gl_FragCoord.w;
    float _1221 = _84.x * gl_FragCoord.w;
    float _1231 = _85.x * gl_FragCoord.w;
    float _1240 = (-_1201) + 1.0;
    float _1250 = _84.y * gl_FragCoord.w;
    float _1260 = _85.z * gl_FragCoord.w;
    float _1270 = _85.y * gl_FragCoord.w;
    _29 _1273 = _32(_42._m6[11u])._m0[1u];
    float _1278 = _557 + uintBitsToFloat(_1273._m0[0].y);
    _29 _1283 = _32(_42._m6[10u])._m0[37u];
    float _1294 = _82.y;
    float _1298 = _82.x;
    float _1302 = _82.z;
    float _1306 = _945 * float(int(_1283._m0[1].y));
    float _1310 = _1294 * _1294;
    float _1317 = fma(sqrt(_1240), 0.6349999904632568359375, 0.3650000095367431640625);
    float _1321 = _84.z;
    _29 _1325 = _32(_42._m6[10u])._m0[37u];
    float _1330 = _720 * uintBitsToFloat(_1325._m0[3].x);
    float _1339 = _84.x;
    float _1343 = _84.y;
    float _1347 = _85.z;
    float _1357 = trunc(_1306);
    float _1389 = inversesqrt(fma(_1302, _1302, fma(_1298, _1298, _1310)));
    _29 _1397 = _32(_42._m6[15u])._m0[5u];
    float _1404 = (-uintBitsToFloat(_1397._m0[3].y)) + 1.0;
    int _1407 = (((int(floatBitsToUint(_83.x) >> 8u) & 255) * 5) + int(min(uint(floatBitsToInt(_83.x) & 255), 3u))) << 4;
    _29 _1409 = _32(_42._m6[15u])._m0[5u];
    float _1415 = fma(sqrt(_1201), _1404, uintBitsToFloat(_1409._m0[3].y));
    float _1419 = _85.x;
    uint _1427 = uint(_1407 + 16) >> 2u;
    uint _1431 = _26(_277)._m0[_1427 >> 2u][_1427 & 3u];
    uint _1436 = uint(int(_1427) + 1);
    uint _1440 = _26(_277)._m0[_1436 >> 2u][_1436 & 3u];
    float _1444 = _1294 * _1389;
    float _1448 = _1298 * _1389;
    float _1452 = _1302 * _1389;
    uint _1457 = uint(_1407 + 24) >> 2u;
    uint _1461 = _26(_277)._m0[_1457 >> 2u][_1457 & 3u];
    _29 _1465 = _32(_42._m6[10u])._m0[3u];
    float _1470 = _1444 * uintBitsToFloat(_1465._m0[0].y);
    _29 _1473 = _32(_42._m6[10u])._m0[3u];
    float _1486 = _1339 + (-_1419);
    float _1491 = log2(spvNMax(_1330, 1.0)) * 0.693147182464599609375;
    _29 _1494 = _32(_42._m6[10u])._m0[3u];
    float _1500 = fma(_1452, uintBitsToFloat(_1494._m0[0].z), fma(_1448, uintBitsToFloat(_1473._m0[0].x), _1470));
    float _1504 = _85.y;
    float _1509 = fma(_1500, 0.5, 0.5);
    float _1512 = 0.0 + _1500;
    float _1515 = spvNClamp(_1512, 0.0, 1.0);
    float _1522 = _1343 + (-_1504);
    float _1534 = _1321 + (-_1347);
    float _1538 = _1515 * _1515;
    float _1542 = _1317 * uintBitsToFloat(_1431);
    float _1546 = _1317 * uintBitsToFloat(_1440);
    float _1551 = fma(_1509, _1534, _1347);
    float _1556 = _1538 * 0.20000000298023223876953125;
    float _1560 = _1317 * uintBitsToFloat(_1461);
    float _1570 = fma(_1339, _1556, fma(_1509, _1486, _1419));
    float _1575 = fma(_1321, _1556, _1551);
    float _1580 = fma(_1343, _1556, fma(_1509, _1522, _1504));
    _29 _1584 = _32(_42._m6[10u])._m0[37u];
    float _1592 = _553 * float(int(_1584._m0[0].x));
    float _1595 = trunc(_1592);
    _29 _1611 = _32(_42._m6[10u])._m0[3u];
    float _1616 = _995.z + uintBitsToFloat(_1611._m0[0].w);
    _29 _1620 = _32(_42._m6[10u])._m0[3u];
    float _1639 = (-_1278) + _1616;
    _29 _1649 = _32(_42._m6[10u])._m0[37u];
    float _1654 = _1491 * uintBitsToFloat(_1649._m0[2].w);
    float _1659 = spvNMin(spvNMax(0.0, _995.w), 4.599999904632568359375);
    float _1661 = (spvNMin(-_720, _997) > spvNMax(_996, uintBitsToFloat(_1620._m0[2].x))) ? _1639 : 0.0;
    float _1663 = trunc(_1654);
    bool _1678 = _1661 > 0.0;
    float _1680 = trunc(_1659);
    int _1693 = isnan(_1680) ? 0 : ((_1680 >= 2147483648.0) ? 2147483647 : ((_1680 < (-2147483648.0)) ? int(0x80000000) : int(_1680)));
    float _93 = _1522;
    if (!_1678)
    {
        _29 _1698 = _32(_42._m6[13u])._m0[1u];
        _93 = uintBitsToFloat(_1698._m0[1].x);
    }
    float _94 = _1551;
    if (!_1678)
    {
        _29 _1708 = _32(_42._m6[13u])._m0[1u];
        _94 = uintBitsToFloat(_1708._m0[1].y);
    }
    float _95 = _1556;
    if (!_1678)
    {
        _29 _1718 = _32(_42._m6[13u])._m0[1u];
        _95 = uintBitsToFloat(_1718._m0[1].z);
    }
    float _96 = _95;
    float _97 = _93;
    float _98 = _94;
    if (_1678)
    {
        int _1725 = _1693 << 5;
        _29 _1727 = _32(_42._m6[13u])._m0[5u];
        float _1734 = 1.0 / (-uintBitsToFloat(_1727._m0[3].y));
        uint _1740 = uint(_1725 + 736) >> 2u;
        uint _1744 = _26(_42._m6[13u])._m0[_1740 >> 2u][_1740 & 3u];
        uint _1750 = uint(_1725 + 720) >> 2u;
        uint _1754 = _26(_42._m6[13u])._m0[_1750 >> 2u][_1750 & 3u];
        uint _1758 = uint(int(_1750) + 1);
        uint _1762 = _26(_42._m6[13u])._m0[_1758 >> 2u][_1758 & 3u];
        float _1766 = _1661 * _1734;
        uint _1772 = uint(_1725 + 728) >> 2u;
        uint _1776 = _26(_42._m6[13u])._m0[_1772 >> 2u][_1772 & 3u];
        float _1780 = _1766 * uintBitsToFloat(_1744);
        float _1787 = _1780 * (-uintBitsToFloat(_1754));
        float _1794 = _1780 * (-uintBitsToFloat(_1762));
        float _1804 = _1780 * (-uintBitsToFloat(_1776));
        _29 _1813 = _32(_42._m6[13u])._m0[1u];
        float _1818 = exp2(_1787) * uintBitsToFloat(_1813._m0[1].x);
        _29 _1821 = _32(_42._m6[13u])._m0[1u];
        float _1826 = exp2(_1794) * uintBitsToFloat(_1821._m0[1].y);
        _29 _1829 = _32(_42._m6[13u])._m0[1u];
        float _1834 = exp2(_1804) * uintBitsToFloat(_1829._m0[1].z);
        _96 = _1834;
        _97 = _1818;
        _98 = _1826;
    }
    _29 _1846 = _32(_42._m6[10u])._m0[37u];
    _29 _1857 = _32(_42._m6[10u])._m0[37u];
    _29 _1864 = _32(_42._m6[10u])._m0[37u];
    _29 _1882 = _32(_42._m6[10u])._m0[37u];
    _29 _1890 = _32(_42._m6[10u])._m0[37u];
    _29 _1898 = _32(_42._m6[10u])._m0[37u];
    _29 _1905 = _32(_42._m6[10u])._m0[37u];
    int _1911 = ((((min(max(0, (isnan(_1663) ? 0 : ((_1663 >= 2147483648.0) ? 2147483647 : ((_1663 < (-2147483648.0)) ? int(0x80000000) : int(_1663))))), (int(_1864._m0[1].z) + (-1))) * int(_1890._m0[0].y)) + ((min(max(0, (isnan(_1595) ? 0 : ((_1595 >= 2147483648.0) ? 2147483647 : ((_1595 < (-2147483648.0)) ? int(0x80000000) : int(_1595))))), (int(_1857._m0[0].x) + (-1))) * int(_1882._m0[1].y)) + min(max(0, (isnan(_1357) ? 0 : ((_1357 >= 2147483648.0) ? 2147483647 : ((_1357 < (-2147483648.0)) ? int(0x80000000) : int(_1357))))), (int(_1846._m0[1].y) + (-1))))) * int(_1898._m0[0].w)) + int(_1905._m0[0].z)) << 2;
    _29 _1914 = _32(_42._m6[8u])._m0[20u];
    int _1918 = _1911 + int(_1914._m0[1].x);
    _29 _1927 = _32(_42._m6[8u])._m0[20u];
    uint _1932 = uint(_1918);
    uint _1946 = _35(_42._m0)._m0[108u].x;
    uint _1952 = _35(_42._m0)._m0[108u].y;
    uint64_t _1963 = _10(((uint64_t(_1952) << 32u) | uint64_t(_1946)) + (uint64_t(((uint(int(_1927._m0[1].y) + (int((uint(_1918) < uint(_1911)) ? 4294967295u : 0u) & 1)) << 2u) | (_1932 >> 30u)) & 1023u) * 16ul))._m0;
    uint _1969 = uintPointer(_1963 + uint64_t(_1932 & 1073741823u)).value;
    float _1973 = _1130.y * _1546;
    float _1983 = _86.x * gl_FragCoord.w;
    float _1987 = _1130.x * _1542;
    float _1991 = _1130.z * _1560;
    float _1994 = 0.0 + _1973;
    bool _2003 = (_996 != 0.0) || isnan(_996);
    float _2007 = _1987 * 1.2000000476837158203125;
    float _2027 = _1991 * 0.800000011920928955078125;
    int _2039 = _1911 + 4;
    float _2044 = fma(fma(spvNClamp(_1994, 0.0, 1.0), 0.37999999523162841796875, -_1973), 0.77499997615814208984375, _1973);
    float _2055 = fma(fma(spvNClamp(_2007, 0.0, 1.0), 0.37999999523162841796875, -_1987), 0.77499997615814208984375, _1987);
    float _2060 = _2044 * 0.586600005626678466796875;
    float _2064 = fma(fma(spvNClamp(_2027, 0.0, 1.0), 0.37999999523162841796875, -_1991), 0.77499997615814208984375, _1991);
    float _2079 = _1294 + (-_1444);
    float _2090 = _2055 + 0.014999999664723873138427734375;
    _29 _2093 = _32(_42._m6[8u])._m0[20u];
    int _2097 = _2039 + int(_2093._m0[1].x);
    _29 _2105 = _32(_42._m6[8u])._m0[20u];
    uint _2110 = uint(_2097);
    uint _2120 = _35(_42._m0)._m0[108u].x;
    uint _2125 = _35(_42._m0)._m0[108u].y;
    uint64_t _2135 = _10(((uint64_t(_2125) << 32u) | uint64_t(_2120)) + (uint64_t(((uint(int(_2105._m0[1].y) + (int((uint(_2097) < uint(_2039)) ? 4294967295u : 0u) & 1)) << 2u) | (_2110 >> 30u)) & 1023u) * 16ul))._m0;
    uint _2140 = uintPointer(_2135 + uint64_t(_2110 & 1073741823u)).value;
    float _2141 = uintBitsToFloat(_2140);
    float _2146 = fma(_2064, 0.1143999993801116943359375, fma(_2055, 0.29890000820159912109375, _2060));
    float _2156 = _2044 + 0.014999999664723873138427734375;
    float _2165 = _2146 * 77.0238037109375;
    _29 _2172 = _32(_42._m6[13u])._m0[13u];
    float _2183 = (-spvNClamp(_2165, 0.0, 1.0)) + 1.0;
    float _2187 = _86.x;
    float _2197 = spvNClamp(fma(_2146, 7.77405452728271484375, -6.77405452728271484375), 0.0, 1.0);
    _29 _2201 = _32(_42._m6[12u])._m0[12u];
    float _2206 = _1095.z * uintBitsToFloat(_2201._m0[2].z);
    float _2213 = (-_2055) + spvNMin(_1987, _2090);
    bool _2215 = ((_997 > (-_720)) && (!_2003)) || ((_996 < (-_720)) && _2003);
    float _2217 = _2064 + 0.014999999664723873138427734375;
    float _2226 = fma(_2183, _2213, _2055);
    float _2234 = _1095.y * 6.283185482025146484375;
    float _2245 = (-_2044) + spvNMin(_1973, _2156);
    float _2254 = _2234 * 0.15915493667125701904296875;
    float _2257 = (!_2215) ? 0.0 : 1.0;
    float _2263 = (-_2064) + spvNMin(_1991, _2217);
    _29 _2267 = _32(_42._m6[13u])._m0[13u];
    float _2272 = spvNMax(spvNMax(0.0, _2206), spvNMax(spvNMax(0.0, _1095.x), uintBitsToFloat(_2172._m0[3].y))) + uintBitsToFloat(_2267._m0[3].w);
    float _2275 = spvNClamp(_2272, 0.0, 1.0);
    _29 _2278 = _32(_42._m6[10u])._m0[3u];
    float _2283 = _1294 * uintBitsToFloat(_2278._m0[0].y);
    float _2289 = (-_2257) + 1.0;
    float _2292 = _2254 * 6.283185482025146484375;
    float _2300 = fma(_2183, _2263, _2064);
    float _2307 = _1298 + (-_1448);
    float _2311 = _2275 * _2289;
    _29 _2314 = _32(_42._m6[10u])._m0[3u];
    _29 _2324 = _32(_42._m6[10u])._m0[2u];
    float _2329 = _1444 * uintBitsToFloat(_2324._m0[3].y);
    float _2334 = fma(_2183, _2245, _2044);
    float _2347 = _2254 * 6.283185482025146484375;
    _29 _2354 = _32(_42._m6[10u])._m0[3u];
    float _2359 = _1444 * uintBitsToFloat(_2354._m0[1].y);
    _29 _2362 = _32(_42._m6[10u])._m0[2u];
    float _2371 = spvNClamp(fma(_2311, 1.8181817531585693359375, -0.8181817531585693359375), 0.0, 1.0) * 0.5;
    _29 _2374 = _32(_42._m6[10u])._m0[3u];
    _29 _2384 = _32(_42._m6[10u])._m0[3u];
    float _2397 = _1302 + (-_1452);
    float _2402 = fma(_2371, _2307, _1448);
    _29 _2406 = _32(_42._m6[10u])._m0[2u];
    float _2412 = fma(_1452, uintBitsToFloat(_2406._m0[3].z), fma(_1448, uintBitsToFloat(_2362._m0[3].x), _2329));
    _29 _2416 = _32(_42._m6[13u])._m0[13u];
    float _2421 = _2206 * uintBitsToFloat(_2416._m0[3].z);
    float _2426 = fma(_2371, _2079, _1444);
    _29 _2429 = _32(_42._m6[10u])._m0[0u];
    float _2437 = _2402 * (-uintBitsToFloat(_2429._m0[1].y));
    float _2442 = fma(_2371, _2397, _1452);
    float _2446 = _2421 * cos(_2292);
    _29 _2450 = _32(_42._m6[10u])._m0[3u];
    float _2456 = fma(_1452, uintBitsToFloat(_2450._m0[1].z), fma(_1448, uintBitsToFloat(_2384._m0[1].x), _2359));
    float _2460 = _2421 * sin(_2347);
    _29 _2463 = _32(_42._m6[10u])._m0[0u];
    float _2471 = _2426 * (-uintBitsToFloat(_2463._m0[2].y));
    _29 _2474 = _32(_42._m6[10u])._m0[0u];
    float _2486 = fma(_2426, -uintBitsToFloat(_2474._m0[0].y), -_2437);
    _29 _2489 = _32(_42._m6[10u])._m0[0u];
    float _2497 = _2442 * (-uintBitsToFloat(_2489._m0[0].y));
    _29 _2501 = _32(_42._m6[13u])._m0[15u];
    _29 _2509 = _32(_42._m6[13u])._m0[15u];
    float _2514 = uintBitsToFloat(_2509._m0[0].w) + (-uintBitsToFloat(_2501._m0[0].z));
    _29 _2517 = _32(_42._m6[10u])._m0[0u];
    float _2529 = fma(_2442, -uintBitsToFloat(_2517._m0[1].y), -_2471);
    float _2533 = _2402 * _2486;
    _29 _2536 = _32(_42._m6[10u])._m0[0u];
    float _2548 = fma(_2402, -uintBitsToFloat(_2536._m0[2].y), -_2497);
    float _2552 = _667 * _667;
    float _2556 = _2426 * _2529;
    float _2573 = _2442 * _2548;
    float _2601 = fma(fma(_2442, _2529, -_2533), _2460, fma(_2548, _2446, _2426));
    float _2614 = _2226 + (-0.100000001490116119384765625);
    float _2619 = fma(fma(_2426, _2486, -_2573), _2460, fma(_2529, _2446, _2402));
    float _2623 = _2601 * _2601;
    float _2628 = fma(fma(_2402, _2548, -_2556), _2460, fma(_2486, _2446, _2442));
    float _2645 = _2334 + (-0.100000001490116119384765625);
    float _2648 = inversesqrt(fma(_720, _720, fma(_707, _707, _2552)));
    float _2656 = _2300 + (-0.100000001490116119384765625);
    float _2663 = (-_2226) + spvNMax(_1987, _2614);
    _29 _2670 = _32(_42._m6[11u])._m0[1u];
    float _2675 = _561 + uintBitsToFloat(_2670._m0[0].x);
    _29 _2678 = _32(_42._m6[11u])._m0[1u];
    float _2683 = _565 + uintBitsToFloat(_2678._m0[0].z);
    float _2686 = inversesqrt(fma(_2628, _2628, fma(_2619, _2619, _2623)));
    float _2712 = spvNClamp(fma(spvNMax(_2257, _2275), 1.8181817531585693359375, -0.8181817531585693359375), 0.0, 1.0);
    float _2719 = (-_1415) + fma(_1415, 0.300000011920928955078125, 0.100000001490116119384765625);
    float _2722 = 0.0 + _2311;
    float _2732 = (-_2334) + spvNMax(_1973, _2645);
    float _2739 = (-_2300) + spvNMax(_1991, _2656);
    float _2743 = _667 * _2648;
    float _2748 = fma(spvNClamp(_2722, 0.0, 1.0), _2719, _1415);
    float _2762 = _707 * _2648;
    float _2769 = (-_1987) + fma(_2197, _2663, _2226);
    float _2773 = _2601 * _2686;
    float _2777 = _2619 * _2686;
    float _2781 = _2628 * _2686;
    float _2785 = _720 * _2648;
    float _2789 = _2743 * _2773;
    float _2796 = (-_1973) + fma(_2197, _2732, _2334);
    float _2803 = (-_1991) + fma(_2197, _2739, _2300);
    float _2808 = fma(_2712, _2769, _1987);
    float _2818 = fma(_2712, _2796, _1973);
    float _2823 = fma(_2712, _2803, _1991);
    _29 _2826 = _32(_42._m6[10u])._m0[2u];
    float _2831 = _2743 * uintBitsToFloat(_2826._m0[3].y);
    float _2836 = fma(_2785, _2781, fma(_2762, _2777, _2789));
    _29 _2839 = _32(_42._m6[10u])._m0[3u];
    float _2844 = _2743 * uintBitsToFloat(_2839._m0[0].y);
    _29 _2847 = _32(_42._m6[10u])._m0[3u];
    float _2852 = _2743 * uintBitsToFloat(_2847._m0[1].y);
    _29 _2855 = _32(_42._m6[10u])._m0[2u];
    float _2865 = _2836 + _2836;
    _29 _2868 = _32(_42._m6[10u])._m0[3u];
    _29 _2877 = _32(_42._m6[10u])._m0[3u];
    float _2886 = 1.0 / _2514;
    float _2894 = fma(_2773, -_2865, _2743);
    float _2902 = fma(_2777, -_2865, _2762);
    _29 _2905 = _32(_42._m6[10u])._m0[3u];
    float _2911 = fma(_2785, uintBitsToFloat(_2905._m0[1].z), fma(_2762, uintBitsToFloat(_2877._m0[1].x), _2852));
    _29 _2914 = _32(_42._m6[10u])._m0[2u];
    float _2920 = fma(_2785, uintBitsToFloat(_2914._m0[3].z), fma(_2762, uintBitsToFloat(_2855._m0[3].x), _2831));
    _29 _2923 = _32(_42._m6[10u])._m0[2u];
    float _2928 = _2894 * uintBitsToFloat(_2923._m0[3].y);
    _29 _2931 = _32(_42._m6[10u])._m0[3u];
    float _2937 = fma(_2785, uintBitsToFloat(_2931._m0[0].z), fma(_2762, uintBitsToFloat(_2868._m0[0].x), _2844));
    float _2945 = fma(_2781, -_2865, _2785);
    float _2951 = (-_1159.y) + 1.0;
    _29 _2954 = _32(_42._m6[10u])._m0[2u];
    _29 _2966 = _32(_42._m6[13u])._m0[15u];
    float _2974 = (-_720) + (-uintBitsToFloat(_2966._m0[0].z));
    _29 _2981 = _32(_42._m6[13u])._m0[15u];
    float _2989 = (-_720) + (-uintBitsToFloat(_2981._m0[1].x));
    float _2995 = (-_1159.x) + 1.0;
    _29 _2998 = _32(_42._m6[10u])._m0[3u];
    float _3003 = _2894 * uintBitsToFloat(_2998._m0[0].y);
    float _3009 = (-_1163) + 1.0;
    _29 _3013 = _32(_42._m6[13u])._m0[15u];
    float _3018 = _2989 * uintBitsToFloat(_3013._m0[1].y);
    float _3025 = _2974 * _2886;
    float _3038 = (-texture(nonuniformEXT(sampler2D(_55[(_1044 <= 1048575u) ? _1044 : 1048575u], _60[(_1043 <= 4095u) ? _1043 : 4095u])), vec2(_1058, _1060)).x) + 1.0;
    _29 _3042 = _32(_42._m6[10u])._m0[10u];
    float _3047 = spvNClamp(_3018, 0.0, 1.0) * uintBitsToFloat(_3042._m0[1].x);
    float _3053 = (-texture(nonuniformEXT(sampler2D(_55[(_1016 <= 1048575u) ? _1016 : 1048575u], _60[(_1015 <= 4095u) ? _1015 : 4095u])), vec2(_1030, _1032)).x) + 1.0;
    _29 _3056 = _32(_42._m6[10u])._m0[3u];
    float _3061 = _2894 * uintBitsToFloat(_3056._m0[1].y);
    float _3067 = (-spvNMax(_2995, _2951)) + 1.0;
    _29 _3071 = _32(_42._m6[10u])._m0[10u];
    float _3076 = _3038 * uintBitsToFloat(_3071._m0[1].y);
    _29 _3079 = _32(_42._m6[10u])._m0[3u];
    float _3094 = _2920 * _2412;
    float _3112 = fma(fma(spvNClamp(_3025, 0.0, 1.0), _3009, _1163), 0.75, 0.25);
    float _3132 = (-spvNClamp(fma(_3047, _3053, _3076), 0.0, 1.0)) + 1.0;
    _29 _3138 = _32(_42._m6[10u])._m0[3u];
    float _3148 = _2187 * _3112;
    float _3156 = fma(-_2911, _2456, fma(-_2937, _1500, -_3094));
    _29 _3159 = _32(_42._m6[14u])._m0[0u];
    _29 _3171 = _32(_42._m6[10u])._m0[2u];
    float _3177 = fma(_2945, uintBitsToFloat(_3171._m0[3].z), fma(_2902, uintBitsToFloat(_2954._m0[3].x), _2928));
    _29 _3180 = _32(_42._m6[10u])._m0[3u];
    float _3186 = fma(_2945, uintBitsToFloat(_3180._m0[0].z), fma(_2902, uintBitsToFloat(_3079._m0[0].x), _3003));
    _29 _3189 = _32(_42._m6[10u])._m0[3u];
    float _3195 = fma(_2945, uintBitsToFloat(_3189._m0[1].z), fma(_2902, uintBitsToFloat(_3138._m0[1].x), _3061));
    float _3199 = fma(_1162, 0.800000011920928955078125, 0.20000000298023223876953125) * _3148;
    float _3202 = 0.0 + _3156;
    float _3205 = spvNClamp(_3202, 0.0, 1.0);
    float _3209 = _2748 * _2748;
    _29 _3212 = _32(_42._m6[14u])._m0[0u];
    float _3217 = spvNClamp(fma(spvNMin(spvNMin(_3067, 1.0), 1.0), _3132, uintBitsToFloat(_3159._m0[0].z)), 0.0, 1.0) * uintBitsToFloat(_3212._m0[0].y);
    _29 _3222 = _32(_42._m6[13u])._m0[28u];
    int _3229 = min(int(_1969), int(_3222._m0[1].x)) + 1;
    float _99;
    float _100;
    float _101;
    float _102;
    float _103;
    float _104;
    float _105;
    if (!(_3229 > 0))
    {
        _99 = 1.0;
        _100 = 0.0;
        _101 = 0.0;
        _102 = 0.0;
        _103 = 0.0;
        _104 = 0.0;
        _105 = 0.0;
    }
    else
    {
        int _107 = 0;
        float _108 = 0.0;
        float _109 = 0.0;
        float _110 = 0.0;
        float _111 = 0.0;
        float _112 = 0.0;
        float _113 = 0.0;
        float _114 = 0.0;
        float _115 = 0.0;
        float _116 = 0.0;
        float _117 = 0.0;
        float _118 = 0.0;
        float _119 = 0.0;
        float _120 = 0.0;
        float _121 = 0.0;
        float _122 = 0.0;
        float _123 = 0.0;
        float _124 = 0.0;
        float _125 = 0.0;
        float _126 = 0.0;
        float _127 = 1.0;
        float _128 = 0.0;
        float _129 = 0.0;
        float _130 = 0.0;
        float _131 = 0.0;
        float _132 = 0.0;
        float _133 = 0.0;
        float _134 = 0.0;
        float _135 = 0.0;
        float _136 = 0.0;
        int _137;
        float _138;
        float _139;
        float _140;
        float _141;
        float _142;
        float _143;
        float _144;
        float _145;
        float _146;
        float _147;
        float _148;
        float _149;
        float _150;
        float _151;
        int _152;
        float _153;
        float _154;
        float _155;
        float _156;
        float _157;
        float _158;
        float _159;
        float _160;
        float _181;
        float _183;
        float _185;
        float _187;
        float _188;
        float _189;
        float _190;
        bool _191;
        int _192;
        float _199;
        float _200;
        float _201;
        float _202;
        float _203;
        float _204;
        // The sun: the first iteration of the light loop.
        {
            bool _3271 = false;
            if (!_3271)
            {
                _29 _3280 = _32(_42._m6[13u])._m0[5u];
                float _3288 = (-_2937) + (-uintBitsToFloat(_3280._m0[3].y));
                _29 _3295 = _32(_42._m6[13u])._m0[5u];
                float _3303 = (-_2920) + (-uintBitsToFloat(_3295._m0[3].x));
                _29 _3310 = _32(_42._m6[13u])._m0[5u];
                float _3318 = (-_2911) + (-uintBitsToFloat(_3310._m0[3].z));
                float _3322 = _3288 * _3288;
                float _3335 = inversesqrt(fma(_3318, _3318, fma(_3303, _3303, _3322)));
                float _3339 = _3288 * _3335;
                float _3343 = _3303 * _3335;
                float _3347 = _3318 * _3335;
                _29 _3350 = _32(_42._m6[13u])._m0[5u];
                float _3358 = _1500 * (-uintBitsToFloat(_3350._m0[3].y));
                float _3362 = _1500 * _3339;
                _29 _3365 = _32(_42._m6[13u])._m0[5u];
                float _3373 = _3339 * (-uintBitsToFloat(_3365._m0[3].y));
                _29 _3381 = _32(_42._m6[13u])._m0[5u];
                _29 _3401 = _32(_42._m6[13u])._m0[5u];
                _29 _3413 = _32(_42._m6[13u])._m0[5u];
                _29 _3428 = _32(_42._m6[13u])._m0[5u];
                float _3437 = fma(_2456, -uintBitsToFloat(_3428._m0[3].z), fma(_2412, -uintBitsToFloat(_3401._m0[3].x), _3358));
                float _3440 = 0.0 + _3437;
                _137 = 1;
                _138 = spvNClamp(fma(_3347, -uintBitsToFloat(_3413._m0[3].z), fma(_3343, -uintBitsToFloat(_3381._m0[3].x), _3373)), 0.0, 1.0);
                _139 = spvNClamp(_3440, 0.0, 1.0);
                _140 = _3205;
                _141 = spvNClamp(fma(_2456, _3347, fma(_2412, _3343, _3362)), 0.0, 1.0);
                _142 = _3437;
                _143 = 1.0;
                _144 = 1.0;
                _145 = _97;
                _146 = _98;
                _147 = _96;
                _148 = _3217;
                _149 = _108;
                _150 = _109;
                _151 = _110;
                _152 = floatBitsToInt(_127);
                _153 = _120;
                _154 = _119;
                _155 = _118;
                _156 = _117;
                _157 = _116;
                _158 = _115;
                _159 = _114;
                _160 = _113;
            }
            else
            {
                _29 _3452 = _32(_42._m6[10u])._m0[37u];
                int _3457 = (((floatBitsToInt(_2141) + 1073741823) + _107) + int(_3452._m0[1].x)) << 2;
                _29 _3459 = _32(_42._m6[8u])._m0[20u];
                int _3463 = _3457 + int(_3459._m0[1].x);
                _29 _3471 = _32(_42._m6[8u])._m0[20u];
                uint _3476 = uint(_3463);
                uint _3486 = _35(_42._m0)._m0[108u].x;
                uint _3491 = _35(_42._m0)._m0[108u].y;
                uint64_t _3501 = _10(((uint64_t(_3491) << 32u) | uint64_t(_3486)) + (uint64_t(((uint(int(_3471._m0[1].y) + (int((uint(_3463) < uint(_3457)) ? 4294967295u : 0u) & 1)) << 2u) | (_3476 >> 30u)) & 1023u) * 16ul))._m0;
                uint _3506 = uintPointer(_3501 + uint64_t(_3476 & 1073741823u)).value;
                float _3507 = uintBitsToFloat(_3506);
                int _3512 = (floatBitsToInt(_3507) * 96) + 16;
                _29 _3515 = _32(_42._m6[8u])._m0[20u];
                int _3519 = _3512 + int(_3515._m0[2].x);
                _29 _3528 = _32(_42._m6[8u])._m0[20u];
                uint _3533 = uint(_3519);
                uint _3543 = _35(_42._m0)._m0[108u].x;
                uint _3548 = _35(_42._m0)._m0[108u].y;
                uint64_t _3558 = _10(((uint64_t(_3548) << 32u) | uint64_t(_3543)) + (uint64_t(((uint(int(_3528._m0[2].y) + (int((uint(_3519) < uint(_3512)) ? 4294967295u : 0u) & 1)) << 2u) | (_3533 >> 30u)) & 1023u) * 16ul))._m0;
                uint _3563 = uintPointer(_3558 + uint64_t(_3533 & 1073741823u)).value;
                if (!(_3563 != 5u))
                {
                    _137 = 0;
                    _138 = _136;
                    _139 = _135;
                    _140 = _134;
                    _141 = _133;
                    _142 = _132;
                    _143 = _131;
                    _144 = _130;
                    _145 = _112;
                    _146 = _111;
                    _147 = _129;
                    _148 = _128;
                    _149 = _108;
                    _150 = _109;
                    _151 = _110;
                    _152 = floatBitsToInt(_127);
                    _153 = _120;
                    _154 = _119;
                    _155 = _118;
                    _156 = _117;
                    _157 = _116;
                    _158 = _115;
                    _159 = _114;
                    _160 = _113;
                }
                else
                {
                    int _3575 = (floatBitsToInt(_3507) * 96) + 32;
                    int _3578 = _3575 + 64;
                    int _3579 = _3575 + 16;
                    int _3580 = _3575 + 32;
                    int _3582 = _3575 + 48;
                    _29 _3584 = _32(_42._m6[8u])._m0[20u];
                    int _3588 = _3578 + int(_3584._m0[2].x);
                    _29 _3596 = _32(_42._m6[8u])._m0[20u];
                    int _3601 = _3588 + 4;
                    uint _3609 = uint(_3601);
                    uint _3619 = _35(_42._m0)._m0[108u].x;
                    uint _3624 = _35(_42._m0)._m0[108u].y;
                    uint64_t _3634 = _10(((uint64_t(_3624) << 32u) | uint64_t(_3619)) + (uint64_t(((uint((int(_3596._m0[2].y) + (int((uint(_3588) < uint(_3578)) ? 4294967295u : 0u) & 1)) + (int((uint(_3601) < uint(_3588)) ? 4294967295u : 0u) & 1)) << 2u) | (_3609 >> 30u)) & 1023u) * 16ul))._m0;
                    uint _3639 = uintPointer(_3634 + uint64_t(_3609 & 1073741823u)).value;
                    _29 _3642 = _32(_42._m6[8u])._m0[20u];
                    int _3646 = _3575 + int(_3642._m0[2].x);
                    _29 _3654 = _32(_42._m6[8u])._m0[20u];
                    uint _3659 = uint(_3646);
                    uint _3669 = _35(_42._m0)._m0[108u].x;
                    uint _3674 = _35(_42._m0)._m0[108u].y;
                    uint64_t _3684 = _10(((uint64_t(_3674) << 32u) | uint64_t(_3669)) + (uint64_t(((uint(int(_3654._m0[2].y) + (int((uint(_3646) < uint(_3575)) ? 4294967295u : 0u) & 1)) << 2u) | (_3659 >> 30u)) & 1023u) * 16ul))._m0;
                    uvec4 _3689 = uvec4Pointer(_3684 + uint64_t(_3659 & 1073741823u)).value;
                    float _3694 = uintBitsToFloat(_3689.x);
                    float _3695 = uintBitsToFloat(_3689.y);
                    float _3696 = uintBitsToFloat(_3689.z);
                    _29 _3699 = _32(_42._m6[8u])._m0[20u];
                    int _3703 = _3579 + int(_3699._m0[2].x);
                    _29 _3711 = _32(_42._m6[8u])._m0[20u];
                    uint _3716 = uint(_3703);
                    uint _3726 = _35(_42._m0)._m0[108u].x;
                    uint _3731 = _35(_42._m0)._m0[108u].y;
                    uint64_t _3741 = _10(((uint64_t(_3731) << 32u) | uint64_t(_3726)) + (uint64_t(((uint(int(_3711._m0[2].y) + (int((uint(_3703) < uint(_3579)) ? 4294967295u : 0u) & 1)) << 2u) | (_3716 >> 30u)) & 1023u) * 16ul))._m0;
                    uvec4 _3746 = uvec4Pointer(_3741 + uint64_t(_3716 & 1073741823u)).value;
                    float _3754 = uintBitsToFloat(_3746.w);
                    _29 _3756 = _32(_42._m6[8u])._m0[20u];
                    int _3760 = _3580 + int(_3756._m0[2].x);
                    _29 _3768 = _32(_42._m6[8u])._m0[20u];
                    uint _3773 = uint(_3760);
                    uint _3783 = _35(_42._m0)._m0[108u].x;
                    uint _3788 = _35(_42._m0)._m0[108u].y;
                    uint64_t _3798 = _10(((uint64_t(_3788) << 32u) | uint64_t(_3783)) + (uint64_t(((uint(int(_3768._m0[2].y) + (int((uint(_3760) < uint(_3580)) ? 4294967295u : 0u) & 1)) << 2u) | (_3773 >> 30u)) & 1023u) * 16ul))._m0;
                    uvec4 _3803 = uvec4Pointer(_3798 + uint64_t(_3773 & 1073741823u)).value;
                    _29 _3813 = _32(_42._m6[8u])._m0[20u];
                    int _3817 = _3582 + int(_3813._m0[2].x);
                    _29 _3825 = _32(_42._m6[8u])._m0[20u];
                    uint _3830 = uint(_3817);
                    uint _3840 = _35(_42._m0)._m0[108u].x;
                    uint _3845 = _35(_42._m0)._m0[108u].y;
                    uint64_t _3855 = _10(((uint64_t(_3845) << 32u) | uint64_t(_3840)) + (uint64_t(((uint(int(_3825._m0[2].y) + (int((uint(_3817) < uint(_3582)) ? 4294967295u : 0u) & 1)) << 2u) | (_3830 >> 30u)) & 1023u) * 16ul))._m0;
                    uvec4 _3860 = uvec4Pointer(_3855 + uint64_t(_3830 & 1073741823u)).value;
                    if (!(_3563 != 0u))
                    {
                        float _3878 = _1278 + (-uintBitsToFloat(_3746.y));
                        float _3885 = _2675 + (-uintBitsToFloat(_3746.x));
                        float _3892 = _2683 + (-uintBitsToFloat(_3746.z));
                        float _3896 = _3878 * _3878;
                        float _3906 = fma(_3892, _3892, fma(_3885, _3885, _3896));
                        float _3909 = inversesqrt(_3906);
                        float _3913 = _3878 * _3909;
                        float _3917 = _3885 * _3909;
                        float _3921 = _3892 * _3909;
                        float _3931 = (-_2937) + (-_3913);
                        float _3941 = (-_2920) + (-_3917);
                        float _3944 = sqrt(_3906);
                        float _3954 = (-_2911) + (-_3921);
                        float _3958 = _3931 * _3931;
                        float _3971 = inversesqrt(fma(_3954, _3954, fma(_3941, _3941, _3958)));
                        float _3980 = uintBitsToFloat(_3689.w) * _3944;
                        float _3989 = _3980 * _3980;
                        float _3999 = spvNClamp(fma(-_3989, _3989, 1.0), 0.0, 1.0);
                        float _4002 = 1.0 / fma(uintBitsToFloat(_3803.z), _3906, fma(uintBitsToFloat(_3803.y), _3944, uintBitsToFloat(_3803.x)));
                        float _4009 = _1500 * (-_3913);
                        float _4013 = _3999 * _3999;
                        float _4017 = _3931 * _3971;
                        float _4021 = _3941 * _3971;
                        float _4033 = _3954 * _3971;
                        float _4040 = _3913 * (-_4017);
                        float _4044 = _1500 * _4017;
                        float _4065 = fma(_2456, -_3921, fma(_2412, -_3917, _4009));
                        float _4069 = _4013 * _4002;
                        float _4080 = spvNClamp(fma(-_3921, _4033, fma(-_3917, _4021, _4040)), 0.0, 1.0);
                        float _4088 = spvNClamp(fma(_2456, _4033, fma(_2412, _4021, _4044)), 0.0, 1.0);
                        float _4091 = 0.0 + _4065;
                        float _4094 = spvNClamp(_4091, 0.0, 1.0);
                        _137 = 1;
                        _138 = _4080;
                        _139 = _4094;
                        _140 = _3205;
                        _141 = _4088;
                        _142 = _4065;
                        _143 = _4069;
                        _144 = _4069;
                        _145 = _3694;
                        _146 = _3695;
                        _147 = _3696;
                        _148 = 1.0;
                        _149 = _3694;
                        _150 = _3695;
                        _151 = _3696;
                        _152 = floatBitsToInt(_127);
                        _153 = _4069;
                        _154 = _4080;
                        _155 = _4088;
                        _156 = _4094;
                        _157 = _3205;
                        _158 = _4069;
                        _159 = _4065;
                        _160 = 1.0;
                    }
                    else
                    {
                        if (!(_3563 != 1u))
                        {
                            float _4107 = _1278 + (-uintBitsToFloat(_3746.y));
                            float _4114 = _2675 + (-uintBitsToFloat(_3746.x));
                            float _4121 = _2683 + (-uintBitsToFloat(_3746.z));
                            float _4124 = 1.0 / uintBitsToFloat(_3639);
                            float _4128 = _4107 * _4107;
                            float _4138 = fma(_4121, _4121, fma(_4114, _4114, _4128));
                            float _4141 = inversesqrt(_4138);
                            float _4144 = sqrt(_4138);
                            float _4148 = _4107 * _4141;
                            float _4152 = _4114 * _4141;
                            float _4156 = uintBitsToFloat(_3860.y) * _4148;
                            float _4166 = (-_2937) + (-_4148);
                            float _4170 = _4121 * _4141;
                            float _4185 = (-_2920) + (-_4152);
                            float _4189 = _4166 * _4166;
                            float _4193 = _4144 * _4124;
                            float _4196 = spvNClamp(_4193, 0.0, 1.0);
                            float _4201 = fma(uintBitsToFloat(_3860.z), _4170, fma(uintBitsToFloat(_3860.x), _4152, _4156));
                            float _4211 = (-_2911) + (-_4170);
                            bool _4226 = ((_4201 >= uintBitsToFloat(_3803.w)) || isnan(_4201)) || isnan(uintBitsToFloat(_3803.w));
                            float _4233 = inversesqrt(fma(_4211, _4211, fma(_4185, _4185, _4189)));
                            float _161 = _4141;
                            if (!_4226)
                            {
                                _161 = 0.0;
                            }
                            float _162 = _161;
                            if (_4226)
                            {
                                bool _4249 = ((uintBitsToFloat(_3746.w) >= _4201) || isnan(uintBitsToFloat(_3746.w))) || isnan(_4201);
                                float _163 = _3754;
                                if (_4249)
                                {
                                    float _4257 = uintBitsToFloat(_3746.w) + (-uintBitsToFloat(_3803.w));
                                    _163 = _4257;
                                }
                                float _164 = uintBitsToFloat(_3803.w);
                                if (_4249)
                                {
                                    float _4267 = (-uintBitsToFloat(_3803.w)) + _4201;
                                    _164 = _4267;
                                }
                                float _165 = _161;
                                if (_4249)
                                {
                                    float _4273 = 1.0 / _163;
                                    _165 = _4273;
                                }
                                float _166 = _164;
                                if (_4249)
                                {
                                    float _4280 = _164 * _165;
                                    _166 = spvNClamp(_4280, 0.0, 1.0);
                                }
                                float _167 = _165;
                                if (!_4249)
                                {
                                    _167 = 1.0;
                                }
                                float _168 = _4201;
                                if (_4249)
                                {
                                    _168 = log2(abs(_166));
                                }
                                float _169 = uintBitsToFloat(_3860.w);
                                if (_4249)
                                {
                                    float _4303 = uintBitsToFloat(_3860.w) * _168;
                                    _169 = _4303;
                                }
                                float _170 = _167;
                                if (_4249)
                                {
                                    _170 = exp2(_169);
                                }
                                _162 = _170;
                            }
                            float _4315 = _4196 * _4196;
                            bool _4318 = _162 > 0.0;
                            float _4321 = _4166 * _4233;
                            float _4325 = _4315 * _4315;
                            float _4329 = _4185 * _4233;
                            float _4333 = _1500 * _4321;
                            float _4337 = _4211 * _4233;
                            float _4341 = _4315 * _4325;
                            float _4355 = _1500 * (-_4148);
                            float _4362 = _4148 * (-_4321);
                            float _4371 = _4341 * fma(_4196, -6.0, 7.0);
                            float _4400 = spvNClamp(fma(_2456, _4337, fma(_2412, _4329, _4333)), 0.0, 1.0);
                            float _4408 = fma(_2456, -_4170, fma(_2412, -_4152, _4355));
                            float _4419 = spvNClamp(fma(-_4170, _4337, fma(-_4152, _4329, _4362)), 0.0, 1.0);
                            float _171 = _4321;
                            if (!_4318)
                            {
                                _171 = 0.0;
                            }
                            float _172 = _171;
                            if (_4318)
                            {
                                float _4435 = uintBitsToFloat(_3689.w) * _4144;
                                float _4444 = _4435 * _4435;
                                float _4447 = 1.0 / fma(uintBitsToFloat(_3803.z), _4138, fma(uintBitsToFloat(_3803.y), _4144, uintBitsToFloat(_3803.x)));
                                float _4457 = spvNClamp(fma(-_4444, _4444, 1.0), 0.0, 1.0);
                                float _4461 = _4457 * _4457;
                                float _4465 = _4461 * _4447;
                                float _4469 = _4465 * _162;
                                _172 = _4469;
                            }
                            float _4474 = (((uintBitsToFloat(_3639) != 0.0) || isnan(uintBitsToFloat(_3639))) ? _4371 : 1.0) * _172;
                            float _4477 = 0.0 + _4408;
                            float _4480 = spvNClamp(_4477, 0.0, 1.0);
                            _137 = 1;
                            _138 = _4419;
                            _139 = _4480;
                            _140 = _3205;
                            _141 = _4400;
                            _142 = _4408;
                            _143 = _4474;
                            _144 = _4474;
                            _145 = _3694;
                            _146 = _3695;
                            _147 = _3696;
                            _148 = 1.0;
                            _149 = _3694;
                            _150 = _3695;
                            _151 = _3696;
                            _152 = floatBitsToInt(_127);
                            _153 = _4474;
                            _154 = _4419;
                            _155 = _4400;
                            _156 = _4480;
                            _157 = _3205;
                            _158 = _4474;
                            _159 = _4408;
                            _160 = 1.0;
                        }
                        else
                        {
                            if (!(_3563 != 2u))
                            {
                                float _4493 = _1278 + (-uintBitsToFloat(_3746.y));
                                float _4500 = _2675 + (-uintBitsToFloat(_3746.x));
                                float _4507 = _2683 + (-uintBitsToFloat(_3746.z));
                                float _4512 = _3156 * 2.0;
                                float _4516 = _4493 * _4493;
                                float _4521 = fma(_2412, _4512, _2920);
                                float _4531 = fma(_1500, _4512, _2937);
                                float _4536 = fma(_2456, _4512, _2911);
                                float _4541 = fma(_4507, _4507, fma(_4500, _4500, _4516));
                                float _4544 = inversesqrt(_4541);
                                float _4547 = sqrt(_4541);
                                float _4551 = _4500 * _4544;
                                float _4555 = _4493 * _4544;
                                float _4559 = _4507 * _4544;
                                float _4563 = _4547 * _4551;
                                float _4567 = _4547 * _4555;
                                float _4571 = _4547 * _4559;
                                float _4575 = uintBitsToFloat(_3689.w) * _4547;
                                float _4579 = _4563 * _4521;
                                float _4583 = _4575 * _4575;
                                float _4604 = spvNClamp(fma(-_4583, _4583, 1.0), 0.0, 1.0);
                                float _4612 = fma(-_4571, _4536, fma(-_4567, _4531, -_4579));
                                float _4616 = _4604 * _4604;
                                float _4621 = fma(_4531, _4612, _4567);
                                float _4626 = fma(_4521, _4612, _4563);
                                float _4631 = fma(_4536, _4612, _4571);
                                float _4635 = _4621 * _4621;
                                float _4652 = uintBitsToFloat(_3746.w) * sqrt(fma(_4631, _4631, fma(_4626, _4626, _4635)));
                                float _4655 = 1.0 / _4652;
                                float _4658 = 0.0 + _4655;
                                float _4661 = spvNClamp(_4658, 0.0, 1.0);
                                float _4668 = _1500 * (-_4555);
                                float _4676 = fma(_4621, _4661, -_4567);
                                float _4684 = fma(_4626, _4661, -_4563);
                                float _4692 = fma(_4631, _4661, -_4571);
                                float _4696 = uintBitsToFloat(_3746.w) * _4547;
                                float _4700 = _4676 * _4676;
                                float _4711 = 1.0 / _4696;
                                float _4719 = spvNMax(_4696, 1.0);
                                float _4727 = fma(_2456, -_4559, fma(_2412, -_4551, _4668));
                                float _4736 = _4719 * _4719;
                                float _4739 = inversesqrt(fma(_4692, _4692, fma(_4684, _4684, _4700)));
                                float _4751 = 1.0 / _4736;
                                float _4755 = _4676 * _4739;
                                float _4759 = _4684 * _4739;
                                float _4763 = _4692 * _4739;
                                float _4766 = 1.0 / spvNClamp(fma(_4711, 0.3333333432674407958984375, _3209), 0.0, 1.0);
                                float _4773 = (-_2937) + _4755;
                                float _4780 = (-_2920) + _4759;
                                float _4787 = (-_2911) + _4763;
                                float _4791 = _4773 * _4773;
                                float _4795 = _4616 * _4751;
                                float _4799 = _1500 * _4755;
                                float _4822 = spvNClamp(fma(_2456, _4763, fma(_2412, _4759, _4799)), 0.0, 1.0);
                                float _4826 = _3209 * _4766;
                                float _4829 = inversesqrt(fma(_4787, _4787, fma(_4780, _4780, _4791)));
                                float _4833 = _4826 * _4826;
                                float _4837 = _4833 * _4795;
                                float _4841 = _4773 * _4829;
                                float _4845 = _4780 * _4829;
                                float _4849 = _4787 * _4829;
                                float _4853 = _4755 * _4841;
                                float _4857 = _1500 * _4841;
                                float _4875 = spvNClamp(fma(_4763, _4849, fma(_4759, _4845, _4853)), 0.0, 1.0);
                                float _4883 = spvNClamp(fma(_2456, _4849, fma(_2412, _4845, _4857)), 0.0, 1.0);
                                _137 = 1;
                                _138 = _4875;
                                _139 = _4822;
                                _140 = _3205;
                                _141 = _4883;
                                _142 = _4727;
                                _143 = _4795;
                                _144 = _4837;
                                _145 = _3694;
                                _146 = _3695;
                                _147 = _3696;
                                _148 = 1.0;
                                _149 = _3694;
                                _150 = _3695;
                                _151 = _3696;
                                _152 = floatBitsToInt(_127);
                                _153 = _4837;
                                _154 = _4875;
                                _155 = _4883;
                                _156 = _4822;
                                _157 = _3205;
                                _158 = _4795;
                                _159 = _4727;
                                _160 = 1.0;
                            }
                            else
                            {
                                uint _4895 = uint(int(min(uint(floatBitsToInt(uintBitsToFloat(_3563)) + (-100)), 4u)) << 2) >> 2u;
                                uint _4899 = _26(_42._m6[9u])._m0[_4895 >> 2u][_4895 & 3u];
                                if (!(_4899 == 11936u))
                                {
                                    _174 = _4899 == 15088u;
                                    if (!_174)
                                    {
                                        _175 = _4899 == 13536u;
                                        if (!_175)
                                        {
                                            uint _4924 = _35(_42._m0)._m0[100u].x;
                                            float _4925 = uintBitsToFloat(_4924);
                                            int _176 = floatBitsToInt(_3195);
                                            int _177 = floatBitsToInt(_3186);
                                            int _178 = floatBitsToInt(_3177);
                                            int _179 = floatBitsToInt(_2911);
                                            if (_4924 != 0u)
                                            {
                                                int _4934 = floatBitsToInt(_4925) & 255;
                                                int _180 = floatBitsToInt(_3195);
                                                if (uint(_4934) != 0u)
                                                {
                                                    int _4949 = (123 - _4934) << 23;
                                                    float _4956 = spvNClamp(_3195, 0.0, 1.0) * uintBitsToFloat(uint((_4934 + 131) << 23));
                                                    float _4959 = floor(_4956);
                                                    if (uint(_4934) > 10u)
                                                    {
                                                        float _4969 = _4959 * 0.0625;
                                                        float _4972 = floor(_4969);
                                                        float _4979 = _4969 + (-_4972);
                                                        float _4984 = _4959 * uintBitsToFloat(uint(_4949));
                                                        float _4991 = _4979 + (-_4984);
                                                        float _4996 = _4991 + (-0.5);
                                                        float _5003 = _4972 + ceil(_4996);
                                                        _181 = _5003;
                                                    }
                                                    else
                                                    {
                                                        float _5006 = _4959 * 0.0625;
                                                        float _5009 = _5006 + (-0.5);
                                                        float _5014 = _4959 * uintBitsToFloat(uint(_4949));
                                                        float _5021 = _5009 + (-_5014);
                                                        _181 = ceil(_5021);
                                                    }
                                                    float _5034 = _181 / float(uint((1 << _4934) - 1));
                                                    _180 = floatBitsToInt(_5034);
                                                }
                                                int _5039 = floatBitsToInt(_4925) & 255;
                                                int _182 = floatBitsToInt(_3186);
                                                if (uint(_5039) != 0u)
                                                {
                                                    int _5048 = (123 - _5039) << 23;
                                                    float _5055 = spvNClamp(_3186, 0.0, 1.0) * uintBitsToFloat(uint((_5039 + 131) << 23));
                                                    float _5058 = floor(_5055);
                                                    if (uint(_5039) > 10u)
                                                    {
                                                        float _5066 = _5058 * 0.0625;
                                                        float _5069 = floor(_5066);
                                                        float _5076 = _5066 + (-_5069);
                                                        float _5081 = _5058 * uintBitsToFloat(uint(_5048));
                                                        float _5088 = _5076 + (-_5081);
                                                        float _5091 = _5088 + (-0.5);
                                                        float _5098 = _5069 + ceil(_5091);
                                                        _183 = _5098;
                                                    }
                                                    else
                                                    {
                                                        float _5101 = _5058 * 0.0625;
                                                        float _5104 = _5101 + (-0.5);
                                                        float _5109 = _5058 * uintBitsToFloat(uint(_5048));
                                                        float _5116 = _5104 + (-_5109);
                                                        _183 = ceil(_5116);
                                                    }
                                                    float _5129 = _183 / float(uint((1 << _5039) - 1));
                                                    _182 = floatBitsToInt(_5129);
                                                }
                                                int _5134 = floatBitsToInt(_4925) & 255;
                                                int _184 = floatBitsToInt(_3177);
                                                if (uint(_5134) != 0u)
                                                {
                                                    int _5143 = (123 - _5134) << 23;
                                                    float _5150 = spvNClamp(_3177, 0.0, 1.0) * uintBitsToFloat(uint((_5134 + 131) << 23));
                                                    float _5153 = floor(_5150);
                                                    if (uint(_5134) > 10u)
                                                    {
                                                        float _5161 = _5153 * 0.0625;
                                                        float _5164 = floor(_5161);
                                                        float _5171 = _5161 + (-_5164);
                                                        float _5176 = _5153 * uintBitsToFloat(uint(_5143));
                                                        float _5183 = _5171 + (-_5176);
                                                        float _5186 = _5183 + (-0.5);
                                                        float _5193 = _5164 + ceil(_5186);
                                                        _185 = _5193;
                                                    }
                                                    else
                                                    {
                                                        float _5196 = _5153 * 0.0625;
                                                        float _5199 = _5196 + (-0.5);
                                                        float _5204 = _5153 * uintBitsToFloat(uint(_5143));
                                                        float _5211 = _5199 + (-_5204);
                                                        _185 = ceil(_5211);
                                                    }
                                                    float _5224 = _185 / float(uint((1 << _5134) - 1));
                                                    _184 = floatBitsToInt(_5224);
                                                }
                                                int _5230 = int(_4924 >> 8u) & 255;
                                                int _186 = floatBitsToInt(_2911);
                                                if (uint(_5230) != 0u)
                                                {
                                                    if (uint(_5230) == 2u)
                                                    {
                                                        float _5247 = spvNClamp(_2911, 0.0, 1.0) * 16384.0;
                                                        float _5250 = floor(_5247);
                                                        float _5253 = _5250 * 0.0625;
                                                        float _5256 = _5253 + (-0.5);
                                                        float _5261 = _5250 * 6.103515625e-05;
                                                        float _5268 = _5256 + (-_5261);
                                                        float _5271 = ceil(_5268);
                                                        float _5279 = 0.0 + ((_5271 < 192.0) ? 0.0 : 1.0);
                                                        float _5288 = _5279 + ((_5271 < 512.0) ? 0.0 : 1.0);
                                                        float _5297 = _5288 + ((_5271 < 832.0) ? 0.0 : 1.0);
                                                        float _5302 = _5297 / 3.0;
                                                        _186 = floatBitsToInt(_5302);
                                                    }
                                                    else
                                                    {
                                                        int _5308 = (123 - _5230) << 23;
                                                        float _5315 = spvNClamp(_2911, 0.0, 1.0) * uintBitsToFloat(uint((_5230 + 131) << 23));
                                                        float _5318 = floor(_5315);
                                                        if (uint(_5230) > 10u)
                                                        {
                                                            float _5326 = _5318 * 0.0625;
                                                            float _5329 = floor(_5326);
                                                            float _5336 = _5326 + (-_5329);
                                                            float _5341 = _5318 * uintBitsToFloat(uint(_5308));
                                                            float _5348 = _5336 + (-_5341);
                                                            float _5351 = _5348 + (-0.5);
                                                            float _5358 = _5329 + ceil(_5351);
                                                            _187 = _5358;
                                                        }
                                                        else
                                                        {
                                                            float _5361 = _5318 * 0.0625;
                                                            float _5364 = _5361 + (-0.5);
                                                            float _5369 = _5318 * uintBitsToFloat(uint(_5308));
                                                            float _5376 = _5364 + (-_5369);
                                                            _187 = ceil(_5376);
                                                        }
                                                        float _5389 = _187 / float(uint((1 << _5230) - 1));
                                                        _186 = floatBitsToInt(_5389);
                                                    }
                                                }
                                                _176 = _180;
                                                _177 = _182;
                                                _178 = _184;
                                                _179 = _186;
                                            }
                                            _88.x = uintBitsToFloat(uint(_176));
                                            _88.y = uintBitsToFloat(uint(_177));
                                            _88.z = uintBitsToFloat(uint(_178));
                                            _88.w = uintBitsToFloat(uint(_179));
                                            return;
                                        }
                                    }
                                }
                                if (!_174)
                                {
                                    if (!_175)
                                    {
                                        float _5422 = _1278 + (-uintBitsToFloat(_3746.y));
                                        float _5429 = _2675 + (-uintBitsToFloat(_3746.x));
                                        float _5436 = _2683 + (-uintBitsToFloat(_3746.z));
                                        float _5439 = _3156 * 2.0;
                                        float _5443 = _5422 * _5422;
                                        float _5448 = fma(_2412, _5439, _2920);
                                        float _5458 = fma(_1500, _5439, _2937);
                                        float _5463 = fma(_2456, _5439, _2911);
                                        float _5468 = fma(_5436, _5436, fma(_5429, _5429, _5443));
                                        float _5471 = inversesqrt(_5468);
                                        float _5474 = sqrt(_5468);
                                        float _5478 = _5429 * _5471;
                                        float _5482 = _5422 * _5471;
                                        float _5486 = _5436 * _5471;
                                        float _5490 = _5474 * _5478;
                                        float _5494 = _5474 * _5482;
                                        float _5498 = _5474 * _5486;
                                        float _5505 = (-uintBitsToFloat(_3639)) + _5474;
                                        float _5509 = _5490 * _5448;
                                        float _5525 = spvNMax(_5505, 0.001000000047497451305389404296875);
                                        float _5533 = fma(-_5498, _5463, fma(-_5494, _5458, -_5509));
                                        float _5542 = fma(_5458, _5533, _5494);
                                        float _5547 = fma(_5448, _5533, _5490);
                                        float _5552 = fma(_5463, _5533, _5498);
                                        float _5556 = _5542 * _5542;
                                        float _5559 = 1.0 / fma(_5525, _5525, 1.0);
                                        float _5576 = uintBitsToFloat(_3746.w) * sqrt(fma(_5552, _5552, fma(_5547, _5547, _5556)));
                                        float _5579 = 1.0 / _5576;
                                        float _5582 = 0.0 + _5579;
                                        float _5585 = spvNClamp(_5582, 0.0, 1.0);
                                        float _5592 = _1500 * (-_5482);
                                        float _5600 = fma(_5542, _5585, -_5494);
                                        float _5608 = fma(_5547, _5585, -_5490);
                                        float _5616 = fma(_5552, _5585, -_5498);
                                        float _5620 = uintBitsToFloat(_3746.w) * _5474;
                                        float _5624 = _5600 * _5600;
                                        float _5628 = uintBitsToFloat(_3689.w) * _5474;
                                        float _5639 = 1.0 / _5620;
                                        float _5648 = _5628 * _5628;
                                        float _5656 = fma(_2456, -_5486, fma(_2412, -_5478, _5592));
                                        float _5671 = spvNClamp(fma(-_5648, _5648, 1.0), 0.0, 1.0);
                                        float _5675 = _5671 * _5671;
                                        float _5678 = inversesqrt(fma(_5616, _5616, fma(_5608, _5608, _5624)));
                                        float _5688 = 1.0 / spvNClamp(fma(_5639, 0.3333333432674407958984375, _3209), 0.0, 1.0);
                                        float _5702 = _5600 * _5678;
                                        float _5706 = _5608 * _5678;
                                        float _5710 = _5616 * _5678;
                                        float _5717 = (-_2937) + _5702;
                                        float _5724 = (-_2920) + _5706;
                                        float _5731 = (-_2911) + _5710;
                                        float _5735 = _1500 * _5702;
                                        float _5739 = _5717 * _5717;
                                        float _5750 = _3209 * _5688;
                                        float _5764 = fma(spvNClamp(fma(_2748, 2.1276595592498779296875, -0.063829787075519561767578125), 0.0, 1.0), 0.670000016689300537109375, 0.02999999932944774627685546875) * _5559;
                                        float _5768 = _5750 * _5750;
                                        float _5772 = _5675 * _5559;
                                        float _5781 = _5768 * _5764;
                                        float _5789 = spvNClamp(fma(_2456, _5710, fma(_2412, _5706, _5735)), 0.0, 1.0);
                                        float _5792 = inversesqrt(fma(_5731, _5731, fma(_5724, _5724, _5739)));
                                        float _5796 = _5675 * _5781;
                                        float _5800 = _5717 * _5792;
                                        float _5804 = _5724 * _5792;
                                        float _5808 = _5731 * _5792;
                                        float _5812 = _5702 * _5800;
                                        float _5816 = _1500 * _5800;
                                        float _5834 = spvNClamp(fma(_5710, _5808, fma(_5706, _5804, _5812)), 0.0, 1.0);
                                        float _5842 = spvNClamp(fma(_2456, _5808, fma(_2412, _5804, _5816)), 0.0, 1.0);
                                        _137 = 1;
                                        _138 = _5834;
                                        _139 = _5789;
                                        _140 = _3205;
                                        _141 = _5842;
                                        _142 = _5656;
                                        _143 = _5772;
                                        _144 = _5796;
                                        _145 = _3694;
                                        _146 = _3695;
                                        _147 = _3696;
                                        _148 = 1.0;
                                        _149 = _3694;
                                        _150 = _3695;
                                        _151 = _3696;
                                        _152 = floatBitsToInt(_127);
                                        _153 = _5796;
                                        _154 = _5834;
                                        _155 = _5842;
                                        _156 = _5789;
                                        _157 = _3205;
                                        _158 = _5772;
                                        _159 = _5656;
                                        _160 = 1.0;
                                    }
                                }
                                if ((false || _175) || _174)
                                {
                                    if (!_174)
                                    {
                                        _175 = false;
                                        float _5861 = (-0.0) + unpackHalf2x16(_3689.z).y;
                                        float _5867 = (-0.0) + unpackHalf2x16(_3689.x).y;
                                        float _5873 = (-0.0) + unpackHalf2x16(_3689.z).x;
                                        float _5877 = _1278 * _5861;
                                        float _5883 = (-0.0) + unpackHalf2x16(_3746.x).y;
                                        float _5887 = _1278 * _5867;
                                        float _5893 = (-0.0) + unpackHalf2x16(_3689.x).x;
                                        float _5904 = (-0.0) + unpackHalf2x16(_3689.w).x;
                                        float _5908 = _1278 * _5883;
                                        float _5914 = (-0.0) + unpackHalf2x16(_3746.x).x;
                                        float _5925 = (-0.0) + unpackHalf2x16(_3689.y).x;
                                        float _5936 = (-0.0) + unpackHalf2x16(_3689.w).y;
                                        float _5947 = (-0.0) + unpackHalf2x16(_3746.y).x;
                                        float _5958 = (-0.0) + unpackHalf2x16(_3689.y).y;
                                        float _5962 = _5936 + fma(_2683, _5904, fma(_2675, _5873, _5877));
                                        float _5968 = (-0.0) + unpackHalf2x16(_3746.y).y;
                                        float _5977 = _5958 + fma(_2683, _5925, fma(_2675, _5893, _5887));
                                        float _5983 = abs(_5962) * 2.0;
                                        _188 = _5983;
                                        float _5987 = _5968 + fma(_2683, _5947, fma(_2675, _5914, _5908));
                                        float _5993 = abs(_5977) * 2.0;
                                        _189 = _5993;
                                        float _5999 = abs(_5987) * 2.0;
                                        _190 = _5999;
                                        _191 = ((_189 <= 1.0) && (!((_188 > 1.0) || isnan(_188)))) && (_190 <= 1.0);
                                    }
                                    if ((!_191) && (!_174))
                                    {
                                        _137 = 0;
                                        _138 = 0.0;
                                        _139 = 0.0;
                                        _140 = 0.0;
                                        _141 = 0.0;
                                        _142 = 0.0;
                                        _143 = 0.0;
                                        _144 = 0.0;
                                        _145 = 0.0;
                                        _146 = 0.0;
                                        _147 = 0.0;
                                        _148 = 0.0;
                                        _149 = 0.0;
                                        _150 = 0.0;
                                        _151 = 0.0;
                                        _152 = floatBitsToInt(_127);
                                        _153 = 0.0;
                                        _154 = 0.0;
                                        _155 = 0.0;
                                        _156 = 0.0;
                                        _157 = 0.0;
                                        _158 = 0.0;
                                        _159 = 0.0;
                                        _160 = 0.0;
                                    }
                                    else
                                    {
                                        if (!_174)
                                        {
                                            float _6041 = float(floatBitsToInt(uintBitsToFloat(_3746.z)) & 255);
                                            float _6053 = float(int(_3746.z >> 8u) & 255);
                                            float _6073 = (-_6053) + float(int(_3746.w >> 8u) & 255);
                                            float _6078 = float(int(_3746.z >> 16u) & 255);
                                            float _6085 = (-_6041) + float(floatBitsToInt(_3754) & 255);
                                            float _6093 = _6073 * 0.0039215688593685626983642578125;
                                            float _6096 = _6085 * 0.0039215688593685626983642578125;
                                            float _6108 = (-_6078) + float(int(_3746.w >> 16u) & 255);
                                            float _6111 = 1.0 / _6093;
                                            float _6114 = _6108 * 0.0039215688593685626983642578125;
                                            float _6117 = 1.0 / _6096;
                                            float _6120 = 1.0 / _6114;
                                            float _6124 = fma(_6053, -0.0039215688593685626983642578125, _188) * _6111;
                                            float _6127 = spvNClamp(_6124, 0.0, 1.0);
                                            float _6131 = _6127 * _6127;
                                            float _6135 = fma(_6041, -0.0039215688593685626983642578125, _189) * _6117;
                                            float _6138 = spvNClamp(_6135, 0.0, 1.0);
                                            float _6149 = (-uintBitsToFloat(_3803.x)) + 1.0;
                                            float _6153 = fma(_6078, -0.0039215688593685626983642578125, _190) * _6120;
                                            float _6156 = spvNClamp(_6153, 0.0, 1.0);
                                            float _6167 = 0.0 + sqrt(fma(_6156, _6156, fma(_6138, _6138, _6131)));
                                            _137 = 0;
                                            _138 = 0.0;
                                            _139 = 0.0;
                                            _140 = 0.0;
                                            _141 = 0.0;
                                            _142 = 0.0;
                                            _143 = 0.0;
                                            _144 = 0.0;
                                            _145 = 0.0;
                                            _146 = 0.0;
                                            _147 = 0.0;
                                            _148 = 0.0;
                                            _149 = 0.0;
                                            _150 = 0.0;
                                            _151 = 0.0;
                                            _152 = floatBitsToInt(fma(spvNClamp(_6167, 0.0, 1.0), _6149, uintBitsToFloat(_3803.x)));
                                            _153 = 0.0;
                                            _154 = 0.0;
                                            _155 = 0.0;
                                            _156 = 0.0;
                                            _157 = 0.0;
                                            _158 = 0.0;
                                            _159 = 0.0;
                                            _160 = 0.0;
                                        }
                                        if (false || _174)
                                        {
                                            _174 = false;
                                            if (_3563 != 103u)
                                            {
                                                _137 = 0;
                                                _138 = _119;
                                                _139 = _117;
                                                _140 = _116;
                                                _141 = _118;
                                                _142 = _114;
                                                _143 = _115;
                                                _144 = _120;
                                                _145 = _108;
                                                _146 = _109;
                                                _147 = _110;
                                                _148 = _113;
                                                _149 = _108;
                                                _150 = _109;
                                                _151 = _110;
                                                _152 = floatBitsToInt(_127);
                                                _153 = _120;
                                                _154 = _119;
                                                _155 = _118;
                                                _156 = _117;
                                                _157 = _116;
                                                _158 = _115;
                                                _159 = _114;
                                                _160 = _113;
                                            }
                                            else
                                            {
                                                float _6193 = _1278 + (-uintBitsToFloat(_3746.y));
                                                float _6200 = _2675 + (-uintBitsToFloat(_3746.x));
                                                float _6207 = _2683 + (-uintBitsToFloat(_3746.z));
                                                float _6210 = 1.0 / uintBitsToFloat(_3803.w);
                                                float _6214 = _6193 * _6193;
                                                float _6228 = uintBitsToFloat(_3803.y) * _6193;
                                                float _6236 = inversesqrt(fma(_6207, _6207, fma(_6200, _6200, _6214)));
                                                float _6245 = fma(uintBitsToFloat(_3803.z), _6207, fma(uintBitsToFloat(_3803.x), _6200, _6228)) * _6210;
                                                float _6248 = spvNClamp(_6245, 0.0, 1.0);
                                                float _6270 = (-_2675) + fma(uintBitsToFloat(_3803.x), _6248, uintBitsToFloat(_3746.x));
                                                float _6274 = _6193 * _6236;
                                                float _6278 = _6200 * _6236;
                                                float _6282 = _6207 * _6236;
                                                float _6289 = (-_1278) + fma(uintBitsToFloat(_3803.y), _6248, uintBitsToFloat(_3746.y));
                                                float _6299 = (-_2937) + (-_6274);
                                                float _6309 = (-_2920) + (-_6278);
                                                float _6316 = (-_2683) + fma(uintBitsToFloat(_3803.z), _6248, uintBitsToFloat(_3746.z));
                                                float _6326 = (-_2911) + (-_6282);
                                                float _6330 = _6299 * _6299;
                                                float _6337 = _1500 * (-_6274);
                                                float _6346 = _6289 * _6289;
                                                float _6375 = spvNClamp(fma(_2456, -_6282, fma(_2412, -_6278, _6337)), 0.0, 1.0);
                                                float _6378 = inversesqrt(fma(_6326, _6326, fma(_6309, _6309, _6330)));
                                                float _6388 = spvNMax(fma(_6316, _6316, fma(_6270, _6270, _6346)), 9.9999997473787516355514526367188e-05);
                                                float _6395 = _6299 * _6378;
                                                float _6399 = _6309 * _6378;
                                                float _6402 = inversesqrt(_6388);
                                                float _6406 = _6326 * _6378;
                                                float _6413 = _6274 * (-_6395);
                                                float _6425 = uintBitsToFloat(_3689.w) * sqrt(_6388);
                                                float _6429 = _1500 * _6395;
                                                float _6440 = spvNClamp(fma(-_6282, _6406, fma(-_6278, _6399, _6413)), 0.0, 1.0);
                                                float _6444 = _6425 * _6425;
                                                float _6453 = _6289 * _6402;
                                                float _6457 = _6270 * _6402;
                                                float _6467 = spvNClamp(fma(-_6444, _6444, 1.0), 0.0, 1.0);
                                                float _6471 = _6316 * _6402;
                                                float _6475 = _1500 * _6453;
                                                float _6479 = _6402 * _6402;
                                                float _6483 = _6467 * _6467;
                                                float _6491 = spvNClamp(fma(_2456, _6406, fma(_2412, _6399, _6429)), 0.0, 1.0);
                                                float _6500 = _6479 * _6483;
                                                float _6505 = fma(_2456, _6471, fma(_2412, _6457, _6475));
                                                _137 = 1;
                                                _138 = _6440;
                                                _139 = _6375;
                                                _140 = _3205;
                                                _141 = _6491;
                                                _142 = _6505;
                                                _143 = _6500;
                                                _144 = 0.0;
                                                _145 = _3694;
                                                _146 = _3695;
                                                _147 = _3696;
                                                _148 = 1.0;
                                                _149 = _3694;
                                                _150 = _3695;
                                                _151 = _3696;
                                                _152 = floatBitsToInt(_127);
                                                _153 = 0.0;
                                                _154 = _6440;
                                                _155 = _6491;
                                                _156 = _6375;
                                                _157 = _3205;
                                                _158 = _6500;
                                                _159 = _6505;
                                                _160 = 1.0;
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
            _192 = _152;
            float _193 = _123;
            float _194 = _122;
            float _195 = _121;
            float _196 = _126;
            float _197 = _125;
            float _198 = _124;
            if (uint(_137 & 1) != 0u)
            {
                float _6538 = fma(_2748, 0.5, 0.5);
                float _6548 = _6538 * 0.5;
                float _6552 = _6548 * _6538;
                _29 _6556 = _32(_42._m6[12u])._m0[5u];
                float _6560 = 1.0 + uintBitsToFloat(_6556._m0[2].w);
                float _6564 = fma(_138, -5.554729938507080078125, -6.9831600189208984375) * _138;
                float _6570 = (-_6552) + 1.0;
                float _6584 = _3209 * _3209;
                float _6595 = 1.0 / fma(_6570, _139, _6552);
                float _6602 = 1.0 / fma(_6570, _140, _6552);
                _29 _6610 = _32(_42._m6[12u])._m0[5u];
                float _6615 = _142 + uintBitsToFloat(_6610._m0[2].w);
                float _6618 = spvNClamp(_6615, 0.0, 1.0);
                float _6621 = 1.0 / spvNMax(fma(fma(_6584, _141, -_141), _141, 1.0), 9.9999999747524270787835121154785e-07);
                float _6624 = _6595 * 0.25;
                float _6628 = _6624 * _6602;
                float _6634 = (-_6618) + 1.0;
                _29 _6637 = _32(_42._m6[12u])._m0[5u];
                float _6650 = _3209 * _6621;
                float _6654 = _6618 * fma(_6634, uintBitsToFloat(_6637._m0[3].x), _6618);
                float _6661 = _6650 * _6650;
                float _6669 = _6661 * 0.3183098733425140380859375;
                float _6672 = 1.0 / _6560;
                float _6676 = _6669 * spvNMax(0.0, _6628);
                float _6680 = _6676 * _139;
                float _6691 = spvNMin(_6654, 1.0) * _6672;
                float _6695 = fma(exp2(_6564), 0.959999978542327880859375, 0.039999999105930328369140625) * _6680;
                float _6698 = 0.0 + _142;
                float _6701 = spvNClamp(_6698, 0.0, 1.0);
                float _6705 = _1987 + _6701;
                float _6712 = _1973 + _6701;
                float _6719 = _1991 + _6701;
                float _6726 = _6691 * spvNClamp(_6705, 0.0, 1.0);
                float _6730 = _6691 * spvNClamp(_6712, 0.0, 1.0);
                float _6734 = _6691 * spvNClamp(_6719, 0.0, 1.0);
                float _6736 = _3271 ? _3199 : 1.0;
                float _6739 = _2808 * _6726;
                float _6743 = _2818 * _6730;
                float _6747 = _2823 * _6734;
                float _6751 = _6736 * _143;
                float _6755 = _6736 * _144;
                float _6759 = _145 * _6751;
                float _6763 = _146 * _6751;
                float _6767 = _147 * _6751;
                float _6771 = _6695 * _6755;
                float _6775 = _6739 * _6759;
                float _6778 = _148 * 0.3183098733425140380859375;
                float _6782 = _6743 * _6763;
                float _6786 = _6747 * _6767;
                float _6790 = _148 * _6771;
                _193 = fma(_6786, _6778, _123);
                _194 = fma(_6782, _6778, _122);
                _195 = fma(_6775, _6778, _121);
                _196 = fma(_147, _6790, _126);
                _197 = fma(_146, _6790, _125);
                _198 = fma(_145, _6790, _124);
            }
            _199 = _193;
            _200 = _194;
            _201 = _195;
            _202 = _196;
            _203 = _197;
            _204 = _198;
        }
        int _6828 = _107 + 1;
        _205 = _6828 >= _3229;
        if (!_205)
        {
            _107 = _6828;
            _108 = _149;
            _109 = _150;
            _110 = _151;
            _111 = _146;
            _112 = _145;
            _113 = _160;
            _114 = _159;
            _115 = _158;
            _116 = _157;
            _117 = _156;
            _118 = _155;
            _119 = _154;
            _120 = _153;
            _121 = _201;
            _122 = _200;
            _123 = _199;
            _124 = _204;
            _125 = _203;
            _126 = _202;
            _127 = intBitsToFloat(_192);
            _128 = _148;
            _129 = _147;
            _130 = _144;
            _131 = _143;
            _132 = _142;
            _133 = _141;
            _134 = _140;
            _135 = _139;
            _136 = _138;
            do
            {
                bool _3271 = true;
                if (!_3271)
                {
                    _29 _3280 = _32(_42._m6[13u])._m0[5u];
                    float _3288 = (-_2937) + (-uintBitsToFloat(_3280._m0[3].y));
                    _29 _3295 = _32(_42._m6[13u])._m0[5u];
                    float _3303 = (-_2920) + (-uintBitsToFloat(_3295._m0[3].x));
                    _29 _3310 = _32(_42._m6[13u])._m0[5u];
                    float _3318 = (-_2911) + (-uintBitsToFloat(_3310._m0[3].z));
                    float _3322 = _3288 * _3288;
                    float _3335 = inversesqrt(fma(_3318, _3318, fma(_3303, _3303, _3322)));
                    float _3339 = _3288 * _3335;
                    float _3343 = _3303 * _3335;
                    float _3347 = _3318 * _3335;
                    _29 _3350 = _32(_42._m6[13u])._m0[5u];
                    float _3358 = _1500 * (-uintBitsToFloat(_3350._m0[3].y));
                    float _3362 = _1500 * _3339;
                    _29 _3365 = _32(_42._m6[13u])._m0[5u];
                    float _3373 = _3339 * (-uintBitsToFloat(_3365._m0[3].y));
                    _29 _3381 = _32(_42._m6[13u])._m0[5u];
                    _29 _3401 = _32(_42._m6[13u])._m0[5u];
                    _29 _3413 = _32(_42._m6[13u])._m0[5u];
                    _29 _3428 = _32(_42._m6[13u])._m0[5u];
                    float _3437 = fma(_2456, -uintBitsToFloat(_3428._m0[3].z), fma(_2412, -uintBitsToFloat(_3401._m0[3].x), _3358));
                    float _3440 = 0.0 + _3437;
                    _137 = 1;
                    _138 = spvNClamp(fma(_3347, -uintBitsToFloat(_3413._m0[3].z), fma(_3343, -uintBitsToFloat(_3381._m0[3].x), _3373)), 0.0, 1.0);
                    _139 = spvNClamp(_3440, 0.0, 1.0);
                    _140 = _3205;
                    _141 = spvNClamp(fma(_2456, _3347, fma(_2412, _3343, _3362)), 0.0, 1.0);
                    _142 = _3437;
                    _143 = 1.0;
                    _144 = 1.0;
                    _145 = _97;
                    _146 = _98;
                    _147 = _96;
                    _148 = _3217;
                    _149 = _108;
                    _150 = _109;
                    _151 = _110;
                    _152 = floatBitsToInt(_127);
                    _153 = _120;
                    _154 = _119;
                    _155 = _118;
                    _156 = _117;
                    _157 = _116;
                    _158 = _115;
                    _159 = _114;
                    _160 = _113;
                }
                else
                {
                    _29 _3452 = _32(_42._m6[10u])._m0[37u];
                    int _3457 = (((floatBitsToInt(_2141) + 1073741823) + _107) + int(_3452._m0[1].x)) << 2;
                    _29 _3459 = _32(_42._m6[8u])._m0[20u];
                    int _3463 = _3457 + int(_3459._m0[1].x);
                    _29 _3471 = _32(_42._m6[8u])._m0[20u];
                    uint _3476 = uint(_3463);
                    uint _3486 = _35(_42._m0)._m0[108u].x;
                    uint _3491 = _35(_42._m0)._m0[108u].y;
                    uint64_t _3501 = _10(((uint64_t(_3491) << 32u) | uint64_t(_3486)) + (uint64_t(((uint(int(_3471._m0[1].y) + (int((uint(_3463) < uint(_3457)) ? 4294967295u : 0u) & 1)) << 2u) | (_3476 >> 30u)) & 1023u) * 16ul))._m0;
                    uint _3506 = uintPointer(_3501 + uint64_t(_3476 & 1073741823u)).value;
                    float _3507 = uintBitsToFloat(_3506);
                    int _3512 = (floatBitsToInt(_3507) * 96) + 16;
                    _29 _3515 = _32(_42._m6[8u])._m0[20u];
                    int _3519 = _3512 + int(_3515._m0[2].x);
                    _29 _3528 = _32(_42._m6[8u])._m0[20u];
                    uint _3533 = uint(_3519);
                    uint _3543 = _35(_42._m0)._m0[108u].x;
                    uint _3548 = _35(_42._m0)._m0[108u].y;
                    uint64_t _3558 = _10(((uint64_t(_3548) << 32u) | uint64_t(_3543)) + (uint64_t(((uint(int(_3528._m0[2].y) + (int((uint(_3519) < uint(_3512)) ? 4294967295u : 0u) & 1)) << 2u) | (_3533 >> 30u)) & 1023u) * 16ul))._m0;
                    uint _3563 = uintPointer(_3558 + uint64_t(_3533 & 1073741823u)).value;
                    if (!(_3563 != 5u))
                    {
                        _137 = 0;
                        _138 = _136;
                        _139 = _135;
                        _140 = _134;
                        _141 = _133;
                        _142 = _132;
                        _143 = _131;
                        _144 = _130;
                        _145 = _112;
                        _146 = _111;
                        _147 = _129;
                        _148 = _128;
                        _149 = _108;
                        _150 = _109;
                        _151 = _110;
                        _152 = floatBitsToInt(_127);
                        _153 = _120;
                        _154 = _119;
                        _155 = _118;
                        _156 = _117;
                        _157 = _116;
                        _158 = _115;
                        _159 = _114;
                        _160 = _113;
                    }
                    else
                    {
                        int _3575 = (floatBitsToInt(_3507) * 96) + 32;
                        int _3578 = _3575 + 64;
                        int _3579 = _3575 + 16;
                        int _3580 = _3575 + 32;
                        int _3582 = _3575 + 48;
                        _29 _3584 = _32(_42._m6[8u])._m0[20u];
                        int _3588 = _3578 + int(_3584._m0[2].x);
                        _29 _3596 = _32(_42._m6[8u])._m0[20u];
                        int _3601 = _3588 + 4;
                        uint _3609 = uint(_3601);
                        uint _3619 = _35(_42._m0)._m0[108u].x;
                        uint _3624 = _35(_42._m0)._m0[108u].y;
                        uint64_t _3634 = _10(((uint64_t(_3624) << 32u) | uint64_t(_3619)) + (uint64_t(((uint((int(_3596._m0[2].y) + (int((uint(_3588) < uint(_3578)) ? 4294967295u : 0u) & 1)) + (int((uint(_3601) < uint(_3588)) ? 4294967295u : 0u) & 1)) << 2u) | (_3609 >> 30u)) & 1023u) * 16ul))._m0;
                        uint _3639 = uintPointer(_3634 + uint64_t(_3609 & 1073741823u)).value;
                        _29 _3642 = _32(_42._m6[8u])._m0[20u];
                        int _3646 = _3575 + int(_3642._m0[2].x);
                        _29 _3654 = _32(_42._m6[8u])._m0[20u];
                        uint _3659 = uint(_3646);
                        uint _3669 = _35(_42._m0)._m0[108u].x;
                        uint _3674 = _35(_42._m0)._m0[108u].y;
                        uint64_t _3684 = _10(((uint64_t(_3674) << 32u) | uint64_t(_3669)) + (uint64_t(((uint(int(_3654._m0[2].y) + (int((uint(_3646) < uint(_3575)) ? 4294967295u : 0u) & 1)) << 2u) | (_3659 >> 30u)) & 1023u) * 16ul))._m0;
                        uvec4 _3689 = uvec4Pointer(_3684 + uint64_t(_3659 & 1073741823u)).value;
                        float _3694 = uintBitsToFloat(_3689.x);
                        float _3695 = uintBitsToFloat(_3689.y);
                        float _3696 = uintBitsToFloat(_3689.z);
                        _29 _3699 = _32(_42._m6[8u])._m0[20u];
                        int _3703 = _3579 + int(_3699._m0[2].x);
                        _29 _3711 = _32(_42._m6[8u])._m0[20u];
                        uint _3716 = uint(_3703);
                        uint _3726 = _35(_42._m0)._m0[108u].x;
                        uint _3731 = _35(_42._m0)._m0[108u].y;
                        uint64_t _3741 = _10(((uint64_t(_3731) << 32u) | uint64_t(_3726)) + (uint64_t(((uint(int(_3711._m0[2].y) + (int((uint(_3703) < uint(_3579)) ? 4294967295u : 0u) & 1)) << 2u) | (_3716 >> 30u)) & 1023u) * 16ul))._m0;
                        uvec4 _3746 = uvec4Pointer(_3741 + uint64_t(_3716 & 1073741823u)).value;
                        float _3754 = uintBitsToFloat(_3746.w);
                        _29 _3756 = _32(_42._m6[8u])._m0[20u];
                        int _3760 = _3580 + int(_3756._m0[2].x);
                        _29 _3768 = _32(_42._m6[8u])._m0[20u];
                        uint _3773 = uint(_3760);
                        uint _3783 = _35(_42._m0)._m0[108u].x;
                        uint _3788 = _35(_42._m0)._m0[108u].y;
                        uint64_t _3798 = _10(((uint64_t(_3788) << 32u) | uint64_t(_3783)) + (uint64_t(((uint(int(_3768._m0[2].y) + (int((uint(_3760) < uint(_3580)) ? 4294967295u : 0u) & 1)) << 2u) | (_3773 >> 30u)) & 1023u) * 16ul))._m0;
                        uvec4 _3803 = uvec4Pointer(_3798 + uint64_t(_3773 & 1073741823u)).value;
                        _29 _3813 = _32(_42._m6[8u])._m0[20u];
                        int _3817 = _3582 + int(_3813._m0[2].x);
                        _29 _3825 = _32(_42._m6[8u])._m0[20u];
                        uint _3830 = uint(_3817);
                        uint _3840 = _35(_42._m0)._m0[108u].x;
                        uint _3845 = _35(_42._m0)._m0[108u].y;
                        uint64_t _3855 = _10(((uint64_t(_3845) << 32u) | uint64_t(_3840)) + (uint64_t(((uint(int(_3825._m0[2].y) + (int((uint(_3817) < uint(_3582)) ? 4294967295u : 0u) & 1)) << 2u) | (_3830 >> 30u)) & 1023u) * 16ul))._m0;
                        uvec4 _3860 = uvec4Pointer(_3855 + uint64_t(_3830 & 1073741823u)).value;
                        if (!(_3563 != 0u))
                        {
                            float _3878 = _1278 + (-uintBitsToFloat(_3746.y));
                            float _3885 = _2675 + (-uintBitsToFloat(_3746.x));
                            float _3892 = _2683 + (-uintBitsToFloat(_3746.z));
                            float _3896 = _3878 * _3878;
                            float _3906 = fma(_3892, _3892, fma(_3885, _3885, _3896));
                            float _3909 = inversesqrt(_3906);
                            float _3913 = _3878 * _3909;
                            float _3917 = _3885 * _3909;
                            float _3921 = _3892 * _3909;
                            float _3931 = (-_2937) + (-_3913);
                            float _3941 = (-_2920) + (-_3917);
                            float _3944 = sqrt(_3906);
                            float _3954 = (-_2911) + (-_3921);
                            float _3958 = _3931 * _3931;
                            float _3971 = inversesqrt(fma(_3954, _3954, fma(_3941, _3941, _3958)));
                            float _3980 = uintBitsToFloat(_3689.w) * _3944;
                            float _3989 = _3980 * _3980;
                            float _3999 = spvNClamp(fma(-_3989, _3989, 1.0), 0.0, 1.0);
                            float _4002 = 1.0 / fma(uintBitsToFloat(_3803.z), _3906, fma(uintBitsToFloat(_3803.y), _3944, uintBitsToFloat(_3803.x)));
                            float _4009 = _1500 * (-_3913);
                            float _4013 = _3999 * _3999;
                            float _4017 = _3931 * _3971;
                            float _4021 = _3941 * _3971;
                            float _4033 = _3954 * _3971;
                            float _4040 = _3913 * (-_4017);
                            float _4044 = _1500 * _4017;
                            float _4065 = fma(_2456, -_3921, fma(_2412, -_3917, _4009));
                            float _4069 = _4013 * _4002;
                            float _4080 = spvNClamp(fma(-_3921, _4033, fma(-_3917, _4021, _4040)), 0.0, 1.0);
                            float _4088 = spvNClamp(fma(_2456, _4033, fma(_2412, _4021, _4044)), 0.0, 1.0);
                            float _4091 = 0.0 + _4065;
                            float _4094 = spvNClamp(_4091, 0.0, 1.0);
                            _137 = 1;
                            _138 = _4080;
                            _139 = _4094;
                            _140 = _3205;
                            _141 = _4088;
                            _142 = _4065;
                            _143 = _4069;
                            _144 = _4069;
                            _145 = _3694;
                            _146 = _3695;
                            _147 = _3696;
                            _148 = 1.0;
                            _149 = _3694;
                            _150 = _3695;
                            _151 = _3696;
                            _152 = floatBitsToInt(_127);
                            _153 = _4069;
                            _154 = _4080;
                            _155 = _4088;
                            _156 = _4094;
                            _157 = _3205;
                            _158 = _4069;
                            _159 = _4065;
                            _160 = 1.0;
                        }
                        else
                        {
                            if (!(_3563 != 1u))
                            {
                                float _4107 = _1278 + (-uintBitsToFloat(_3746.y));
                                float _4114 = _2675 + (-uintBitsToFloat(_3746.x));
                                float _4121 = _2683 + (-uintBitsToFloat(_3746.z));
                                float _4124 = 1.0 / uintBitsToFloat(_3639);
                                float _4128 = _4107 * _4107;
                                float _4138 = fma(_4121, _4121, fma(_4114, _4114, _4128));
                                float _4141 = inversesqrt(_4138);
                                float _4144 = sqrt(_4138);
                                float _4148 = _4107 * _4141;
                                float _4152 = _4114 * _4141;
                                float _4156 = uintBitsToFloat(_3860.y) * _4148;
                                float _4166 = (-_2937) + (-_4148);
                                float _4170 = _4121 * _4141;
                                float _4185 = (-_2920) + (-_4152);
                                float _4189 = _4166 * _4166;
                                float _4193 = _4144 * _4124;
                                float _4196 = spvNClamp(_4193, 0.0, 1.0);
                                float _4201 = fma(uintBitsToFloat(_3860.z), _4170, fma(uintBitsToFloat(_3860.x), _4152, _4156));
                                float _4211 = (-_2911) + (-_4170);
                                bool _4226 = ((_4201 >= uintBitsToFloat(_3803.w)) || isnan(_4201)) || isnan(uintBitsToFloat(_3803.w));
                                float _4233 = inversesqrt(fma(_4211, _4211, fma(_4185, _4185, _4189)));
                                float _161 = _4141;
                                if (!_4226)
                                {
                                    _161 = 0.0;
                                }
                                float _162 = _161;
                                if (_4226)
                                {
                                    bool _4249 = ((uintBitsToFloat(_3746.w) >= _4201) || isnan(uintBitsToFloat(_3746.w))) || isnan(_4201);
                                    float _163 = _3754;
                                    if (_4249)
                                    {
                                        float _4257 = uintBitsToFloat(_3746.w) + (-uintBitsToFloat(_3803.w));
                                        _163 = _4257;
                                    }
                                    float _164 = uintBitsToFloat(_3803.w);
                                    if (_4249)
                                    {
                                        float _4267 = (-uintBitsToFloat(_3803.w)) + _4201;
                                        _164 = _4267;
                                    }
                                    float _165 = _161;
                                    if (_4249)
                                    {
                                        float _4273 = 1.0 / _163;
                                        _165 = _4273;
                                    }
                                    float _166 = _164;
                                    if (_4249)
                                    {
                                        float _4280 = _164 * _165;
                                        _166 = spvNClamp(_4280, 0.0, 1.0);
                                    }
                                    float _167 = _165;
                                    if (!_4249)
                                    {
                                        _167 = 1.0;
                                    }
                                    float _168 = _4201;
                                    if (_4249)
                                    {
                                        _168 = log2(abs(_166));
                                    }
                                    float _169 = uintBitsToFloat(_3860.w);
                                    if (_4249)
                                    {
                                        float _4303 = uintBitsToFloat(_3860.w) * _168;
                                        _169 = _4303;
                                    }
                                    float _170 = _167;
                                    if (_4249)
                                    {
                                        _170 = exp2(_169);
                                    }
                                    _162 = _170;
                                }
                                float _4315 = _4196 * _4196;
                                bool _4318 = _162 > 0.0;
                                float _4321 = _4166 * _4233;
                                float _4325 = _4315 * _4315;
                                float _4329 = _4185 * _4233;
                                float _4333 = _1500 * _4321;
                                float _4337 = _4211 * _4233;
                                float _4341 = _4315 * _4325;
                                float _4355 = _1500 * (-_4148);
                                float _4362 = _4148 * (-_4321);
                                float _4371 = _4341 * fma(_4196, -6.0, 7.0);
                                float _4400 = spvNClamp(fma(_2456, _4337, fma(_2412, _4329, _4333)), 0.0, 1.0);
                                float _4408 = fma(_2456, -_4170, fma(_2412, -_4152, _4355));
                                float _4419 = spvNClamp(fma(-_4170, _4337, fma(-_4152, _4329, _4362)), 0.0, 1.0);
                                float _171 = _4321;
                                if (!_4318)
                                {
                                    _171 = 0.0;
                                }
                                float _172 = _171;
                                if (_4318)
                                {
                                    float _4435 = uintBitsToFloat(_3689.w) * _4144;
                                    float _4444 = _4435 * _4435;
                                    float _4447 = 1.0 / fma(uintBitsToFloat(_3803.z), _4138, fma(uintBitsToFloat(_3803.y), _4144, uintBitsToFloat(_3803.x)));
                                    float _4457 = spvNClamp(fma(-_4444, _4444, 1.0), 0.0, 1.0);
                                    float _4461 = _4457 * _4457;
                                    float _4465 = _4461 * _4447;
                                    float _4469 = _4465 * _162;
                                    _172 = _4469;
                                }
                                float _4474 = (((uintBitsToFloat(_3639) != 0.0) || isnan(uintBitsToFloat(_3639))) ? _4371 : 1.0) * _172;
                                float _4477 = 0.0 + _4408;
                                float _4480 = spvNClamp(_4477, 0.0, 1.0);
                                _137 = 1;
                                _138 = _4419;
                                _139 = _4480;
                                _140 = _3205;
                                _141 = _4400;
                                _142 = _4408;
                                _143 = _4474;
                                _144 = _4474;
                                _145 = _3694;
                                _146 = _3695;
                                _147 = _3696;
                                _148 = 1.0;
                                _149 = _3694;
                                _150 = _3695;
                                _151 = _3696;
                                _152 = floatBitsToInt(_127);
                                _153 = _4474;
                                _154 = _4419;
                                _155 = _4400;
                                _156 = _4480;
                                _157 = _3205;
                                _158 = _4474;
                                _159 = _4408;
                                _160 = 1.0;
                            }
                            else
                            {
                                if (!(_3563 != 2u))
                                {
                                    float _4493 = _1278 + (-uintBitsToFloat(_3746.y));
                                    float _4500 = _2675 + (-uintBitsToFloat(_3746.x));
                                    float _4507 = _2683 + (-uintBitsToFloat(_3746.z));
                                    float _4512 = _3156 * 2.0;
                                    float _4516 = _4493 * _4493;
                                    float _4521 = fma(_2412, _4512, _2920);
                                    float _4531 = fma(_1500, _4512, _2937);
                                    float _4536 = fma(_2456, _4512, _2911);
                                    float _4541 = fma(_4507, _4507, fma(_4500, _4500, _4516));
                                    float _4544 = inversesqrt(_4541);
                                    float _4547 = sqrt(_4541);
                                    float _4551 = _4500 * _4544;
                                    float _4555 = _4493 * _4544;
                                    float _4559 = _4507 * _4544;
                                    float _4563 = _4547 * _4551;
                                    float _4567 = _4547 * _4555;
                                    float _4571 = _4547 * _4559;
                                    float _4575 = uintBitsToFloat(_3689.w) * _4547;
                                    float _4579 = _4563 * _4521;
                                    float _4583 = _4575 * _4575;
                                    float _4604 = spvNClamp(fma(-_4583, _4583, 1.0), 0.0, 1.0);
                                    float _4612 = fma(-_4571, _4536, fma(-_4567, _4531, -_4579));
                                    float _4616 = _4604 * _4604;
                                    float _4621 = fma(_4531, _4612, _4567);
                                    float _4626 = fma(_4521, _4612, _4563);
                                    float _4631 = fma(_4536, _4612, _4571);
                                    float _4635 = _4621 * _4621;
                                    float _4652 = uintBitsToFloat(_3746.w) * sqrt(fma(_4631, _4631, fma(_4626, _4626, _4635)));
                                    float _4655 = 1.0 / _4652;
                                    float _4658 = 0.0 + _4655;
                                    float _4661 = spvNClamp(_4658, 0.0, 1.0);
                                    float _4668 = _1500 * (-_4555);
                                    float _4676 = fma(_4621, _4661, -_4567);
                                    float _4684 = fma(_4626, _4661, -_4563);
                                    float _4692 = fma(_4631, _4661, -_4571);
                                    float _4696 = uintBitsToFloat(_3746.w) * _4547;
                                    float _4700 = _4676 * _4676;
                                    float _4711 = 1.0 / _4696;
                                    float _4719 = spvNMax(_4696, 1.0);
                                    float _4727 = fma(_2456, -_4559, fma(_2412, -_4551, _4668));
                                    float _4736 = _4719 * _4719;
                                    float _4739 = inversesqrt(fma(_4692, _4692, fma(_4684, _4684, _4700)));
                                    float _4751 = 1.0 / _4736;
                                    float _4755 = _4676 * _4739;
                                    float _4759 = _4684 * _4739;
                                    float _4763 = _4692 * _4739;
                                    float _4766 = 1.0 / spvNClamp(fma(_4711, 0.3333333432674407958984375, _3209), 0.0, 1.0);
                                    float _4773 = (-_2937) + _4755;
                                    float _4780 = (-_2920) + _4759;
                                    float _4787 = (-_2911) + _4763;
                                    float _4791 = _4773 * _4773;
                                    float _4795 = _4616 * _4751;
                                    float _4799 = _1500 * _4755;
                                    float _4822 = spvNClamp(fma(_2456, _4763, fma(_2412, _4759, _4799)), 0.0, 1.0);
                                    float _4826 = _3209 * _4766;
                                    float _4829 = inversesqrt(fma(_4787, _4787, fma(_4780, _4780, _4791)));
                                    float _4833 = _4826 * _4826;
                                    float _4837 = _4833 * _4795;
                                    float _4841 = _4773 * _4829;
                                    float _4845 = _4780 * _4829;
                                    float _4849 = _4787 * _4829;
                                    float _4853 = _4755 * _4841;
                                    float _4857 = _1500 * _4841;
                                    float _4875 = spvNClamp(fma(_4763, _4849, fma(_4759, _4845, _4853)), 0.0, 1.0);
                                    float _4883 = spvNClamp(fma(_2456, _4849, fma(_2412, _4845, _4857)), 0.0, 1.0);
                                    _137 = 1;
                                    _138 = _4875;
                                    _139 = _4822;
                                    _140 = _3205;
                                    _141 = _4883;
                                    _142 = _4727;
                                    _143 = _4795;
                                    _144 = _4837;
                                    _145 = _3694;
                                    _146 = _3695;
                                    _147 = _3696;
                                    _148 = 1.0;
                                    _149 = _3694;
                                    _150 = _3695;
                                    _151 = _3696;
                                    _152 = floatBitsToInt(_127);
                                    _153 = _4837;
                                    _154 = _4875;
                                    _155 = _4883;
                                    _156 = _4822;
                                    _157 = _3205;
                                    _158 = _4795;
                                    _159 = _4727;
                                    _160 = 1.0;
                                }
                                else
                                {
                                    uint _4895 = uint(int(min(uint(floatBitsToInt(uintBitsToFloat(_3563)) + (-100)), 4u)) << 2) >> 2u;
                                    uint _4899 = _26(_42._m6[9u])._m0[_4895 >> 2u][_4895 & 3u];
                                    if (!(_4899 == 11936u))
                                    {
                                        _174 = _4899 == 15088u;
                                        if (!_174)
                                        {
                                            _175 = _4899 == 13536u;
                                            if (!_175)
                                            {
                                                uint _4924 = _35(_42._m0)._m0[100u].x;
                                                float _4925 = uintBitsToFloat(_4924);
                                                int _176 = floatBitsToInt(_3195);
                                                int _177 = floatBitsToInt(_3186);
                                                int _178 = floatBitsToInt(_3177);
                                                int _179 = floatBitsToInt(_2911);
                                                if (_4924 != 0u)
                                                {
                                                    int _4934 = floatBitsToInt(_4925) & 255;
                                                    int _180 = floatBitsToInt(_3195);
                                                    if (uint(_4934) != 0u)
                                                    {
                                                        int _4949 = (123 - _4934) << 23;
                                                        float _4956 = spvNClamp(_3195, 0.0, 1.0) * uintBitsToFloat(uint((_4934 + 131) << 23));
                                                        float _4959 = floor(_4956);
                                                        if (uint(_4934) > 10u)
                                                        {
                                                            float _4969 = _4959 * 0.0625;
                                                            float _4972 = floor(_4969);
                                                            float _4979 = _4969 + (-_4972);
                                                            float _4984 = _4959 * uintBitsToFloat(uint(_4949));
                                                            float _4991 = _4979 + (-_4984);
                                                            float _4996 = _4991 + (-0.5);
                                                            float _5003 = _4972 + ceil(_4996);
                                                            _181 = _5003;
                                                        }
                                                        else
                                                        {
                                                            float _5006 = _4959 * 0.0625;
                                                            float _5009 = _5006 + (-0.5);
                                                            float _5014 = _4959 * uintBitsToFloat(uint(_4949));
                                                            float _5021 = _5009 + (-_5014);
                                                            _181 = ceil(_5021);
                                                        }
                                                        float _5034 = _181 / float(uint((1 << _4934) - 1));
                                                        _180 = floatBitsToInt(_5034);
                                                    }
                                                    int _5039 = floatBitsToInt(_4925) & 255;
                                                    int _182 = floatBitsToInt(_3186);
                                                    if (uint(_5039) != 0u)
                                                    {
                                                        int _5048 = (123 - _5039) << 23;
                                                        float _5055 = spvNClamp(_3186, 0.0, 1.0) * uintBitsToFloat(uint((_5039 + 131) << 23));
                                                        float _5058 = floor(_5055);
                                                        if (uint(_5039) > 10u)
                                                        {
                                                            float _5066 = _5058 * 0.0625;
                                                            float _5069 = floor(_5066);
                                                            float _5076 = _5066 + (-_5069);
                                                            float _5081 = _5058 * uintBitsToFloat(uint(_5048));
                                                            float _5088 = _5076 + (-_5081);
                                                            float _5091 = _5088 + (-0.5);
                                                            float _5098 = _5069 + ceil(_5091);
                                                            _183 = _5098;
                                                        }
                                                        else
                                                        {
                                                            float _5101 = _5058 * 0.0625;
                                                            float _5104 = _5101 + (-0.5);
                                                            float _5109 = _5058 * uintBitsToFloat(uint(_5048));
                                                            float _5116 = _5104 + (-_5109);
                                                            _183 = ceil(_5116);
                                                        }
                                                        float _5129 = _183 / float(uint((1 << _5039) - 1));
                                                        _182 = floatBitsToInt(_5129);
                                                    }
                                                    int _5134 = floatBitsToInt(_4925) & 255;
                                                    int _184 = floatBitsToInt(_3177);
                                                    if (uint(_5134) != 0u)
                                                    {
                                                        int _5143 = (123 - _5134) << 23;
                                                        float _5150 = spvNClamp(_3177, 0.0, 1.0) * uintBitsToFloat(uint((_5134 + 131) << 23));
                                                        float _5153 = floor(_5150);
                                                        if (uint(_5134) > 10u)
                                                        {
                                                            float _5161 = _5153 * 0.0625;
                                                            float _5164 = floor(_5161);
                                                            float _5171 = _5161 + (-_5164);
                                                            float _5176 = _5153 * uintBitsToFloat(uint(_5143));
                                                            float _5183 = _5171 + (-_5176);
                                                            float _5186 = _5183 + (-0.5);
                                                            float _5193 = _5164 + ceil(_5186);
                                                            _185 = _5193;
                                                        }
                                                        else
                                                        {
                                                            float _5196 = _5153 * 0.0625;
                                                            float _5199 = _5196 + (-0.5);
                                                            float _5204 = _5153 * uintBitsToFloat(uint(_5143));
                                                            float _5211 = _5199 + (-_5204);
                                                            _185 = ceil(_5211);
                                                        }
                                                        float _5224 = _185 / float(uint((1 << _5134) - 1));
                                                        _184 = floatBitsToInt(_5224);
                                                    }
                                                    int _5230 = int(_4924 >> 8u) & 255;
                                                    int _186 = floatBitsToInt(_2911);
                                                    if (uint(_5230) != 0u)
                                                    {
                                                        if (uint(_5230) == 2u)
                                                        {
                                                            float _5247 = spvNClamp(_2911, 0.0, 1.0) * 16384.0;
                                                            float _5250 = floor(_5247);
                                                            float _5253 = _5250 * 0.0625;
                                                            float _5256 = _5253 + (-0.5);
                                                            float _5261 = _5250 * 6.103515625e-05;
                                                            float _5268 = _5256 + (-_5261);
                                                            float _5271 = ceil(_5268);
                                                            float _5279 = 0.0 + ((_5271 < 192.0) ? 0.0 : 1.0);
                                                            float _5288 = _5279 + ((_5271 < 512.0) ? 0.0 : 1.0);
                                                            float _5297 = _5288 + ((_5271 < 832.0) ? 0.0 : 1.0);
                                                            float _5302 = _5297 / 3.0;
                                                            _186 = floatBitsToInt(_5302);
                                                        }
                                                        else
                                                        {
                                                            int _5308 = (123 - _5230) << 23;
                                                            float _5315 = spvNClamp(_2911, 0.0, 1.0) * uintBitsToFloat(uint((_5230 + 131) << 23));
                                                            float _5318 = floor(_5315);
                                                            if (uint(_5230) > 10u)
                                                            {
                                                                float _5326 = _5318 * 0.0625;
                                                                float _5329 = floor(_5326);
                                                                float _5336 = _5326 + (-_5329);
                                                                float _5341 = _5318 * uintBitsToFloat(uint(_5308));
                                                                float _5348 = _5336 + (-_5341);
                                                                float _5351 = _5348 + (-0.5);
                                                                float _5358 = _5329 + ceil(_5351);
                                                                _187 = _5358;
                                                            }
                                                            else
                                                            {
                                                                float _5361 = _5318 * 0.0625;
                                                                float _5364 = _5361 + (-0.5);
                                                                float _5369 = _5318 * uintBitsToFloat(uint(_5308));
                                                                float _5376 = _5364 + (-_5369);
                                                                _187 = ceil(_5376);
                                                            }
                                                            float _5389 = _187 / float(uint((1 << _5230) - 1));
                                                            _186 = floatBitsToInt(_5389);
                                                        }
                                                    }
                                                    _176 = _180;
                                                    _177 = _182;
                                                    _178 = _184;
                                                    _179 = _186;
                                                }
                                                _88.x = uintBitsToFloat(uint(_176));
                                                _88.y = uintBitsToFloat(uint(_177));
                                                _88.z = uintBitsToFloat(uint(_178));
                                                _88.w = uintBitsToFloat(uint(_179));
                                                return;
                                            }
                                        }
                                    }
                                    if (!_174)
                                    {
                                        if (!_175)
                                        {
                                            float _5422 = _1278 + (-uintBitsToFloat(_3746.y));
                                            float _5429 = _2675 + (-uintBitsToFloat(_3746.x));
                                            float _5436 = _2683 + (-uintBitsToFloat(_3746.z));
                                            float _5439 = _3156 * 2.0;
                                            float _5443 = _5422 * _5422;
                                            float _5448 = fma(_2412, _5439, _2920);
                                            float _5458 = fma(_1500, _5439, _2937);
                                            float _5463 = fma(_2456, _5439, _2911);
                                            float _5468 = fma(_5436, _5436, fma(_5429, _5429, _5443));
                                            float _5471 = inversesqrt(_5468);
                                            float _5474 = sqrt(_5468);
                                            float _5478 = _5429 * _5471;
                                            float _5482 = _5422 * _5471;
                                            float _5486 = _5436 * _5471;
                                            float _5490 = _5474 * _5478;
                                            float _5494 = _5474 * _5482;
                                            float _5498 = _5474 * _5486;
                                            float _5505 = (-uintBitsToFloat(_3639)) + _5474;
                                            float _5509 = _5490 * _5448;
                                            float _5525 = spvNMax(_5505, 0.001000000047497451305389404296875);
                                            float _5533 = fma(-_5498, _5463, fma(-_5494, _5458, -_5509));
                                            float _5542 = fma(_5458, _5533, _5494);
                                            float _5547 = fma(_5448, _5533, _5490);
                                            float _5552 = fma(_5463, _5533, _5498);
                                            float _5556 = _5542 * _5542;
                                            float _5559 = 1.0 / fma(_5525, _5525, 1.0);
                                            float _5576 = uintBitsToFloat(_3746.w) * sqrt(fma(_5552, _5552, fma(_5547, _5547, _5556)));
                                            float _5579 = 1.0 / _5576;
                                            float _5582 = 0.0 + _5579;
                                            float _5585 = spvNClamp(_5582, 0.0, 1.0);
                                            float _5592 = _1500 * (-_5482);
                                            float _5600 = fma(_5542, _5585, -_5494);
                                            float _5608 = fma(_5547, _5585, -_5490);
                                            float _5616 = fma(_5552, _5585, -_5498);
                                            float _5620 = uintBitsToFloat(_3746.w) * _5474;
                                            float _5624 = _5600 * _5600;
                                            float _5628 = uintBitsToFloat(_3689.w) * _5474;
                                            float _5639 = 1.0 / _5620;
                                            float _5648 = _5628 * _5628;
                                            float _5656 = fma(_2456, -_5486, fma(_2412, -_5478, _5592));
                                            float _5671 = spvNClamp(fma(-_5648, _5648, 1.0), 0.0, 1.0);
                                            float _5675 = _5671 * _5671;
                                            float _5678 = inversesqrt(fma(_5616, _5616, fma(_5608, _5608, _5624)));
                                            float _5688 = 1.0 / spvNClamp(fma(_5639, 0.3333333432674407958984375, _3209), 0.0, 1.0);
                                            float _5702 = _5600 * _5678;
                                            float _5706 = _5608 * _5678;
                                            float _5710 = _5616 * _5678;
                                            float _5717 = (-_2937) + _5702;
                                            float _5724 = (-_2920) + _5706;
                                            float _5731 = (-_2911) + _5710;
                                            float _5735 = _1500 * _5702;
                                            float _5739 = _5717 * _5717;
                                            float _5750 = _3209 * _5688;
                                            float _5764 = fma(spvNClamp(fma(_2748, 2.1276595592498779296875, -0.063829787075519561767578125), 0.0, 1.0), 0.670000016689300537109375, 0.02999999932944774627685546875) * _5559;
                                            float _5768 = _5750 * _5750;
                                            float _5772 = _5675 * _5559;
                                            float _5781 = _5768 * _5764;
                                            float _5789 = spvNClamp(fma(_2456, _5710, fma(_2412, _5706, _5735)), 0.0, 1.0);
                                            float _5792 = inversesqrt(fma(_5731, _5731, fma(_5724, _5724, _5739)));
                                            float _5796 = _5675 * _5781;
                                            float _5800 = _5717 * _5792;
                                            float _5804 = _5724 * _5792;
                                            float _5808 = _5731 * _5792;
                                            float _5812 = _5702 * _5800;
                                            float _5816 = _1500 * _5800;
                                            float _5834 = spvNClamp(fma(_5710, _5808, fma(_5706, _5804, _5812)), 0.0, 1.0);
                                            float _5842 = spvNClamp(fma(_2456, _5808, fma(_2412, _5804, _5816)), 0.0, 1.0);
                                            _137 = 1;
                                            _138 = _5834;
                                            _139 = _5789;
                                            _140 = _3205;
                                            _141 = _5842;
                                            _142 = _5656;
                                            _143 = _5772;
                                            _144 = _5796;
                                            _145 = _3694;
                                            _146 = _3695;
                                            _147 = _3696;
                                            _148 = 1.0;
                                            _149 = _3694;
                                            _150 = _3695;
                                            _151 = _3696;
                                            _152 = floatBitsToInt(_127);
                                            _153 = _5796;
                                            _154 = _5834;
                                            _155 = _5842;
                                            _156 = _5789;
                                            _157 = _3205;
                                            _158 = _5772;
                                            _159 = _5656;
                                            _160 = 1.0;
                                        }
                                    }
                                    if ((false || _175) || _174)
                                    {
                                        if (!_174)
                                        {
                                            _175 = false;
                                            float _5861 = (-0.0) + unpackHalf2x16(_3689.z).y;
                                            float _5867 = (-0.0) + unpackHalf2x16(_3689.x).y;
                                            float _5873 = (-0.0) + unpackHalf2x16(_3689.z).x;
                                            float _5877 = _1278 * _5861;
                                            float _5883 = (-0.0) + unpackHalf2x16(_3746.x).y;
                                            float _5887 = _1278 * _5867;
                                            float _5893 = (-0.0) + unpackHalf2x16(_3689.x).x;
                                            float _5904 = (-0.0) + unpackHalf2x16(_3689.w).x;
                                            float _5908 = _1278 * _5883;
                                            float _5914 = (-0.0) + unpackHalf2x16(_3746.x).x;
                                            float _5925 = (-0.0) + unpackHalf2x16(_3689.y).x;
                                            float _5936 = (-0.0) + unpackHalf2x16(_3689.w).y;
                                            float _5947 = (-0.0) + unpackHalf2x16(_3746.y).x;
                                            float _5958 = (-0.0) + unpackHalf2x16(_3689.y).y;
                                            float _5962 = _5936 + fma(_2683, _5904, fma(_2675, _5873, _5877));
                                            float _5968 = (-0.0) + unpackHalf2x16(_3746.y).y;
                                            float _5977 = _5958 + fma(_2683, _5925, fma(_2675, _5893, _5887));
                                            float _5983 = abs(_5962) * 2.0;
                                            _188 = _5983;
                                            float _5987 = _5968 + fma(_2683, _5947, fma(_2675, _5914, _5908));
                                            float _5993 = abs(_5977) * 2.0;
                                            _189 = _5993;
                                            float _5999 = abs(_5987) * 2.0;
                                            _190 = _5999;
                                            _191 = ((_189 <= 1.0) && (!((_188 > 1.0) || isnan(_188)))) && (_190 <= 1.0);
                                        }
                                        if ((!_191) && (!_174))
                                        {
                                            _137 = 0;
                                            _138 = 0.0;
                                            _139 = 0.0;
                                            _140 = 0.0;
                                            _141 = 0.0;
                                            _142 = 0.0;
                                            _143 = 0.0;
                                            _144 = 0.0;
                                            _145 = 0.0;
                                            _146 = 0.0;
                                            _147 = 0.0;
                                            _148 = 0.0;
                                            _149 = 0.0;
                                            _150 = 0.0;
                                            _151 = 0.0;
                                            _152 = floatBitsToInt(_127);
                                            _153 = 0.0;
                                            _154 = 0.0;
                                            _155 = 0.0;
                                            _156 = 0.0;
                                            _157 = 0.0;
                                            _158 = 0.0;
                                            _159 = 0.0;
                                            _160 = 0.0;
                                        }
                                        else
                                        {
                                            if (!_174)
                                            {
                                                float _6041 = float(floatBitsToInt(uintBitsToFloat(_3746.z)) & 255);
                                                float _6053 = float(int(_3746.z >> 8u) & 255);
                                                float _6073 = (-_6053) + float(int(_3746.w >> 8u) & 255);
                                                float _6078 = float(int(_3746.z >> 16u) & 255);
                                                float _6085 = (-_6041) + float(floatBitsToInt(_3754) & 255);
                                                float _6093 = _6073 * 0.0039215688593685626983642578125;
                                                float _6096 = _6085 * 0.0039215688593685626983642578125;
                                                float _6108 = (-_6078) + float(int(_3746.w >> 16u) & 255);
                                                float _6111 = 1.0 / _6093;
                                                float _6114 = _6108 * 0.0039215688593685626983642578125;
                                                float _6117 = 1.0 / _6096;
                                                float _6120 = 1.0 / _6114;
                                                float _6124 = fma(_6053, -0.0039215688593685626983642578125, _188) * _6111;
                                                float _6127 = spvNClamp(_6124, 0.0, 1.0);
                                                float _6131 = _6127 * _6127;
                                                float _6135 = fma(_6041, -0.0039215688593685626983642578125, _189) * _6117;
                                                float _6138 = spvNClamp(_6135, 0.0, 1.0);
                                                float _6149 = (-uintBitsToFloat(_3803.x)) + 1.0;
                                                float _6153 = fma(_6078, -0.0039215688593685626983642578125, _190) * _6120;
                                                float _6156 = spvNClamp(_6153, 0.0, 1.0);
                                                float _6167 = 0.0 + sqrt(fma(_6156, _6156, fma(_6138, _6138, _6131)));
                                                _137 = 0;
                                                _138 = 0.0;
                                                _139 = 0.0;
                                                _140 = 0.0;
                                                _141 = 0.0;
                                                _142 = 0.0;
                                                _143 = 0.0;
                                                _144 = 0.0;
                                                _145 = 0.0;
                                                _146 = 0.0;
                                                _147 = 0.0;
                                                _148 = 0.0;
                                                _149 = 0.0;
                                                _150 = 0.0;
                                                _151 = 0.0;
                                                _152 = floatBitsToInt(fma(spvNClamp(_6167, 0.0, 1.0), _6149, uintBitsToFloat(_3803.x)));
                                                _153 = 0.0;
                                                _154 = 0.0;
                                                _155 = 0.0;
                                                _156 = 0.0;
                                                _157 = 0.0;
                                                _158 = 0.0;
                                                _159 = 0.0;
                                                _160 = 0.0;
                                            }
                                            if (false || _174)
                                            {
                                                _174 = false;
                                                if (_3563 != 103u)
                                                {
                                                    _137 = 0;
                                                    _138 = _119;
                                                    _139 = _117;
                                                    _140 = _116;
                                                    _141 = _118;
                                                    _142 = _114;
                                                    _143 = _115;
                                                    _144 = _120;
                                                    _145 = _108;
                                                    _146 = _109;
                                                    _147 = _110;
                                                    _148 = _113;
                                                    _149 = _108;
                                                    _150 = _109;
                                                    _151 = _110;
                                                    _152 = floatBitsToInt(_127);
                                                    _153 = _120;
                                                    _154 = _119;
                                                    _155 = _118;
                                                    _156 = _117;
                                                    _157 = _116;
                                                    _158 = _115;
                                                    _159 = _114;
                                                    _160 = _113;
                                                }
                                                else
                                                {
                                                    float _6193 = _1278 + (-uintBitsToFloat(_3746.y));
                                                    float _6200 = _2675 + (-uintBitsToFloat(_3746.x));
                                                    float _6207 = _2683 + (-uintBitsToFloat(_3746.z));
                                                    float _6210 = 1.0 / uintBitsToFloat(_3803.w);
                                                    float _6214 = _6193 * _6193;
                                                    float _6228 = uintBitsToFloat(_3803.y) * _6193;
                                                    float _6236 = inversesqrt(fma(_6207, _6207, fma(_6200, _6200, _6214)));
                                                    float _6245 = fma(uintBitsToFloat(_3803.z), _6207, fma(uintBitsToFloat(_3803.x), _6200, _6228)) * _6210;
                                                    float _6248 = spvNClamp(_6245, 0.0, 1.0);
                                                    float _6270 = (-_2675) + fma(uintBitsToFloat(_3803.x), _6248, uintBitsToFloat(_3746.x));
                                                    float _6274 = _6193 * _6236;
                                                    float _6278 = _6200 * _6236;
                                                    float _6282 = _6207 * _6236;
                                                    float _6289 = (-_1278) + fma(uintBitsToFloat(_3803.y), _6248, uintBitsToFloat(_3746.y));
                                                    float _6299 = (-_2937) + (-_6274);
                                                    float _6309 = (-_2920) + (-_6278);
                                                    float _6316 = (-_2683) + fma(uintBitsToFloat(_3803.z), _6248, uintBitsToFloat(_3746.z));
                                                    float _6326 = (-_2911) + (-_6282);
                                                    float _6330 = _6299 * _6299;
                                                    float _6337 = _1500 * (-_6274);
                                                    float _6346 = _6289 * _6289;
                                                    float _6375 = spvNClamp(fma(_2456, -_6282, fma(_2412, -_6278, _6337)), 0.0, 1.0);
                                                    float _6378 = inversesqrt(fma(_6326, _6326, fma(_6309, _6309, _6330)));
                                                    float _6388 = spvNMax(fma(_6316, _6316, fma(_6270, _6270, _6346)), 9.9999997473787516355514526367188e-05);
                                                    float _6395 = _6299 * _6378;
                                                    float _6399 = _6309 * _6378;
                                                    float _6402 = inversesqrt(_6388);
                                                    float _6406 = _6326 * _6378;
                                                    float _6413 = _6274 * (-_6395);
                                                    float _6425 = uintBitsToFloat(_3689.w) * sqrt(_6388);
                                                    float _6429 = _1500 * _6395;
                                                    float _6440 = spvNClamp(fma(-_6282, _6406, fma(-_6278, _6399, _6413)), 0.0, 1.0);
                                                    float _6444 = _6425 * _6425;
                                                    float _6453 = _6289 * _6402;
                                                    float _6457 = _6270 * _6402;
                                                    float _6467 = spvNClamp(fma(-_6444, _6444, 1.0), 0.0, 1.0);
                                                    float _6471 = _6316 * _6402;
                                                    float _6475 = _1500 * _6453;
                                                    float _6479 = _6402 * _6402;
                                                    float _6483 = _6467 * _6467;
                                                    float _6491 = spvNClamp(fma(_2456, _6406, fma(_2412, _6399, _6429)), 0.0, 1.0);
                                                    float _6500 = _6479 * _6483;
                                                    float _6505 = fma(_2456, _6471, fma(_2412, _6457, _6475));
                                                    _137 = 1;
                                                    _138 = _6440;
                                                    _139 = _6375;
                                                    _140 = _3205;
                                                    _141 = _6491;
                                                    _142 = _6505;
                                                    _143 = _6500;
                                                    _144 = 0.0;
                                                    _145 = _3694;
                                                    _146 = _3695;
                                                    _147 = _3696;
                                                    _148 = 1.0;
                                                    _149 = _3694;
                                                    _150 = _3695;
                                                    _151 = _3696;
                                                    _152 = floatBitsToInt(_127);
                                                    _153 = 0.0;
                                                    _154 = _6440;
                                                    _155 = _6491;
                                                    _156 = _6375;
                                                    _157 = _3205;
                                                    _158 = _6500;
                                                    _159 = _6505;
                                                    _160 = 1.0;
                                                }
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
                _192 = _152;
                float _193 = _123;
                float _194 = _122;
                float _195 = _121;
                float _196 = _126;
                float _197 = _125;
                float _198 = _124;
                if (uint(_137 & 1) != 0u)
                {
                    float _6538 = fma(_2748, 0.5, 0.5);
                    float _6548 = _6538 * 0.5;
                    float _6552 = _6548 * _6538;
                    _29 _6556 = _32(_42._m6[12u])._m0[5u];
                    float _6560 = 1.0 + uintBitsToFloat(_6556._m0[2].w);
                    float _6564 = fma(_138, -5.554729938507080078125, -6.9831600189208984375) * _138;
                    float _6570 = (-_6552) + 1.0;
                    float _6584 = _3209 * _3209;
                    float _6595 = 1.0 / fma(_6570, _139, _6552);
                    float _6602 = 1.0 / fma(_6570, _140, _6552);
                    _29 _6610 = _32(_42._m6[12u])._m0[5u];
                    float _6615 = _142 + uintBitsToFloat(_6610._m0[2].w);
                    float _6618 = spvNClamp(_6615, 0.0, 1.0);
                    float _6621 = 1.0 / spvNMax(fma(fma(_6584, _141, -_141), _141, 1.0), 9.9999999747524270787835121154785e-07);
                    float _6624 = _6595 * 0.25;
                    float _6628 = _6624 * _6602;
                    float _6634 = (-_6618) + 1.0;
                    _29 _6637 = _32(_42._m6[12u])._m0[5u];
                    float _6650 = _3209 * _6621;
                    float _6654 = _6618 * fma(_6634, uintBitsToFloat(_6637._m0[3].x), _6618);
                    float _6661 = _6650 * _6650;
                    float _6669 = _6661 * 0.3183098733425140380859375;
                    float _6672 = 1.0 / _6560;
                    float _6676 = _6669 * spvNMax(0.0, _6628);
                    float _6680 = _6676 * _139;
                    float _6691 = spvNMin(_6654, 1.0) * _6672;
                    float _6695 = fma(exp2(_6564), 0.959999978542327880859375, 0.039999999105930328369140625) * _6680;
                    float _6698 = 0.0 + _142;
                    float _6701 = spvNClamp(_6698, 0.0, 1.0);
                    float _6705 = _1987 + _6701;
                    float _6712 = _1973 + _6701;
                    float _6719 = _1991 + _6701;
                    float _6726 = _6691 * spvNClamp(_6705, 0.0, 1.0);
                    float _6730 = _6691 * spvNClamp(_6712, 0.0, 1.0);
                    float _6734 = _6691 * spvNClamp(_6719, 0.0, 1.0);
                    float _6736 = _3271 ? _3199 : 1.0;
                    float _6739 = _2808 * _6726;
                    float _6743 = _2818 * _6730;
                    float _6747 = _2823 * _6734;
                    float _6751 = _6736 * _143;
                    float _6755 = _6736 * _144;
                    float _6759 = _145 * _6751;
                    float _6763 = _146 * _6751;
                    float _6767 = _147 * _6751;
                    float _6771 = _6695 * _6755;
                    float _6775 = _6739 * _6759;
                    float _6778 = _148 * 0.3183098733425140380859375;
                    float _6782 = _6743 * _6763;
                    float _6786 = _6747 * _6767;
                    float _6790 = _148 * _6771;
                    _193 = fma(_6786, _6778, _123);
                    _194 = fma(_6782, _6778, _122);
                    _195 = fma(_6775, _6778, _121);
                    _196 = fma(_147, _6790, _126);
                    _197 = fma(_146, _6790, _125);
                    _198 = fma(_145, _6790, _124);
                }
                _199 = _193;
                _200 = _194;
                _201 = _195;
                _202 = _196;
                _203 = _197;
                _204 = _198;
                int _6828 = _107 + 1;
                _205 = _6828 >= _3229;
                if (_205)
                {
                    break;
                }
                _107 = _6828;
                _108 = _149;
                _109 = _150;
                _110 = _151;
                _111 = _146;
                _112 = _145;
                _113 = _160;
                _114 = _159;
                _115 = _158;
                _116 = _157;
                _117 = _156;
                _118 = _155;
                _119 = _154;
                _120 = _153;
                _121 = _201;
                _122 = _200;
                _123 = _199;
                _124 = _204;
                _125 = _203;
                _126 = _202;
                _127 = intBitsToFloat(_192);
                _128 = _148;
                _129 = _147;
                _130 = _144;
                _131 = _143;
                _132 = _142;
                _133 = _141;
                _134 = _140;
                _135 = _139;
                _136 = _138;
            } while (true);
        }
        _205 = false;
        _99 = intBitsToFloat(_192);
        _100 = _204;
        _101 = _203;
        _102 = _202;
        _103 = _201;
        _104 = _200;
        _105 = _199;
    }
    _29 _6870 = _32(_42._m6[13u])._m0[24u];
    float _6875 = _2748 * uintBitsToFloat(_6870._m0[1].x);
    float _6895 = 1.0 / spvNMax(abs(_3195), spvNMax(abs(_3177), abs(_3186)));
    float _6905 = 1.0 / spvNMax(abs(_2456), spvNMax(abs(_2412), abs(_1500)));
    float _6909 = _3177 * _6895;
    float _6913 = _3186 * _6895;
    float _6920 = _3195 * (-_6895);
    float _6924 = _2412 * _6905;
    float _6928 = _1500 * _6905;
    uint _6932 = _300 >> 20u;
    uint _6933 = uint(int(_300) & 1048575);
    vec4 _6956 = textureLod(nonuniformEXT(samplerCube(_70[(_6933 <= 1048575u) ? _6933 : 1048575u], _60[(_6932 <= 4095u) ? _6932 : 4095u])), vec3(isnan(_6909) ? 0.0 : _6909, isnan(_6913) ? 0.0 : _6913, isnan(_6920) ? 0.0 : _6920), _6875);
    float _6966 = _2456 * (-_6905);
    uint _6970 = _300 >> 20u;
    _29 _6972 = _32(_42._m6[13u])._m0[24u];
    uint _6975 = uint(int(_300) & 1048575);
    vec4 _6997 = textureLod(nonuniformEXT(samplerCube(_70[(_6975 <= 1048575u) ? _6975 : 1048575u], _60[(_6970 <= 4095u) ? _6970 : 4095u])), vec3(isnan(_6924) ? 0.0 : _6924, isnan(_6928) ? 0.0 : _6928, isnan(_6966) ? 0.0 : _6966), uintBitsToFloat(_6972._m0[1].x));
    float _7006 = (-_2748) + 1.0;
    float _7013 = _7006 * _7006;
    float _7030 = _86.x * gl_FragCoord.w;
    float _7034 = _7013 * _7013;
    float _7044 = _3199 * _99;
    float _7075 = _7034 * fma(_7034, 1.894999980926513671875, -0.16879999637603759765625);
    _29 _7085 = _32(_42._m6[13u])._m0[17u];
    float _7090 = _7044 * uintBitsToFloat(_7085._m0[0].x);
    float _7094 = _1162 * _3112;
    float _7113 = 0.0 + spvNMin(_7075, fma(_3205, fma(_3205, fma(_3205, -5.068999767303466796875, 8.40400028228759765625), -4.853000164031982421875), 0.990299999713897705078125));
    float _7116 = spvNClamp(_7113, 0.0, 1.0);
    float _7131 = (-_7116) + spvNClamp(fma(_3205, fma(_3205, 0.19390000402927398681640625, fma(_7034, 1.4040000438690185546875, -0.522800028324127197265625)), fma(_7034, fma(_7034, fma(_7034, 2.6610000133514404296875, -3.6029999256134033203125), 1.69900000095367431640625), 0.604499995708465576171875)), 0.0, 1.0);
    float _7134 = 1.0 / gl_FragCoord.w;
    _29 _7142 = _32(_42._m6[13u])._m0[18u];
    _29 _7150 = _32(_42._m6[13u])._m0[18u];
    float _7155 = (-uintBitsToFloat(_7142._m0[2].x)) + uintBitsToFloat(_7150._m0[1].x);
    _29 _7159 = _32(_42._m6[13u])._m0[18u];
    _29 _7167 = _32(_42._m6[13u])._m0[18u];
    float _7172 = (-uintBitsToFloat(_7159._m0[2].y)) + uintBitsToFloat(_7167._m0[1].y);
    _29 _7176 = _32(_42._m6[13u])._m0[18u];
    _29 _7184 = _32(_42._m6[13u])._m0[18u];
    float _7189 = (-uintBitsToFloat(_7176._m0[2].z)) + uintBitsToFloat(_7184._m0[1].z);
    _29 _7192 = _32(_42._m6[13u])._m0[18u];
    _29 _7201 = _32(_42._m6[13u])._m0[18u];
    _29 _7210 = _32(_42._m6[13u])._m0[18u];
    float _7235 = _7134 * _7030;
    float _7239 = _2823 * fma(_1575, _7090, fma(_1509, _7189, uintBitsToFloat(_7210._m0[2].z)));
    float _7243 = _7235 * _7094;
    _29 _7259 = _32(_42._m6[10u])._m0[16u];
    float _7264 = log2(abs(_6956.w)) * uintBitsToFloat(_7259._m0[0].y);
    _29 _7270 = _32(_42._m6[10u])._m0[16u];
    float _7275 = log2(abs(_6997.w)) * uintBitsToFloat(_7270._m0[0].y);
    _29 _7282 = _32(_42._m6[10u])._m0[16u];
    float _7287 = exp2(_7264) * uintBitsToFloat(_7282._m0[0].x);
    float _7291 = fma(_7131, 0.039999999105930328369140625, _7116) * _7287;
    float _7295 = _7243 * _7291;
    float _7299 = _6956.z * _7291;
    _29 _7302 = _32(_42._m6[10u])._m0[16u];
    float _7307 = exp2(_7275) * uintBitsToFloat(_7302._m0[0].x);
    float _7311 = _2808 * fma(_1570, _7090, fma(_1509, _7155, uintBitsToFloat(_7192._m0[2].x)));
    float _7315 = _6956.x * _7295;
    _29 _7318 = _32(_42._m6[13u])._m0[17u];
    float _7325 = (-uintBitsToFloat(_7318._m0[0].x)) + 1.0;
    float _7329 = _6997.x * _7307;
    float _7333 = _6997.y * _7307;
    float _7337 = _6997.z * _7307;
    _29 _7340 = _32(_42._m6[14u])._m0[0u];
    float _7345 = _7325 * uintBitsToFloat(_7340._m0[2].x);
    float _7349 = _6956.y * _7295;
    float _7353 = _2818 * fma(_1580, _7090, fma(_1509, _7172, uintBitsToFloat(_7201._m0[2].y)));
    float _7357 = _2808 * _7329;
    float _7361 = _7243 * _7345;
    float _7365 = _7299 * _7243;
    float _7369 = _2823 * _7337;
    _29 _7372 = _32(_42._m6[14u])._m0[0u];
    float _7377 = _7349 * uintBitsToFloat(_7372._m0[2].y);
    float _7381 = _2818 * _7333;
    _29 _7384 = _32(_42._m6[14u])._m0[0u];
    float _7389 = _7315 * uintBitsToFloat(_7384._m0[2].y);
    _29 _7392 = _32(_42._m6[14u])._m0[0u];
    float _7397 = _7365 * uintBitsToFloat(_7392._m0[2].y);
    float _7402 = fma(_7357, _7361, _7311);
    float _7407 = fma(_7381, _7361, _7353);
    float _7412 = fma(_7369, _7361, _7239);
    float _206 = _7361;
    if (!_2215)
    {
        _206 = _7389;
    }
    float _207 = _7357;
    if (!_2215)
    {
        _207 = _7377;
    }
    float _208 = _7381;
    if (!_2215)
    {
        _208 = _7397;
    }
    float _209 = _7402;
    float _210 = _7407;
    float _211 = _7412;
    float _212 = _100;
    float _213 = _101;
    float _214 = _102;
    float _215 = _206;
    float _216 = _207;
    float _217 = _208;
    if (_2215)
    {
        _29 _7430 = _32(_42._m6[13u])._m0[18u];
        _29 _7435 = _32(_42._m6[13u])._m0[18u];
        float _7441 = fma(_2683, uintBitsToFloat(_7430._m0[3].w), uintBitsToFloat(_7435._m0[3].z));
        _29 _7444 = _32(_42._m6[13u])._m0[18u];
        _29 _7449 = _32(_42._m6[13u])._m0[18u];
        float _7455 = fma(_2675, uintBitsToFloat(_7444._m0[3].w), uintBitsToFloat(_7449._m0[3].x));
        _29 _7458 = _32(_42._m6[13u])._m0[18u];
        _29 _7463 = _32(_42._m6[13u])._m0[18u];
        float _7469 = fma(_1278, uintBitsToFloat(_7458._m0[3].w), uintBitsToFloat(_7463._m0[3].y));
        uint _7474 = _288 >> 20u;
        uint _7475 = uint(int(_288) & 1048575);
        float _7491 = isnan(_7455) ? 0.0 : _7455;
        float _7493 = isnan(_7469) ? 0.0 : _7469;
        float _7495 = isnan(_7441) ? 0.0 : _7441;
        vec3 _7496 = vec3(_7491, _7493, _7495);
        vec3 _7501 = texture(nonuniformEXT(sampler3D(_75[(_7475 <= 1048575u) ? _7475 : 1048575u], _60[(_7474 <= 4095u) ? _7474 : 4095u])), vec3(_7491, _7493, _7495)).xyz;
        int _7505 = _1693 << 5;
        float _7507 = _1659 + 9.9999997473787516355514526367188e-05;
        _29 _7515 = _32(_42._m6[13u])._m0[19u];
        float _7520 = (-_1278) + uintBitsToFloat(_7515._m0[3].x);
        uint _7526 = uint(_7505 + 740) >> 2u;
        uint _7530 = _26(_42._m6[13u])._m0[_7526 >> 2u][_7526 & 3u];
        _29 _7537 = _32(_42._m6[13u])._m0[14u];
        float _7542 = _1580 * uintBitsToFloat(_7537._m0[0].y);
        _29 _7550 = _32(_42._m6[13u])._m0[14u];
        float _7555 = _1570 * uintBitsToFloat(_7550._m0[0].y);
        float _7560 = _3217 + (-1.0);
        float _7565 = _7542 * 0.586610972881317138671875;
        _29 _7568 = _32(_42._m6[13u])._m0[14u];
        float _7573 = _1575 * uintBitsToFloat(_7568._m0[0].y);
        uint _7577 = uint(_7505 + 720) >> 2u;
        uint _7581 = _26(_42._m6[13u])._m0[_7577 >> 2u][_7577 & 3u];
        uint _7585 = uint(int(_7577) + 1);
        uint _7589 = _26(_42._m6[13u])._m0[_7585 >> 2u][_7585 & 3u];
        float _7601 = fma(_1302, uintBitsToFloat(_2374._m0[0].z), fma(_1298, uintBitsToFloat(_2314._m0[0].x), _2283)) + 1.0;
        _29 _7608 = _32(_42._m6[13u])._m0[19u];
        float _7613 = _2823 * uintBitsToFloat(_7608._m0[0].z);
        uint _7623 = uint(_7505 + 728) >> 2u;
        uint _7627 = _26(_42._m6[13u])._m0[_7623 >> 2u][_7623 & 3u];
        float _7634 = _7507 + (-floor(_7507));
        float _7643 = (!(_7634 >= 0.5)) ? _1661 : _7520;
        float _7647 = fma(floor(fma(_1659, 2.0, 0.00019999999494757503271102905273438)), -0.5, _7507) * 10.0;
        float _7650 = _7643 * 2.0;
        float _7657 = _1661 * uintBitsToFloat(_7530);
        float _7664 = _7657 * (-uintBitsToFloat(_7581));
        float _7670 = 0.0 + (-_7643);
        float _7678 = _7643 * 0.0476190485060214996337890625;
        float _7692 = _7657 * (-uintBitsToFloat(_7589));
        float _7698 = (-spvNClamp(_7678, 0.0, 1.0)) + 1.0;
        float _7701 = exp2(_7664);
        _29 _7705 = _32(_42._m6[13u])._m0[19u];
        float _7714 = spvNMax(spvNClamp(_7670, 0.0, 1.0), spvNClamp(_7650, 0.0, 1.0)) * _7698;
        float _7721 = _7657 * (-uintBitsToFloat(_7627));
        float _7725 = _7714 * fma(_7560, uintBitsToFloat(_7705._m0[0].w), 1.0);
        float _7728 = fma(_7573, 0.114477999508380889892578125, fma(_7555, 0.298911988735198974609375, _7565)) + (-1.0);
        float _7731 = exp2(_7692);
        float _7735 = spvNClamp(_7601, 0.0, 1.0) * _7725;
        _29 _7738 = _32(_42._m6[13u])._m0[17u];
        float _7747 = _7402 * _7701;
        float _7751 = fma(_7728, uintBitsToFloat(_7738._m0[0].x), 1.0) * _7735;
        float _7754 = exp2(_7721);
        _29 _7758 = _32(_42._m6[13u])._m0[19u];
        float _7763 = _2808 * uintBitsToFloat(_7758._m0[0].x);
        _29 _7767 = _32(_42._m6[13u])._m0[19u];
        float _7772 = _2818 * uintBitsToFloat(_7767._m0[0].y);
        float _7776 = _7647 * _7751;
        float _7780 = _7389 * _7701;
        float _7784 = _7407 * _7731;
        float _7788 = _7377 * _7731;
        float _7792 = _7412 * _7754;
        float _7796 = _7501.x * _7763;
        float _7800 = _7501.y * _7772;
        float _7804 = _7501.z * _7613;
        float _7808 = _7397 * _7754;
        _209 = _7747;
        _210 = _7784;
        _211 = _7792;
        _212 = fma(_7796, _7776, _100);
        _213 = fma(_7800, _7776, _101);
        _214 = fma(_7804, _7776, _102);
        _215 = _7780;
        _216 = _7788;
        _217 = _7808;
    }
    float _7836 = _103 + _209;
    float _7840 = _104 + _210;
    float _7844 = _105 + _211;
    float _7848 = _7836 + _212;
    float _7852 = _7840 + _213;
    float _7856 = _7844 + _214;
    float _7860 = _7848 + _215;
    float _7864 = _7852 + _216;
    float _7868 = _7856 + _217;
    uint _7874 = _35(_42._m0)._m0[100u].x;
    float _7875 = uintBitsToFloat(_7874);
    int _218 = floatBitsToInt(_7860);
    int _219 = floatBitsToInt(_7864);
    int _220 = floatBitsToInt(_7868);
    _29 _7881 = _32(_42._m6[12u])._m0[6u];
    int _221 = int(_7881._m0[2].w);
    if (_7874 != 0u)
    {
        int _7889 = floatBitsToInt(_7875) & 255;
        int _222 = floatBitsToInt(_7860);
        if (uint(_7889) != 0u)
        {
            int _7898 = (123 - _7889) << 23;
            float _7905 = spvNClamp(_7860, 0.0, 1.0) * uintBitsToFloat(uint((_7889 + 131) << 23));
            float _7908 = floor(_7905);
            float _223;
            if (uint(_7889) > 10u)
            {
                float _7916 = _7908 * 0.0625;
                float _7919 = floor(_7916);
                float _7926 = _7916 + (-_7919);
                float _7931 = _7908 * uintBitsToFloat(uint(_7898));
                float _7938 = _7926 + (-_7931);
                float _7941 = _7938 + (-0.5);
                float _7948 = _7919 + ceil(_7941);
                _223 = _7948;
            }
            else
            {
                float _7951 = _7908 * 0.0625;
                float _7954 = _7951 + (-0.5);
                float _7959 = _7908 * uintBitsToFloat(uint(_7898));
                float _7966 = _7954 + (-_7959);
                _223 = ceil(_7966);
            }
            float _7979 = _223 / float(uint((1 << _7889) - 1));
            _222 = floatBitsToInt(_7979);
        }
        int _7984 = floatBitsToInt(_7875) & 255;
        int _224 = floatBitsToInt(_7864);
        if (uint(_7984) != 0u)
        {
            int _7993 = (123 - _7984) << 23;
            float _8000 = spvNClamp(_7864, 0.0, 1.0) * uintBitsToFloat(uint((_7984 + 131) << 23));
            float _8003 = floor(_8000);
            float _225;
            if (uint(_7984) > 10u)
            {
                float _8011 = _8003 * 0.0625;
                float _8014 = floor(_8011);
                float _8021 = _8011 + (-_8014);
                float _8026 = _8003 * uintBitsToFloat(uint(_7993));
                float _8033 = _8021 + (-_8026);
                float _8036 = _8033 + (-0.5);
                float _8043 = _8014 + ceil(_8036);
                _225 = _8043;
            }
            else
            {
                float _8046 = _8003 * 0.0625;
                float _8049 = _8046 + (-0.5);
                float _8054 = _8003 * uintBitsToFloat(uint(_7993));
                float _8061 = _8049 + (-_8054);
                _225 = ceil(_8061);
            }
            float _8074 = _225 / float(uint((1 << _7984) - 1));
            _224 = floatBitsToInt(_8074);
        }
        int _8079 = floatBitsToInt(_7875) & 255;
        int _226 = floatBitsToInt(_7868);
        if (uint(_8079) != 0u)
        {
            int _8088 = (123 - _8079) << 23;
            float _8095 = spvNClamp(_7868, 0.0, 1.0) * uintBitsToFloat(uint((_8079 + 131) << 23));
            float _8098 = floor(_8095);
            float _227;
            if (uint(_8079) > 10u)
            {
                float _8106 = _8098 * 0.0625;
                float _8109 = floor(_8106);
                float _8116 = _8106 + (-_8109);
                float _8121 = _8098 * uintBitsToFloat(uint(_8088));
                float _8128 = _8116 + (-_8121);
                float _8131 = _8128 + (-0.5);
                float _8138 = _8109 + ceil(_8131);
                _227 = _8138;
            }
            else
            {
                float _8141 = _8098 * 0.0625;
                float _8144 = _8141 + (-0.5);
                float _8149 = _8098 * uintBitsToFloat(uint(_8088));
                float _8156 = _8144 + (-_8149);
                _227 = ceil(_8156);
            }
            float _8169 = _227 / float(uint((1 << _8079) - 1));
            _226 = floatBitsToInt(_8169);
        }
        int _8175 = int(_7874 >> 8u) & 255;
        _29 _8177 = _32(_42._m6[12u])._m0[6u];
        int _228 = int(_8177._m0[2].w);
        if (uint(_8175) != 0u)
        {
            if (uint(_8175) == 2u)
            {
                _29 _8191 = _32(_42._m6[12u])._m0[6u];
                float _8198 = spvNClamp(uintBitsToFloat(_8191._m0[2].w), 0.0, 1.0) * 16384.0;
                float _8201 = floor(_8198);
                float _8204 = _8201 * 0.0625;
                float _8207 = _8204 + (-0.5);
                float _8210 = _8201 * 6.103515625e-05;
                float _8217 = _8207 + (-_8210);
                float _8220 = ceil(_8217);
                float _8226 = 0.0 + ((_8220 < 192.0) ? 0.0 : 1.0);
                float _8233 = _8226 + ((_8220 < 512.0) ? 0.0 : 1.0);
                float _8240 = _8233 + ((_8220 < 832.0) ? 0.0 : 1.0);
                float _8243 = _8240 / 3.0;
                _228 = floatBitsToInt(_8243);
            }
            else
            {
                int _8249 = (123 - _8175) << 23;
                _29 _8251 = _32(_42._m6[12u])._m0[6u];
                float _8260 = spvNClamp(uintBitsToFloat(_8251._m0[2].w), 0.0, 1.0) * uintBitsToFloat(uint((_8175 + 131) << 23));
                float _8263 = floor(_8260);
                float _229;
                if (uint(_8175) > 10u)
                {
                    float _8271 = _8263 * 0.0625;
                    float _8274 = floor(_8271);
                    float _8281 = _8271 + (-_8274);
                    float _8286 = _8263 * uintBitsToFloat(uint(_8249));
                    float _8293 = _8281 + (-_8286);
                    float _8296 = _8293 + (-0.5);
                    float _8303 = _8274 + ceil(_8296);
                    _229 = _8303;
                }
                else
                {
                    float _8306 = _8263 * 0.0625;
                    float _8309 = _8306 + (-0.5);
                    float _8314 = _8263 * uintBitsToFloat(uint(_8249));
                    float _8321 = _8309 + (-_8314);
                    _229 = ceil(_8321);
                }
                float _8334 = _229 / float(uint((1 << _8175) - 1));
                _228 = floatBitsToInt(_8334);
            }
        }
        _218 = _222;
        _219 = _224;
        _220 = _226;
        _221 = _228;
    }
    _88.x = uintBitsToFloat(uint(_218));
    _88.y = uintBitsToFloat(uint(_219));
    _88.z = uintBitsToFloat(uint(_220));
    _88.w = uintBitsToFloat(uint(_221));
}

