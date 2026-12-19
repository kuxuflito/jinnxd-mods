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

layout(set = 4, binding = 0) uniform texture2DArray _55[1048576];
layout(set = 1, binding = 0) uniform sampler _60[4096];
layout(set = 0, binding = 0) uniform texture2D _65[1048576];
layout(set = 5, binding = 0) uniform textureCube _70[1048576];
layout(set = 6, binding = 0) uniform texture3D _75[1048576];

layout(location = 3) in vec4 _80;
layout(location = 6) in vec4 _81;
layout(location = 4) in vec4 _82;
layout(location = 5) in vec4 _83;
layout(location = 2) in vec4 _84;
layout(location = 0) in vec4 _87;
layout(location = 0, index = 0) out vec4 _89;
layout(location = 9) in vec4 _91;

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
    uint _285 = uint(_42._m6[15u]);
    uint64_t _292 = _23(_42._m1[1u])._m0[8u];
    uint _293 = uint(_292);
    uint64_t _295 = _23(_42._m1[1u])._m0[9u];
    uint _296 = uint(_295);
    uint64_t _298 = _23(_42._m1[1u])._m0[10u];
    uint _299 = uint(_298);
    uint64_t _301 = _23(_42._m1[1u])._m0[11u];
    uint _302 = uint(_301);
    uint64_t _304 = _23(_42._m1[1u])._m0[12u];
    uint _305 = uint(_304);
    uint64_t _307 = _23(_42._m1[1u])._m0[13u];
    uint _308 = uint(_307);
    uint64_t _310 = _23(_42._m1[1u])._m0[14u];
    uint _311 = uint(_310);
    uint64_t _313 = _23(_42._m1[1u])._m0[15u];
    uint _314 = uint(_313);
    uint64_t _317 = _23(_42._m1[1u])._m0[16u];
    uint _318 = uint(_317);
    bool _221 = false;
    bool _190 = false;
    bool _191 = false;
    float _333 = _80.y * gl_FragCoord.w;
    float _343 = _80.x * gl_FragCoord.w;
    float _354 = _80.z * gl_FragCoord.w;
    float _364 = _81.z * gl_FragCoord.w;
    float _374 = _81.x * gl_FragCoord.w;
    float _384 = _81.y * gl_FragCoord.w;
    _29 _388 = _32(_42._m6[11u])._m0[1u];
    _29 _392 = _32(_42._m6[10u])._m0[0u];
    float _397 = uintBitsToFloat(_388._m0[0].y) * uintBitsToFloat(_392._m0[1].y);
    _29 _400 = _32(_42._m6[11u])._m0[1u];
    _29 _404 = _32(_42._m6[10u])._m0[0u];
    float _409 = uintBitsToFloat(_400._m0[0].y) * uintBitsToFloat(_404._m0[0].y);
    _29 _412 = _32(_42._m6[11u])._m0[1u];
    _29 _416 = _32(_42._m6[10u])._m0[0u];
    float _421 = uintBitsToFloat(_412._m0[0].y) * uintBitsToFloat(_416._m0[2].y);
    uint _431 = _35(_42._m0)._m0[12u].x;
    float _435 = gl_FragCoord.x / uintBitsToFloat(_431);
    uint _442 = _35(_42._m0)._m0[10u].x;
    float _449 = _435 + (-uintBitsToFloat(_442));
    _29 _452 = _32(_42._m6[11u])._m0[1u];
    _29 _456 = _32(_42._m6[10u])._m0[0u];
    _29 _465 = _32(_42._m6[11u])._m0[1u];
    _29 _469 = _32(_42._m6[10u])._m0[0u];
    _29 _478 = _32(_42._m6[11u])._m0[1u];
    _29 _482 = _32(_42._m6[10u])._m0[0u];
    uint _497 = _35(_42._m0)._m0[12u].x;
    float _501 = gl_FragCoord.y / uintBitsToFloat(_497);
    uint _508 = _35(_42._m0)._m0[10u].y;
    float _515 = _501 + (-uintBitsToFloat(_508));
    _29 _519 = _32(_42._m6[11u])._m0[1u];
    _29 _523 = _32(_42._m6[10u])._m0[0u];
    _29 _532 = _32(_42._m6[11u])._m0[1u];
    _29 _536 = _32(_42._m6[10u])._m0[0u];
    _29 _545 = _32(_42._m6[11u])._m0[1u];
    _29 _549 = _32(_42._m6[10u])._m0[0u];
    _29 _559 = _32(_42._m6[10u])._m0[0u];
    float _564 = fma(uintBitsToFloat(_519._m0[0].z), uintBitsToFloat(_523._m0[1].z), fma(uintBitsToFloat(_452._m0[0].x), uintBitsToFloat(_456._m0[1].x), _397)) + uintBitsToFloat(_559._m0[1].w);
    _29 _567 = _32(_42._m6[10u])._m0[0u];
    float _572 = fma(uintBitsToFloat(_532._m0[0].z), uintBitsToFloat(_536._m0[0].z), fma(uintBitsToFloat(_465._m0[0].x), uintBitsToFloat(_469._m0[0].x), _409)) + uintBitsToFloat(_567._m0[0].w);
    _29 _575 = _32(_42._m6[10u])._m0[0u];
    float _580 = fma(uintBitsToFloat(_545._m0[0].z), uintBitsToFloat(_549._m0[2].z), fma(uintBitsToFloat(_478._m0[0].x), uintBitsToFloat(_482._m0[2].x), _421)) + uintBitsToFloat(_575._m0[2].w);
    float _585 = 1.0 / gl_FragCoord.w;
    _29 _589 = _32(_42._m6[10u])._m0[4u];
    float _594 = _449 * uintBitsToFloat(_589._m0[2].z);
    float _598 = _80.y;
    float _602 = _80.x;
    float _606 = _80.z;
    _29 _610 = _32(_42._m6[10u])._m0[4u];
    float _615 = _515 * uintBitsToFloat(_610._m0[2].w);
    _29 _618 = _32(_42._m6[10u])._m0[0u];
    float _623 = _598 * uintBitsToFloat(_618._m0[1].y);
    _29 _626 = _32(_42._m6[10u])._m0[0u];
    float _631 = _598 * uintBitsToFloat(_626._m0[2].y);
    _29 _634 = _32(_42._m6[10u])._m0[0u];
    _29 _643 = _32(_42._m6[10u])._m0[0u];
    float _648 = _598 * uintBitsToFloat(_643._m0[0].y);
    _29 _651 = _32(_42._m6[10u])._m0[0u];
    _29 _660 = _32(_42._m6[10u])._m0[0u];
    _29 _669 = _32(_42._m6[10u])._m0[0u];
    _29 _678 = _32(_42._m6[10u])._m0[0u];
    float _688 = _564 + fma(_606, uintBitsToFloat(_660._m0[1].z), fma(_602, uintBitsToFloat(_634._m0[1].x), _623));
    _29 _691 = _32(_42._m6[10u])._m0[0u];
    float _701 = _81.z;
    _29 _705 = _32(_42._m6[10u])._m0[9u];
    float _710 = _688 * uintBitsToFloat(_705._m0[1].y);
    float _714 = _572 + fma(_606, uintBitsToFloat(_691._m0[0].z), fma(_602, uintBitsToFloat(_669._m0[0].x), _648));
    float _718 = _580 + fma(_606, uintBitsToFloat(_678._m0[2].z), fma(_602, uintBitsToFloat(_651._m0[2].x), _631));
    _29 _722 = _32(_42._m6[10u])._m0[10u];
    float _727 = _688 * uintBitsToFloat(_722._m0[0].y);
    _29 _731 = _32(_42._m6[10u])._m0[9u];
    float _736 = _688 * uintBitsToFloat(_731._m0[2].y);
    _29 _740 = _32(_42._m6[10u])._m0[9u];
    _29 _750 = _32(_42._m6[10u])._m0[9u];
    float _755 = _688 * uintBitsToFloat(_750._m0[0].y);
    _29 _759 = _32(_42._m6[10u])._m0[10u];
    _29 _769 = _32(_42._m6[10u])._m0[8u];
    float _774 = _688 * uintBitsToFloat(_769._m0[3].y);
    _29 _778 = _32(_42._m6[10u])._m0[9u];
    float _787 = roundEven(_701);
    float _806 = isnan(_787) ? 0.0 : intBitsToFloat((_787 >= 65536.0) ? 65535 : ((_787 < 0.0) ? 0 : int(uint(_787))));
    _29 _809 = _32(_42._m6[10u])._m0[10u];
    _29 _819 = _32(_42._m6[10u])._m0[9u];
    float _824 = fma(_718, uintBitsToFloat(_778._m0[1].z), fma(_714, uintBitsToFloat(_740._m0[1].x), _710)) + uintBitsToFloat(_819._m0[1].w);
    _29 _828 = _32(_42._m6[10u])._m0[8u];
    _29 _838 = _32(_42._m6[10u])._m0[10u];
    float _843 = fma(_718, uintBitsToFloat(_809._m0[0].z), fma(_714, uintBitsToFloat(_759._m0[0].x), _727)) + uintBitsToFloat(_838._m0[0].w);
    _29 _847 = _32(_42._m6[10u])._m0[9u];
    _29 _857 = _32(_42._m6[10u])._m0[9u];
    float _862 = _688 * uintBitsToFloat(_857._m0[3].y);
    float _865 = 1.0 / _824;
    _29 _869 = _32(_42._m6[10u])._m0[8u];
    _29 _879 = _32(_42._m6[10u])._m0[9u];
    _29 _889 = _32(_42._m6[10u])._m0[9u];
    _29 _899 = _32(_42._m6[10u])._m0[8u];
    float _904 = fma(_718, uintBitsToFloat(_869._m0[3].z), fma(_714, uintBitsToFloat(_828._m0[3].x), _774)) + uintBitsToFloat(_899._m0[3].w);
    _29 _908 = _32(_42._m6[10u])._m0[9u];
    float _913 = fma(_718, uintBitsToFloat(_879._m0[0].z), fma(_714, uintBitsToFloat(_847._m0[0].x), _755)) + uintBitsToFloat(_908._m0[0].w);
    _29 _917 = _32(_42._m6[10u])._m0[9u];
    float _926 = 1.0 / _843;
    _29 _930 = _32(_42._m6[10u])._m0[9u];
    _29 _940 = _32(_42._m6[10u])._m0[9u];
    float _945 = fma(_718, uintBitsToFloat(_917._m0[3].z), fma(_714, uintBitsToFloat(_889._m0[3].x), _862)) + uintBitsToFloat(_940._m0[3].w);
    _29 _949 = _32(_42._m6[10u])._m0[9u];
    float _959 = _904 * _865;
    float _963 = _913 * _865;
    _29 _967 = _32(_42._m6[10u])._m0[9u];
    float _972 = fma(_718, uintBitsToFloat(_949._m0[2].z), fma(_714, uintBitsToFloat(_930._m0[2].x), _736)) + uintBitsToFloat(_967._m0[2].w);
    float _976 = _81.y;
    float _980 = _81.x;
    float _984 = _972 * _926;
    float _988 = _945 * _926;
    uint _995 = _293 >> 20u;
    uint _996 = uint(int(_293) & 1048575);
    float _1014 = float(int(floatBitsToUint(_806)));
    float _1016 = isnan(_980) ? 0.0 : _980;
    float _1018 = isnan(_976) ? 0.0 : _976;
    vec2 _1022 = vec2(_1016, _1018);
    vec2 _1027 = texture(nonuniformEXT(sampler2DArray(_55[(_996 <= 1048575u) ? _996 : 1048575u], _60[(_995 <= 4095u) ? _995 : 4095u])), vec3(_1016, _1018, isnan(_1014) ? 0.0 : _1014)).xy;
    uint _1033 = _299 >> 20u;
    uint _1034 = uint(int(_299) & 1048575);
    float _1049 = isnan(_594) ? 0.0 : _594;
    float _1051 = isnan(_615) ? 0.0 : _615;
    vec2 _1052 = vec2(_1049, _1051);
    vec2 _1053 = dFdxCoarse(_1052);
    vec2 _1054 = dFdyCoarse(_1052);
    vec4 _1056 = texture(nonuniformEXT(sampler2D(_65[(_1034 <= 1048575u) ? _1034 : 1048575u], _60[(_1033 <= 4095u) ? _1033 : 4095u])), vec2(_1049, _1051));
    float _1057 = _1056.x;
    float _1058 = _1056.y;
    uint _1064 = _305 >> 20u;
    uint _1065 = uint(int(_305) & 1048575);
    float _1079 = isnan(_594) ? 0.0 : _594;
    float _1081 = isnan(_615) ? 0.0 : _615;
    vec2 _1082 = vec2(_1079, _1081);
    vec2 _1083 = dFdxCoarse(_1082);
    vec2 _1084 = dFdyCoarse(_1082);
    vec3 _1087 = texture(nonuniformEXT(sampler2D(_65[(_1065 <= 1048575u) ? _1065 : 1048575u], _60[(_1064 <= 4095u) ? _1064 : 4095u])), vec2(_1079, _1081)).yzw;
    uint _1094 = _311 >> 20u;
    uint _1095 = uint(int(_311) & 1048575);
    float _1109 = isnan(_984) ? 0.0 : _984;
    float _1111 = isnan(_988) ? 0.0 : _988;
    vec2 _1112 = vec2(_1109, _1111);
    uint _1122 = _308 >> 20u;
    uint _1123 = uint(int(_308) & 1048575);
    float _1137 = isnan(_959) ? 0.0 : _959;
    float _1139 = isnan(_963) ? 0.0 : _963;
    vec2 _1140 = vec2(_1137, _1139);
    vec2 _1141 = dFdxCoarse(_1140);
    vec2 _1142 = dFdyCoarse(_1140);
    uint _1150 = _318 >> 20u;
    uint _1151 = uint(int(_318) & 1048575);
    float _1165 = isnan(_594) ? 0.0 : _594;
    float _1167 = isnan(_615) ? 0.0 : _615;
    vec2 _1168 = vec2(_1165, _1167);
    vec2 _1169 = dFdxCoarse(_1168);
    vec2 _1170 = dFdyCoarse(_1168);
    vec4 _1172 = texture(nonuniformEXT(sampler2D(_65[(_1151 <= 1048575u) ? _1151 : 1048575u], _60[(_1150 <= 4095u) ? _1150 : 4095u])), vec2(_1165, _1167));
    float _1175 = _1172.z;
    float _1176 = _1172.w;
    uint _1179 = _285 >> 20u;
    uint _1180 = uint(int(_285) & 1048575);
    float _1195 = float(int(floatBitsToUint(_806)));
    float _1197 = isnan(_980) ? 0.0 : _980;
    float _1199 = isnan(_976) ? 0.0 : _976;
    vec2 _1202 = vec2(_1197, _1199);
    vec2 _1203 = dFdxCoarse(_1202);
    vec2 _1204 = dFdyCoarse(_1202);
    vec4 _1206 = texture(nonuniformEXT(sampler2DArray(_55[(_1180 <= 1048575u) ? _1180 : 1048575u], _60[(_1179 <= 4095u) ? _1179 : 4095u])), vec3(_1197, _1199, isnan(_1195) ? 0.0 : _1195));
    float _1207 = _1206.x;
    float _1208 = _1206.y;
    float _1209 = _1206.z;
    uint _1213 = _296 >> 20u;
    uint _1214 = uint(int(_296) & 1048575);
    float _1229 = float(int(floatBitsToUint(_806)));
    float _1231 = isnan(_980) ? 0.0 : _980;
    float _1233 = isnan(_976) ? 0.0 : _976;
    vec2 _1236 = vec2(_1231, _1233);
    vec2 _1237 = dFdxCoarse(_1236);
    vec2 _1238 = dFdyCoarse(_1236);
    vec4 _1240 = texture(nonuniformEXT(sampler2DArray(_55[(_1214 <= 1048575u) ? _1214 : 1048575u], _60[(_1213 <= 4095u) ? _1213 : 4095u])), vec3(_1231, _1233, isnan(_1229) ? 0.0 : _1229));
    float _1241 = _1240.x;
    _29 _1246 = _32(_42._m6[10u])._m0[37u];
    float _1251 = _718 * uintBitsToFloat(_1246._m0[3].x);
    _29 _1255 = _32(_42._m6[10u])._m0[37u];
    float _1269 = _82.x * gl_FragCoord.w;
    float _1276 = _594 * float(int(_1255._m0[1].y));
    _29 _1280 = _32(_42._m6[10u])._m0[37u];
    _29 _1287 = _32(_42._m6[10u])._m0[37u];
    float _1302 = _83.y * gl_FragCoord.w;
    _29 _1305 = _32(_42._m6[10u])._m0[37u];
    float _1315 = _615 * float(int(_1280._m0[0].x));
    float _1325 = _83.x * gl_FragCoord.w;
    _29 _1329 = _32(_42._m6[10u])._m0[37u];
    float _1342 = _83.z * gl_FragCoord.w;
    float _1345 = trunc(_1276);
    float _1368 = log2(spvNMax(_1251, 1.0)) * 0.693147182464599609375;
    float _1371 = trunc(_1315);
    float _1393 = _84.z * gl_FragCoord.w;
    _29 _1397 = _32(_42._m6[10u])._m0[37u];
    float _1402 = _1368 * uintBitsToFloat(_1397._m0[2].w);
    float _1408 = trunc(_1402);
    _29 _1437 = _32(_42._m6[10u])._m0[37u];
    float _1451 = _84.y * gl_FragCoord.w;
    _29 _1459 = _32(_42._m6[10u])._m0[37u];
    float _1473 = _84.x * gl_FragCoord.w;
    _29 _1477 = _32(_42._m6[10u])._m0[37u];
    _29 _1484 = _32(_42._m6[10u])._m0[37u];
    int _1490 = ((((min(max(0, (isnan(_1408) ? 0 : ((_1408 >= 2147483648.0) ? 2147483647 : ((_1408 < (-2147483648.0)) ? int(0x80000000) : int(_1408))))), (int(_1329._m0[1].z) + (-1))) * int(_1459._m0[0].y)) + ((min(max(0, (isnan(_1371) ? 0 : ((_1371 >= 2147483648.0) ? 2147483647 : ((_1371 < (-2147483648.0)) ? int(0x80000000) : int(_1371))))), (int(_1305._m0[0].x) + (-1))) * int(_1437._m0[1].y)) + min(max(0, (isnan(_1345) ? 0 : ((_1345 >= 2147483648.0) ? 2147483647 : ((_1345 < (-2147483648.0)) ? int(0x80000000) : int(_1345))))), (int(_1287._m0[1].y) + (-1))))) * int(_1477._m0[0].w)) + int(_1484._m0[0].z)) << 2;
    _29 _1493 = _32(_42._m6[8u])._m0[20u];
    int _1497 = _1490 + int(_1493._m0[1].x);
    _29 _1507 = _32(_42._m6[8u])._m0[20u];
    uint _1512 = uint(_1497);
    uint _1526 = _35(_42._m0)._m0[108u].x;
    uint _1532 = _35(_42._m0)._m0[108u].y;
    uint64_t _1543 = _10(((uint64_t(_1532) << 32u) | uint64_t(_1526)) + (uint64_t(((uint(int(_1507._m0[1].y) + (int((uint(_1497) < uint(_1490)) ? 4294967295u : 0u) & 1)) << 2u) | (_1512 >> 30u)) & 1023u) * 16ul))._m0;
    uint _1549 = uintPointer(_1543 + uint64_t(_1512 & 1073741823u)).value;
    float _1556 = _84.z;
    float _1560 = _84.y;
    float _1564 = _84.x;
    _29 _1567 = _32(_42._m6[11u])._m0[1u];
    float _1572 = _598 + uintBitsToFloat(_1567._m0[0].y);
    float _1586 = _87.x * gl_FragCoord.w;
    float _1593 = fma(_1027.y, 2.007874011993408203125, -1.007874011993408203125);
    float _1596 = fma(_1027.x, 2.007874011993408203125, -1.007874011993408203125);
    float _1600 = _82.x;
    int _1603 = _1490 + 4;
    float _1606 = _1593 * _1593;
    float _1610 = _83.y;
    float _1614 = _83.z;
    float _1631 = (-fma(_1596, _1596, _1606)) + 1.0;
    float _1634 = spvNClamp(_1631, 0.0, 1.0);
    float _1638 = _83.x;
    float _1642 = _1556 * _1610;
    float _1647 = _1087.y * 6.283185482025146484375;
    float _1650 = sqrt(_1634);
    float _1654 = _1560 * _1638;
    float _1658 = _1600 * _1593;
    float _1670 = _1564 * _1614;
    float _1684 = (-texture(nonuniformEXT(sampler2D(_65[(_1095 <= 1048575u) ? _1095 : 1048575u], _60[(_1094 <= 4095u) ? _1094 : 4095u])), vec2(_1109, _1111)).x) + 1.0;
    float _1688 = fma(_1560, _1614, -_1642) * _1658;
    float _1700 = fma(_1564, _1610, -_1654) * _1658;
    float _1709 = fma(_1556, _1638, -_1670) * _1658;
    _29 _1724 = _32(_42._m6[8u])._m0[20u];
    int _1728 = _1603 + int(_1724._m0[1].x);
    _29 _1736 = _32(_42._m6[8u])._m0[20u];
    uint _1741 = uint(_1728);
    uint _1751 = _35(_42._m0)._m0[108u].x;
    uint _1756 = _35(_42._m0)._m0[108u].y;
    uint64_t _1766 = _10(((uint64_t(_1756) << 32u) | uint64_t(_1751)) + (uint64_t(((uint(int(_1736._m0[1].y) + (int((uint(_1728) < uint(_1603)) ? 4294967295u : 0u) & 1)) << 2u) | (_1741 >> 30u)) & 1023u) * 16ul))._m0;
    uint _1771 = uintPointer(_1766 + uint64_t(_1741 & 1073741823u)).value;
    float _1772 = uintBitsToFloat(_1771);
    _29 _1785 = _32(_42._m6[10u])._m0[3u];
    float _1790 = _1056.z + uintBitsToFloat(_1785._m0[0].w);
    _29 _1794 = _32(_42._m6[10u])._m0[3u];
    float _1809 = spvNMin(spvNMax(0.0, _1056.w), 4.599999904632568359375);
    float _1816 = (-_1572) + _1790;
    _29 _1828 = _32(_42._m6[10u])._m0[3u];
    float _1833 = _1560 * uintBitsToFloat(_1828._m0[0].y);
    float _1835 = (spvNMin(-_718, _1058) > spvNMax(_1057, uintBitsToFloat(_1794._m0[2].x))) ? _1816 : 0.0;
    float _1839 = _1647 * 0.15915493667125701904296875;
    float _1842 = trunc(_1809);
    int _1855 = isnan(_1842) ? 0 : ((_1842 >= 2147483648.0) ? 2147483647 : ((_1842 < (-2147483648.0)) ? int(0x80000000) : int(_1842)));
    float _1858 = (!(uint(floatBitsToInt(uintBitsToFloat(gl_FrontFacing ? 4294967295u : 0u)) & 1) != 0u)) ? (-1.0) : 1.0;
    _29 _1860 = _32(_42._m6[10u])._m0[3u];
    float _1866 = fma(_1564, uintBitsToFloat(_1860._m0[0].x), _1833);
    bool _1869 = _1835 > 0.0;
    bool _1874 = (_1057 != 0.0) || isnan(_1057);
    float _1877 = fma(_1560, _1650, fma(_1610, _1596, _1709)) * _1858;
    float _1881 = fma(_1564, _1650, fma(_1638, _1596, _1688)) * _1858;
    float _1885 = fma(_1556, _1650, fma(_1614, _1596, _1700)) * _1858;
    float _1897 = _1877 * _1877;
    float _1907 = _1839 * 6.283185482025146484375;
    _29 _1914 = _32(_42._m6[13u])._m0[13u];
    float _1924 = fma(_1881, _1881, _1897);
    bool _1926 = ((_1058 > (-_718)) && (!_1874)) || ((_1057 < (-_718)) && _1874);
    _29 _1928 = _32(_42._m6[11u])._m0[1u];
    float _1933 = _602 + uintBitsToFloat(_1928._m0[0].x);
    int _95 = floatBitsToInt(_1634);
    if (_1869)
    {
        _95 = _1855 << 5;
    }
    _29 _1947 = _32(_42._m6[11u])._m0[1u];
    float _1952 = _606 + uintBitsToFloat(_1947._m0[0].z);
    float _97 = 0.0;
    if (_1869)
    {
        uint _1960 = uint(_95 + 736) >> 2u;
        uint _1964 = _26(_42._m6[13u])._m0[_1960 >> 2u][_1960 & 3u];
        _97 = uintBitsToFloat(_1964);
    }
    float _1968 = inversesqrt(fma(_1885, _1885, _1924));
    float _98 = _1897;
    float _99 = _1924;
    if (_1869)
    {
        uint _1976 = uint(_95 + 720) >> 2u;
        uint _1980 = _26(_42._m6[13u])._m0[_1976 >> 2u][_1976 & 3u];
        uint _1984 = uint(int(_1976) + 1);
        uint _1988 = _26(_42._m6[13u])._m0[_1984 >> 2u][_1984 & 3u];
        _98 = uintBitsToFloat(_1988);
        _99 = uintBitsToFloat(_1980);
    }
    float _1994 = _1877 * _1968;
    float _1998 = _1881 * _1968;
    float _2002 = _1885 * _1968;
    _29 _2005 = _32(_42._m6[10u])._m0[3u];
    float _100 = _1560;
    if (_1869)
    {
        _29 _2033 = _32(_42._m6[13u])._m0[5u];
        float _2040 = 1.0 / (-uintBitsToFloat(_2033._m0[3].y));
        _100 = _2040;
    }
    _29 _2045 = _32(_42._m6[12u])._m0[12u];
    float _2050 = _1087.z * uintBitsToFloat(_2045._m0[2].z);
    float _2062 = _688 * _688;
    _29 _2066 = _32(_42._m6[13u])._m0[13u];
    float _2071 = _2050 * uintBitsToFloat(_2066._m0[3].z);
    _29 _2079 = _32(_42._m6[13u])._m0[28u];
    float _2088 = _2071 * cos(_1907);
    _29 _2096 = _32(_42._m6[13u])._m0[15u];
    _29 _2104 = _32(_42._m6[13u])._m0[15u];
    float _2109 = uintBitsToFloat(_2104._m0[0].w) + (-uintBitsToFloat(_2096._m0[0].z));
    float _2112 = (!_1926) ? 0.0 : 1.0;
    int _2113 = min(int(_1549), int(_2079._m0[1].x)) + 1;
    _29 _2116 = _32(_42._m6[13u])._m0[13u];
    float _2121 = spvNMax(spvNMax(0.0, _2050), spvNMax(spvNMax(0.0, _1087.x), uintBitsToFloat(_1914._m0[3].y))) + uintBitsToFloat(_2116._m0[3].w);
    float _2124 = spvNClamp(_2121, 0.0, 1.0);
    float _101 = _1647;
    if (_1869)
    {
        float _2130 = _1835 * _100;
        _101 = _2130;
    }
    float _2137 = (-_2112) + 1.0;
    float _2140 = 1.0 / _2109;
    float _2146 = _2124 * _2137;
    float _102 = _101;
    if (_1869)
    {
        float _2152 = _101 * _97;
        _102 = _2152;
    }
    float _2156 = _1839 * 6.283185482025146484375;
    float _103 = _1866;
    if (_1869)
    {
        float _2168 = _102 * (-_98);
        _103 = _2168;
    }
    float _104 = _100;
    if (_1869)
    {
        float _2188 = _102 * (-_99);
        _104 = _2188;
    }
    float _2192 = 0.0 + _2146;
    float _105 = _99;
    if (_1869)
    {
        uint _2203 = uint(_95 + 728) >> 2u;
        uint _2207 = _26(_42._m6[13u])._m0[_2203 >> 2u][_2203 & 3u];
        _105 = uintBitsToFloat(_2207);
    }
    float _2213 = spvNClamp(fma(_2146, 1.8181817531585693359375, -0.8181817531585693359375), 0.0, 1.0) * 0.5;
    float _106 = _103;
    if (_1869)
    {
        _106 = exp2(_103);
    }
    float _2229 = fma(_2213, fma(_1564, _1858, -_1998), _1998);
    float _2234 = fma(_2213, fma(_1556, _1858, -_2002), _2002);
    float _2239 = fma(_2213, fma(_1560, _1858, -_1994), _1994);
    float _2243 = _2071 * sin(_2156);
    _29 _2246 = _32(_42._m6[10u])._m0[0u];
    float _2254 = _2229 * (-uintBitsToFloat(_2246._m0[1].y));
    _29 _2257 = _32(_42._m6[10u])._m0[0u];
    float _2265 = _2234 * (-uintBitsToFloat(_2257._m0[0].y));
    _29 _2268 = _32(_42._m6[10u])._m0[0u];
    float _2276 = _2239 * (-uintBitsToFloat(_2268._m0[2].y));
    _29 _2284 = _32(_42._m6[10u])._m0[0u];
    float _2296 = fma(_2239, -uintBitsToFloat(_2284._m0[0].y), -_2254);
    _29 _2299 = _32(_42._m6[10u])._m0[0u];
    float _2311 = fma(_2229, -uintBitsToFloat(_2299._m0[2].y), -_2265);
    _29 _2314 = _32(_42._m6[10u])._m0[0u];
    float _2326 = fma(_2234, -uintBitsToFloat(_2314._m0[1].y), -_2276);
    float _2329 = inversesqrt(fma(_718, _718, fma(_714, _714, _2062)));
    float _2333 = _2229 * _2296;
    float _2337 = _2234 * _2311;
    float _107 = _104;
    if (_1869)
    {
        _107 = exp2(_104);
    }
    float _2368 = _2239 * _2326;
    float _2378 = fma(fma(_2234, _2326, -_2333), _2243, fma(_2311, _2088, _2239));
    float _2396 = fma(fma(_2239, _2296, -_2337), _2243, fma(_2326, _2088, _2229));
    float _2400 = _2378 * _2378;
    _29 _2403 = _32(_42._m6[10u])._m0[3u];
    float _2408 = _1994 * uintBitsToFloat(_2403._m0[0].y);
    float _2413 = fma(fma(_2229, _2311, -_2368), _2243, fma(_2296, _2088, _2234));
    _29 _2417 = _32(_42._m6[10u])._m0[2u];
    float _2422 = _1994 * uintBitsToFloat(_2417._m0[3].y);
    _29 _2430 = _32(_42._m6[10u])._m0[3u];
    _29 _2440 = _32(_42._m6[10u])._m0[3u];
    float _2445 = _1994 * uintBitsToFloat(_2440._m0[1].y);
    float _2449 = _688 * _2329;
    float _2458 = _87.x;
    _29 _2461 = _32(_42._m6[10u])._m0[2u];
    float _2471 = _714 * _2329;
    float _2474 = inversesqrt(fma(_2413, _2413, fma(_2396, _2396, _2400)));
    float _2478 = _718 * _2329;
    _29 _2482 = _32(_42._m6[10u])._m0[2u];
    float _2488 = fma(_2002, uintBitsToFloat(_2482._m0[3].z), fma(_1998, uintBitsToFloat(_2461._m0[3].x), _2422));
    _29 _2494 = _32(_42._m6[13u])._m0[15u];
    float _2502 = (-_718) + (-uintBitsToFloat(_2494._m0[0].z));
    float _108 = _585;
    if (_1869)
    {
        float _2511 = _102 * (-_105);
        _108 = _2511;
    }
    _29 _2516 = _32(_42._m6[10u])._m0[3u];
    float _109 = _1998;
    if (!_1869)
    {
        _29 _2528 = _32(_42._m6[13u])._m0[1u];
        _109 = uintBitsToFloat(_2528._m0[1].x);
    }
    float _110 = _109;
    if (_1869)
    {
        _29 _2536 = _32(_42._m6[13u])._m0[1u];
        float _2541 = _107 * uintBitsToFloat(_2536._m0[1].x);
        _110 = _2541;
    }
    _29 _2549 = _32(_42._m6[10u])._m0[3u];
    float _2555 = fma(_2002, uintBitsToFloat(_2549._m0[0].z), fma(_1998, uintBitsToFloat(_2430._m0[0].x), _2408));
    float _111 = _108;
    if (_1869)
    {
        _111 = exp2(_108);
    }
    float _112 = _2124;
    if (!_1869)
    {
        _29 _2568 = _32(_42._m6[13u])._m0[1u];
        _112 = uintBitsToFloat(_2568._m0[1].z);
    }
    _29 _2575 = _32(_42._m6[10u])._m0[3u];
    float _2581 = fma(_2002, uintBitsToFloat(_2575._m0[1].z), fma(_1998, uintBitsToFloat(_2516._m0[1].x), _2445));
    float _2587 = spvNClamp(fma(spvNMax(_2112, _2124), 1.8181817531585693359375, -0.8181817531585693359375), 0.0, 1.0);
    _29 _2590 = _32(_42._m6[10u])._m0[3u];
    float _2595 = _2449 * uintBitsToFloat(_2590._m0[0].y);
    float _113 = _102;
    if (!_1869)
    {
        _29 _2602 = _32(_42._m6[13u])._m0[1u];
        _113 = uintBitsToFloat(_2602._m0[1].y);
    }
    float _2609 = _2378 * _2474;
    float _2613 = _2396 * _2474;
    float _2617 = _2413 * _2474;
    _29 _2620 = _32(_42._m6[10u])._m0[3u];
    float _2630 = _2449 * _2609;
    float _114 = _113;
    if (_1869)
    {
        _29 _2635 = _32(_42._m6[13u])._m0[1u];
        float _2640 = _106 * uintBitsToFloat(_2635._m0[1].y);
        _114 = _2640;
    }
    _29 _2648 = _32(_42._m6[13u])._m0[15u];
    float _2656 = (-_718) + (-uintBitsToFloat(_2648._m0[1].x));
    _29 _2659 = _32(_42._m6[10u])._m0[3u];
    float _2665 = fma(_2478, uintBitsToFloat(_2659._m0[0].z), fma(_2471, uintBitsToFloat(_2620._m0[0].x), _2595));
    _29 _2673 = _32(_42._m6[10u])._m0[3u];
    float _2678 = _2449 * uintBitsToFloat(_2673._m0[1].y);
    float _115 = _112;
    if (_1869)
    {
        _29 _2683 = _32(_42._m6[13u])._m0[1u];
        float _2688 = _111 * uintBitsToFloat(_2683._m0[1].z);
        _115 = _2688;
    }
    _29 _2692 = _32(_42._m6[10u])._m0[2u];
    float _2697 = _2449 * uintBitsToFloat(_2692._m0[3].y);
    float _2702 = fma(_2478, _2617, fma(_2471, _2613, _2630));
    _29 _2705 = _32(_42._m6[10u])._m0[3u];
    float _2715 = _2502 * _2140;
    float _2722 = _2702 + _2702;
    _29 _2725 = _32(_42._m6[10u])._m0[2u];
    float _2739 = fma(_2609, -_2722, _2449);
    float _2747 = fma(_2613, -_2722, _2471);
    float _2755 = fma(_2617, -_2722, _2478);
    _29 _2758 = _32(_42._m6[10u])._m0[2u];
    float _2764 = fma(_2478, uintBitsToFloat(_2758._m0[3].z), fma(_2471, uintBitsToFloat(_2725._m0[3].x), _2697));
    _29 _2767 = _32(_42._m6[10u])._m0[2u];
    float _2772 = _2739 * uintBitsToFloat(_2767._m0[3].y);
    _29 _2775 = _32(_42._m6[10u])._m0[3u];
    float _2781 = fma(_2478, uintBitsToFloat(_2775._m0[1].z), fma(_2471, uintBitsToFloat(_2705._m0[1].x), _2678));
    _29 _2785 = _32(_42._m6[13u])._m0[15u];
    float _2790 = _2656 * uintBitsToFloat(_2785._m0[1].y);
    _29 _2796 = _32(_42._m6[10u])._m0[3u];
    float _2801 = _2739 * uintBitsToFloat(_2796._m0[0].y);
    _29 _2804 = _32(_42._m6[10u])._m0[2u];
    _29 _2813 = _32(_42._m6[10u])._m0[3u];
    float _2818 = _2739 * uintBitsToFloat(_2813._m0[1].y);
    _29 _2822 = _32(_42._m6[10u])._m0[10u];
    float _2827 = spvNClamp(_2790, 0.0, 1.0) * uintBitsToFloat(_2822._m0[1].x);
    _29 _2830 = _32(_42._m6[10u])._m0[3u];
    _29 _2839 = _32(_42._m6[10u])._m0[2u];
    float _2845 = fma(_2755, uintBitsToFloat(_2839._m0[3].z), fma(_2747, uintBitsToFloat(_2804._m0[3].x), _2772));
    float _2851 = (-texture(nonuniformEXT(sampler2D(_65[(_1123 <= 1048575u) ? _1123 : 1048575u], _60[(_1122 <= 4095u) ? _1122 : 4095u])), vec2(_1137, _1139)).x) + 1.0;
    float _2857 = (-_1172.x) + 1.0;
    float _2863 = (-_1176) + 1.0;
    _29 _2867 = _32(_42._m6[10u])._m0[10u];
    float _2872 = _1684 * uintBitsToFloat(_2867._m0[1].y);
    float _2878 = (-_1172.y) + 1.0;
    float _2883 = _1207 * 1.2000000476837158203125;
    float _2894 = 0.0 + _1208;
    float _2914 = _1209 * 0.800000011920928955078125;
    float _2946 = fma(fma(spvNClamp(_2894, 0.0, 1.0), 0.37999999523162841796875, -_1208), 0.77499997615814208984375, _1208);
    float _2952 = (-spvNMax(_2857, _2878)) + 1.0;
    float _2956 = fma(fma(spvNClamp(_2883, 0.0, 1.0), 0.37999999523162841796875, -_1207), 0.77499997615814208984375, _1207);
    float _2960 = fma(fma(spvNClamp(_2914, 0.0, 1.0), 0.37999999523162841796875, -_1209), 0.77499997615814208984375, _1209);
    float _2965 = _2946 * 0.586600005626678466796875;
    float _2972 = fma(fma(spvNClamp(_2715, 0.0, 1.0), _2863, _1176), 0.75, 0.25);
    float _2991 = _2956 + 0.014999999664723873138427734375;
    float _2994 = _2946 + 0.014999999664723873138427734375;
    float _2997 = _2960 + 0.014999999664723873138427734375;
    float _3003 = fma(_2960, 0.1143999993801116943359375, fma(_2956, 0.29890000820159912109375, _2965));
    _29 _3009 = _32(_42._m6[10u])._m0[3u];
    float _3023 = _2458 * _2972;
    float _3032 = _3003 * 77.0238037109375;
    _29 _3042 = _32(_42._m6[10u])._m0[3u];
    float _3048 = fma(_2755, uintBitsToFloat(_3042._m0[0].z), fma(_2747, uintBitsToFloat(_2830._m0[0].x), _2801));
    _29 _3051 = _32(_42._m6[10u])._m0[3u];
    float _3057 = fma(_2755, uintBitsToFloat(_3051._m0[1].z), fma(_2747, uintBitsToFloat(_3009._m0[1].x), _2818));
    float _3063 = (-spvNClamp(fma(_2827, _2851, _2872), 0.0, 1.0)) + 1.0;
    float _3070 = (-_2956) + spvNMin(_1207, _2991);
    float _3076 = (-spvNClamp(_3032, 0.0, 1.0)) + 1.0;
    float _3083 = (-_2946) + spvNMin(_1208, _2994);
    float _3090 = (-_2960) + spvNMin(_1209, _2997);
    _29 _3093 = _32(_42._m6[14u])._m0[0u];
    float _3107 = fma(_3076, _3070, _2956);
    float _3112 = fma(_3076, _3083, _2946);
    float _3117 = fma(_3076, _3090, _2960);
    float _3122 = _3107 + (-0.100000001490116119384765625);
    float _3125 = _3112 + (-0.100000001490116119384765625);
    float _3128 = _3117 + (-0.100000001490116119384765625);
    float _3149 = spvNClamp(fma(_3003, 7.77405452728271484375, -6.77405452728271484375), 0.0, 1.0);
    float _3160 = (-_1241) + fma(_1241, 0.300000011920928955078125, 0.100000001490116119384765625);
    float _3171 = (-_3107) + spvNMax(_1207, _3122);
    float _3175 = fma(_1175, 0.800000011920928955078125, 0.20000000298023223876953125) * _3023;
    float _3180 = fma(spvNClamp(_2192, 0.0, 1.0), _3160, _1241);
    float _3187 = (-_3112) + spvNMax(_1208, _3125);
    float _3194 = (-_3117) + spvNMax(_1209, _3128);
    float _3198 = _2764 * _2488;
    float _3231 = (-_1207) + fma(_3149, _3171, _3107);
    float _3238 = (-_1208) + fma(_3149, _3187, _3112);
    float _3245 = (-_1209) + fma(_3149, _3194, _3117);
    float _3253 = fma(-_2781, _2581, fma(-_2665, _2555, -_3198));
    float _3258 = fma(_2587, _3231, _1207);
    float _3263 = fma(_2587, _3238, _1208);
    float _3268 = fma(_2587, _3245, _1209);
    float _3271 = 0.0 + _3253;
    float _3274 = spvNClamp(_3271, 0.0, 1.0);
    float _3278 = _3180 * _3180;
    _29 _3281 = _32(_42._m6[14u])._m0[0u];
    float _3286 = spvNClamp(fma(spvNMin(spvNMin(_2952, 1.0), 1.0), _3063, uintBitsToFloat(_3093._m0[0].z)), 0.0, 1.0) * uintBitsToFloat(_3281._m0[0].y);
    float _116;
    float _117;
    float _118;
    float _119;
    float _120;
    float _121;
    float _122;
    if (!(_2113 > 0))
    {
        _116 = 1.0;
        _117 = 0.0;
        _118 = 0.0;
        _119 = 0.0;
        _120 = 0.0;
        _121 = 0.0;
        _122 = 0.0;
    }
    else
    {
        int _123 = 0;
        float _124 = 0.0;
        float _125 = 0.0;
        float _126 = 0.0;
        float _127 = 0.0;
        float _128 = 0.0;
        float _129 = 0.0;
        float _130 = 0.0;
        float _131 = 0.0;
        float _132 = 0.0;
        float _133 = 0.0;
        float _134 = 0.0;
        float _135 = 0.0;
        float _136 = 0.0;
        float _137 = 0.0;
        float _138 = 0.0;
        float _139 = 0.0;
        float _140 = 0.0;
        float _141 = 0.0;
        float _142 = 0.0;
        float _143 = 0.0;
        float _144 = 1.0;
        float _145 = 0.0;
        float _146 = 0.0;
        float _147 = 0.0;
        float _148 = 0.0;
        float _149 = 0.0;
        float _150 = 0.0;
        float _151 = 0.0;
        float _152 = 0.0;
        int _153;
        float _154;
        float _155;
        float _156;
        float _157;
        float _158;
        float _159;
        float _160;
        float _161;
        float _162;
        float _163;
        float _164;
        float _165;
        float _166;
        float _167;
        int _168;
        float _169;
        float _170;
        float _171;
        float _172;
        float _173;
        float _174;
        float _175;
        float _176;
        float _197;
        float _199;
        float _201;
        float _203;
        float _204;
        float _205;
        float _206;
        bool _207;
        int _208;
        float _215;
        float _216;
        float _217;
        float _218;
        float _219;
        float _220;
        // The sun: the first iteration of the light loop.
        {
            bool _3327 = false;
            if (!_3327)
            {
                _29 _3336 = _32(_42._m6[13u])._m0[5u];
                float _3344 = (-_2665) + (-uintBitsToFloat(_3336._m0[3].y));
                _29 _3351 = _32(_42._m6[13u])._m0[5u];
                float _3359 = (-_2764) + (-uintBitsToFloat(_3351._m0[3].x));
                _29 _3366 = _32(_42._m6[13u])._m0[5u];
                float _3374 = (-_2781) + (-uintBitsToFloat(_3366._m0[3].z));
                float _3378 = _3344 * _3344;
                float _3391 = inversesqrt(fma(_3374, _3374, fma(_3359, _3359, _3378)));
                float _3395 = _3344 * _3391;
                float _3399 = _3359 * _3391;
                float _3403 = _3374 * _3391;
                _29 _3406 = _32(_42._m6[13u])._m0[5u];
                float _3414 = _2555 * (-uintBitsToFloat(_3406._m0[3].y));
                float _3418 = _2555 * _3395;
                _29 _3421 = _32(_42._m6[13u])._m0[5u];
                float _3429 = _3395 * (-uintBitsToFloat(_3421._m0[3].y));
                _29 _3437 = _32(_42._m6[13u])._m0[5u];
                _29 _3457 = _32(_42._m6[13u])._m0[5u];
                _29 _3469 = _32(_42._m6[13u])._m0[5u];
                _29 _3484 = _32(_42._m6[13u])._m0[5u];
                float _3493 = fma(_2581, -uintBitsToFloat(_3484._m0[3].z), fma(_2488, -uintBitsToFloat(_3457._m0[3].x), _3414));
                float _3496 = 0.0 + _3493;
                _153 = 1;
                _154 = spvNClamp(fma(_3403, -uintBitsToFloat(_3469._m0[3].z), fma(_3399, -uintBitsToFloat(_3437._m0[3].x), _3429)), 0.0, 1.0);
                _155 = spvNClamp(_3496, 0.0, 1.0);
                _156 = _3274;
                _157 = spvNClamp(fma(_2581, _3403, fma(_2488, _3399, _3418)), 0.0, 1.0);
                _158 = _3493;
                _159 = 1.0;
                _160 = 1.0;
                _161 = _114;
                _162 = _110;
                _163 = _115;
                _164 = _3286;
                _165 = _124;
                _166 = _125;
                _167 = _126;
                _168 = floatBitsToInt(_144);
                _169 = _137;
                _170 = _136;
                _171 = _135;
                _172 = _134;
                _173 = _133;
                _174 = _132;
                _175 = _131;
                _176 = _130;
            }
            else
            {
                _29 _3508 = _32(_42._m6[10u])._m0[37u];
                int _3513 = (((floatBitsToInt(_1772) + 1073741823) + _123) + int(_3508._m0[1].x)) << 2;
                _29 _3515 = _32(_42._m6[8u])._m0[20u];
                int _3519 = _3513 + int(_3515._m0[1].x);
                _29 _3527 = _32(_42._m6[8u])._m0[20u];
                uint _3532 = uint(_3519);
                uint _3542 = _35(_42._m0)._m0[108u].x;
                uint _3547 = _35(_42._m0)._m0[108u].y;
                uint64_t _3557 = _10(((uint64_t(_3547) << 32u) | uint64_t(_3542)) + (uint64_t(((uint(int(_3527._m0[1].y) + (int((uint(_3519) < uint(_3513)) ? 4294967295u : 0u) & 1)) << 2u) | (_3532 >> 30u)) & 1023u) * 16ul))._m0;
                uint _3562 = uintPointer(_3557 + uint64_t(_3532 & 1073741823u)).value;
                float _3563 = uintBitsToFloat(_3562);
                int _3569 = (floatBitsToInt(_3563) * 96) + 16;
                _29 _3572 = _32(_42._m6[8u])._m0[20u];
                int _3576 = _3569 + int(_3572._m0[2].x);
                _29 _3585 = _32(_42._m6[8u])._m0[20u];
                uint _3590 = uint(_3576);
                uint _3600 = _35(_42._m0)._m0[108u].x;
                uint _3605 = _35(_42._m0)._m0[108u].y;
                uint64_t _3615 = _10(((uint64_t(_3605) << 32u) | uint64_t(_3600)) + (uint64_t(((uint(int(_3585._m0[2].y) + (int((uint(_3576) < uint(_3569)) ? 4294967295u : 0u) & 1)) << 2u) | (_3590 >> 30u)) & 1023u) * 16ul))._m0;
                uint _3620 = uintPointer(_3615 + uint64_t(_3590 & 1073741823u)).value;
                if (!(_3620 != 5u))
                {
                    _153 = 0;
                    _154 = _152;
                    _155 = _151;
                    _156 = _150;
                    _157 = _149;
                    _158 = _148;
                    _159 = _147;
                    _160 = _146;
                    _161 = _129;
                    _162 = _128;
                    _163 = _127;
                    _164 = _145;
                    _165 = _124;
                    _166 = _125;
                    _167 = _126;
                    _168 = floatBitsToInt(_144);
                    _169 = _137;
                    _170 = _136;
                    _171 = _135;
                    _172 = _134;
                    _173 = _133;
                    _174 = _132;
                    _175 = _131;
                    _176 = _130;
                }
                else
                {
                    int _3632 = (floatBitsToInt(_3563) * 96) + 32;
                    int _3635 = _3632 + 64;
                    int _3636 = _3632 + 16;
                    int _3637 = _3632 + 32;
                    int _3639 = _3632 + 48;
                    _29 _3641 = _32(_42._m6[8u])._m0[20u];
                    int _3645 = _3635 + int(_3641._m0[2].x);
                    _29 _3653 = _32(_42._m6[8u])._m0[20u];
                    int _3658 = _3645 + 4;
                    uint _3666 = uint(_3658);
                    uint _3676 = _35(_42._m0)._m0[108u].x;
                    uint _3681 = _35(_42._m0)._m0[108u].y;
                    uint64_t _3691 = _10(((uint64_t(_3681) << 32u) | uint64_t(_3676)) + (uint64_t(((uint((int(_3653._m0[2].y) + (int((uint(_3645) < uint(_3635)) ? 4294967295u : 0u) & 1)) + (int((uint(_3658) < uint(_3645)) ? 4294967295u : 0u) & 1)) << 2u) | (_3666 >> 30u)) & 1023u) * 16ul))._m0;
                    uint _3696 = uintPointer(_3691 + uint64_t(_3666 & 1073741823u)).value;
                    _29 _3699 = _32(_42._m6[8u])._m0[20u];
                    int _3703 = _3632 + int(_3699._m0[2].x);
                    _29 _3711 = _32(_42._m6[8u])._m0[20u];
                    uint _3716 = uint(_3703);
                    uint _3726 = _35(_42._m0)._m0[108u].x;
                    uint _3731 = _35(_42._m0)._m0[108u].y;
                    uint64_t _3741 = _10(((uint64_t(_3731) << 32u) | uint64_t(_3726)) + (uint64_t(((uint(int(_3711._m0[2].y) + (int((uint(_3703) < uint(_3632)) ? 4294967295u : 0u) & 1)) << 2u) | (_3716 >> 30u)) & 1023u) * 16ul))._m0;
                    uvec4 _3746 = uvec4Pointer(_3741 + uint64_t(_3716 & 1073741823u)).value;
                    float _3751 = uintBitsToFloat(_3746.x);
                    float _3752 = uintBitsToFloat(_3746.y);
                    float _3753 = uintBitsToFloat(_3746.z);
                    _29 _3756 = _32(_42._m6[8u])._m0[20u];
                    int _3760 = _3636 + int(_3756._m0[2].x);
                    _29 _3768 = _32(_42._m6[8u])._m0[20u];
                    uint _3773 = uint(_3760);
                    uint _3783 = _35(_42._m0)._m0[108u].x;
                    uint _3788 = _35(_42._m0)._m0[108u].y;
                    uint64_t _3798 = _10(((uint64_t(_3788) << 32u) | uint64_t(_3783)) + (uint64_t(((uint(int(_3768._m0[2].y) + (int((uint(_3760) < uint(_3636)) ? 4294967295u : 0u) & 1)) << 2u) | (_3773 >> 30u)) & 1023u) * 16ul))._m0;
                    uvec4 _3803 = uvec4Pointer(_3798 + uint64_t(_3773 & 1073741823u)).value;
                    float _3811 = uintBitsToFloat(_3803.w);
                    _29 _3813 = _32(_42._m6[8u])._m0[20u];
                    int _3817 = _3637 + int(_3813._m0[2].x);
                    _29 _3825 = _32(_42._m6[8u])._m0[20u];
                    uint _3830 = uint(_3817);
                    uint _3840 = _35(_42._m0)._m0[108u].x;
                    uint _3845 = _35(_42._m0)._m0[108u].y;
                    uint64_t _3855 = _10(((uint64_t(_3845) << 32u) | uint64_t(_3840)) + (uint64_t(((uint(int(_3825._m0[2].y) + (int((uint(_3817) < uint(_3637)) ? 4294967295u : 0u) & 1)) << 2u) | (_3830 >> 30u)) & 1023u) * 16ul))._m0;
                    uvec4 _3860 = uvec4Pointer(_3855 + uint64_t(_3830 & 1073741823u)).value;
                    _29 _3870 = _32(_42._m6[8u])._m0[20u];
                    int _3874 = _3639 + int(_3870._m0[2].x);
                    _29 _3882 = _32(_42._m6[8u])._m0[20u];
                    uint _3887 = uint(_3874);
                    uint _3897 = _35(_42._m0)._m0[108u].x;
                    uint _3902 = _35(_42._m0)._m0[108u].y;
                    uint64_t _3912 = _10(((uint64_t(_3902) << 32u) | uint64_t(_3897)) + (uint64_t(((uint(int(_3882._m0[2].y) + (int((uint(_3874) < uint(_3639)) ? 4294967295u : 0u) & 1)) << 2u) | (_3887 >> 30u)) & 1023u) * 16ul))._m0;
                    uvec4 _3917 = uvec4Pointer(_3912 + uint64_t(_3887 & 1073741823u)).value;
                    if (!(_3620 != 0u))
                    {
                        float _3935 = _1572 + (-uintBitsToFloat(_3803.y));
                        float _3942 = _1933 + (-uintBitsToFloat(_3803.x));
                        float _3949 = _1952 + (-uintBitsToFloat(_3803.z));
                        float _3953 = _3935 * _3935;
                        float _3963 = fma(_3949, _3949, fma(_3942, _3942, _3953));
                        float _3966 = inversesqrt(_3963);
                        float _3970 = _3935 * _3966;
                        float _3974 = _3942 * _3966;
                        float _3978 = _3949 * _3966;
                        float _3988 = (-_2665) + (-_3970);
                        float _3998 = (-_2764) + (-_3974);
                        float _4001 = sqrt(_3963);
                        float _4011 = (-_2781) + (-_3978);
                        float _4015 = _3988 * _3988;
                        float _4028 = inversesqrt(fma(_4011, _4011, fma(_3998, _3998, _4015)));
                        float _4037 = uintBitsToFloat(_3746.w) * _4001;
                        float _4046 = _4037 * _4037;
                        float _4049 = 1.0 / fma(uintBitsToFloat(_3860.z), _3963, fma(uintBitsToFloat(_3860.y), _4001, uintBitsToFloat(_3860.x)));
                        float _4059 = spvNClamp(fma(-_4046, _4046, 1.0), 0.0, 1.0);
                        float _4066 = _2555 * (-_3970);
                        float _4070 = _4059 * _4059;
                        float _4082 = _3988 * _4028;
                        float _4086 = _3998 * _4028;
                        float _4090 = _4011 * _4028;
                        float _4097 = _3970 * (-_4082);
                        float _4101 = _2555 * _4082;
                        float _4122 = fma(_2581, -_3978, fma(_2488, -_3974, _4066));
                        float _4126 = _4070 * _4049;
                        float _4137 = spvNClamp(fma(-_3978, _4090, fma(-_3974, _4086, _4097)), 0.0, 1.0);
                        float _4145 = spvNClamp(fma(_2581, _4090, fma(_2488, _4086, _4101)), 0.0, 1.0);
                        float _4148 = 0.0 + _4122;
                        float _4151 = spvNClamp(_4148, 0.0, 1.0);
                        _153 = 1;
                        _154 = _4137;
                        _155 = _4151;
                        _156 = _3274;
                        _157 = _4145;
                        _158 = _4122;
                        _159 = _4126;
                        _160 = _4126;
                        _161 = _3752;
                        _162 = _3751;
                        _163 = _3753;
                        _164 = 1.0;
                        _165 = _3751;
                        _166 = _3752;
                        _167 = _3753;
                        _168 = floatBitsToInt(_144);
                        _169 = _4126;
                        _170 = _4137;
                        _171 = _4145;
                        _172 = _4151;
                        _173 = _3274;
                        _174 = _4126;
                        _175 = _4122;
                        _176 = 1.0;
                    }
                    else
                    {
                        if (!(_3620 != 1u))
                        {
                            float _4164 = _1572 + (-uintBitsToFloat(_3803.y));
                            float _4171 = _1933 + (-uintBitsToFloat(_3803.x));
                            float _4178 = _1952 + (-uintBitsToFloat(_3803.z));
                            float _4181 = 1.0 / uintBitsToFloat(_3696);
                            float _4185 = _4164 * _4164;
                            float _4200 = fma(_4178, _4178, fma(_4171, _4171, _4185));
                            float _4203 = inversesqrt(_4200);
                            float _4207 = _4164 * _4203;
                            float _4211 = _4171 * _4203;
                            float _4215 = _4178 * _4203;
                            float _4218 = sqrt(_4200);
                            float _4228 = (-_2665) + (-_4207);
                            float _4238 = (-_2764) + (-_4211);
                            float _4248 = (-_2781) + (-_4215);
                            float _4252 = uintBitsToFloat(_3917.y) * _4207;
                            float _4256 = _4228 * _4228;
                            float _4271 = fma(uintBitsToFloat(_3917.z), _4215, fma(uintBitsToFloat(_3917.x), _4211, _4252));
                            float _4280 = _4218 * _4181;
                            float _4283 = spvNClamp(_4280, 0.0, 1.0);
                            bool _4293 = ((_4271 >= uintBitsToFloat(_3860.w)) || isnan(_4271)) || isnan(uintBitsToFloat(_3860.w));
                            float _4295 = inversesqrt(fma(_4248, _4248, fma(_4238, _4238, _4256)));
                            float _4299 = _4283 * _4283;
                            float _4303 = _4299 * _4299;
                            float _4314 = _4299 * _4303;
                            float _4318 = _4228 * _4295;
                            float _4322 = _4238 * _4295;
                            float _4326 = _4248 * _4295;
                            float _4333 = _2555 * (-_4207);
                            float _4340 = _4207 * (-_4318);
                            float _177 = _4207;
                            if (!_4293)
                            {
                                _177 = 0.0;
                            }
                            float _178 = _177;
                            if (_4293)
                            {
                                bool _4356 = ((uintBitsToFloat(_3803.w) >= _4271) || isnan(uintBitsToFloat(_3803.w))) || isnan(_4271);
                                float _179 = _3811;
                                if (_4356)
                                {
                                    float _4364 = uintBitsToFloat(_3803.w) + (-uintBitsToFloat(_3860.w));
                                    _179 = _4364;
                                }
                                float _180 = uintBitsToFloat(_3860.w);
                                if (_4356)
                                {
                                    float _4374 = (-uintBitsToFloat(_3860.w)) + _4271;
                                    _180 = _4374;
                                }
                                float _181 = _177;
                                if (_4356)
                                {
                                    float _4380 = 1.0 / _179;
                                    _181 = _4380;
                                }
                                float _182 = _180;
                                if (_4356)
                                {
                                    float _4387 = _180 * _181;
                                    _182 = spvNClamp(_4387, 0.0, 1.0);
                                }
                                float _183 = _181;
                                if (!_4356)
                                {
                                    _183 = 1.0;
                                }
                                float _184 = _4271;
                                if (_4356)
                                {
                                    _184 = log2(abs(_182));
                                }
                                float _185 = uintBitsToFloat(_3917.w);
                                if (_4356)
                                {
                                    float _4410 = uintBitsToFloat(_3917.w) * _184;
                                    _185 = _4410;
                                }
                                float _186 = _183;
                                if (_4356)
                                {
                                    _186 = exp2(_185);
                                }
                                _178 = _186;
                            }
                            bool _4421 = _178 > 0.0;
                            float _4424 = _2555 * _4318;
                            float _4432 = fma(_2488, -_4211, _4333);
                            float _4436 = _4314 * fma(_4283, -6.0, 7.0);
                            float _4457 = fma(_2581, -_4215, _4432);
                            float _4468 = spvNClamp(fma(-_4215, _4326, fma(-_4211, _4322, _4340)), 0.0, 1.0);
                            float _4476 = spvNClamp(fma(_2581, _4326, fma(_2488, _4322, _4424)), 0.0, 1.0);
                            float _187 = _4432;
                            if (!_4421)
                            {
                                _187 = 0.0;
                            }
                            float _188 = _187;
                            if (_4421)
                            {
                                float _4492 = uintBitsToFloat(_3746.w) * _4218;
                                float _4501 = _4492 * _4492;
                                float _4504 = 1.0 / fma(uintBitsToFloat(_3860.z), _4200, fma(uintBitsToFloat(_3860.y), _4218, uintBitsToFloat(_3860.x)));
                                float _4514 = spvNClamp(fma(-_4501, _4501, 1.0), 0.0, 1.0);
                                float _4518 = _4514 * _4514;
                                float _4522 = _4518 * _4504;
                                float _4526 = _4522 * _178;
                                _188 = _4526;
                            }
                            float _4531 = (((uintBitsToFloat(_3696) != 0.0) || isnan(uintBitsToFloat(_3696))) ? _4436 : 1.0) * _188;
                            float _4534 = 0.0 + _4457;
                            float _4537 = spvNClamp(_4534, 0.0, 1.0);
                            _153 = 1;
                            _154 = _4468;
                            _155 = _4537;
                            _156 = _3274;
                            _157 = _4476;
                            _158 = _4457;
                            _159 = _4531;
                            _160 = _4531;
                            _161 = _3752;
                            _162 = _3751;
                            _163 = _3753;
                            _164 = 1.0;
                            _165 = _3751;
                            _166 = _3752;
                            _167 = _3753;
                            _168 = floatBitsToInt(_144);
                            _169 = _4531;
                            _170 = _4468;
                            _171 = _4476;
                            _172 = _4537;
                            _173 = _3274;
                            _174 = _4531;
                            _175 = _4457;
                            _176 = 1.0;
                        }
                        else
                        {
                            if (!(_3620 != 2u))
                            {
                                float _4550 = _1572 + (-uintBitsToFloat(_3803.y));
                                float _4557 = _1933 + (-uintBitsToFloat(_3803.x));
                                float _4564 = _1952 + (-uintBitsToFloat(_3803.z));
                                float _4569 = _3253 * 2.0;
                                float _4573 = _4550 * _4550;
                                float _4578 = fma(_2488, _4569, _2764);
                                float _4588 = fma(_2581, _4569, _2781);
                                float _4593 = fma(_4564, _4564, fma(_4557, _4557, _4573));
                                float _4596 = inversesqrt(_4593);
                                float _4599 = sqrt(_4593);
                                float _4603 = _4557 * _4596;
                                float _4607 = _4550 * _4596;
                                float _4611 = _4564 * _4596;
                                float _4616 = fma(_2555, _4569, _2665);
                                float _4620 = _4599 * _4603;
                                float _4624 = _4599 * _4607;
                                float _4628 = _4599 * _4611;
                                float _4632 = uintBitsToFloat(_3746.w) * _4599;
                                float _4636 = _4620 * _4578;
                                float _4640 = _4632 * _4632;
                                float _4661 = spvNClamp(fma(-_4640, _4640, 1.0), 0.0, 1.0);
                                float _4669 = fma(-_4628, _4588, fma(-_4624, _4616, -_4636));
                                float _4674 = fma(_4616, _4669, _4624);
                                float _4679 = fma(_4578, _4669, _4620);
                                float _4684 = fma(_4588, _4669, _4628);
                                float _4688 = _4674 * _4674;
                                float _4705 = uintBitsToFloat(_3803.w) * sqrt(fma(_4684, _4684, fma(_4679, _4679, _4688)));
                                float _4708 = 1.0 / _4705;
                                float _4711 = 0.0 + _4708;
                                float _4714 = spvNClamp(_4711, 0.0, 1.0);
                                float _4722 = fma(_4674, _4714, -_4624);
                                float _4730 = fma(_4679, _4714, -_4620);
                                float _4738 = fma(_4684, _4714, -_4628);
                                float _4742 = _4722 * _4722;
                                float _4756 = uintBitsToFloat(_3803.w) * _4599;
                                float _4760 = _4661 * _4661;
                                float _4763 = inversesqrt(fma(_4738, _4738, fma(_4730, _4730, _4742)));
                                float _4766 = 1.0 / _4756;
                                float _4770 = _4722 * _4763;
                                float _4774 = _4730 * _4763;
                                float _4778 = _4738 * _4763;
                                float _4785 = _2555 * (-_4607);
                                float _4792 = (-_2665) + _4770;
                                float _4799 = (-_2764) + _4774;
                                float _4806 = (-_2781) + _4778;
                                float _4818 = _4792 * _4792;
                                float _4831 = _2555 * _4770;
                                float _4839 = fma(_2581, -_4611, fma(_2488, -_4603, _4785));
                                float _4847 = spvNMax(_4756, 1.0);
                                float _4855 = 1.0 / spvNClamp(fma(_4766, 0.3333333432674407958984375, _3278), 0.0, 1.0);
                                float _4864 = _4847 * _4847;
                                float _4872 = spvNClamp(fma(_2581, _4778, fma(_2488, _4774, _4831)), 0.0, 1.0);
                                float _4875 = inversesqrt(fma(_4806, _4806, fma(_4799, _4799, _4818)));
                                float _4878 = 1.0 / _4864;
                                float _4882 = _4792 * _4875;
                                float _4886 = _4799 * _4875;
                                float _4890 = _4806 * _4875;
                                float _4894 = _4770 * _4882;
                                float _4898 = _2555 * _4882;
                                float _4912 = _3278 * _4855;
                                float _4916 = _4760 * _4878;
                                float _4924 = spvNClamp(fma(_4778, _4890, fma(_4774, _4886, _4894)), 0.0, 1.0);
                                float _4932 = spvNClamp(fma(_2581, _4890, fma(_2488, _4886, _4898)), 0.0, 1.0);
                                float _4936 = _4912 * _4912;
                                float _4940 = _4936 * _4916;
                                _153 = 1;
                                _154 = _4924;
                                _155 = _4872;
                                _156 = _3274;
                                _157 = _4932;
                                _158 = _4839;
                                _159 = _4916;
                                _160 = _4940;
                                _161 = _3752;
                                _162 = _3751;
                                _163 = _3753;
                                _164 = 1.0;
                                _165 = _3751;
                                _166 = _3752;
                                _167 = _3753;
                                _168 = floatBitsToInt(_144);
                                _169 = _4940;
                                _170 = _4924;
                                _171 = _4932;
                                _172 = _4872;
                                _173 = _3274;
                                _174 = _4916;
                                _175 = _4839;
                                _176 = 1.0;
                            }
                            else
                            {
                                uint _4952 = uint(int(min(uint(floatBitsToInt(uintBitsToFloat(_3620)) + (-100)), 4u)) << 2) >> 2u;
                                uint _4956 = _26(_42._m6[9u])._m0[_4952 >> 2u][_4952 & 3u];
                                if (!(_4956 == 11760u))
                                {
                                    _190 = _4956 == 14880u;
                                    if (!_190)
                                    {
                                        _191 = _4956 == 13360u;
                                        if (!_191)
                                        {
                                            uint _4981 = _35(_42._m0)._m0[100u].x;
                                            float _4982 = uintBitsToFloat(_4981);
                                            int _192 = floatBitsToInt(_3057);
                                            int _193 = floatBitsToInt(_3048);
                                            int _194 = floatBitsToInt(_2845);
                                            int _195 = floatBitsToInt(_2781);
                                            if (_4981 != 0u)
                                            {
                                                int _4993 = floatBitsToInt(_4982) & 255;
                                                int _196 = floatBitsToInt(_3057);
                                                if (uint(_4993) != 0u)
                                                {
                                                    int _5008 = (123 - _4993) << 23;
                                                    float _5015 = spvNClamp(_3057, 0.0, 1.0) * uintBitsToFloat(uint((_4993 + 131) << 23));
                                                    float _5018 = floor(_5015);
                                                    if (uint(_4993) > 10u)
                                                    {
                                                        float _5028 = _5018 * 0.0625;
                                                        float _5031 = floor(_5028);
                                                        float _5038 = _5028 + (-_5031);
                                                        float _5043 = _5018 * uintBitsToFloat(uint(_5008));
                                                        float _5050 = _5038 + (-_5043);
                                                        float _5055 = _5050 + (-0.5);
                                                        float _5062 = _5031 + ceil(_5055);
                                                        _197 = _5062;
                                                    }
                                                    else
                                                    {
                                                        float _5065 = _5018 * 0.0625;
                                                        float _5068 = _5065 + (-0.5);
                                                        float _5073 = _5018 * uintBitsToFloat(uint(_5008));
                                                        float _5080 = _5068 + (-_5073);
                                                        _197 = ceil(_5080);
                                                    }
                                                    float _5093 = _197 / float(uint((1 << _4993) - 1));
                                                    _196 = floatBitsToInt(_5093);
                                                }
                                                int _5098 = floatBitsToInt(_4982) & 255;
                                                int _198 = floatBitsToInt(_3048);
                                                if (uint(_5098) != 0u)
                                                {
                                                    int _5107 = (123 - _5098) << 23;
                                                    float _5114 = spvNClamp(_3048, 0.0, 1.0) * uintBitsToFloat(uint((_5098 + 131) << 23));
                                                    float _5117 = floor(_5114);
                                                    if (uint(_5098) > 10u)
                                                    {
                                                        float _5125 = _5117 * 0.0625;
                                                        float _5128 = floor(_5125);
                                                        float _5135 = _5125 + (-_5128);
                                                        float _5140 = _5117 * uintBitsToFloat(uint(_5107));
                                                        float _5147 = _5135 + (-_5140);
                                                        float _5150 = _5147 + (-0.5);
                                                        float _5157 = _5128 + ceil(_5150);
                                                        _199 = _5157;
                                                    }
                                                    else
                                                    {
                                                        float _5160 = _5117 * 0.0625;
                                                        float _5163 = _5160 + (-0.5);
                                                        float _5168 = _5117 * uintBitsToFloat(uint(_5107));
                                                        float _5175 = _5163 + (-_5168);
                                                        _199 = ceil(_5175);
                                                    }
                                                    float _5188 = _199 / float(uint((1 << _5098) - 1));
                                                    _198 = floatBitsToInt(_5188);
                                                }
                                                int _5193 = floatBitsToInt(_4982) & 255;
                                                int _200 = floatBitsToInt(_2845);
                                                if (uint(_5193) != 0u)
                                                {
                                                    int _5202 = (123 - _5193) << 23;
                                                    float _5209 = spvNClamp(_2845, 0.0, 1.0) * uintBitsToFloat(uint((_5193 + 131) << 23));
                                                    float _5212 = floor(_5209);
                                                    if (uint(_5193) > 10u)
                                                    {
                                                        float _5220 = _5212 * 0.0625;
                                                        float _5223 = floor(_5220);
                                                        float _5230 = _5220 + (-_5223);
                                                        float _5235 = _5212 * uintBitsToFloat(uint(_5202));
                                                        float _5242 = _5230 + (-_5235);
                                                        float _5245 = _5242 + (-0.5);
                                                        float _5252 = _5223 + ceil(_5245);
                                                        _201 = _5252;
                                                    }
                                                    else
                                                    {
                                                        float _5255 = _5212 * 0.0625;
                                                        float _5258 = _5255 + (-0.5);
                                                        float _5263 = _5212 * uintBitsToFloat(uint(_5202));
                                                        float _5270 = _5258 + (-_5263);
                                                        _201 = ceil(_5270);
                                                    }
                                                    float _5283 = _201 / float(uint((1 << _5193) - 1));
                                                    _200 = floatBitsToInt(_5283);
                                                }
                                                int _5289 = int(_4981 >> 8u) & 255;
                                                int _202 = floatBitsToInt(_2781);
                                                if (uint(_5289) != 0u)
                                                {
                                                    if (uint(_5289) == 2u)
                                                    {
                                                        float _5306 = spvNClamp(_2781, 0.0, 1.0) * 16384.0;
                                                        float _5309 = floor(_5306);
                                                        float _5312 = _5309 * 0.0625;
                                                        float _5315 = _5312 + (-0.5);
                                                        float _5320 = _5309 * 6.103515625e-05;
                                                        float _5327 = _5315 + (-_5320);
                                                        float _5330 = ceil(_5327);
                                                        float _5338 = 0.0 + ((_5330 < 192.0) ? 0.0 : 1.0);
                                                        float _5347 = _5338 + ((_5330 < 512.0) ? 0.0 : 1.0);
                                                        float _5356 = _5347 + ((_5330 < 832.0) ? 0.0 : 1.0);
                                                        float _5361 = _5356 / 3.0;
                                                        _202 = floatBitsToInt(_5361);
                                                    }
                                                    else
                                                    {
                                                        int _5367 = (123 - _5289) << 23;
                                                        float _5374 = spvNClamp(_2781, 0.0, 1.0) * uintBitsToFloat(uint((_5289 + 131) << 23));
                                                        float _5377 = floor(_5374);
                                                        if (uint(_5289) > 10u)
                                                        {
                                                            float _5385 = _5377 * 0.0625;
                                                            float _5388 = floor(_5385);
                                                            float _5395 = _5385 + (-_5388);
                                                            float _5400 = _5377 * uintBitsToFloat(uint(_5367));
                                                            float _5407 = _5395 + (-_5400);
                                                            float _5410 = _5407 + (-0.5);
                                                            float _5417 = _5388 + ceil(_5410);
                                                            _203 = _5417;
                                                        }
                                                        else
                                                        {
                                                            float _5420 = _5377 * 0.0625;
                                                            float _5423 = _5420 + (-0.5);
                                                            float _5428 = _5377 * uintBitsToFloat(uint(_5367));
                                                            float _5435 = _5423 + (-_5428);
                                                            _203 = ceil(_5435);
                                                        }
                                                        float _5448 = _203 / float(uint((1 << _5289) - 1));
                                                        _202 = floatBitsToInt(_5448);
                                                    }
                                                }
                                                _192 = _196;
                                                _193 = _198;
                                                _194 = _200;
                                                _195 = _202;
                                            }
                                            _89.x = uintBitsToFloat(uint(_192));
                                            _89.y = uintBitsToFloat(uint(_193));
                                            _89.z = uintBitsToFloat(uint(_194));
                                            _89.w = uintBitsToFloat(uint(_195));
                                            return;
                                        }
                                    }
                                }
                                if (!_190)
                                {
                                    if (!_191)
                                    {
                                        float _5481 = _1572 + (-uintBitsToFloat(_3803.y));
                                        float _5488 = _1933 + (-uintBitsToFloat(_3803.x));
                                        float _5495 = _1952 + (-uintBitsToFloat(_3803.z));
                                        float _5498 = _3253 * 2.0;
                                        float _5502 = _5481 * _5481;
                                        float _5507 = fma(_2488, _5498, _2764);
                                        float _5517 = fma(_2555, _5498, _2665);
                                        float _5522 = fma(_2581, _5498, _2781);
                                        float _5527 = fma(_5495, _5495, fma(_5488, _5488, _5502));
                                        float _5530 = inversesqrt(_5527);
                                        float _5533 = sqrt(_5527);
                                        float _5537 = _5488 * _5530;
                                        float _5541 = _5481 * _5530;
                                        float _5545 = _5495 * _5530;
                                        float _5549 = _5533 * _5537;
                                        float _5553 = _5533 * _5541;
                                        float _5557 = _5533 * _5545;
                                        float _5564 = (-uintBitsToFloat(_3696)) + _5533;
                                        float _5568 = _5549 * _5507;
                                        float _5584 = spvNMax(_5564, 0.001000000047497451305389404296875);
                                        float _5592 = fma(-_5557, _5522, fma(-_5553, _5517, -_5568));
                                        float _5601 = fma(_5517, _5592, _5553);
                                        float _5606 = fma(_5507, _5592, _5549);
                                        float _5611 = fma(_5522, _5592, _5557);
                                        float _5618 = _2555 * (-_5541);
                                        float _5622 = _5601 * _5601;
                                        float _5625 = 1.0 / fma(_5584, _5584, 1.0);
                                        float _5646 = fma(_2581, -_5545, fma(_2488, -_5537, _5618));
                                        float _5658 = uintBitsToFloat(_3803.w) * sqrt(fma(_5611, _5611, fma(_5606, _5606, _5622)));
                                        float _5661 = 1.0 / _5658;
                                        float _5664 = 0.0 + _5661;
                                        float _5667 = spvNClamp(_5664, 0.0, 1.0);
                                        float _5675 = fma(_5601, _5667, -_5553);
                                        float _5683 = fma(_5606, _5667, -_5549);
                                        float _5691 = fma(_5611, _5667, -_5557);
                                        float _5695 = uintBitsToFloat(_3803.w) * _5533;
                                        float _5699 = _5675 * _5675;
                                        float _5703 = uintBitsToFloat(_3746.w) * _5533;
                                        float _5706 = 1.0 / _5695;
                                        float _5715 = _5703 * _5703;
                                        float _5730 = spvNClamp(fma(-_5715, _5715, 1.0), 0.0, 1.0);
                                        float _5734 = _5730 * _5730;
                                        float _5737 = inversesqrt(fma(_5691, _5691, fma(_5683, _5683, _5699)));
                                        float _5747 = 1.0 / spvNClamp(fma(_5706, 0.3333333432674407958984375, _3278), 0.0, 1.0);
                                        float _5751 = _5675 * _5737;
                                        float _5755 = _5683 * _5737;
                                        float _5759 = _5691 * _5737;
                                        float _5766 = (-_2665) + _5751;
                                        float _5773 = (-_2764) + _5755;
                                        float _5780 = (-_2781) + _5759;
                                        float _5784 = _2555 * _5751;
                                        float _5788 = _5766 * _5766;
                                        float _5792 = _3278 * _5747;
                                        float _5806 = _5792 * _5792;
                                        float _5829 = spvNClamp(fma(_2581, _5759, fma(_2488, _5755, _5784)), 0.0, 1.0);
                                        float _5832 = inversesqrt(fma(_5780, _5780, fma(_5773, _5773, _5788)));
                                        float _5843 = fma(spvNClamp(fma(_3180, 2.1276595592498779296875, -0.063829787075519561767578125), 0.0, 1.0), 0.670000016689300537109375, 0.02999999932944774627685546875) * _5625;
                                        float _5847 = _5734 * _5625;
                                        float _5851 = _5806 * _5843;
                                        float _5855 = _5734 * _5851;
                                        float _5859 = _5766 * _5832;
                                        float _5863 = _5773 * _5832;
                                        float _5867 = _5780 * _5832;
                                        float _5871 = _5751 * _5859;
                                        float _5875 = _2555 * _5859;
                                        float _5893 = spvNClamp(fma(_5759, _5867, fma(_5755, _5863, _5871)), 0.0, 1.0);
                                        float _5901 = spvNClamp(fma(_2581, _5867, fma(_2488, _5863, _5875)), 0.0, 1.0);
                                        _153 = 1;
                                        _154 = _5893;
                                        _155 = _5829;
                                        _156 = _3274;
                                        _157 = _5901;
                                        _158 = _5646;
                                        _159 = _5847;
                                        _160 = _5855;
                                        _161 = _3752;
                                        _162 = _3751;
                                        _163 = _3753;
                                        _164 = 1.0;
                                        _165 = _3751;
                                        _166 = _3752;
                                        _167 = _3753;
                                        _168 = floatBitsToInt(_144);
                                        _169 = _5855;
                                        _170 = _5893;
                                        _171 = _5901;
                                        _172 = _5829;
                                        _173 = _3274;
                                        _174 = _5847;
                                        _175 = _5646;
                                        _176 = 1.0;
                                    }
                                }
                                if ((false || _191) || _190)
                                {
                                    if (!_190)
                                    {
                                        _191 = false;
                                        float _5920 = (-0.0) + unpackHalf2x16(_3746.z).y;
                                        float _5926 = (-0.0) + unpackHalf2x16(_3746.x).y;
                                        float _5932 = (-0.0) + unpackHalf2x16(_3746.z).x;
                                        float _5936 = _1572 * _5920;
                                        float _5942 = (-0.0) + unpackHalf2x16(_3803.x).y;
                                        float _5946 = _1572 * _5926;
                                        float _5952 = (-0.0) + unpackHalf2x16(_3746.x).x;
                                        float _5963 = (-0.0) + unpackHalf2x16(_3746.w).x;
                                        float _5967 = _1572 * _5942;
                                        float _5973 = (-0.0) + unpackHalf2x16(_3803.x).x;
                                        float _5984 = (-0.0) + unpackHalf2x16(_3746.y).x;
                                        float _5995 = (-0.0) + unpackHalf2x16(_3746.w).y;
                                        float _6006 = (-0.0) + unpackHalf2x16(_3803.y).x;
                                        float _6017 = (-0.0) + unpackHalf2x16(_3746.y).y;
                                        float _6021 = _5995 + fma(_1952, _5963, fma(_1933, _5932, _5936));
                                        float _6027 = (-0.0) + unpackHalf2x16(_3803.y).y;
                                        float _6036 = _6017 + fma(_1952, _5984, fma(_1933, _5952, _5946));
                                        float _6042 = abs(_6021) * 2.0;
                                        _204 = _6042;
                                        float _6046 = _6027 + fma(_1952, _6006, fma(_1933, _5973, _5967));
                                        float _6052 = abs(_6036) * 2.0;
                                        _205 = _6052;
                                        float _6058 = abs(_6046) * 2.0;
                                        _206 = _6058;
                                        _207 = ((_205 <= 1.0) && (!((_204 > 1.0) || isnan(_204)))) && (_206 <= 1.0);
                                    }
                                    if ((!_207) && (!_190))
                                    {
                                        _153 = 0;
                                        _154 = 0.0;
                                        _155 = 0.0;
                                        _156 = 0.0;
                                        _157 = 0.0;
                                        _158 = 0.0;
                                        _159 = 0.0;
                                        _160 = 0.0;
                                        _161 = 0.0;
                                        _162 = 0.0;
                                        _163 = 0.0;
                                        _164 = 0.0;
                                        _165 = 0.0;
                                        _166 = 0.0;
                                        _167 = 0.0;
                                        _168 = floatBitsToInt(_144);
                                        _169 = 0.0;
                                        _170 = 0.0;
                                        _171 = 0.0;
                                        _172 = 0.0;
                                        _173 = 0.0;
                                        _174 = 0.0;
                                        _175 = 0.0;
                                        _176 = 0.0;
                                    }
                                    else
                                    {
                                        if (!_190)
                                        {
                                            float _6105 = float(int(_3803.z >> 8u) & 255);
                                            float _6111 = float(floatBitsToInt(uintBitsToFloat(_3803.z)) & 255);
                                            float _6120 = (-_6105) + float(int(_3803.w >> 8u) & 255);
                                            float _6129 = (-_6111) + float(floatBitsToInt(_3811) & 255);
                                            float _6132 = float(int(_3803.z >> 16u) & 255);
                                            float _6137 = _6120 * 0.0039215688593685626983642578125;
                                            float _6143 = _6129 * 0.0039215688593685626983642578125;
                                            float _6153 = 1.0 / _6137;
                                            float _6165 = (-_6132) + float(int(_3803.w >> 16u) & 255);
                                            float _6173 = _6165 * 0.0039215688593685626983642578125;
                                            float _6176 = 1.0 / _6143;
                                            float _6179 = 1.0 / _6173;
                                            float _6183 = fma(_6105, -0.0039215688593685626983642578125, _204) * _6153;
                                            float _6186 = spvNClamp(_6183, 0.0, 1.0);
                                            float _6190 = _6186 * _6186;
                                            float _6194 = fma(_6111, -0.0039215688593685626983642578125, _205) * _6176;
                                            float _6197 = spvNClamp(_6194, 0.0, 1.0);
                                            float _6208 = (-uintBitsToFloat(_3860.x)) + 1.0;
                                            float _6212 = fma(_6132, -0.0039215688593685626983642578125, _206) * _6179;
                                            float _6215 = spvNClamp(_6212, 0.0, 1.0);
                                            float _6226 = 0.0 + sqrt(fma(_6215, _6215, fma(_6197, _6197, _6190)));
                                            _153 = 0;
                                            _154 = 0.0;
                                            _155 = 0.0;
                                            _156 = 0.0;
                                            _157 = 0.0;
                                            _158 = 0.0;
                                            _159 = 0.0;
                                            _160 = 0.0;
                                            _161 = 0.0;
                                            _162 = 0.0;
                                            _163 = 0.0;
                                            _164 = 0.0;
                                            _165 = 0.0;
                                            _166 = 0.0;
                                            _167 = 0.0;
                                            _168 = floatBitsToInt(fma(spvNClamp(_6226, 0.0, 1.0), _6208, uintBitsToFloat(_3860.x)));
                                            _169 = 0.0;
                                            _170 = 0.0;
                                            _171 = 0.0;
                                            _172 = 0.0;
                                            _173 = 0.0;
                                            _174 = 0.0;
                                            _175 = 0.0;
                                            _176 = 0.0;
                                        }
                                        if (false || _190)
                                        {
                                            _190 = false;
                                            if (_3620 != 103u)
                                            {
                                                _153 = 0;
                                                _154 = _136;
                                                _155 = _134;
                                                _156 = _133;
                                                _157 = _135;
                                                _158 = _131;
                                                _159 = _132;
                                                _160 = _137;
                                                _161 = _125;
                                                _162 = _124;
                                                _163 = _126;
                                                _164 = _130;
                                                _165 = _124;
                                                _166 = _125;
                                                _167 = _126;
                                                _168 = floatBitsToInt(_144);
                                                _169 = _137;
                                                _170 = _136;
                                                _171 = _135;
                                                _172 = _134;
                                                _173 = _133;
                                                _174 = _132;
                                                _175 = _131;
                                                _176 = _130;
                                            }
                                            else
                                            {
                                                float _6252 = _1572 + (-uintBitsToFloat(_3803.y));
                                                float _6259 = _1933 + (-uintBitsToFloat(_3803.x));
                                                float _6262 = 1.0 / uintBitsToFloat(_3860.w);
                                                float _6269 = _1952 + (-uintBitsToFloat(_3803.z));
                                                float _6273 = _6252 * _6252;
                                                float _6282 = uintBitsToFloat(_3860.y) * _6252;
                                                float _6295 = inversesqrt(fma(_6269, _6269, fma(_6259, _6259, _6273)));
                                                float _6304 = fma(uintBitsToFloat(_3860.z), _6269, fma(uintBitsToFloat(_3860.x), _6259, _6282)) * _6262;
                                                float _6307 = spvNClamp(_6304, 0.0, 1.0);
                                                float _6329 = (-_1572) + fma(uintBitsToFloat(_3860.y), _6307, uintBitsToFloat(_3803.y));
                                                float _6336 = (-_1933) + fma(uintBitsToFloat(_3860.x), _6307, uintBitsToFloat(_3803.x));
                                                float _6343 = (-_1952) + fma(uintBitsToFloat(_3860.z), _6307, uintBitsToFloat(_3803.z));
                                                float _6347 = _6252 * _6295;
                                                float _6351 = _6329 * _6329;
                                                float _6355 = _6259 * _6295;
                                                float _6359 = _6269 * _6295;
                                                float _6369 = (-_2665) + (-_6347);
                                                float _6384 = (-_2764) + (-_6355);
                                                float _6394 = (-_2781) + (-_6359);
                                                float _6398 = _6369 * _6369;
                                                float _6413 = spvNMax(fma(_6343, _6343, fma(_6336, _6336, _6351)), 9.9999997473787516355514526367188e-05);
                                                float _6424 = inversesqrt(fma(_6394, _6394, fma(_6384, _6384, _6398)));
                                                float _6427 = inversesqrt(_6413);
                                                float _6431 = uintBitsToFloat(_3746.w) * sqrt(_6413);
                                                float _6435 = _6431 * _6431;
                                                float _6439 = _6369 * _6424;
                                                float _6443 = _6384 * _6424;
                                                float _6447 = _6394 * _6424;
                                                float _6454 = _2555 * (-_6347);
                                                float _6461 = _6347 * (-_6439);
                                                float _6465 = _2555 * _6439;
                                                float _6475 = spvNClamp(fma(-_6435, _6435, 1.0), 0.0, 1.0);
                                                float _6487 = _6329 * _6427;
                                                float _6491 = _6336 * _6427;
                                                float _6503 = _6343 * _6427;
                                                float _6507 = _2555 * _6487;
                                                float _6516 = _6427 * _6427;
                                                float _6520 = _6475 * _6475;
                                                float _6536 = spvNClamp(fma(_2581, -_6359, fma(_2488, -_6355, _6454)), 0.0, 1.0);
                                                float _6547 = spvNClamp(fma(-_6359, _6447, fma(-_6355, _6443, _6461)), 0.0, 1.0);
                                                float _6555 = spvNClamp(fma(_2581, _6447, fma(_2488, _6443, _6465)), 0.0, 1.0);
                                                float _6560 = fma(_2581, _6503, fma(_2488, _6491, _6507));
                                                float _6564 = _6516 * _6520;
                                                _153 = 1;
                                                _154 = _6547;
                                                _155 = _6536;
                                                _156 = _3274;
                                                _157 = _6555;
                                                _158 = _6560;
                                                _159 = _6564;
                                                _160 = 0.0;
                                                _161 = _3752;
                                                _162 = _3751;
                                                _163 = _3753;
                                                _164 = 1.0;
                                                _165 = _3751;
                                                _166 = _3752;
                                                _167 = _3753;
                                                _168 = floatBitsToInt(_144);
                                                _169 = 0.0;
                                                _170 = _6547;
                                                _171 = _6555;
                                                _172 = _6536;
                                                _173 = _3274;
                                                _174 = _6564;
                                                _175 = _6560;
                                                _176 = 1.0;
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
            _208 = _168;
            float _209 = _143;
            float _210 = _142;
            float _211 = _141;
            float _212 = _140;
            float _213 = _139;
            float _214 = _138;
            if (uint(_153 & 1) != 0u)
            {
                float _6598 = _3278 * _3278;
                float _6601 = fma(_3180, 0.5, 0.5);
                float _6611 = _6601 * 0.5;
                float _6615 = _6611 * _6601;
                float _6619 = fma(_154, -5.554729938507080078125, -6.9831600189208984375) * _154;
                float _6625 = (-_6615) + 1.0;
                _29 _6647 = _32(_42._m6[12u])._m0[5u];
                float _6652 = _158 + uintBitsToFloat(_6647._m0[2].w);
                float _6655 = spvNClamp(_6652, 0.0, 1.0);
                float _6662 = 1.0 / fma(_6625, _155, _6615);
                float _6668 = (-_6655) + 1.0;
                _29 _6676 = _32(_42._m6[12u])._m0[5u];
                float _6685 = 1.0 / fma(_6625, _156, _6615);
                float _6689 = _6655 * fma(_6668, uintBitsToFloat(_6676._m0[3].x), _6655);
                _29 _6692 = _32(_42._m6[12u])._m0[5u];
                float _6696 = 1.0 + uintBitsToFloat(_6692._m0[2].w);
                float _6702 = 1.0 / spvNMax(fma(fma(_6598, _157, -_157), _157, 1.0), 9.9999999747524270787835121154785e-07);
                float _6705 = 1.0 / _6696;
                float _6708 = _6662 * 0.25;
                float _6712 = _6708 * _6685;
                float _6719 = _3278 * _6702;
                float _6726 = _6719 * _6719;
                float _6731 = _6726 * 0.3183098733425140380859375;
                float _6735 = spvNMin(_6689, 1.0) * _6705;
                float _6738 = 0.0 + _158;
                float _6741 = spvNClamp(_6738, 0.0, 1.0);
                float _6745 = _6731 * spvNMax(0.0, _6712);
                float _6749 = _1208 + _6741;
                float _6756 = _6745 * _155;
                float _6767 = _1207 + _6741;
                float _6774 = _1209 + _6741;
                float _6781 = _6735 * spvNClamp(_6749, 0.0, 1.0);
                float _6785 = _6735 * spvNClamp(_6767, 0.0, 1.0);
                float _6789 = _6735 * spvNClamp(_6774, 0.0, 1.0);
                float _6791 = _3327 ? _3175 : 1.0;
                float _6794 = fma(exp2(_6619), 0.959999978542327880859375, 0.039999999105930328369140625) * _6756;
                float _6798 = _3263 * _6781;
                float _6802 = _3258 * _6785;
                float _6806 = _3268 * _6789;
                float _6810 = _6791 * _159;
                float _6814 = _6791 * _160;
                float _6818 = _161 * _6810;
                float _6822 = _162 * _6810;
                float _6826 = _6794 * _6814;
                float _6830 = _6798 * _6818;
                float _6834 = _163 * _6810;
                float _6838 = _6802 * _6822;
                float _6842 = _164 * _6826;
                float _6846 = _6806 * _6834;
                float _6849 = _164 * 0.3183098733425140380859375;
                _209 = fma(_6846, _6849, _143);
                _210 = fma(_6830, _6849, _142);
                _211 = fma(_6838, _6849, _141);
                _212 = fma(_163, _6842, _140);
                _213 = fma(_161, _6842, _139);
                _214 = fma(_162, _6842, _138);
            }
            _215 = _209;
            _216 = _210;
            _217 = _211;
            _218 = _212;
            _219 = _213;
            _220 = _214;
        }
        int _6887 = _123 + 1;
        _221 = _6887 >= _2113;
        if (!_221)
        {
            _123 = _6887;
            _124 = _165;
            _125 = _166;
            _126 = _167;
            _127 = _163;
            _128 = _162;
            _129 = _161;
            _130 = _176;
            _131 = _175;
            _132 = _174;
            _133 = _173;
            _134 = _172;
            _135 = _171;
            _136 = _170;
            _137 = _169;
            _138 = _220;
            _139 = _219;
            _140 = _218;
            _141 = _217;
            _142 = _216;
            _143 = _215;
            _144 = intBitsToFloat(_208);
            _145 = _164;
            _146 = _160;
            _147 = _159;
            _148 = _158;
            _149 = _157;
            _150 = _156;
            _151 = _155;
            _152 = _154;
            do
            {
                bool _3327 = true;
                if (!_3327)
                {
                    _29 _3336 = _32(_42._m6[13u])._m0[5u];
                    float _3344 = (-_2665) + (-uintBitsToFloat(_3336._m0[3].y));
                    _29 _3351 = _32(_42._m6[13u])._m0[5u];
                    float _3359 = (-_2764) + (-uintBitsToFloat(_3351._m0[3].x));
                    _29 _3366 = _32(_42._m6[13u])._m0[5u];
                    float _3374 = (-_2781) + (-uintBitsToFloat(_3366._m0[3].z));
                    float _3378 = _3344 * _3344;
                    float _3391 = inversesqrt(fma(_3374, _3374, fma(_3359, _3359, _3378)));
                    float _3395 = _3344 * _3391;
                    float _3399 = _3359 * _3391;
                    float _3403 = _3374 * _3391;
                    _29 _3406 = _32(_42._m6[13u])._m0[5u];
                    float _3414 = _2555 * (-uintBitsToFloat(_3406._m0[3].y));
                    float _3418 = _2555 * _3395;
                    _29 _3421 = _32(_42._m6[13u])._m0[5u];
                    float _3429 = _3395 * (-uintBitsToFloat(_3421._m0[3].y));
                    _29 _3437 = _32(_42._m6[13u])._m0[5u];
                    _29 _3457 = _32(_42._m6[13u])._m0[5u];
                    _29 _3469 = _32(_42._m6[13u])._m0[5u];
                    _29 _3484 = _32(_42._m6[13u])._m0[5u];
                    float _3493 = fma(_2581, -uintBitsToFloat(_3484._m0[3].z), fma(_2488, -uintBitsToFloat(_3457._m0[3].x), _3414));
                    float _3496 = 0.0 + _3493;
                    _153 = 1;
                    _154 = spvNClamp(fma(_3403, -uintBitsToFloat(_3469._m0[3].z), fma(_3399, -uintBitsToFloat(_3437._m0[3].x), _3429)), 0.0, 1.0);
                    _155 = spvNClamp(_3496, 0.0, 1.0);
                    _156 = _3274;
                    _157 = spvNClamp(fma(_2581, _3403, fma(_2488, _3399, _3418)), 0.0, 1.0);
                    _158 = _3493;
                    _159 = 1.0;
                    _160 = 1.0;
                    _161 = _114;
                    _162 = _110;
                    _163 = _115;
                    _164 = _3286;
                    _165 = _124;
                    _166 = _125;
                    _167 = _126;
                    _168 = floatBitsToInt(_144);
                    _169 = _137;
                    _170 = _136;
                    _171 = _135;
                    _172 = _134;
                    _173 = _133;
                    _174 = _132;
                    _175 = _131;
                    _176 = _130;
                }
                else
                {
                    _29 _3508 = _32(_42._m6[10u])._m0[37u];
                    int _3513 = (((floatBitsToInt(_1772) + 1073741823) + _123) + int(_3508._m0[1].x)) << 2;
                    _29 _3515 = _32(_42._m6[8u])._m0[20u];
                    int _3519 = _3513 + int(_3515._m0[1].x);
                    _29 _3527 = _32(_42._m6[8u])._m0[20u];
                    uint _3532 = uint(_3519);
                    uint _3542 = _35(_42._m0)._m0[108u].x;
                    uint _3547 = _35(_42._m0)._m0[108u].y;
                    uint64_t _3557 = _10(((uint64_t(_3547) << 32u) | uint64_t(_3542)) + (uint64_t(((uint(int(_3527._m0[1].y) + (int((uint(_3519) < uint(_3513)) ? 4294967295u : 0u) & 1)) << 2u) | (_3532 >> 30u)) & 1023u) * 16ul))._m0;
                    uint _3562 = uintPointer(_3557 + uint64_t(_3532 & 1073741823u)).value;
                    float _3563 = uintBitsToFloat(_3562);
                    int _3569 = (floatBitsToInt(_3563) * 96) + 16;
                    _29 _3572 = _32(_42._m6[8u])._m0[20u];
                    int _3576 = _3569 + int(_3572._m0[2].x);
                    _29 _3585 = _32(_42._m6[8u])._m0[20u];
                    uint _3590 = uint(_3576);
                    uint _3600 = _35(_42._m0)._m0[108u].x;
                    uint _3605 = _35(_42._m0)._m0[108u].y;
                    uint64_t _3615 = _10(((uint64_t(_3605) << 32u) | uint64_t(_3600)) + (uint64_t(((uint(int(_3585._m0[2].y) + (int((uint(_3576) < uint(_3569)) ? 4294967295u : 0u) & 1)) << 2u) | (_3590 >> 30u)) & 1023u) * 16ul))._m0;
                    uint _3620 = uintPointer(_3615 + uint64_t(_3590 & 1073741823u)).value;
                    if (!(_3620 != 5u))
                    {
                        _153 = 0;
                        _154 = _152;
                        _155 = _151;
                        _156 = _150;
                        _157 = _149;
                        _158 = _148;
                        _159 = _147;
                        _160 = _146;
                        _161 = _129;
                        _162 = _128;
                        _163 = _127;
                        _164 = _145;
                        _165 = _124;
                        _166 = _125;
                        _167 = _126;
                        _168 = floatBitsToInt(_144);
                        _169 = _137;
                        _170 = _136;
                        _171 = _135;
                        _172 = _134;
                        _173 = _133;
                        _174 = _132;
                        _175 = _131;
                        _176 = _130;
                    }
                    else
                    {
                        int _3632 = (floatBitsToInt(_3563) * 96) + 32;
                        int _3635 = _3632 + 64;
                        int _3636 = _3632 + 16;
                        int _3637 = _3632 + 32;
                        int _3639 = _3632 + 48;
                        _29 _3641 = _32(_42._m6[8u])._m0[20u];
                        int _3645 = _3635 + int(_3641._m0[2].x);
                        _29 _3653 = _32(_42._m6[8u])._m0[20u];
                        int _3658 = _3645 + 4;
                        uint _3666 = uint(_3658);
                        uint _3676 = _35(_42._m0)._m0[108u].x;
                        uint _3681 = _35(_42._m0)._m0[108u].y;
                        uint64_t _3691 = _10(((uint64_t(_3681) << 32u) | uint64_t(_3676)) + (uint64_t(((uint((int(_3653._m0[2].y) + (int((uint(_3645) < uint(_3635)) ? 4294967295u : 0u) & 1)) + (int((uint(_3658) < uint(_3645)) ? 4294967295u : 0u) & 1)) << 2u) | (_3666 >> 30u)) & 1023u) * 16ul))._m0;
                        uint _3696 = uintPointer(_3691 + uint64_t(_3666 & 1073741823u)).value;
                        _29 _3699 = _32(_42._m6[8u])._m0[20u];
                        int _3703 = _3632 + int(_3699._m0[2].x);
                        _29 _3711 = _32(_42._m6[8u])._m0[20u];
                        uint _3716 = uint(_3703);
                        uint _3726 = _35(_42._m0)._m0[108u].x;
                        uint _3731 = _35(_42._m0)._m0[108u].y;
                        uint64_t _3741 = _10(((uint64_t(_3731) << 32u) | uint64_t(_3726)) + (uint64_t(((uint(int(_3711._m0[2].y) + (int((uint(_3703) < uint(_3632)) ? 4294967295u : 0u) & 1)) << 2u) | (_3716 >> 30u)) & 1023u) * 16ul))._m0;
                        uvec4 _3746 = uvec4Pointer(_3741 + uint64_t(_3716 & 1073741823u)).value;
                        float _3751 = uintBitsToFloat(_3746.x);
                        float _3752 = uintBitsToFloat(_3746.y);
                        float _3753 = uintBitsToFloat(_3746.z);
                        _29 _3756 = _32(_42._m6[8u])._m0[20u];
                        int _3760 = _3636 + int(_3756._m0[2].x);
                        _29 _3768 = _32(_42._m6[8u])._m0[20u];
                        uint _3773 = uint(_3760);
                        uint _3783 = _35(_42._m0)._m0[108u].x;
                        uint _3788 = _35(_42._m0)._m0[108u].y;
                        uint64_t _3798 = _10(((uint64_t(_3788) << 32u) | uint64_t(_3783)) + (uint64_t(((uint(int(_3768._m0[2].y) + (int((uint(_3760) < uint(_3636)) ? 4294967295u : 0u) & 1)) << 2u) | (_3773 >> 30u)) & 1023u) * 16ul))._m0;
                        uvec4 _3803 = uvec4Pointer(_3798 + uint64_t(_3773 & 1073741823u)).value;
                        float _3811 = uintBitsToFloat(_3803.w);
                        _29 _3813 = _32(_42._m6[8u])._m0[20u];
                        int _3817 = _3637 + int(_3813._m0[2].x);
                        _29 _3825 = _32(_42._m6[8u])._m0[20u];
                        uint _3830 = uint(_3817);
                        uint _3840 = _35(_42._m0)._m0[108u].x;
                        uint _3845 = _35(_42._m0)._m0[108u].y;
                        uint64_t _3855 = _10(((uint64_t(_3845) << 32u) | uint64_t(_3840)) + (uint64_t(((uint(int(_3825._m0[2].y) + (int((uint(_3817) < uint(_3637)) ? 4294967295u : 0u) & 1)) << 2u) | (_3830 >> 30u)) & 1023u) * 16ul))._m0;
                        uvec4 _3860 = uvec4Pointer(_3855 + uint64_t(_3830 & 1073741823u)).value;
                        _29 _3870 = _32(_42._m6[8u])._m0[20u];
                        int _3874 = _3639 + int(_3870._m0[2].x);
                        _29 _3882 = _32(_42._m6[8u])._m0[20u];
                        uint _3887 = uint(_3874);
                        uint _3897 = _35(_42._m0)._m0[108u].x;
                        uint _3902 = _35(_42._m0)._m0[108u].y;
                        uint64_t _3912 = _10(((uint64_t(_3902) << 32u) | uint64_t(_3897)) + (uint64_t(((uint(int(_3882._m0[2].y) + (int((uint(_3874) < uint(_3639)) ? 4294967295u : 0u) & 1)) << 2u) | (_3887 >> 30u)) & 1023u) * 16ul))._m0;
                        uvec4 _3917 = uvec4Pointer(_3912 + uint64_t(_3887 & 1073741823u)).value;
                        if (!(_3620 != 0u))
                        {
                            float _3935 = _1572 + (-uintBitsToFloat(_3803.y));
                            float _3942 = _1933 + (-uintBitsToFloat(_3803.x));
                            float _3949 = _1952 + (-uintBitsToFloat(_3803.z));
                            float _3953 = _3935 * _3935;
                            float _3963 = fma(_3949, _3949, fma(_3942, _3942, _3953));
                            float _3966 = inversesqrt(_3963);
                            float _3970 = _3935 * _3966;
                            float _3974 = _3942 * _3966;
                            float _3978 = _3949 * _3966;
                            float _3988 = (-_2665) + (-_3970);
                            float _3998 = (-_2764) + (-_3974);
                            float _4001 = sqrt(_3963);
                            float _4011 = (-_2781) + (-_3978);
                            float _4015 = _3988 * _3988;
                            float _4028 = inversesqrt(fma(_4011, _4011, fma(_3998, _3998, _4015)));
                            float _4037 = uintBitsToFloat(_3746.w) * _4001;
                            float _4046 = _4037 * _4037;
                            float _4049 = 1.0 / fma(uintBitsToFloat(_3860.z), _3963, fma(uintBitsToFloat(_3860.y), _4001, uintBitsToFloat(_3860.x)));
                            float _4059 = spvNClamp(fma(-_4046, _4046, 1.0), 0.0, 1.0);
                            float _4066 = _2555 * (-_3970);
                            float _4070 = _4059 * _4059;
                            float _4082 = _3988 * _4028;
                            float _4086 = _3998 * _4028;
                            float _4090 = _4011 * _4028;
                            float _4097 = _3970 * (-_4082);
                            float _4101 = _2555 * _4082;
                            float _4122 = fma(_2581, -_3978, fma(_2488, -_3974, _4066));
                            float _4126 = _4070 * _4049;
                            float _4137 = spvNClamp(fma(-_3978, _4090, fma(-_3974, _4086, _4097)), 0.0, 1.0);
                            float _4145 = spvNClamp(fma(_2581, _4090, fma(_2488, _4086, _4101)), 0.0, 1.0);
                            float _4148 = 0.0 + _4122;
                            float _4151 = spvNClamp(_4148, 0.0, 1.0);
                            _153 = 1;
                            _154 = _4137;
                            _155 = _4151;
                            _156 = _3274;
                            _157 = _4145;
                            _158 = _4122;
                            _159 = _4126;
                            _160 = _4126;
                            _161 = _3752;
                            _162 = _3751;
                            _163 = _3753;
                            _164 = 1.0;
                            _165 = _3751;
                            _166 = _3752;
                            _167 = _3753;
                            _168 = floatBitsToInt(_144);
                            _169 = _4126;
                            _170 = _4137;
                            _171 = _4145;
                            _172 = _4151;
                            _173 = _3274;
                            _174 = _4126;
                            _175 = _4122;
                            _176 = 1.0;
                        }
                        else
                        {
                            if (!(_3620 != 1u))
                            {
                                float _4164 = _1572 + (-uintBitsToFloat(_3803.y));
                                float _4171 = _1933 + (-uintBitsToFloat(_3803.x));
                                float _4178 = _1952 + (-uintBitsToFloat(_3803.z));
                                float _4181 = 1.0 / uintBitsToFloat(_3696);
                                float _4185 = _4164 * _4164;
                                float _4200 = fma(_4178, _4178, fma(_4171, _4171, _4185));
                                float _4203 = inversesqrt(_4200);
                                float _4207 = _4164 * _4203;
                                float _4211 = _4171 * _4203;
                                float _4215 = _4178 * _4203;
                                float _4218 = sqrt(_4200);
                                float _4228 = (-_2665) + (-_4207);
                                float _4238 = (-_2764) + (-_4211);
                                float _4248 = (-_2781) + (-_4215);
                                float _4252 = uintBitsToFloat(_3917.y) * _4207;
                                float _4256 = _4228 * _4228;
                                float _4271 = fma(uintBitsToFloat(_3917.z), _4215, fma(uintBitsToFloat(_3917.x), _4211, _4252));
                                float _4280 = _4218 * _4181;
                                float _4283 = spvNClamp(_4280, 0.0, 1.0);
                                bool _4293 = ((_4271 >= uintBitsToFloat(_3860.w)) || isnan(_4271)) || isnan(uintBitsToFloat(_3860.w));
                                float _4295 = inversesqrt(fma(_4248, _4248, fma(_4238, _4238, _4256)));
                                float _4299 = _4283 * _4283;
                                float _4303 = _4299 * _4299;
                                float _4314 = _4299 * _4303;
                                float _4318 = _4228 * _4295;
                                float _4322 = _4238 * _4295;
                                float _4326 = _4248 * _4295;
                                float _4333 = _2555 * (-_4207);
                                float _4340 = _4207 * (-_4318);
                                float _177 = _4207;
                                if (!_4293)
                                {
                                    _177 = 0.0;
                                }
                                float _178 = _177;
                                if (_4293)
                                {
                                    bool _4356 = ((uintBitsToFloat(_3803.w) >= _4271) || isnan(uintBitsToFloat(_3803.w))) || isnan(_4271);
                                    float _179 = _3811;
                                    if (_4356)
                                    {
                                        float _4364 = uintBitsToFloat(_3803.w) + (-uintBitsToFloat(_3860.w));
                                        _179 = _4364;
                                    }
                                    float _180 = uintBitsToFloat(_3860.w);
                                    if (_4356)
                                    {
                                        float _4374 = (-uintBitsToFloat(_3860.w)) + _4271;
                                        _180 = _4374;
                                    }
                                    float _181 = _177;
                                    if (_4356)
                                    {
                                        float _4380 = 1.0 / _179;
                                        _181 = _4380;
                                    }
                                    float _182 = _180;
                                    if (_4356)
                                    {
                                        float _4387 = _180 * _181;
                                        _182 = spvNClamp(_4387, 0.0, 1.0);
                                    }
                                    float _183 = _181;
                                    if (!_4356)
                                    {
                                        _183 = 1.0;
                                    }
                                    float _184 = _4271;
                                    if (_4356)
                                    {
                                        _184 = log2(abs(_182));
                                    }
                                    float _185 = uintBitsToFloat(_3917.w);
                                    if (_4356)
                                    {
                                        float _4410 = uintBitsToFloat(_3917.w) * _184;
                                        _185 = _4410;
                                    }
                                    float _186 = _183;
                                    if (_4356)
                                    {
                                        _186 = exp2(_185);
                                    }
                                    _178 = _186;
                                }
                                bool _4421 = _178 > 0.0;
                                float _4424 = _2555 * _4318;
                                float _4432 = fma(_2488, -_4211, _4333);
                                float _4436 = _4314 * fma(_4283, -6.0, 7.0);
                                float _4457 = fma(_2581, -_4215, _4432);
                                float _4468 = spvNClamp(fma(-_4215, _4326, fma(-_4211, _4322, _4340)), 0.0, 1.0);
                                float _4476 = spvNClamp(fma(_2581, _4326, fma(_2488, _4322, _4424)), 0.0, 1.0);
                                float _187 = _4432;
                                if (!_4421)
                                {
                                    _187 = 0.0;
                                }
                                float _188 = _187;
                                if (_4421)
                                {
                                    float _4492 = uintBitsToFloat(_3746.w) * _4218;
                                    float _4501 = _4492 * _4492;
                                    float _4504 = 1.0 / fma(uintBitsToFloat(_3860.z), _4200, fma(uintBitsToFloat(_3860.y), _4218, uintBitsToFloat(_3860.x)));
                                    float _4514 = spvNClamp(fma(-_4501, _4501, 1.0), 0.0, 1.0);
                                    float _4518 = _4514 * _4514;
                                    float _4522 = _4518 * _4504;
                                    float _4526 = _4522 * _178;
                                    _188 = _4526;
                                }
                                float _4531 = (((uintBitsToFloat(_3696) != 0.0) || isnan(uintBitsToFloat(_3696))) ? _4436 : 1.0) * _188;
                                float _4534 = 0.0 + _4457;
                                float _4537 = spvNClamp(_4534, 0.0, 1.0);
                                _153 = 1;
                                _154 = _4468;
                                _155 = _4537;
                                _156 = _3274;
                                _157 = _4476;
                                _158 = _4457;
                                _159 = _4531;
                                _160 = _4531;
                                _161 = _3752;
                                _162 = _3751;
                                _163 = _3753;
                                _164 = 1.0;
                                _165 = _3751;
                                _166 = _3752;
                                _167 = _3753;
                                _168 = floatBitsToInt(_144);
                                _169 = _4531;
                                _170 = _4468;
                                _171 = _4476;
                                _172 = _4537;
                                _173 = _3274;
                                _174 = _4531;
                                _175 = _4457;
                                _176 = 1.0;
                            }
                            else
                            {
                                if (!(_3620 != 2u))
                                {
                                    float _4550 = _1572 + (-uintBitsToFloat(_3803.y));
                                    float _4557 = _1933 + (-uintBitsToFloat(_3803.x));
                                    float _4564 = _1952 + (-uintBitsToFloat(_3803.z));
                                    float _4569 = _3253 * 2.0;
                                    float _4573 = _4550 * _4550;
                                    float _4578 = fma(_2488, _4569, _2764);
                                    float _4588 = fma(_2581, _4569, _2781);
                                    float _4593 = fma(_4564, _4564, fma(_4557, _4557, _4573));
                                    float _4596 = inversesqrt(_4593);
                                    float _4599 = sqrt(_4593);
                                    float _4603 = _4557 * _4596;
                                    float _4607 = _4550 * _4596;
                                    float _4611 = _4564 * _4596;
                                    float _4616 = fma(_2555, _4569, _2665);
                                    float _4620 = _4599 * _4603;
                                    float _4624 = _4599 * _4607;
                                    float _4628 = _4599 * _4611;
                                    float _4632 = uintBitsToFloat(_3746.w) * _4599;
                                    float _4636 = _4620 * _4578;
                                    float _4640 = _4632 * _4632;
                                    float _4661 = spvNClamp(fma(-_4640, _4640, 1.0), 0.0, 1.0);
                                    float _4669 = fma(-_4628, _4588, fma(-_4624, _4616, -_4636));
                                    float _4674 = fma(_4616, _4669, _4624);
                                    float _4679 = fma(_4578, _4669, _4620);
                                    float _4684 = fma(_4588, _4669, _4628);
                                    float _4688 = _4674 * _4674;
                                    float _4705 = uintBitsToFloat(_3803.w) * sqrt(fma(_4684, _4684, fma(_4679, _4679, _4688)));
                                    float _4708 = 1.0 / _4705;
                                    float _4711 = 0.0 + _4708;
                                    float _4714 = spvNClamp(_4711, 0.0, 1.0);
                                    float _4722 = fma(_4674, _4714, -_4624);
                                    float _4730 = fma(_4679, _4714, -_4620);
                                    float _4738 = fma(_4684, _4714, -_4628);
                                    float _4742 = _4722 * _4722;
                                    float _4756 = uintBitsToFloat(_3803.w) * _4599;
                                    float _4760 = _4661 * _4661;
                                    float _4763 = inversesqrt(fma(_4738, _4738, fma(_4730, _4730, _4742)));
                                    float _4766 = 1.0 / _4756;
                                    float _4770 = _4722 * _4763;
                                    float _4774 = _4730 * _4763;
                                    float _4778 = _4738 * _4763;
                                    float _4785 = _2555 * (-_4607);
                                    float _4792 = (-_2665) + _4770;
                                    float _4799 = (-_2764) + _4774;
                                    float _4806 = (-_2781) + _4778;
                                    float _4818 = _4792 * _4792;
                                    float _4831 = _2555 * _4770;
                                    float _4839 = fma(_2581, -_4611, fma(_2488, -_4603, _4785));
                                    float _4847 = spvNMax(_4756, 1.0);
                                    float _4855 = 1.0 / spvNClamp(fma(_4766, 0.3333333432674407958984375, _3278), 0.0, 1.0);
                                    float _4864 = _4847 * _4847;
                                    float _4872 = spvNClamp(fma(_2581, _4778, fma(_2488, _4774, _4831)), 0.0, 1.0);
                                    float _4875 = inversesqrt(fma(_4806, _4806, fma(_4799, _4799, _4818)));
                                    float _4878 = 1.0 / _4864;
                                    float _4882 = _4792 * _4875;
                                    float _4886 = _4799 * _4875;
                                    float _4890 = _4806 * _4875;
                                    float _4894 = _4770 * _4882;
                                    float _4898 = _2555 * _4882;
                                    float _4912 = _3278 * _4855;
                                    float _4916 = _4760 * _4878;
                                    float _4924 = spvNClamp(fma(_4778, _4890, fma(_4774, _4886, _4894)), 0.0, 1.0);
                                    float _4932 = spvNClamp(fma(_2581, _4890, fma(_2488, _4886, _4898)), 0.0, 1.0);
                                    float _4936 = _4912 * _4912;
                                    float _4940 = _4936 * _4916;
                                    _153 = 1;
                                    _154 = _4924;
                                    _155 = _4872;
                                    _156 = _3274;
                                    _157 = _4932;
                                    _158 = _4839;
                                    _159 = _4916;
                                    _160 = _4940;
                                    _161 = _3752;
                                    _162 = _3751;
                                    _163 = _3753;
                                    _164 = 1.0;
                                    _165 = _3751;
                                    _166 = _3752;
                                    _167 = _3753;
                                    _168 = floatBitsToInt(_144);
                                    _169 = _4940;
                                    _170 = _4924;
                                    _171 = _4932;
                                    _172 = _4872;
                                    _173 = _3274;
                                    _174 = _4916;
                                    _175 = _4839;
                                    _176 = 1.0;
                                }
                                else
                                {
                                    uint _4952 = uint(int(min(uint(floatBitsToInt(uintBitsToFloat(_3620)) + (-100)), 4u)) << 2) >> 2u;
                                    uint _4956 = _26(_42._m6[9u])._m0[_4952 >> 2u][_4952 & 3u];
                                    if (!(_4956 == 11760u))
                                    {
                                        _190 = _4956 == 14880u;
                                        if (!_190)
                                        {
                                            _191 = _4956 == 13360u;
                                            if (!_191)
                                            {
                                                uint _4981 = _35(_42._m0)._m0[100u].x;
                                                float _4982 = uintBitsToFloat(_4981);
                                                int _192 = floatBitsToInt(_3057);
                                                int _193 = floatBitsToInt(_3048);
                                                int _194 = floatBitsToInt(_2845);
                                                int _195 = floatBitsToInt(_2781);
                                                if (_4981 != 0u)
                                                {
                                                    int _4993 = floatBitsToInt(_4982) & 255;
                                                    int _196 = floatBitsToInt(_3057);
                                                    if (uint(_4993) != 0u)
                                                    {
                                                        int _5008 = (123 - _4993) << 23;
                                                        float _5015 = spvNClamp(_3057, 0.0, 1.0) * uintBitsToFloat(uint((_4993 + 131) << 23));
                                                        float _5018 = floor(_5015);
                                                        if (uint(_4993) > 10u)
                                                        {
                                                            float _5028 = _5018 * 0.0625;
                                                            float _5031 = floor(_5028);
                                                            float _5038 = _5028 + (-_5031);
                                                            float _5043 = _5018 * uintBitsToFloat(uint(_5008));
                                                            float _5050 = _5038 + (-_5043);
                                                            float _5055 = _5050 + (-0.5);
                                                            float _5062 = _5031 + ceil(_5055);
                                                            _197 = _5062;
                                                        }
                                                        else
                                                        {
                                                            float _5065 = _5018 * 0.0625;
                                                            float _5068 = _5065 + (-0.5);
                                                            float _5073 = _5018 * uintBitsToFloat(uint(_5008));
                                                            float _5080 = _5068 + (-_5073);
                                                            _197 = ceil(_5080);
                                                        }
                                                        float _5093 = _197 / float(uint((1 << _4993) - 1));
                                                        _196 = floatBitsToInt(_5093);
                                                    }
                                                    int _5098 = floatBitsToInt(_4982) & 255;
                                                    int _198 = floatBitsToInt(_3048);
                                                    if (uint(_5098) != 0u)
                                                    {
                                                        int _5107 = (123 - _5098) << 23;
                                                        float _5114 = spvNClamp(_3048, 0.0, 1.0) * uintBitsToFloat(uint((_5098 + 131) << 23));
                                                        float _5117 = floor(_5114);
                                                        if (uint(_5098) > 10u)
                                                        {
                                                            float _5125 = _5117 * 0.0625;
                                                            float _5128 = floor(_5125);
                                                            float _5135 = _5125 + (-_5128);
                                                            float _5140 = _5117 * uintBitsToFloat(uint(_5107));
                                                            float _5147 = _5135 + (-_5140);
                                                            float _5150 = _5147 + (-0.5);
                                                            float _5157 = _5128 + ceil(_5150);
                                                            _199 = _5157;
                                                        }
                                                        else
                                                        {
                                                            float _5160 = _5117 * 0.0625;
                                                            float _5163 = _5160 + (-0.5);
                                                            float _5168 = _5117 * uintBitsToFloat(uint(_5107));
                                                            float _5175 = _5163 + (-_5168);
                                                            _199 = ceil(_5175);
                                                        }
                                                        float _5188 = _199 / float(uint((1 << _5098) - 1));
                                                        _198 = floatBitsToInt(_5188);
                                                    }
                                                    int _5193 = floatBitsToInt(_4982) & 255;
                                                    int _200 = floatBitsToInt(_2845);
                                                    if (uint(_5193) != 0u)
                                                    {
                                                        int _5202 = (123 - _5193) << 23;
                                                        float _5209 = spvNClamp(_2845, 0.0, 1.0) * uintBitsToFloat(uint((_5193 + 131) << 23));
                                                        float _5212 = floor(_5209);
                                                        if (uint(_5193) > 10u)
                                                        {
                                                            float _5220 = _5212 * 0.0625;
                                                            float _5223 = floor(_5220);
                                                            float _5230 = _5220 + (-_5223);
                                                            float _5235 = _5212 * uintBitsToFloat(uint(_5202));
                                                            float _5242 = _5230 + (-_5235);
                                                            float _5245 = _5242 + (-0.5);
                                                            float _5252 = _5223 + ceil(_5245);
                                                            _201 = _5252;
                                                        }
                                                        else
                                                        {
                                                            float _5255 = _5212 * 0.0625;
                                                            float _5258 = _5255 + (-0.5);
                                                            float _5263 = _5212 * uintBitsToFloat(uint(_5202));
                                                            float _5270 = _5258 + (-_5263);
                                                            _201 = ceil(_5270);
                                                        }
                                                        float _5283 = _201 / float(uint((1 << _5193) - 1));
                                                        _200 = floatBitsToInt(_5283);
                                                    }
                                                    int _5289 = int(_4981 >> 8u) & 255;
                                                    int _202 = floatBitsToInt(_2781);
                                                    if (uint(_5289) != 0u)
                                                    {
                                                        if (uint(_5289) == 2u)
                                                        {
                                                            float _5306 = spvNClamp(_2781, 0.0, 1.0) * 16384.0;
                                                            float _5309 = floor(_5306);
                                                            float _5312 = _5309 * 0.0625;
                                                            float _5315 = _5312 + (-0.5);
                                                            float _5320 = _5309 * 6.103515625e-05;
                                                            float _5327 = _5315 + (-_5320);
                                                            float _5330 = ceil(_5327);
                                                            float _5338 = 0.0 + ((_5330 < 192.0) ? 0.0 : 1.0);
                                                            float _5347 = _5338 + ((_5330 < 512.0) ? 0.0 : 1.0);
                                                            float _5356 = _5347 + ((_5330 < 832.0) ? 0.0 : 1.0);
                                                            float _5361 = _5356 / 3.0;
                                                            _202 = floatBitsToInt(_5361);
                                                        }
                                                        else
                                                        {
                                                            int _5367 = (123 - _5289) << 23;
                                                            float _5374 = spvNClamp(_2781, 0.0, 1.0) * uintBitsToFloat(uint((_5289 + 131) << 23));
                                                            float _5377 = floor(_5374);
                                                            if (uint(_5289) > 10u)
                                                            {
                                                                float _5385 = _5377 * 0.0625;
                                                                float _5388 = floor(_5385);
                                                                float _5395 = _5385 + (-_5388);
                                                                float _5400 = _5377 * uintBitsToFloat(uint(_5367));
                                                                float _5407 = _5395 + (-_5400);
                                                                float _5410 = _5407 + (-0.5);
                                                                float _5417 = _5388 + ceil(_5410);
                                                                _203 = _5417;
                                                            }
                                                            else
                                                            {
                                                                float _5420 = _5377 * 0.0625;
                                                                float _5423 = _5420 + (-0.5);
                                                                float _5428 = _5377 * uintBitsToFloat(uint(_5367));
                                                                float _5435 = _5423 + (-_5428);
                                                                _203 = ceil(_5435);
                                                            }
                                                            float _5448 = _203 / float(uint((1 << _5289) - 1));
                                                            _202 = floatBitsToInt(_5448);
                                                        }
                                                    }
                                                    _192 = _196;
                                                    _193 = _198;
                                                    _194 = _200;
                                                    _195 = _202;
                                                }
                                                _89.x = uintBitsToFloat(uint(_192));
                                                _89.y = uintBitsToFloat(uint(_193));
                                                _89.z = uintBitsToFloat(uint(_194));
                                                _89.w = uintBitsToFloat(uint(_195));
                                                return;
                                            }
                                        }
                                    }
                                    if (!_190)
                                    {
                                        if (!_191)
                                        {
                                            float _5481 = _1572 + (-uintBitsToFloat(_3803.y));
                                            float _5488 = _1933 + (-uintBitsToFloat(_3803.x));
                                            float _5495 = _1952 + (-uintBitsToFloat(_3803.z));
                                            float _5498 = _3253 * 2.0;
                                            float _5502 = _5481 * _5481;
                                            float _5507 = fma(_2488, _5498, _2764);
                                            float _5517 = fma(_2555, _5498, _2665);
                                            float _5522 = fma(_2581, _5498, _2781);
                                            float _5527 = fma(_5495, _5495, fma(_5488, _5488, _5502));
                                            float _5530 = inversesqrt(_5527);
                                            float _5533 = sqrt(_5527);
                                            float _5537 = _5488 * _5530;
                                            float _5541 = _5481 * _5530;
                                            float _5545 = _5495 * _5530;
                                            float _5549 = _5533 * _5537;
                                            float _5553 = _5533 * _5541;
                                            float _5557 = _5533 * _5545;
                                            float _5564 = (-uintBitsToFloat(_3696)) + _5533;
                                            float _5568 = _5549 * _5507;
                                            float _5584 = spvNMax(_5564, 0.001000000047497451305389404296875);
                                            float _5592 = fma(-_5557, _5522, fma(-_5553, _5517, -_5568));
                                            float _5601 = fma(_5517, _5592, _5553);
                                            float _5606 = fma(_5507, _5592, _5549);
                                            float _5611 = fma(_5522, _5592, _5557);
                                            float _5618 = _2555 * (-_5541);
                                            float _5622 = _5601 * _5601;
                                            float _5625 = 1.0 / fma(_5584, _5584, 1.0);
                                            float _5646 = fma(_2581, -_5545, fma(_2488, -_5537, _5618));
                                            float _5658 = uintBitsToFloat(_3803.w) * sqrt(fma(_5611, _5611, fma(_5606, _5606, _5622)));
                                            float _5661 = 1.0 / _5658;
                                            float _5664 = 0.0 + _5661;
                                            float _5667 = spvNClamp(_5664, 0.0, 1.0);
                                            float _5675 = fma(_5601, _5667, -_5553);
                                            float _5683 = fma(_5606, _5667, -_5549);
                                            float _5691 = fma(_5611, _5667, -_5557);
                                            float _5695 = uintBitsToFloat(_3803.w) * _5533;
                                            float _5699 = _5675 * _5675;
                                            float _5703 = uintBitsToFloat(_3746.w) * _5533;
                                            float _5706 = 1.0 / _5695;
                                            float _5715 = _5703 * _5703;
                                            float _5730 = spvNClamp(fma(-_5715, _5715, 1.0), 0.0, 1.0);
                                            float _5734 = _5730 * _5730;
                                            float _5737 = inversesqrt(fma(_5691, _5691, fma(_5683, _5683, _5699)));
                                            float _5747 = 1.0 / spvNClamp(fma(_5706, 0.3333333432674407958984375, _3278), 0.0, 1.0);
                                            float _5751 = _5675 * _5737;
                                            float _5755 = _5683 * _5737;
                                            float _5759 = _5691 * _5737;
                                            float _5766 = (-_2665) + _5751;
                                            float _5773 = (-_2764) + _5755;
                                            float _5780 = (-_2781) + _5759;
                                            float _5784 = _2555 * _5751;
                                            float _5788 = _5766 * _5766;
                                            float _5792 = _3278 * _5747;
                                            float _5806 = _5792 * _5792;
                                            float _5829 = spvNClamp(fma(_2581, _5759, fma(_2488, _5755, _5784)), 0.0, 1.0);
                                            float _5832 = inversesqrt(fma(_5780, _5780, fma(_5773, _5773, _5788)));
                                            float _5843 = fma(spvNClamp(fma(_3180, 2.1276595592498779296875, -0.063829787075519561767578125), 0.0, 1.0), 0.670000016689300537109375, 0.02999999932944774627685546875) * _5625;
                                            float _5847 = _5734 * _5625;
                                            float _5851 = _5806 * _5843;
                                            float _5855 = _5734 * _5851;
                                            float _5859 = _5766 * _5832;
                                            float _5863 = _5773 * _5832;
                                            float _5867 = _5780 * _5832;
                                            float _5871 = _5751 * _5859;
                                            float _5875 = _2555 * _5859;
                                            float _5893 = spvNClamp(fma(_5759, _5867, fma(_5755, _5863, _5871)), 0.0, 1.0);
                                            float _5901 = spvNClamp(fma(_2581, _5867, fma(_2488, _5863, _5875)), 0.0, 1.0);
                                            _153 = 1;
                                            _154 = _5893;
                                            _155 = _5829;
                                            _156 = _3274;
                                            _157 = _5901;
                                            _158 = _5646;
                                            _159 = _5847;
                                            _160 = _5855;
                                            _161 = _3752;
                                            _162 = _3751;
                                            _163 = _3753;
                                            _164 = 1.0;
                                            _165 = _3751;
                                            _166 = _3752;
                                            _167 = _3753;
                                            _168 = floatBitsToInt(_144);
                                            _169 = _5855;
                                            _170 = _5893;
                                            _171 = _5901;
                                            _172 = _5829;
                                            _173 = _3274;
                                            _174 = _5847;
                                            _175 = _5646;
                                            _176 = 1.0;
                                        }
                                    }
                                    if ((false || _191) || _190)
                                    {
                                        if (!_190)
                                        {
                                            _191 = false;
                                            float _5920 = (-0.0) + unpackHalf2x16(_3746.z).y;
                                            float _5926 = (-0.0) + unpackHalf2x16(_3746.x).y;
                                            float _5932 = (-0.0) + unpackHalf2x16(_3746.z).x;
                                            float _5936 = _1572 * _5920;
                                            float _5942 = (-0.0) + unpackHalf2x16(_3803.x).y;
                                            float _5946 = _1572 * _5926;
                                            float _5952 = (-0.0) + unpackHalf2x16(_3746.x).x;
                                            float _5963 = (-0.0) + unpackHalf2x16(_3746.w).x;
                                            float _5967 = _1572 * _5942;
                                            float _5973 = (-0.0) + unpackHalf2x16(_3803.x).x;
                                            float _5984 = (-0.0) + unpackHalf2x16(_3746.y).x;
                                            float _5995 = (-0.0) + unpackHalf2x16(_3746.w).y;
                                            float _6006 = (-0.0) + unpackHalf2x16(_3803.y).x;
                                            float _6017 = (-0.0) + unpackHalf2x16(_3746.y).y;
                                            float _6021 = _5995 + fma(_1952, _5963, fma(_1933, _5932, _5936));
                                            float _6027 = (-0.0) + unpackHalf2x16(_3803.y).y;
                                            float _6036 = _6017 + fma(_1952, _5984, fma(_1933, _5952, _5946));
                                            float _6042 = abs(_6021) * 2.0;
                                            _204 = _6042;
                                            float _6046 = _6027 + fma(_1952, _6006, fma(_1933, _5973, _5967));
                                            float _6052 = abs(_6036) * 2.0;
                                            _205 = _6052;
                                            float _6058 = abs(_6046) * 2.0;
                                            _206 = _6058;
                                            _207 = ((_205 <= 1.0) && (!((_204 > 1.0) || isnan(_204)))) && (_206 <= 1.0);
                                        }
                                        if ((!_207) && (!_190))
                                        {
                                            _153 = 0;
                                            _154 = 0.0;
                                            _155 = 0.0;
                                            _156 = 0.0;
                                            _157 = 0.0;
                                            _158 = 0.0;
                                            _159 = 0.0;
                                            _160 = 0.0;
                                            _161 = 0.0;
                                            _162 = 0.0;
                                            _163 = 0.0;
                                            _164 = 0.0;
                                            _165 = 0.0;
                                            _166 = 0.0;
                                            _167 = 0.0;
                                            _168 = floatBitsToInt(_144);
                                            _169 = 0.0;
                                            _170 = 0.0;
                                            _171 = 0.0;
                                            _172 = 0.0;
                                            _173 = 0.0;
                                            _174 = 0.0;
                                            _175 = 0.0;
                                            _176 = 0.0;
                                        }
                                        else
                                        {
                                            if (!_190)
                                            {
                                                float _6105 = float(int(_3803.z >> 8u) & 255);
                                                float _6111 = float(floatBitsToInt(uintBitsToFloat(_3803.z)) & 255);
                                                float _6120 = (-_6105) + float(int(_3803.w >> 8u) & 255);
                                                float _6129 = (-_6111) + float(floatBitsToInt(_3811) & 255);
                                                float _6132 = float(int(_3803.z >> 16u) & 255);
                                                float _6137 = _6120 * 0.0039215688593685626983642578125;
                                                float _6143 = _6129 * 0.0039215688593685626983642578125;
                                                float _6153 = 1.0 / _6137;
                                                float _6165 = (-_6132) + float(int(_3803.w >> 16u) & 255);
                                                float _6173 = _6165 * 0.0039215688593685626983642578125;
                                                float _6176 = 1.0 / _6143;
                                                float _6179 = 1.0 / _6173;
                                                float _6183 = fma(_6105, -0.0039215688593685626983642578125, _204) * _6153;
                                                float _6186 = spvNClamp(_6183, 0.0, 1.0);
                                                float _6190 = _6186 * _6186;
                                                float _6194 = fma(_6111, -0.0039215688593685626983642578125, _205) * _6176;
                                                float _6197 = spvNClamp(_6194, 0.0, 1.0);
                                                float _6208 = (-uintBitsToFloat(_3860.x)) + 1.0;
                                                float _6212 = fma(_6132, -0.0039215688593685626983642578125, _206) * _6179;
                                                float _6215 = spvNClamp(_6212, 0.0, 1.0);
                                                float _6226 = 0.0 + sqrt(fma(_6215, _6215, fma(_6197, _6197, _6190)));
                                                _153 = 0;
                                                _154 = 0.0;
                                                _155 = 0.0;
                                                _156 = 0.0;
                                                _157 = 0.0;
                                                _158 = 0.0;
                                                _159 = 0.0;
                                                _160 = 0.0;
                                                _161 = 0.0;
                                                _162 = 0.0;
                                                _163 = 0.0;
                                                _164 = 0.0;
                                                _165 = 0.0;
                                                _166 = 0.0;
                                                _167 = 0.0;
                                                _168 = floatBitsToInt(fma(spvNClamp(_6226, 0.0, 1.0), _6208, uintBitsToFloat(_3860.x)));
                                                _169 = 0.0;
                                                _170 = 0.0;
                                                _171 = 0.0;
                                                _172 = 0.0;
                                                _173 = 0.0;
                                                _174 = 0.0;
                                                _175 = 0.0;
                                                _176 = 0.0;
                                            }
                                            if (false || _190)
                                            {
                                                _190 = false;
                                                if (_3620 != 103u)
                                                {
                                                    _153 = 0;
                                                    _154 = _136;
                                                    _155 = _134;
                                                    _156 = _133;
                                                    _157 = _135;
                                                    _158 = _131;
                                                    _159 = _132;
                                                    _160 = _137;
                                                    _161 = _125;
                                                    _162 = _124;
                                                    _163 = _126;
                                                    _164 = _130;
                                                    _165 = _124;
                                                    _166 = _125;
                                                    _167 = _126;
                                                    _168 = floatBitsToInt(_144);
                                                    _169 = _137;
                                                    _170 = _136;
                                                    _171 = _135;
                                                    _172 = _134;
                                                    _173 = _133;
                                                    _174 = _132;
                                                    _175 = _131;
                                                    _176 = _130;
                                                }
                                                else
                                                {
                                                    float _6252 = _1572 + (-uintBitsToFloat(_3803.y));
                                                    float _6259 = _1933 + (-uintBitsToFloat(_3803.x));
                                                    float _6262 = 1.0 / uintBitsToFloat(_3860.w);
                                                    float _6269 = _1952 + (-uintBitsToFloat(_3803.z));
                                                    float _6273 = _6252 * _6252;
                                                    float _6282 = uintBitsToFloat(_3860.y) * _6252;
                                                    float _6295 = inversesqrt(fma(_6269, _6269, fma(_6259, _6259, _6273)));
                                                    float _6304 = fma(uintBitsToFloat(_3860.z), _6269, fma(uintBitsToFloat(_3860.x), _6259, _6282)) * _6262;
                                                    float _6307 = spvNClamp(_6304, 0.0, 1.0);
                                                    float _6329 = (-_1572) + fma(uintBitsToFloat(_3860.y), _6307, uintBitsToFloat(_3803.y));
                                                    float _6336 = (-_1933) + fma(uintBitsToFloat(_3860.x), _6307, uintBitsToFloat(_3803.x));
                                                    float _6343 = (-_1952) + fma(uintBitsToFloat(_3860.z), _6307, uintBitsToFloat(_3803.z));
                                                    float _6347 = _6252 * _6295;
                                                    float _6351 = _6329 * _6329;
                                                    float _6355 = _6259 * _6295;
                                                    float _6359 = _6269 * _6295;
                                                    float _6369 = (-_2665) + (-_6347);
                                                    float _6384 = (-_2764) + (-_6355);
                                                    float _6394 = (-_2781) + (-_6359);
                                                    float _6398 = _6369 * _6369;
                                                    float _6413 = spvNMax(fma(_6343, _6343, fma(_6336, _6336, _6351)), 9.9999997473787516355514526367188e-05);
                                                    float _6424 = inversesqrt(fma(_6394, _6394, fma(_6384, _6384, _6398)));
                                                    float _6427 = inversesqrt(_6413);
                                                    float _6431 = uintBitsToFloat(_3746.w) * sqrt(_6413);
                                                    float _6435 = _6431 * _6431;
                                                    float _6439 = _6369 * _6424;
                                                    float _6443 = _6384 * _6424;
                                                    float _6447 = _6394 * _6424;
                                                    float _6454 = _2555 * (-_6347);
                                                    float _6461 = _6347 * (-_6439);
                                                    float _6465 = _2555 * _6439;
                                                    float _6475 = spvNClamp(fma(-_6435, _6435, 1.0), 0.0, 1.0);
                                                    float _6487 = _6329 * _6427;
                                                    float _6491 = _6336 * _6427;
                                                    float _6503 = _6343 * _6427;
                                                    float _6507 = _2555 * _6487;
                                                    float _6516 = _6427 * _6427;
                                                    float _6520 = _6475 * _6475;
                                                    float _6536 = spvNClamp(fma(_2581, -_6359, fma(_2488, -_6355, _6454)), 0.0, 1.0);
                                                    float _6547 = spvNClamp(fma(-_6359, _6447, fma(-_6355, _6443, _6461)), 0.0, 1.0);
                                                    float _6555 = spvNClamp(fma(_2581, _6447, fma(_2488, _6443, _6465)), 0.0, 1.0);
                                                    float _6560 = fma(_2581, _6503, fma(_2488, _6491, _6507));
                                                    float _6564 = _6516 * _6520;
                                                    _153 = 1;
                                                    _154 = _6547;
                                                    _155 = _6536;
                                                    _156 = _3274;
                                                    _157 = _6555;
                                                    _158 = _6560;
                                                    _159 = _6564;
                                                    _160 = 0.0;
                                                    _161 = _3752;
                                                    _162 = _3751;
                                                    _163 = _3753;
                                                    _164 = 1.0;
                                                    _165 = _3751;
                                                    _166 = _3752;
                                                    _167 = _3753;
                                                    _168 = floatBitsToInt(_144);
                                                    _169 = 0.0;
                                                    _170 = _6547;
                                                    _171 = _6555;
                                                    _172 = _6536;
                                                    _173 = _3274;
                                                    _174 = _6564;
                                                    _175 = _6560;
                                                    _176 = 1.0;
                                                }
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
                _208 = _168;
                float _209 = _143;
                float _210 = _142;
                float _211 = _141;
                float _212 = _140;
                float _213 = _139;
                float _214 = _138;
                if (uint(_153 & 1) != 0u)
                {
                    float _6598 = _3278 * _3278;
                    float _6601 = fma(_3180, 0.5, 0.5);
                    float _6611 = _6601 * 0.5;
                    float _6615 = _6611 * _6601;
                    float _6619 = fma(_154, -5.554729938507080078125, -6.9831600189208984375) * _154;
                    float _6625 = (-_6615) + 1.0;
                    _29 _6647 = _32(_42._m6[12u])._m0[5u];
                    float _6652 = _158 + uintBitsToFloat(_6647._m0[2].w);
                    float _6655 = spvNClamp(_6652, 0.0, 1.0);
                    float _6662 = 1.0 / fma(_6625, _155, _6615);
                    float _6668 = (-_6655) + 1.0;
                    _29 _6676 = _32(_42._m6[12u])._m0[5u];
                    float _6685 = 1.0 / fma(_6625, _156, _6615);
                    float _6689 = _6655 * fma(_6668, uintBitsToFloat(_6676._m0[3].x), _6655);
                    _29 _6692 = _32(_42._m6[12u])._m0[5u];
                    float _6696 = 1.0 + uintBitsToFloat(_6692._m0[2].w);
                    float _6702 = 1.0 / spvNMax(fma(fma(_6598, _157, -_157), _157, 1.0), 9.9999999747524270787835121154785e-07);
                    float _6705 = 1.0 / _6696;
                    float _6708 = _6662 * 0.25;
                    float _6712 = _6708 * _6685;
                    float _6719 = _3278 * _6702;
                    float _6726 = _6719 * _6719;
                    float _6731 = _6726 * 0.3183098733425140380859375;
                    float _6735 = spvNMin(_6689, 1.0) * _6705;
                    float _6738 = 0.0 + _158;
                    float _6741 = spvNClamp(_6738, 0.0, 1.0);
                    float _6745 = _6731 * spvNMax(0.0, _6712);
                    float _6749 = _1208 + _6741;
                    float _6756 = _6745 * _155;
                    float _6767 = _1207 + _6741;
                    float _6774 = _1209 + _6741;
                    float _6781 = _6735 * spvNClamp(_6749, 0.0, 1.0);
                    float _6785 = _6735 * spvNClamp(_6767, 0.0, 1.0);
                    float _6789 = _6735 * spvNClamp(_6774, 0.0, 1.0);
                    float _6791 = _3327 ? _3175 : 1.0;
                    float _6794 = fma(exp2(_6619), 0.959999978542327880859375, 0.039999999105930328369140625) * _6756;
                    float _6798 = _3263 * _6781;
                    float _6802 = _3258 * _6785;
                    float _6806 = _3268 * _6789;
                    float _6810 = _6791 * _159;
                    float _6814 = _6791 * _160;
                    float _6818 = _161 * _6810;
                    float _6822 = _162 * _6810;
                    float _6826 = _6794 * _6814;
                    float _6830 = _6798 * _6818;
                    float _6834 = _163 * _6810;
                    float _6838 = _6802 * _6822;
                    float _6842 = _164 * _6826;
                    float _6846 = _6806 * _6834;
                    float _6849 = _164 * 0.3183098733425140380859375;
                    _209 = fma(_6846, _6849, _143);
                    _210 = fma(_6830, _6849, _142);
                    _211 = fma(_6838, _6849, _141);
                    _212 = fma(_163, _6842, _140);
                    _213 = fma(_161, _6842, _139);
                    _214 = fma(_162, _6842, _138);
                }
                _215 = _209;
                _216 = _210;
                _217 = _211;
                _218 = _212;
                _219 = _213;
                _220 = _214;
                int _6887 = _123 + 1;
                _221 = _6887 >= _2113;
                if (_221)
                {
                    break;
                }
                _123 = _6887;
                _124 = _165;
                _125 = _166;
                _126 = _167;
                _127 = _163;
                _128 = _162;
                _129 = _161;
                _130 = _176;
                _131 = _175;
                _132 = _174;
                _133 = _173;
                _134 = _172;
                _135 = _171;
                _136 = _170;
                _137 = _169;
                _138 = _220;
                _139 = _219;
                _140 = _218;
                _141 = _217;
                _142 = _216;
                _143 = _215;
                _144 = intBitsToFloat(_208);
                _145 = _164;
                _146 = _160;
                _147 = _159;
                _148 = _158;
                _149 = _157;
                _150 = _156;
                _151 = _155;
                _152 = _154;
            } while (true);
        }
        _221 = false;
        _116 = intBitsToFloat(_208);
        _117 = _220;
        _118 = _219;
        _119 = _218;
        _120 = _217;
        _121 = _216;
        _122 = _215;
    }
    _29 _6929 = _32(_42._m6[13u])._m0[24u];
    float _6934 = _3180 * uintBitsToFloat(_6929._m0[1].x);
    float _6954 = 1.0 / spvNMax(abs(_3057), spvNMax(abs(_2845), abs(_3048)));
    float _6964 = 1.0 / spvNMax(abs(_2581), spvNMax(abs(_2488), abs(_2555)));
    float _6968 = _2845 * _6954;
    float _6972 = _3048 * _6954;
    float _6979 = _3057 * (-_6954);
    uint _6983 = _314 >> 20u;
    uint _6984 = uint(int(_314) & 1048575);
    vec4 _7007 = textureLod(nonuniformEXT(samplerCube(_70[(_6984 <= 1048575u) ? _6984 : 1048575u], _60[(_6983 <= 4095u) ? _6983 : 4095u])), vec3(isnan(_6968) ? 0.0 : _6968, isnan(_6972) ? 0.0 : _6972, isnan(_6979) ? 0.0 : _6979), _6934);
    float _7014 = _2488 * _6964;
    float _7021 = _2581 * (-_6964);
    float _7025 = _2555 * _6964;
    uint _7029 = _314 >> 20u;
    _29 _7031 = _32(_42._m6[13u])._m0[24u];
    uint _7034 = uint(int(_314) & 1048575);
    vec4 _7056 = textureLod(nonuniformEXT(samplerCube(_70[(_7034 <= 1048575u) ? _7034 : 1048575u], _60[(_7029 <= 4095u) ? _7029 : 4095u])), vec3(isnan(_7014) ? 0.0 : _7014, isnan(_7025) ? 0.0 : _7025, isnan(_7021) ? 0.0 : _7021), uintBitsToFloat(_7031._m0[1].x));
    float _7072 = _91.x * gl_FragCoord.w;
    float _7082 = _91.y * gl_FragCoord.w;
    float _7092 = _87.x * gl_FragCoord.w;
    float _7102 = _91.z * gl_FragCoord.w;
    float _7108 = (-_3180) + 1.0;
    float _7112 = _3175 * _116;
    float _7116 = _7108 * _7108;
    float _7127 = _7116 * _7116;
    _29 _7137 = _32(_42._m6[13u])._m0[17u];
    float _7142 = _7112 * uintBitsToFloat(_7137._m0[0].x);
    float _7173 = _7127 * fma(_7127, 1.894999980926513671875, -0.16879999637603759765625);
    float _7182 = fma(_2555, 0.5, 0.5);
    float _7192 = _1175 * _2972;
    float _7213 = 1.0 / gl_FragCoord.w;
    float _7216 = 0.0 + spvNMin(_7173, fma(_3274, fma(_3274, fma(_3274, -5.068999767303466796875, 8.40400028228759765625), -4.853000164031982421875), 0.990299999713897705078125));
    float _7219 = spvNClamp(_7216, 0.0, 1.0);
    float _7226 = (-_7219) + spvNClamp(fma(_3274, fma(_3274, 0.19390000402927398681640625, fma(_7127, 1.4040000438690185546875, -0.522800028324127197265625)), fma(_7127, fma(_7127, fma(_7127, 2.6610000133514404296875, -3.6029999256134033203125), 1.69900000095367431640625), 0.604499995708465576171875)), 0.0, 1.0);
    _29 _7234 = _32(_42._m6[13u])._m0[18u];
    _29 _7242 = _32(_42._m6[13u])._m0[18u];
    float _7247 = (-uintBitsToFloat(_7234._m0[2].x)) + uintBitsToFloat(_7242._m0[1].x);
    _29 _7250 = _32(_42._m6[13u])._m0[18u];
    float _7260 = _7213 * _7072;
    float _7264 = _7213 * _7082;
    float _7268 = _7213 * _7092;
    float _7272 = _7213 * _7102;
    float _7281 = _7268 * _7192;
    _29 _7285 = _32(_42._m6[13u])._m0[18u];
    _29 _7293 = _32(_42._m6[13u])._m0[18u];
    float _7298 = (-uintBitsToFloat(_7285._m0[2].y)) + uintBitsToFloat(_7293._m0[1].y);
    _29 _7302 = _32(_42._m6[13u])._m0[18u];
    _29 _7310 = _32(_42._m6[13u])._m0[18u];
    float _7315 = (-uintBitsToFloat(_7302._m0[2].z)) + uintBitsToFloat(_7310._m0[1].z);
    _29 _7318 = _32(_42._m6[13u])._m0[18u];
    _29 _7327 = _32(_42._m6[13u])._m0[18u];
    float _7347 = _3268 * fma(_7272, _7142, fma(_7182, _7315, uintBitsToFloat(_7327._m0[2].z)));
    _29 _7363 = _32(_42._m6[10u])._m0[16u];
    float _7368 = log2(abs(_7007.w)) * uintBitsToFloat(_7363._m0[0].y);
    _29 _7374 = _32(_42._m6[10u])._m0[16u];
    float _7379 = log2(abs(_7056.w)) * uintBitsToFloat(_7374._m0[0].y);
    _29 _7386 = _32(_42._m6[10u])._m0[16u];
    float _7391 = exp2(_7368) * uintBitsToFloat(_7386._m0[0].x);
    float _7395 = fma(_7226, 0.039999999105930328369140625, _7219) * _7391;
    float _7399 = _7281 * _7395;
    _29 _7402 = _32(_42._m6[10u])._m0[16u];
    float _7407 = exp2(_7379) * uintBitsToFloat(_7402._m0[0].x);
    float _7411 = _7007.z * _7395;
    float _7415 = _7007.x * _7399;
    _29 _7418 = _32(_42._m6[13u])._m0[17u];
    float _7425 = (-uintBitsToFloat(_7418._m0[0].x)) + 1.0;
    float _7429 = _7056.x * _7407;
    float _7433 = _7056.y * _7407;
    float _7437 = _7056.z * _7407;
    _29 _7440 = _32(_42._m6[14u])._m0[0u];
    float _7445 = _7425 * uintBitsToFloat(_7440._m0[2].x);
    float _7449 = _7007.y * _7399;
    float _7453 = _3258 * fma(_7260, _7142, fma(_7182, _7247, uintBitsToFloat(_7250._m0[2].x)));
    float _7457 = _3263 * fma(_7264, _7142, fma(_7182, _7298, uintBitsToFloat(_7318._m0[2].y)));
    float _7461 = _7281 * _7445;
    float _7465 = _3258 * _7429;
    float _7469 = _3263 * _7433;
    float _7473 = _3268 * _7437;
    float _7477 = _7411 * _7281;
    float _7482 = fma(_7465, _7461, _7453);
    float _7487 = fma(_7469, _7461, _7457);
    float _7492 = fma(_7473, _7461, _7347);
    _29 _7495 = _32(_42._m6[14u])._m0[0u];
    float _7500 = _7449 * uintBitsToFloat(_7495._m0[2].y);
    _29 _7503 = _32(_42._m6[14u])._m0[0u];
    float _7508 = _7415 * uintBitsToFloat(_7503._m0[2].y);
    _29 _7511 = _32(_42._m6[14u])._m0[0u];
    float _7516 = _7477 * uintBitsToFloat(_7511._m0[2].y);
    float _222 = _7465;
    if (!_1926)
    {
        _222 = _7500;
    }
    float _223 = _7453;
    if (!_1926)
    {
        _223 = _7508;
    }
    float _224 = _7457;
    if (!_1926)
    {
        _224 = _7516;
    }
    float _225 = _7482;
    float _226 = _7487;
    float _227 = _7492;
    float _228 = _117;
    float _229 = _118;
    float _230 = _119;
    float _231 = _223;
    float _232 = _222;
    float _233 = _224;
    if (_1926)
    {
        _29 _7534 = _32(_42._m6[13u])._m0[18u];
        _29 _7539 = _32(_42._m6[13u])._m0[18u];
        float _7545 = fma(_1952, uintBitsToFloat(_7534._m0[3].w), uintBitsToFloat(_7539._m0[3].z));
        _29 _7548 = _32(_42._m6[13u])._m0[18u];
        _29 _7553 = _32(_42._m6[13u])._m0[18u];
        float _7559 = fma(_1933, uintBitsToFloat(_7548._m0[3].w), uintBitsToFloat(_7553._m0[3].x));
        _29 _7562 = _32(_42._m6[13u])._m0[18u];
        _29 _7567 = _32(_42._m6[13u])._m0[18u];
        float _7573 = fma(_1572, uintBitsToFloat(_7562._m0[3].w), uintBitsToFloat(_7567._m0[3].y));
        uint _7578 = _302 >> 20u;
        uint _7579 = uint(int(_302) & 1048575);
        float _7595 = isnan(_7559) ? 0.0 : _7559;
        float _7597 = isnan(_7573) ? 0.0 : _7573;
        float _7599 = isnan(_7545) ? 0.0 : _7545;
        vec3 _7600 = vec3(_7595, _7597, _7599);
        vec3 _7605 = texture(nonuniformEXT(sampler3D(_75[(_7579 <= 1048575u) ? _7579 : 1048575u], _60[(_7578 <= 4095u) ? _7578 : 4095u])), vec3(_7595, _7597, _7599)).xyz;
        int _7609 = _1855 << 5;
        float _7611 = _1809 + 9.9999997473787516355514526367188e-05;
        _29 _7619 = _32(_42._m6[13u])._m0[19u];
        float _7624 = (-_1572) + uintBitsToFloat(_7619._m0[3].x);
        uint _7630 = uint(_7609 + 740) >> 2u;
        uint _7634 = _26(_42._m6[13u])._m0[_7630 >> 2u][_7630 & 3u];
        _29 _7641 = _32(_42._m6[13u])._m0[14u];
        float _7646 = _7264 * uintBitsToFloat(_7641._m0[0].y);
        _29 _7649 = _32(_42._m6[13u])._m0[14u];
        float _7654 = _7260 * uintBitsToFloat(_7649._m0[0].y);
        _29 _7657 = _32(_42._m6[13u])._m0[14u];
        float _7662 = _7272 * uintBitsToFloat(_7657._m0[0].y);
        float _7666 = _3286 + (-1.0);
        float _7669 = fma(_1556, uintBitsToFloat(_2005._m0[0].z), _1866) + 1.0;
        _29 _7676 = _32(_42._m6[13u])._m0[19u];
        float _7681 = _3263 * uintBitsToFloat(_7676._m0[0].y);
        uint _7685 = uint(_7609 + 720) >> 2u;
        uint _7689 = _26(_42._m6[13u])._m0[_7685 >> 2u][_7685 & 3u];
        uint _7693 = uint(int(_7685) + 1);
        uint _7697 = _26(_42._m6[13u])._m0[_7693 >> 2u][_7693 & 3u];
        uint _7701 = uint(_7609 + 728) >> 2u;
        uint _7705 = _26(_42._m6[13u])._m0[_7701 >> 2u][_7701 & 3u];
        float _7712 = _7611 + (-floor(_7611));
        float _7724 = _7646 * 0.586610972881317138671875;
        float _7727 = (!(_7712 >= 0.5)) ? _1835 : _7624;
        float _7738 = _7727 * 2.0;
        float _7750 = fma(_7662, 0.114477999508380889892578125, fma(_7654, 0.298911988735198974609375, _7724)) + (-1.0);
        _29 _7753 = _32(_42._m6[13u])._m0[17u];
        float _7766 = _1835 * uintBitsToFloat(_7634);
        float _7771 = fma(floor(fma(_1809, 2.0, 0.00019999999494757503271102905273438)), -0.5, _7611) * 10.0;
        float _7778 = _7766 * (-uintBitsToFloat(_7689));
        float _7784 = 0.0 + (-_7727);
        float _7792 = _7727 * 0.0476190485060214996337890625;
        float _7802 = _7766 * (-uintBitsToFloat(_7697));
        float _7805 = exp2(_7778);
        float _7815 = (-spvNClamp(_7792, 0.0, 1.0)) + 1.0;
        float _7822 = _7766 * (-uintBitsToFloat(_7705));
        _29 _7826 = _32(_42._m6[13u])._m0[19u];
        _29 _7835 = _32(_42._m6[13u])._m0[19u];
        float _7840 = _3268 * uintBitsToFloat(_7835._m0[0].z);
        float _7844 = spvNMax(spvNClamp(_7784, 0.0, 1.0), spvNClamp(_7738, 0.0, 1.0)) * _7815;
        float _7847 = exp2(_7802);
        float _7851 = _7844 * fma(_7666, uintBitsToFloat(_7826._m0[0].w), 1.0);
        float _7855 = spvNClamp(_7669, 0.0, 1.0) * _7851;
        float _7858 = exp2(_7822);
        float _7862 = _7482 * _7805;
        float _7866 = fma(_7750, uintBitsToFloat(_7753._m0[0].x), 1.0) * _7855;
        _29 _7870 = _32(_42._m6[13u])._m0[19u];
        float _7875 = _3258 * uintBitsToFloat(_7870._m0[0].x);
        float _7879 = _7508 * _7805;
        float _7883 = _7771 * _7866;
        float _7887 = _7487 * _7847;
        float _7891 = _7500 * _7847;
        float _7895 = _7492 * _7858;
        float _7899 = _7605.x * _7875;
        float _7903 = _7605.y * _7681;
        float _7907 = _7605.z * _7840;
        float _7911 = _7516 * _7858;
        _225 = _7862;
        _226 = _7887;
        _227 = _7895;
        _228 = fma(_7899, _7883, _117);
        _229 = fma(_7903, _7883, _118);
        _230 = fma(_7907, _7883, _119);
        _231 = _7879;
        _232 = _7891;
        _233 = _7911;
    }
    float _7939 = _120 + _225;
    float _7943 = _121 + _226;
    float _7947 = _122 + _227;
    float _7951 = _7939 + _228;
    float _7955 = _7943 + _229;
    float _7959 = _7947 + _230;
    float _7963 = _7951 + _231;
    float _7967 = _7955 + _232;
    float _7971 = _7959 + _233;
    _29 _7975 = _32(_42._m6[12u])._m0[6u];
    float _7980 = _1206.w * uintBitsToFloat(_7975._m0[2].w);
    uint _7986 = _35(_42._m0)._m0[100u].x;
    float _7987 = uintBitsToFloat(_7986);
    int _234 = floatBitsToInt(_7963);
    int _235 = floatBitsToInt(_7967);
    int _236 = floatBitsToInt(_7971);
    int _237 = floatBitsToInt(_7980);
    if (_7986 != 0u)
    {
        int _7996 = floatBitsToInt(_7987) & 255;
        int _238 = floatBitsToInt(_7963);
        if (uint(_7996) != 0u)
        {
            int _8005 = (123 - _7996) << 23;
            float _8012 = spvNClamp(_7963, 0.0, 1.0) * uintBitsToFloat(uint((_7996 + 131) << 23));
            float _8015 = floor(_8012);
            float _239;
            if (uint(_7996) > 10u)
            {
                float _8023 = _8015 * 0.0625;
                float _8026 = floor(_8023);
                float _8033 = _8023 + (-_8026);
                float _8038 = _8015 * uintBitsToFloat(uint(_8005));
                float _8045 = _8033 + (-_8038);
                float _8048 = _8045 + (-0.5);
                float _8055 = _8026 + ceil(_8048);
                _239 = _8055;
            }
            else
            {
                float _8058 = _8015 * 0.0625;
                float _8061 = _8058 + (-0.5);
                float _8066 = _8015 * uintBitsToFloat(uint(_8005));
                float _8073 = _8061 + (-_8066);
                _239 = ceil(_8073);
            }
            float _8086 = _239 / float(uint((1 << _7996) - 1));
            _238 = floatBitsToInt(_8086);
        }
        int _8091 = floatBitsToInt(_7987) & 255;
        int _240 = floatBitsToInt(_7967);
        if (uint(_8091) != 0u)
        {
            int _8100 = (123 - _8091) << 23;
            float _8107 = spvNClamp(_7967, 0.0, 1.0) * uintBitsToFloat(uint((_8091 + 131) << 23));
            float _8110 = floor(_8107);
            float _241;
            if (uint(_8091) > 10u)
            {
                float _8118 = _8110 * 0.0625;
                float _8121 = floor(_8118);
                float _8128 = _8118 + (-_8121);
                float _8133 = _8110 * uintBitsToFloat(uint(_8100));
                float _8140 = _8128 + (-_8133);
                float _8143 = _8140 + (-0.5);
                float _8150 = _8121 + ceil(_8143);
                _241 = _8150;
            }
            else
            {
                float _8153 = _8110 * 0.0625;
                float _8156 = _8153 + (-0.5);
                float _8161 = _8110 * uintBitsToFloat(uint(_8100));
                float _8168 = _8156 + (-_8161);
                _241 = ceil(_8168);
            }
            float _8181 = _241 / float(uint((1 << _8091) - 1));
            _240 = floatBitsToInt(_8181);
        }
        int _8186 = floatBitsToInt(_7987) & 255;
        int _242 = floatBitsToInt(_7971);
        if (uint(_8186) != 0u)
        {
            int _8195 = (123 - _8186) << 23;
            float _8202 = spvNClamp(_7971, 0.0, 1.0) * uintBitsToFloat(uint((_8186 + 131) << 23));
            float _8205 = floor(_8202);
            float _243;
            if (uint(_8186) > 10u)
            {
                float _8213 = _8205 * 0.0625;
                float _8216 = floor(_8213);
                float _8223 = _8213 + (-_8216);
                float _8228 = _8205 * uintBitsToFloat(uint(_8195));
                float _8235 = _8223 + (-_8228);
                float _8238 = _8235 + (-0.5);
                float _8245 = _8216 + ceil(_8238);
                _243 = _8245;
            }
            else
            {
                float _8248 = _8205 * 0.0625;
                float _8251 = _8248 + (-0.5);
                float _8256 = _8205 * uintBitsToFloat(uint(_8195));
                float _8263 = _8251 + (-_8256);
                _243 = ceil(_8263);
            }
            float _8276 = _243 / float(uint((1 << _8186) - 1));
            _242 = floatBitsToInt(_8276);
        }
        int _8282 = int(_7986 >> 8u) & 255;
        int _244 = floatBitsToInt(_7980);
        if (uint(_8282) != 0u)
        {
            if (uint(_8282) == 2u)
            {
                float _8297 = spvNClamp(_7980, 0.0, 1.0) * 16384.0;
                float _8300 = floor(_8297);
                float _8303 = _8300 * 0.0625;
                float _8306 = _8303 + (-0.5);
                float _8309 = _8300 * 6.103515625e-05;
                float _8316 = _8306 + (-_8309);
                float _8319 = ceil(_8316);
                float _8325 = 0.0 + ((_8319 < 192.0) ? 0.0 : 1.0);
                float _8332 = _8325 + ((_8319 < 512.0) ? 0.0 : 1.0);
                float _8339 = _8332 + ((_8319 < 832.0) ? 0.0 : 1.0);
                float _8342 = _8339 / 3.0;
                _244 = floatBitsToInt(_8342);
            }
            else
            {
                int _8348 = (123 - _8282) << 23;
                float _8355 = spvNClamp(_7980, 0.0, 1.0) * uintBitsToFloat(uint((_8282 + 131) << 23));
                float _8358 = floor(_8355);
                float _245;
                if (uint(_8282) > 10u)
                {
                    float _8366 = _8358 * 0.0625;
                    float _8369 = floor(_8366);
                    float _8376 = _8366 + (-_8369);
                    float _8381 = _8358 * uintBitsToFloat(uint(_8348));
                    float _8388 = _8376 + (-_8381);
                    float _8391 = _8388 + (-0.5);
                    float _8398 = _8369 + ceil(_8391);
                    _245 = _8398;
                }
                else
                {
                    float _8401 = _8358 * 0.0625;
                    float _8404 = _8401 + (-0.5);
                    float _8409 = _8358 * uintBitsToFloat(uint(_8348));
                    float _8416 = _8404 + (-_8409);
                    _245 = ceil(_8416);
                }
                float _8429 = _245 / float(uint((1 << _8282) - 1));
                _244 = floatBitsToInt(_8429);
            }
        }
        _234 = _238;
        _235 = _240;
        _236 = _242;
        _237 = _244;
    }
    _89.x = uintBitsToFloat(uint(_234));
    _89.y = uintBitsToFloat(uint(_235));
    _89.z = uintBitsToFloat(uint(_236));
    _89.w = uintBitsToFloat(uint(_237));
}

