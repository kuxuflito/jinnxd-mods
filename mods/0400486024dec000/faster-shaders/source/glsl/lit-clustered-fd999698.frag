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

layout(location = 4) in vec4 _80;
layout(location = 7) in vec4 _81;
layout(location = 0) flat in vec4 _82;
layout(location = 6) in vec4 _83;
layout(location = 3) in vec4 _84;
layout(location = 5) in vec4 _85;
layout(location = 11) in vec4 _88;
layout(location = 1) in vec4 _89;
layout(location = 10) in vec4 _90;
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
    uint64_t _322 = _23(_42._m1[1u])._m0[8u];
    uint _323 = uint(_322);
    uint64_t _325 = _23(_42._m1[1u])._m0[9u];
    uint _326 = uint(_325);
    uint64_t _328 = _23(_42._m1[1u])._m0[10u];
    uint _329 = uint(_328);
    uint64_t _331 = _23(_42._m1[1u])._m0[11u];
    uint _332 = uint(_331);
    uint64_t _334 = _23(_42._m1[1u])._m0[12u];
    uint _335 = uint(_334);
    uint64_t _337 = _23(_42._m1[1u])._m0[13u];
    uint _338 = uint(_337);
    uint64_t _340 = _23(_42._m1[1u])._m0[14u];
    uint _341 = uint(_340);
    uint64_t _343 = _23(_42._m1[1u])._m0[15u];
    uint _344 = uint(_343);
    uint64_t _347 = _23(_42._m1[1u])._m0[16u];
    uint _348 = uint(_347);
    uint64_t _351 = _23(_42._m1[1u])._m0[17u];
    uint _352 = uint(_351);
    bool _250 = false;
    bool _212 = false;
    bool _213 = false;
    float _367 = _80.y * gl_FragCoord.w;
    float _377 = _80.x * gl_FragCoord.w;
    float _388 = _80.z * gl_FragCoord.w;
    float _398 = _81.z * gl_FragCoord.w;
    float _408 = _81.y * gl_FragCoord.w;
    _29 _411 = _32(_42._m6[11u])._m0[1u];
    _29 _415 = _32(_42._m6[10u])._m0[0u];
    float _420 = uintBitsToFloat(_411._m0[0].y) * uintBitsToFloat(_415._m0[1].y);
    _29 _423 = _32(_42._m6[11u])._m0[1u];
    _29 _427 = _32(_42._m6[10u])._m0[0u];
    float _432 = uintBitsToFloat(_423._m0[0].y) * uintBitsToFloat(_427._m0[0].y);
    _29 _435 = _32(_42._m6[11u])._m0[1u];
    _29 _439 = _32(_42._m6[10u])._m0[0u];
    float _444 = uintBitsToFloat(_435._m0[0].y) * uintBitsToFloat(_439._m0[2].y);
    _29 _447 = _32(_42._m6[11u])._m0[1u];
    _29 _451 = _32(_42._m6[10u])._m0[0u];
    _29 _460 = _32(_42._m6[11u])._m0[1u];
    _29 _464 = _32(_42._m6[10u])._m0[0u];
    _29 _473 = _32(_42._m6[11u])._m0[1u];
    _29 _477 = _32(_42._m6[10u])._m0[0u];
    _29 _487 = _32(_42._m6[11u])._m0[1u];
    _29 _491 = _32(_42._m6[10u])._m0[0u];
    _29 _500 = _32(_42._m6[11u])._m0[1u];
    _29 _504 = _32(_42._m6[10u])._m0[0u];
    _29 _513 = _32(_42._m6[11u])._m0[1u];
    _29 _517 = _32(_42._m6[10u])._m0[0u];
    _29 _527 = _32(_42._m6[10u])._m0[0u];
    float _532 = fma(uintBitsToFloat(_487._m0[0].z), uintBitsToFloat(_491._m0[1].z), fma(uintBitsToFloat(_447._m0[0].x), uintBitsToFloat(_451._m0[1].x), _420)) + uintBitsToFloat(_527._m0[1].w);
    _29 _535 = _32(_42._m6[10u])._m0[0u];
    float _540 = fma(uintBitsToFloat(_500._m0[0].z), uintBitsToFloat(_504._m0[0].z), fma(uintBitsToFloat(_460._m0[0].x), uintBitsToFloat(_464._m0[0].x), _432)) + uintBitsToFloat(_535._m0[0].w);
    _29 _543 = _32(_42._m6[10u])._m0[0u];
    float _548 = fma(uintBitsToFloat(_513._m0[0].z), uintBitsToFloat(_517._m0[2].z), fma(uintBitsToFloat(_473._m0[0].x), uintBitsToFloat(_477._m0[2].x), _444)) + uintBitsToFloat(_543._m0[2].w);
    float _558 = _81.x * gl_FragCoord.w;
    float _563 = 1.0 / gl_FragCoord.w;
    float _567 = _80.y;
    float _571 = _80.x;
    float _575 = _80.z;
    float _579 = _81.y;
    _29 _582 = _32(_42._m6[10u])._m0[0u];
    float _587 = _567 * uintBitsToFloat(_582._m0[1].y);
    _29 _590 = _32(_42._m6[10u])._m0[0u];
    float _595 = _567 * uintBitsToFloat(_590._m0[2].y);
    _29 _598 = _32(_42._m6[10u])._m0[0u];
    _29 _607 = _32(_42._m6[10u])._m0[0u];
    float _612 = _567 * uintBitsToFloat(_607._m0[0].y);
    _29 _615 = _32(_42._m6[10u])._m0[0u];
    _29 _624 = _32(_42._m6[10u])._m0[0u];
    _29 _633 = _32(_42._m6[10u])._m0[0u];
    _29 _642 = _32(_42._m6[10u])._m0[0u];
    float _652 = _532 + fma(_575, uintBitsToFloat(_624._m0[1].z), fma(_571, uintBitsToFloat(_598._m0[1].x), _587));
    _29 _655 = _32(_42._m6[10u])._m0[0u];
    float _665 = _548 + fma(_575, uintBitsToFloat(_642._m0[2].z), fma(_571, uintBitsToFloat(_615._m0[2].x), _595));
    uint _675 = _35(_42._m0)._m0[12u].x;
    float _679 = gl_FragCoord.x / uintBitsToFloat(_675);
    uint _686 = _35(_42._m0)._m0[10u].x;
    float _693 = _679 + (-uintBitsToFloat(_686));
    uint _702 = _35(_42._m0)._m0[12u].x;
    float _706 = gl_FragCoord.y / uintBitsToFloat(_702);
    uint _713 = _35(_42._m0)._m0[10u].y;
    float _720 = _706 + (-uintBitsToFloat(_713));
    float _724 = _540 + fma(_575, uintBitsToFloat(_655._m0[0].z), fma(_571, uintBitsToFloat(_633._m0[0].x), _612));
    _29 _728 = _32(_42._m6[10u])._m0[9u];
    float _733 = _652 * uintBitsToFloat(_728._m0[1].y);
    _29 _737 = _32(_42._m6[10u])._m0[10u];
    float _742 = _652 * uintBitsToFloat(_737._m0[0].y);
    float _746 = _81.z;
    _29 _750 = _32(_42._m6[10u])._m0[9u];
    float _755 = _652 * uintBitsToFloat(_750._m0[3].y);
    _29 _759 = _32(_42._m6[10u])._m0[9u];
    _29 _769 = _32(_42._m6[10u])._m0[10u];
    _29 _779 = _32(_42._m6[10u])._m0[9u];
    float _784 = _652 * uintBitsToFloat(_779._m0[2].y);
    _29 _788 = _32(_42._m6[10u])._m0[9u];
    _29 _798 = _32(_42._m6[10u])._m0[9u];
    _29 _808 = _32(_42._m6[10u])._m0[10u];
    float _817 = roundEven(_746);
    float _836 = isnan(_817) ? 0.0 : intBitsToFloat((_817 >= 65536.0) ? 65535 : ((_817 < 0.0) ? 0 : int(uint(_817))));
    _29 _839 = _32(_42._m6[10u])._m0[9u];
    _29 _849 = _32(_42._m6[10u])._m0[9u];
    float _854 = fma(_665, uintBitsToFloat(_798._m0[1].z), fma(_724, uintBitsToFloat(_759._m0[1].x), _733)) + uintBitsToFloat(_849._m0[1].w);
    _29 _858 = _32(_42._m6[10u])._m0[10u];
    float _863 = fma(_665, uintBitsToFloat(_808._m0[0].z), fma(_724, uintBitsToFloat(_769._m0[0].x), _742)) + uintBitsToFloat(_858._m0[0].w);
    _29 _867 = _32(_42._m6[10u])._m0[8u];
    float _872 = _652 * uintBitsToFloat(_867._m0[3].y);
    _29 _876 = _32(_42._m6[10u])._m0[9u];
    float _881 = fma(_665, uintBitsToFloat(_839._m0[3].z), fma(_724, uintBitsToFloat(_788._m0[3].x), _755)) + uintBitsToFloat(_876._m0[3].w);
    _29 _885 = _32(_42._m6[10u])._m0[9u];
    float _890 = _652 * uintBitsToFloat(_885._m0[0].y);
    _29 _894 = _32(_42._m6[10u])._m0[9u];
    float _903 = 1.0 / _854;
    _29 _907 = _32(_42._m6[10u])._m0[8u];
    _29 _917 = _32(_42._m6[10u])._m0[9u];
    _29 _927 = _32(_42._m6[10u])._m0[9u];
    _29 _937 = _32(_42._m6[10u])._m0[8u];
    _29 _947 = _32(_42._m6[10u])._m0[9u];
    _29 _957 = _32(_42._m6[10u])._m0[9u];
    float _962 = fma(_665, uintBitsToFloat(_927._m0[2].z), fma(_724, uintBitsToFloat(_894._m0[2].x), _784)) + uintBitsToFloat(_957._m0[2].w);
    float _965 = 1.0 / _863;
    _29 _969 = _32(_42._m6[10u])._m0[8u];
    float _974 = fma(_665, uintBitsToFloat(_937._m0[3].z), fma(_724, uintBitsToFloat(_907._m0[3].x), _872)) + uintBitsToFloat(_969._m0[3].w);
    _29 _978 = _32(_42._m6[10u])._m0[9u];
    float _983 = fma(_665, uintBitsToFloat(_947._m0[0].z), fma(_724, uintBitsToFloat(_917._m0[0].x), _890)) + uintBitsToFloat(_978._m0[0].w);
    _29 _987 = _32(_42._m6[10u])._m0[4u];
    float _992 = _693 * uintBitsToFloat(_987._m0[2].z);
    _29 _996 = _32(_42._m6[10u])._m0[4u];
    float _1001 = _720 * uintBitsToFloat(_996._m0[2].w);
    float _1005 = _974 * _903;
    float _1009 = _81.x;
    float _1013 = _983 * _903;
    uint _1020 = _323 >> 20u;
    uint _1021 = uint(int(_323) & 1048575);
    float _1039 = float(int(floatBitsToUint(_836)));
    float _1041 = isnan(_1009) ? 0.0 : _1009;
    float _1043 = isnan(_579) ? 0.0 : _579;
    vec2 _1047 = vec2(_1041, _1043);
    vec2 _1048 = dFdxCoarse(_1047);
    vec2 _1049 = dFdyCoarse(_1047);
    vec4 _1051 = texture(nonuniformEXT(sampler2DArray(_55[(_1021 <= 1048575u) ? _1021 : 1048575u], _60[(_1020 <= 4095u) ? _1020 : 4095u])), vec3(_1041, _1043, isnan(_1039) ? 0.0 : _1039));
    float _1058 = _881 * _965;
    float _1062 = _962 * _965;
    uint _1067 = _332 >> 20u;
    uint _1068 = uint(int(_332) & 1048575);
    float _1083 = isnan(_992) ? 0.0 : _992;
    float _1085 = isnan(_1001) ? 0.0 : _1001;
    vec2 _1086 = vec2(_1083, _1085);
    vec2 _1087 = dFdxCoarse(_1086);
    vec2 _1088 = dFdyCoarse(_1086);
    vec4 _1090 = texture(nonuniformEXT(sampler2D(_65[(_1068 <= 1048575u) ? _1068 : 1048575u], _60[(_1067 <= 4095u) ? _1067 : 4095u])), vec2(_1083, _1085));
    float _1091 = _1090.x;
    float _1092 = _1090.y;
    uint _1098 = _341 >> 20u;
    uint _1099 = uint(int(_341) & 1048575);
    float _1113 = isnan(_1005) ? 0.0 : _1005;
    float _1115 = isnan(_1013) ? 0.0 : _1013;
    vec2 _1116 = vec2(_1113, _1115);
    vec2 _1117 = dFdxCoarse(_1116);
    vec2 _1118 = dFdyCoarse(_1116);
    uint _1126 = _344 >> 20u;
    uint _1127 = uint(int(_344) & 1048575);
    float _1141 = isnan(_1062) ? 0.0 : _1062;
    float _1143 = isnan(_1058) ? 0.0 : _1058;
    vec2 _1144 = vec2(_1141, _1143);
    vec2 _1145 = dFdxCoarse(_1144);
    vec2 _1146 = dFdyCoarse(_1144);
    uint _1154 = _338 >> 20u;
    uint _1155 = uint(int(_338) & 1048575);
    float _1169 = isnan(_992) ? 0.0 : _992;
    float _1171 = isnan(_1001) ? 0.0 : _1001;
    vec2 _1172 = vec2(_1169, _1171);
    vec2 _1173 = dFdxCoarse(_1172);
    vec2 _1174 = dFdyCoarse(_1172);
    vec3 _1177 = texture(nonuniformEXT(sampler2D(_65[(_1155 <= 1048575u) ? _1155 : 1048575u], _60[(_1154 <= 4095u) ? _1154 : 4095u])), vec2(_1169, _1171)).yzw;
    uint _1183 = _329 >> 20u;
    uint _1184 = uint(int(_329) & 1048575);
    float _1199 = float(int(floatBitsToUint(_836)));
    float _1201 = isnan(_1009) ? 0.0 : _1009;
    float _1203 = isnan(_579) ? 0.0 : _579;
    vec2 _1206 = vec2(_1201, _1203);
    vec2 _1207 = dFdxCoarse(_1206);
    vec2 _1208 = dFdyCoarse(_1206);
    vec4 _1210 = texture(nonuniformEXT(sampler2DArray(_55[(_1184 <= 1048575u) ? _1184 : 1048575u], _60[(_1183 <= 4095u) ? _1183 : 4095u])), vec3(_1201, _1203, isnan(_1199) ? 0.0 : _1199));
    float _1211 = _1210.x;
    uint _1216 = _352 >> 20u;
    uint _1217 = uint(int(_352) & 1048575);
    float _1231 = isnan(_992) ? 0.0 : _992;
    float _1233 = isnan(_1001) ? 0.0 : _1001;
    vec2 _1234 = vec2(_1231, _1233);
    vec2 _1235 = dFdxCoarse(_1234);
    vec2 _1236 = dFdyCoarse(_1234);
    vec4 _1238 = texture(nonuniformEXT(sampler2D(_65[(_1217 <= 1048575u) ? _1217 : 1048575u], _60[(_1216 <= 4095u) ? _1216 : 4095u])), vec2(_1231, _1233));
    float _1241 = _1238.z;
    float _1242 = _1238.w;
    uint _1245 = _326 >> 20u;
    uint _1246 = uint(int(_326) & 1048575);
    float _1261 = float(int(floatBitsToUint(_836)));
    float _1263 = isnan(_1009) ? 0.0 : _1009;
    float _1265 = isnan(_579) ? 0.0 : _579;
    vec2 _1268 = vec2(_1263, _1265);
    vec2 _1269 = dFdxCoarse(_1268);
    vec2 _1270 = dFdyCoarse(_1268);
    vec2 _1273 = texture(nonuniformEXT(sampler2DArray(_55[(_1246 <= 1048575u) ? _1246 : 1048575u], _60[(_1245 <= 4095u) ? _1245 : 4095u])), vec3(_1263, _1265, isnan(_1261) ? 0.0 : _1261)).xy;
    _29 _1280 = _32(_42._m6[11u])._m0[1u];
    float _1285 = _567 + uintBitsToFloat(_1280._m0[0].y);
    float _1302 = 0.0 + _579;
    int _1308 = (((int(floatBitsToUint(_82.x) >> 8u) & 255) * 5) + int(min(uint(floatBitsToInt(_82.x) & 255), 3u))) << 4;
    float _1313 = (-spvNClamp(_1302, 0.0, 1.0)) + 1.0;
    uint _1318 = uint(_1308 + 16) >> 2u;
    uint _1322 = _26(_42._m6[15u])._m0[_1318 >> 2u][_1318 & 3u];
    uint _1327 = uint(int(_1318) + 1);
    uint _1331 = _26(_42._m6[15u])._m0[_1327 >> 2u][_1327 & 3u];
    uint _1339 = uint(_1308 + 24) >> 2u;
    uint _1343 = _26(_42._m6[15u])._m0[_1339 >> 2u][_1339 & 3u];
    _29 _1348 = _32(_42._m6[10u])._m0[37u];
    float _1353 = _665 * uintBitsToFloat(_1348._m0[3].x);
    float _1363 = fma(sqrt(_1313), 0.6349999904632568359375, 0.3650000095367431640625);
    _29 _1370 = _32(_42._m6[10u])._m0[37u];
    float _1378 = _1363 * uintBitsToFloat(_1322);
    float _1382 = _1363 * uintBitsToFloat(_1331);
    float _1386 = _992 * float(int(_1370._m0[1].y));
    float _1390 = _1363 * uintBitsToFloat(_1343);
    float _1393 = trunc(_1386);
    float _1416 = log2(spvNMax(_1353, 1.0)) * 0.693147182464599609375;
    _29 _1420 = _32(_42._m6[10u])._m0[37u];
    float _1425 = _1416 * uintBitsToFloat(_1420._m0[2].w);
    float _1428 = trunc(_1425);
    float _1444 = _1051.y * _1382;
    float _1448 = _1051.x * _1378;
    _29 _1452 = _32(_42._m6[10u])._m0[37u];
    float _1460 = _1051.z * _1390;
    _29 _1464 = _32(_42._m6[10u])._m0[3u];
    float _1469 = _1090.z + uintBitsToFloat(_1464._m0[0].w);
    _29 _1473 = _32(_42._m6[10u])._m0[3u];
    float _1482 = _1001 * float(int(_1452._m0[0].x));
    float _1496 = (-_1285) + _1469;
    float _1502 = trunc(_1482);
    float _1522 = spvNMin(spvNMax(0.0, _1090.w), 4.599999904632568359375);
    float _1524 = (spvNMin(-_665, _1092) > spvNMax(_1091, uintBitsToFloat(_1473._m0[2].x))) ? _1496 : 0.0;
    float _1526 = trunc(_1522);
    int _1539 = isnan(_1526) ? 0 : ((_1526 >= 2147483648.0) ? 2147483647 : ((_1526 < (-2147483648.0)) ? int(0x80000000) : int(_1526)));
    bool _1541 = _1524 > 0.0;
    float _97 = 0.0;
    if (!_1541)
    {
        _29 _1546 = _32(_42._m6[13u])._m0[1u];
        _97 = uintBitsToFloat(_1546._m0[1].x);
    }
    float _98 = 0.0;
    if (!_1541)
    {
        _29 _1556 = _32(_42._m6[13u])._m0[1u];
        _98 = uintBitsToFloat(_1556._m0[1].y);
    }
    float _99 = 0.0;
    if (!_1541)
    {
        _29 _1566 = _32(_42._m6[13u])._m0[1u];
        _99 = uintBitsToFloat(_1566._m0[1].z);
    }
    float _100 = _97;
    float _101 = _98;
    float _102 = _99;
    if (_1541)
    {
        int _1573 = _1539 << 5;
        _29 _1576 = _32(_42._m6[13u])._m0[5u];
        float _1583 = 1.0 / (-uintBitsToFloat(_1576._m0[3].y));
        uint _1589 = uint(_1573 + 736) >> 2u;
        uint _1593 = _26(_42._m6[13u])._m0[_1589 >> 2u][_1589 & 3u];
        uint _1599 = uint(_1573 + 720) >> 2u;
        uint _1603 = _26(_42._m6[13u])._m0[_1599 >> 2u][_1599 & 3u];
        uint _1607 = uint(int(_1599) + 1);
        uint _1611 = _26(_42._m6[13u])._m0[_1607 >> 2u][_1607 & 3u];
        float _1615 = _1524 * _1583;
        uint _1621 = uint(_1573 + 728) >> 2u;
        uint _1625 = _26(_42._m6[13u])._m0[_1621 >> 2u][_1621 & 3u];
        float _1629 = _1615 * uintBitsToFloat(_1593);
        float _1636 = _1629 * (-uintBitsToFloat(_1603));
        float _1643 = _1629 * (-uintBitsToFloat(_1611));
        float _1653 = _1629 * (-uintBitsToFloat(_1625));
        _29 _1662 = _32(_42._m6[13u])._m0[1u];
        float _1667 = exp2(_1636) * uintBitsToFloat(_1662._m0[1].x);
        _29 _1670 = _32(_42._m6[13u])._m0[1u];
        float _1675 = exp2(_1643) * uintBitsToFloat(_1670._m0[1].y);
        _29 _1678 = _32(_42._m6[13u])._m0[1u];
        float _1683 = exp2(_1653) * uintBitsToFloat(_1678._m0[1].z);
        _100 = _1667;
        _101 = _1675;
        _102 = _1683;
    }
    _29 _1695 = _32(_42._m6[10u])._m0[37u];
    _29 _1706 = _32(_42._m6[10u])._m0[37u];
    _29 _1713 = _32(_42._m6[10u])._m0[37u];
    _29 _1731 = _32(_42._m6[10u])._m0[37u];
    _29 _1739 = _32(_42._m6[10u])._m0[37u];
    _29 _1747 = _32(_42._m6[10u])._m0[37u];
    _29 _1754 = _32(_42._m6[10u])._m0[37u];
    int _1760 = ((((min(max(0, (isnan(_1428) ? 0 : ((_1428 >= 2147483648.0) ? 2147483647 : ((_1428 < (-2147483648.0)) ? int(0x80000000) : int(_1428))))), (int(_1713._m0[1].z) + (-1))) * int(_1739._m0[0].y)) + ((min(max(0, (isnan(_1502) ? 0 : ((_1502 >= 2147483648.0) ? 2147483647 : ((_1502 < (-2147483648.0)) ? int(0x80000000) : int(_1502))))), (int(_1706._m0[0].x) + (-1))) * int(_1731._m0[1].y)) + min(max(0, (isnan(_1393) ? 0 : ((_1393 >= 2147483648.0) ? 2147483647 : ((_1393 < (-2147483648.0)) ? int(0x80000000) : int(_1393))))), (int(_1695._m0[1].y) + (-1))))) * int(_1747._m0[0].w)) + int(_1754._m0[0].z)) << 2;
    _29 _1763 = _32(_42._m6[8u])._m0[20u];
    int _1767 = _1760 + int(_1763._m0[1].x);
    _29 _1776 = _32(_42._m6[8u])._m0[20u];
    uint _1781 = uint(_1767);
    uint _1795 = _35(_42._m0)._m0[108u].x;
    uint _1801 = _35(_42._m0)._m0[108u].y;
    uint64_t _1812 = _10(((uint64_t(_1801) << 32u) | uint64_t(_1795)) + (uint64_t(((uint(int(_1776._m0[1].y) + (int((uint(_1767) < uint(_1760)) ? 4294967295u : 0u) & 1)) << 2u) | (_1781 >> 30u)) & 1023u) * 16ul))._m0;
    uint _1818 = uintPointer(_1812 + uint64_t(_1781 & 1073741823u)).value;
    float _1828 = _83.x * gl_FragCoord.w;
    float _1838 = _84.x * gl_FragCoord.w;
    float _1848 = _83.z * gl_FragCoord.w;
    float _1858 = _84.z * gl_FragCoord.w;
    float _1868 = _83.y * gl_FragCoord.w;
    float _1878 = _85.x * gl_FragCoord.w;
    float _1888 = _84.y * gl_FragCoord.w;
    int _1893 = _1760 + 4;
    float _1899 = fma(_1273.y, 2.007874011993408203125, -1.007874011993408203125);
    float _1902 = fma(_1273.x, 2.007874011993408203125, -1.007874011993408203125);
    float _1912 = _88.x * gl_FragCoord.w;
    float _1922 = _88.y * gl_FragCoord.w;
    float _1926 = _1899 * _1899;
    float _1936 = _88.z * gl_FragCoord.w;
    bool _1942 = (_1091 != 0.0) || isnan(_1091);
    float _1954 = _1177.y * 6.283185482025146484375;
    float _1964 = _89.x * gl_FragCoord.w;
    float _1970 = (-texture(nonuniformEXT(sampler2D(_65[(_1099 <= 1048575u) ? _1099 : 1048575u], _60[(_1098 <= 4095u) ? _1098 : 4095u])), vec2(_1113, _1115)).x) + 1.0;
    _29 _1973 = _32(_42._m6[8u])._m0[20u];
    int _1977 = _1893 + int(_1973._m0[1].x);
    _29 _1985 = _32(_42._m6[8u])._m0[20u];
    uint _1990 = uint(_1977);
    uint _2000 = _35(_42._m0)._m0[108u].x;
    uint _2005 = _35(_42._m0)._m0[108u].y;
    uint64_t _2015 = _10(((uint64_t(_2005) << 32u) | uint64_t(_2000)) + (uint64_t(((uint(int(_1985._m0[1].y) + (int((uint(_1977) < uint(_1893)) ? 4294967295u : 0u) & 1)) << 2u) | (_1990 >> 30u)) & 1023u) * 16ul))._m0;
    uint _2020 = uintPointer(_2015 + uint64_t(_1990 & 1073741823u)).value;
    float _2021 = uintBitsToFloat(_2020);
    float _2025 = _1954 * 0.15915493667125701904296875;
    float _2029 = _83.x;
    float _2033 = _84.x;
    float _2037 = _83.z;
    float _2043 = (-fma(_1902, _1902, _1926)) + 1.0;
    float _2050 = _84.z;
    float _2054 = _83.y;
    float _2058 = _85.x;
    float _2062 = _2033 * _2037;
    float _2065 = sqrt(spvNClamp(_2043, 0.0, 1.0));
    float _2069 = _84.y;
    float _2073 = _2050 * _2054;
    float _2077 = _2058 * _1899;
    float _2089 = _2069 * _2029;
    float _2105 = _2077 * fma(_2050, _2029, -_2062);
    float _2117 = _2077 * fma(_2069, _2037, -_2073);
    float _2126 = _2077 * fma(_2033, _2054, -_2089);
    float _2135 = (!(uint(floatBitsToInt(uintBitsToFloat(gl_FrontFacing ? 4294967295u : 0u)) & 1) != 0u)) ? (-1.0) : 1.0;
    float _2159 = _90.x * gl_FragCoord.w;
    float _2163 = fma(_2069, _2065, fma(_2054, _1902, _2105)) * _2135;
    float _2172 = fma(_2033, _2065, fma(_2029, _1902, _2117)) * _2135;
    float _2182 = _90.y * gl_FragCoord.w;
    float _2186 = _2163 * _2163;
    float _2190 = fma(_2050, _2065, fma(_2037, _1902, _2126)) * _2135;
    float _2200 = _90.z * gl_FragCoord.w;
    _29 _2204 = _32(_42._m6[10u])._m0[3u];
    float _2209 = _2069 * uintBitsToFloat(_2204._m0[0].y);
    float _2218 = _88.z;
    _29 _2229 = _32(_42._m6[10u])._m0[3u];
    float _2252 = _1448 * 1.2000000476837158203125;
    _29 _2258 = _32(_42._m6[10u])._m0[3u];
    _29 _2268 = _32(_42._m6[13u])._m0[13u];
    float _2276 = inversesqrt(fma(_2190, _2190, fma(_2172, _2172, _2186)));
    bool _2287 = ((_1092 > (-_665)) && (!_1942)) || ((_1091 < (-_665)) && _1942);
    _29 _2289 = _32(_42._m6[11u])._m0[1u];
    float _2294 = _571 + uintBitsToFloat(_2289._m0[0].x);
    _29 _2297 = _32(_42._m6[11u])._m0[1u];
    float _2302 = _575 + uintBitsToFloat(_2297._m0[0].z);
    float _2306 = _2163 * _2276;
    float _2310 = _2172 * _2276;
    float _2314 = _2190 * _2276;
    float _2318 = _90.x;
    _29 _2321 = _32(_42._m6[10u])._m0[3u];
    float _2326 = _2306 * uintBitsToFloat(_2321._m0[0].y);
    _29 _2353 = _32(_42._m6[10u])._m0[3u];
    float _2363 = _90.y;
    float _2367 = _90.z;
    float _2371 = _88.y;
    _29 _2374 = _32(_42._m6[10u])._m0[3u];
    float _2380 = fma(_2314, uintBitsToFloat(_2374._m0[0].z), fma(_2310, uintBitsToFloat(_2353._m0[0].x), _2326));
    float _2384 = _88.x;
    float _2391 = _2367 + (-_2218);
    float _2398 = _2363 + (-_2371);
    float _2401 = 0.0 + _2380;
    float _2404 = spvNClamp(_2401, 0.0, 1.0);
    float _2411 = _2318 + (-_2384);
    float _2416 = fma(_2380, 0.5, 0.5);
    float _2419 = _2025 * 6.283185482025146484375;
    float _2426 = _2404 * _2404;
    float _2430 = _89.x;
    float _2445 = _2426 * 0.20000000298023223876953125;
    float _2453 = _2025 * 6.283185482025146484375;
    float _2461 = fma(_2318, _2445, fma(_2416, _2411, _2384));
    _29 _2465 = _32(_42._m6[12u])._m0[12u];
    float _2470 = _1177.z * uintBitsToFloat(_2465._m0[2].z);
    float _2473 = 0.0 + _1444;
    float _2481 = fma(_2363, _2445, fma(_2416, _2398, _2371));
    float _2486 = fma(_2367, _2445, fma(_2416, _2391, _2218));
    float _2492 = fma(fma(spvNClamp(_2252, 0.0, 1.0), 0.37999999523162841796875, -_1448), 0.77499997615814208984375, _1448);
    _29 _2506 = _32(_42._m6[13u])._m0[13u];
    float _2511 = _2470 * uintBitsToFloat(_2506._m0[3].z);
    float _2516 = _2492 + 0.014999999664723873138427734375;
    float _2525 = _1460 * 0.800000011920928955078125;
    float _2532 = fma(fma(spvNClamp(_2473, 0.0, 1.0), 0.37999999523162841796875, -_1444), 0.77499997615814208984375, _1444);
    float _2536 = _2511 * cos(_2419);
    float _2552 = _2532 * 0.586600005626678466796875;
    float _2555 = (!_2287) ? 0.0 : 1.0;
    _29 _2558 = _32(_42._m6[13u])._m0[13u];
    float _2563 = spvNMax(spvNMax(0.0, _2470), spvNMax(spvNMax(0.0, _1177.x), uintBitsToFloat(_2268._m0[3].y))) + uintBitsToFloat(_2558._m0[3].w);
    float _2566 = spvNClamp(_2563, 0.0, 1.0);
    float _2570 = fma(fma(spvNClamp(_2525, 0.0, 1.0), 0.37999999523162841796875, -_1460), 0.77499997615814208984375, _1460);
    float _2579 = _2532 + 0.014999999664723873138427734375;
    float _2585 = (-_2555) + 1.0;
    float _2592 = (-_2492) + spvNMin(_1448, _2516);
    float _2598 = fma(_2570, 0.1143999993801116943359375, fma(_2492, 0.29890000820159912109375, _2552));
    float _2602 = _2511 * sin(_2453);
    float _2606 = _2566 * _2585;
    float _2615 = _2598 * 77.0238037109375;
    float _2628 = spvNClamp(fma(_2598, 7.77405452728271484375, -6.77405452728271484375), 0.0, 1.0);
    _29 _2642 = _32(_42._m6[10u])._m0[3u];
    float _2647 = _2306 * uintBitsToFloat(_2642._m0[1].y);
    float _2653 = (-spvNClamp(_2615, 0.0, 1.0)) + 1.0;
    float _2660 = (-_2532) + spvNMin(_1444, _2579);
    float _2663 = spvNClamp(fma(_2606, 1.8181817531585693359375, -0.8181817531585693359375), 0.0, 1.0) * 0.5;
    _29 _2667 = _32(_42._m6[10u])._m0[3u];
    float _2678 = fma(_2653, _2592, _2492);
    _29 _2682 = _32(_42._m6[10u])._m0[2u];
    float _2687 = _2306 * uintBitsToFloat(_2682._m0[3].y);
    float _2692 = fma(_2663, fma(_2033, _2135, -_2310), _2310);
    float _2697 = fma(_2663, fma(_2050, _2135, -_2314), _2314);
    _29 _2704 = _32(_42._m6[10u])._m0[2u];
    float _2715 = fma(_2653, _2660, _2532);
    float _2720 = fma(_2663, fma(_2069, _2135, -_2306), _2306);
    _29 _2723 = _32(_42._m6[10u])._m0[0u];
    float _2731 = _2692 * (-uintBitsToFloat(_2723._m0[1].y));
    _29 _2734 = _32(_42._m6[10u])._m0[0u];
    float _2742 = _2697 * (-uintBitsToFloat(_2734._m0[0].y));
    float _2748 = spvNClamp(fma(spvNMax(_2555, _2566), 1.8181817531585693359375, -0.8181817531585693359375), 0.0, 1.0);
    _29 _2751 = _32(_42._m6[10u])._m0[0u];
    float _2759 = _2720 * (-uintBitsToFloat(_2751._m0[2].y));
    _29 _2762 = _32(_42._m6[10u])._m0[0u];
    float _2774 = fma(_2720, -uintBitsToFloat(_2762._m0[0].y), -_2731);
    _29 _2777 = _32(_42._m6[10u])._m0[0u];
    float _2789 = fma(_2692, -uintBitsToFloat(_2777._m0[2].y), -_2742);
    float _2793 = _652 * _652;
    _29 _2796 = _32(_42._m6[10u])._m0[0u];
    float _2808 = fma(_2697, -uintBitsToFloat(_2796._m0[1].y), -_2759);
    float _2812 = _2692 * _2774;
    float _2816 = _2697 * _2789;
    float _2825 = _2720 * _2808;
    float _2861 = fma(fma(_2697, _2808, -_2812), _2602, fma(_2789, _2536, _2720));
    float _2864 = _2570 + 0.014999999664723873138427734375;
    float _2877 = fma(fma(_2720, _2774, -_2816), _2602, fma(_2808, _2536, _2692));
    float _2881 = _2861 * _2861;
    float _2891 = fma(fma(_2692, _2789, -_2825), _2602, fma(_2774, _2536, _2697));
    float _2905 = _2678 + (-0.100000001490116119384765625);
    float _2908 = inversesqrt(fma(_665, _665, fma(_724, _724, _2793)));
    float _2920 = (-_2570) + spvNMin(_1460, _2864);
    _29 _2924 = _32(_42._m6[10u])._m0[2u];
    float _2930 = fma(_2314, uintBitsToFloat(_2924._m0[3].z), fma(_2310, uintBitsToFloat(_2704._m0[3].x), _2687));
    _29 _2934 = _32(_42._m6[10u])._m0[3u];
    float _2940 = fma(_2314, uintBitsToFloat(_2934._m0[1].z), fma(_2310, uintBitsToFloat(_2667._m0[1].x), _2647));
    float _2945 = fma(_2653, _2920, _2570);
    float _2948 = inversesqrt(fma(_2891, _2891, fma(_2877, _2877, _2881)));
    float _2955 = _2715 + (-0.100000001490116119384765625);
    float _2958 = _2945 + (-0.100000001490116119384765625);
    float _2965 = (-_2678) + spvNMax(_1448, _2905);
    float _2973 = _652 * _2908;
    float _2989 = (-_2715) + spvNMax(_1444, _2955);
    float _2993 = _724 * _2908;
    float _3000 = (-_2945) + spvNMax(_1460, _2958);
    _29 _3004 = _32(_42._m6[13u])._m0[15u];
    _29 _3012 = _32(_42._m6[13u])._m0[15u];
    float _3017 = uintBitsToFloat(_3012._m0[0].w) + (-uintBitsToFloat(_3004._m0[0].z));
    float _3021 = _2861 * _2948;
    float _3032 = _2877 * _2948;
    float _3041 = _2973 * _3021;
    float _3048 = (-_1211) + fma(_1211, 0.300000011920928955078125, 0.100000001490116119384765625);
    float _3056 = 0.0 + _2606;
    float _3063 = _2891 * _2948;
    float _3067 = _665 * _2908;
    float _3077 = fma(spvNClamp(_3056, 0.0, 1.0), _3048, _1211);
    float _3080 = 1.0 / _3017;
    float _3087 = (-_1448) + fma(_2628, _2965, _2678);
    float _3092 = fma(_3067, _3063, fma(_2993, _3032, _3041));
    float _3099 = (-_1444) + fma(_2628, _2989, _2715);
    float _3106 = (-_1460) + fma(_2628, _3000, _2945);
    float _3111 = fma(_2748, _3087, _1448);
    float _3115 = _3092 + _3092;
    float _3120 = fma(_2748, _3099, _1444);
    float _3125 = fma(_2748, _3106, _1460);
    _29 _3131 = _32(_42._m6[13u])._m0[15u];
    float _3139 = (-_665) + (-uintBitsToFloat(_3131._m0[0].z));
    float _3147 = fma(_3021, -_3115, _2973);
    float _3155 = fma(_3032, -_3115, _2993);
    _29 _3162 = _32(_42._m6[13u])._m0[15u];
    float _3170 = (-_665) + (-uintBitsToFloat(_3162._m0[1].x));
    float _3178 = fma(_3063, -_3115, _3067);
    _29 _3181 = _32(_42._m6[10u])._m0[2u];
    float _3186 = _3147 * uintBitsToFloat(_3181._m0[3].y);
    _29 _3189 = _32(_42._m6[10u])._m0[3u];
    float _3194 = _3147 * uintBitsToFloat(_3189._m0[0].y);
    _29 _3198 = _32(_42._m6[13u])._m0[15u];
    float _3203 = _3170 * uintBitsToFloat(_3198._m0[1].y);
    float _3210 = _3139 * _3080;
    _29 _3216 = _32(_42._m6[10u])._m0[2u];
    float _3228 = (-texture(nonuniformEXT(sampler2D(_65[(_1127 <= 1048575u) ? _1127 : 1048575u], _60[(_1126 <= 4095u) ? _1126 : 4095u])), vec2(_1141, _1143)).x) + 1.0;
    _29 _3231 = _32(_42._m6[10u])._m0[3u];
    _29 _3241 = _32(_42._m6[10u])._m0[10u];
    float _3246 = spvNClamp(_3203, 0.0, 1.0) * uintBitsToFloat(_3241._m0[1].x);
    float _3252 = (-_1238.x) + 1.0;
    _29 _3256 = _32(_42._m6[10u])._m0[10u];
    float _3261 = _3228 * uintBitsToFloat(_3256._m0[1].y);
    float _3267 = (-_1238.y) + 1.0;
    _29 _3270 = _32(_42._m6[10u])._m0[3u];
    float _3275 = _3147 * uintBitsToFloat(_3270._m0[1].y);
    _29 _3278 = _32(_42._m6[10u])._m0[2u];
    float _3284 = fma(_3178, uintBitsToFloat(_3278._m0[3].z), fma(_3155, uintBitsToFloat(_3216._m0[3].x), _3186));
    _29 _3295 = _32(_42._m6[10u])._m0[2u];
    float _3300 = _2973 * uintBitsToFloat(_3295._m0[3].y);
    float _3310 = (-_1242) + 1.0;
    _29 _3313 = _32(_42._m6[10u])._m0[3u];
    float _3318 = _2973 * uintBitsToFloat(_3313._m0[0].y);
    _29 _3321 = _32(_42._m6[10u])._m0[2u];
    _29 _3330 = _32(_42._m6[10u])._m0[3u];
    float _3335 = _2973 * uintBitsToFloat(_3330._m0[1].y);
    float _3346 = (-spvNMax(_3252, _3267)) + 1.0;
    _29 _3349 = _32(_42._m6[10u])._m0[3u];
    _29 _3358 = _32(_42._m6[10u])._m0[2u];
    float _3364 = fma(_3067, uintBitsToFloat(_3358._m0[3].z), fma(_2993, uintBitsToFloat(_3321._m0[3].x), _3300));
    _29 _3367 = _32(_42._m6[10u])._m0[3u];
    _29 _3376 = _32(_42._m6[10u])._m0[3u];
    float _3382 = fma(_3067, uintBitsToFloat(_3376._m0[0].z), fma(_2993, uintBitsToFloat(_3349._m0[0].x), _3318));
    float _3389 = _3364 * _2930;
    float _3396 = fma(fma(spvNClamp(_3210, 0.0, 1.0), _3310, _1242), 0.75, 0.25);
    _29 _3399 = _32(_42._m6[10u])._m0[3u];
    float _3405 = fma(_3067, uintBitsToFloat(_3399._m0[1].z), fma(_2993, uintBitsToFloat(_3367._m0[1].x), _3335));
    float _3425 = (-spvNClamp(fma(_3246, _1970, _3261), 0.0, 1.0)) + 1.0;
    _29 _3431 = _32(_42._m6[10u])._m0[3u];
    float _3441 = _2430 * _3396;
    float _3449 = fma(-_3405, _2940, fma(-_3382, _2380, -_3389));
    _29 _3452 = _32(_42._m6[14u])._m0[0u];
    _29 _3464 = _32(_42._m6[10u])._m0[3u];
    float _3470 = fma(_3178, uintBitsToFloat(_3464._m0[0].z), fma(_3155, uintBitsToFloat(_3231._m0[0].x), _3194));
    _29 _3473 = _32(_42._m6[10u])._m0[3u];
    float _3479 = fma(_3178, uintBitsToFloat(_3473._m0[1].z), fma(_3155, uintBitsToFloat(_3431._m0[1].x), _3275));
    float _3483 = fma(_1241, 0.800000011920928955078125, 0.20000000298023223876953125) * _3441;
    float _3486 = 0.0 + _3449;
    float _3489 = spvNClamp(_3486, 0.0, 1.0);
    float _3493 = _3077 * _3077;
    _29 _3496 = _32(_42._m6[14u])._m0[0u];
    float _3501 = spvNClamp(fma(spvNMin(spvNMin(_3346, 1.0), 1.0), _3425, uintBitsToFloat(_3452._m0[0].z)), 0.0, 1.0) * uintBitsToFloat(_3496._m0[0].y);
    _29 _3506 = _32(_42._m6[13u])._m0[28u];
    int _3513 = min(int(_1818), int(_3506._m0[1].x)) + 1;
    float _103;
    float _104;
    float _105;
    float _106;
    float _107;
    float _108;
    float _109;
    float _110;
    float _111;
    float _112;
    if (!(_3513 > 0))
    {
        _103 = 1.0;
        _104 = 0.0;
        _105 = 0.0;
        _106 = 0.0;
        _107 = 0.0;
        _108 = 0.0;
        _109 = 0.0;
        _110 = 0.0;
        _111 = 0.0;
        _112 = 0.0;
    }
    else
    {
        int _114 = 0;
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
        float _125 = 1.0;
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
        float _144 = 0.0;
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
        float _177;
        float _178;
        float _179;
        float _180;
        float _181;
        float _182;
        float _183;
        float _184;
        float _185;
        float _186;
        float _187;
        float _188;
        float _189;
        float _190;
        float _191;
        float _192;
        float _193;
        float _194;
        float _195;
        float _196;
        int _197;
        int _198;
        float _219;
        float _221;
        float _223;
        float _225;
        float _226;
        float _227;
        float _228;
        bool _229;
        int _231;
        float _241;
        float _242;
        float _243;
        float _244;
        float _245;
        float _246;
        float _247;
        float _248;
        float _249;
        // The sun: the first iteration of the light loop.
        {
            bool _3564 = false;
            if (!_3564)
            {
                _29 _3573 = _32(_42._m6[13u])._m0[5u];
                float _3581 = (-_3382) + (-uintBitsToFloat(_3573._m0[3].y));
                _29 _3588 = _32(_42._m6[13u])._m0[5u];
                float _3596 = (-_3364) + (-uintBitsToFloat(_3588._m0[3].x));
                _29 _3603 = _32(_42._m6[13u])._m0[5u];
                float _3611 = (-_3405) + (-uintBitsToFloat(_3603._m0[3].z));
                float _3615 = _3581 * _3581;
                float _3628 = inversesqrt(fma(_3611, _3611, fma(_3596, _3596, _3615)));
                float _3632 = _3581 * _3628;
                float _3636 = _3596 * _3628;
                float _3640 = _2380 * _3632;
                _29 _3643 = _32(_42._m6[13u])._m0[5u];
                float _3651 = _3632 * (-uintBitsToFloat(_3643._m0[3].y));
                float _3655 = _3611 * _3628;
                _29 _3663 = _32(_42._m6[13u])._m0[5u];
                float _3671 = _2380 * (-uintBitsToFloat(_3663._m0[3].y));
                _29 _3674 = _32(_42._m6[13u])._m0[5u];
                _29 _3694 = _32(_42._m6[13u])._m0[5u];
                _29 _3706 = _32(_42._m6[13u])._m0[5u];
                _29 _3721 = _32(_42._m6[13u])._m0[5u];
                float _3730 = fma(_2940, -uintBitsToFloat(_3721._m0[3].z), fma(_2930, -uintBitsToFloat(_3694._m0[3].x), _3671));
                float _3733 = 0.0 + _3730;
                _153 = 1;
                _29 _3739 = _32(_42._m6[13u])._m0[1u];
                _154 = uintBitsToFloat(_3739._m0[0].x);
                _29 _3744 = _32(_42._m6[13u])._m0[1u];
                _155 = uintBitsToFloat(_3744._m0[0].y);
                _29 _3749 = _32(_42._m6[13u])._m0[1u];
                _156 = uintBitsToFloat(_3749._m0[0].z);
                _157 = spvNClamp(_3733, 0.0, 1.0);
                _158 = _3489;
                _159 = spvNClamp(fma(_2940, _3655, fma(_2930, _3636, _3640)), 0.0, 1.0);
                _160 = spvNClamp(fma(_3655, -uintBitsToFloat(_3706._m0[3].z), fma(_3636, -uintBitsToFloat(_3674._m0[3].x), _3651)), 0.0, 1.0);
                _161 = _3730;
                _162 = _100;
                _163 = 1.0;
                _164 = _3501;
                _165 = _101;
                _166 = _102;
                _167 = 1.0;
                _168 = floatBitsToInt(_125);
                _169 = _139;
                _170 = _140;
                _171 = _141;
                _172 = _142;
                _173 = _143;
                _174 = _144;
                _175 = _145;
                _176 = _146;
                _177 = _147;
                _178 = _148;
                _179 = _149;
                _180 = _150;
                _181 = _151;
                _182 = _152;
            }
            else
            {
                _29 _3760 = _32(_42._m6[10u])._m0[37u];
                int _3765 = (((floatBitsToInt(_2021) + 1073741823) + _114) + int(_3760._m0[1].x)) << 2;
                _29 _3767 = _32(_42._m6[8u])._m0[20u];
                int _3771 = _3765 + int(_3767._m0[1].x);
                _29 _3779 = _32(_42._m6[8u])._m0[20u];
                uint _3784 = uint(_3771);
                uint _3794 = _35(_42._m0)._m0[108u].x;
                uint _3799 = _35(_42._m0)._m0[108u].y;
                uint64_t _3809 = _10(((uint64_t(_3799) << 32u) | uint64_t(_3794)) + (uint64_t(((uint(int(_3779._m0[1].y) + (int((uint(_3771) < uint(_3765)) ? 4294967295u : 0u) & 1)) << 2u) | (_3784 >> 30u)) & 1023u) * 16ul))._m0;
                uint _3814 = uintPointer(_3809 + uint64_t(_3784 & 1073741823u)).value;
                float _3815 = uintBitsToFloat(_3814);
                int _3820 = (floatBitsToInt(_3815) * 96) + 16;
                _29 _3823 = _32(_42._m6[8u])._m0[20u];
                int _3827 = _3820 + int(_3823._m0[2].x);
                _29 _3836 = _32(_42._m6[8u])._m0[20u];
                uint _3841 = uint(_3827);
                uint _3851 = _35(_42._m0)._m0[108u].x;
                uint _3856 = _35(_42._m0)._m0[108u].y;
                uint64_t _3866 = _10(((uint64_t(_3856) << 32u) | uint64_t(_3851)) + (uint64_t(((uint(int(_3836._m0[2].y) + (int((uint(_3827) < uint(_3820)) ? 4294967295u : 0u) & 1)) << 2u) | (_3841 >> 30u)) & 1023u) * 16ul))._m0;
                uint _3871 = uintPointer(_3866 + uint64_t(_3841 & 1073741823u)).value;
                if (!(_3871 != 5u))
                {
                    _153 = 0;
                    _154 = _138;
                    _155 = _137;
                    _156 = _136;
                    _157 = _135;
                    _158 = _134;
                    _159 = _133;
                    _160 = _132;
                    _161 = _131;
                    _162 = _130;
                    _163 = _129;
                    _164 = _128;
                    _165 = _127;
                    _166 = _126;
                    _167 = _115;
                    _168 = floatBitsToInt(_125);
                    _169 = _139;
                    _170 = _140;
                    _171 = _141;
                    _172 = _142;
                    _173 = _143;
                    _174 = _144;
                    _175 = _145;
                    _176 = _146;
                    _177 = _147;
                    _178 = _148;
                    _179 = _149;
                    _180 = _150;
                    _181 = _151;
                    _182 = _152;
                }
                else
                {
                    int _3883 = (floatBitsToInt(_3815) * 96) + 32;
                    int _3886 = _3883 + 64;
                    int _3887 = _3883 + 16;
                    int _3888 = _3883 + 32;
                    int _3890 = _3883 + 48;
                    _29 _3892 = _32(_42._m6[8u])._m0[20u];
                    int _3896 = _3886 + int(_3892._m0[2].x);
                    _29 _3904 = _32(_42._m6[8u])._m0[20u];
                    int _3909 = _3896 + 4;
                    uint _3917 = uint(_3909);
                    uint _3927 = _35(_42._m0)._m0[108u].x;
                    uint _3932 = _35(_42._m0)._m0[108u].y;
                    uint64_t _3942 = _10(((uint64_t(_3932) << 32u) | uint64_t(_3927)) + (uint64_t(((uint((int(_3904._m0[2].y) + (int((uint(_3896) < uint(_3886)) ? 4294967295u : 0u) & 1)) + (int((uint(_3909) < uint(_3896)) ? 4294967295u : 0u) & 1)) << 2u) | (_3917 >> 30u)) & 1023u) * 16ul))._m0;
                    uint _3947 = uintPointer(_3942 + uint64_t(_3917 & 1073741823u)).value;
                    _29 _3950 = _32(_42._m6[8u])._m0[20u];
                    int _3954 = _3883 + int(_3950._m0[2].x);
                    _29 _3962 = _32(_42._m6[8u])._m0[20u];
                    uint _3967 = uint(_3954);
                    uint _3977 = _35(_42._m0)._m0[108u].x;
                    uint _3982 = _35(_42._m0)._m0[108u].y;
                    uint64_t _3992 = _10(((uint64_t(_3982) << 32u) | uint64_t(_3977)) + (uint64_t(((uint(int(_3962._m0[2].y) + (int((uint(_3954) < uint(_3883)) ? 4294967295u : 0u) & 1)) << 2u) | (_3967 >> 30u)) & 1023u) * 16ul))._m0;
                    uvec4 _3997 = uvec4Pointer(_3992 + uint64_t(_3967 & 1073741823u)).value;
                    float _4002 = uintBitsToFloat(_3997.x);
                    float _4003 = uintBitsToFloat(_3997.y);
                    float _4004 = uintBitsToFloat(_3997.z);
                    _29 _4007 = _32(_42._m6[8u])._m0[20u];
                    int _4011 = _3887 + int(_4007._m0[2].x);
                    _29 _4019 = _32(_42._m6[8u])._m0[20u];
                    uint _4024 = uint(_4011);
                    uint _4034 = _35(_42._m0)._m0[108u].x;
                    uint _4039 = _35(_42._m0)._m0[108u].y;
                    uint64_t _4049 = _10(((uint64_t(_4039) << 32u) | uint64_t(_4034)) + (uint64_t(((uint(int(_4019._m0[2].y) + (int((uint(_4011) < uint(_3887)) ? 4294967295u : 0u) & 1)) << 2u) | (_4024 >> 30u)) & 1023u) * 16ul))._m0;
                    uvec4 _4054 = uvec4Pointer(_4049 + uint64_t(_4024 & 1073741823u)).value;
                    float _4062 = uintBitsToFloat(_4054.w);
                    _29 _4064 = _32(_42._m6[8u])._m0[20u];
                    int _4068 = _3888 + int(_4064._m0[2].x);
                    _29 _4076 = _32(_42._m6[8u])._m0[20u];
                    uint _4081 = uint(_4068);
                    uint _4091 = _35(_42._m0)._m0[108u].x;
                    uint _4096 = _35(_42._m0)._m0[108u].y;
                    uint64_t _4106 = _10(((uint64_t(_4096) << 32u) | uint64_t(_4091)) + (uint64_t(((uint(int(_4076._m0[2].y) + (int((uint(_4068) < uint(_3888)) ? 4294967295u : 0u) & 1)) << 2u) | (_4081 >> 30u)) & 1023u) * 16ul))._m0;
                    uvec4 _4111 = uvec4Pointer(_4106 + uint64_t(_4081 & 1073741823u)).value;
                    _29 _4121 = _32(_42._m6[8u])._m0[20u];
                    int _4125 = _3890 + int(_4121._m0[2].x);
                    _29 _4133 = _32(_42._m6[8u])._m0[20u];
                    uint _4138 = uint(_4125);
                    uint _4148 = _35(_42._m0)._m0[108u].x;
                    uint _4153 = _35(_42._m0)._m0[108u].y;
                    uint64_t _4163 = _10(((uint64_t(_4153) << 32u) | uint64_t(_4148)) + (uint64_t(((uint(int(_4133._m0[2].y) + (int((uint(_4125) < uint(_3890)) ? 4294967295u : 0u) & 1)) << 2u) | (_4138 >> 30u)) & 1023u) * 16ul))._m0;
                    uvec4 _4168 = uvec4Pointer(_4163 + uint64_t(_4138 & 1073741823u)).value;
                    if (!(_3871 != 0u))
                    {
                        float _4186 = _1285 + (-uintBitsToFloat(_4054.y));
                        float _4193 = _2294 + (-uintBitsToFloat(_4054.x));
                        float _4200 = _2302 + (-uintBitsToFloat(_4054.z));
                        float _4204 = _4186 * _4186;
                        float _4214 = fma(_4200, _4200, fma(_4193, _4193, _4204));
                        float _4217 = inversesqrt(_4214);
                        float _4221 = _4186 * _4217;
                        float _4225 = _4193 * _4217;
                        float _4229 = _4200 * _4217;
                        float _4232 = sqrt(_4214);
                        float _4242 = (-_3382) + (-_4221);
                        float _4252 = (-_3364) + (-_4225);
                        float _4262 = (-_3405) + (-_4229);
                        float _4269 = _2380 * (-_4221);
                        float _4273 = _4242 * _4242;
                        float _4294 = fma(_2940, -_4229, fma(_2930, -_4225, _4269));
                        float _4308 = uintBitsToFloat(_3997.w) * _4232;
                        float _4311 = 0.0 + _4294;
                        float _4317 = inversesqrt(fma(_4262, _4262, fma(_4252, _4252, _4273)));
                        float _4326 = _4308 * _4308;
                        float _4336 = spvNClamp(fma(-_4326, _4326, 1.0), 0.0, 1.0);
                        float _4339 = 1.0 / fma(uintBitsToFloat(_4111.z), _4214, fma(uintBitsToFloat(_4111.y), _4232, uintBitsToFloat(_4111.x)));
                        float _4343 = _4336 * _4336;
                        float _4347 = _4242 * _4317;
                        float _4351 = _4252 * _4317;
                        float _4355 = _4262 * _4317;
                        float _4359 = _2380 * _4347;
                        float _4366 = _4221 * (-_4347);
                        float _4370 = _4343 * _4339;
                        _183 = _4221;
                        _184 = _4003;
                        _185 = _4225;
                        _186 = 1.0;
                        _187 = _4229;
                        _188 = _4002;
                        _189 = _4004;
                        _190 = _4294;
                        _191 = _4370;
                        _192 = _3489;
                        _193 = spvNClamp(_4311, 0.0, 1.0);
                        _194 = spvNClamp(fma(_2940, _4355, fma(_2930, _4351, _4359)), 0.0, 1.0);
                        _195 = spvNClamp(fma(-_4229, _4355, fma(-_4225, _4351, _4366)), 0.0, 1.0);
                        _196 = _4370;
                        _197 = floatBitsToInt(_125);
                        _198 = 1;
                    }
                    else
                    {
                        if (!(_3871 != 1u))
                        {
                            float _4415 = _1285 + (-uintBitsToFloat(_4054.y));
                            float _4422 = _2294 + (-uintBitsToFloat(_4054.x));
                            float _4429 = _2302 + (-uintBitsToFloat(_4054.z));
                            float _4432 = 1.0 / uintBitsToFloat(_3947);
                            float _4436 = _4415 * _4415;
                            float _4446 = fma(_4429, _4429, fma(_4422, _4422, _4436));
                            float _4449 = inversesqrt(_4446);
                            float _4452 = sqrt(_4446);
                            float _4456 = _4415 * _4449;
                            float _4460 = _4422 * _4449;
                            float _4464 = _4429 * _4449;
                            float _4474 = (-_3382) + (-_4456);
                            float _4484 = (-_3364) + (-_4460);
                            float _4488 = uintBitsToFloat(_4168.y) * _4456;
                            float _4498 = (-_3405) + (-_4464);
                            float _4502 = _4474 * _4474;
                            float _4511 = _4452 * _4432;
                            float _4514 = spvNClamp(_4511, 0.0, 1.0);
                            float _4524 = fma(uintBitsToFloat(_4168.z), _4464, fma(uintBitsToFloat(_4168.x), _4460, _4488));
                            float _4528 = _4514 * _4514;
                            bool _4550 = ((_4524 >= uintBitsToFloat(_4111.w)) || isnan(_4524)) || isnan(uintBitsToFloat(_4111.w));
                            float _4552 = inversesqrt(fma(_4498, _4498, fma(_4484, _4484, _4502)));
                            float _4556 = _4528 * _4528;
                            float _4560 = _4528 * _4556;
                            float _4564 = _4474 * _4552;
                            float _199 = _4474;
                            if (!_4550)
                            {
                                _199 = 0.0;
                            }
                            float _200 = _199;
                            if (_4550)
                            {
                                bool _4580 = ((uintBitsToFloat(_4054.w) >= _4524) || isnan(uintBitsToFloat(_4054.w))) || isnan(_4524);
                                float _201 = _4062;
                                if (_4580)
                                {
                                    float _4588 = uintBitsToFloat(_4054.w) + (-uintBitsToFloat(_4111.w));
                                    _201 = _4588;
                                }
                                float _202 = uintBitsToFloat(_4111.w);
                                if (_4580)
                                {
                                    float _4598 = (-uintBitsToFloat(_4111.w)) + _4524;
                                    _202 = _4598;
                                }
                                float _203 = _199;
                                if (_4580)
                                {
                                    float _4604 = 1.0 / _201;
                                    _203 = _4604;
                                }
                                float _204 = _202;
                                if (_4580)
                                {
                                    float _4611 = _202 * _203;
                                    _204 = spvNClamp(_4611, 0.0, 1.0);
                                }
                                float _205 = _203;
                                if (!_4580)
                                {
                                    _205 = 1.0;
                                }
                                float _206 = _4528;
                                if (_4580)
                                {
                                    _206 = log2(abs(_204));
                                }
                                float _207 = _206;
                                if (_4580)
                                {
                                    float _4634 = uintBitsToFloat(_4168.w) * _206;
                                    _207 = _4634;
                                }
                                float _208 = _205;
                                if (_4580)
                                {
                                    _208 = exp2(_207);
                                }
                                _200 = _208;
                            }
                            bool _4645 = _200 > 0.0;
                            float _4648 = _4484 * _4552;
                            float _4652 = _2380 * _4564;
                            float _4659 = _4456 * (-_4564);
                            float _4663 = _4560 * fma(_4514, -6.0, 7.0);
                            float _4667 = _4498 * _4552;
                            float _4711 = _2380 * (-_4456);
                            float _209 = _144;
                            if (!_4645)
                            {
                                _209 = 0.0;
                            }
                            float _210 = _209;
                            if (_4645)
                            {
                                float _4727 = uintBitsToFloat(_3997.w) * _4452;
                                float _4736 = _4727 * _4727;
                                float _4739 = 1.0 / fma(uintBitsToFloat(_4111.z), _4446, fma(uintBitsToFloat(_4111.y), _4452, uintBitsToFloat(_4111.x)));
                                float _4749 = spvNClamp(fma(-_4736, _4736, 1.0), 0.0, 1.0);
                                float _4753 = _4749 * _4749;
                                float _4757 = _4753 * _4739;
                                float _4761 = _4757 * _200;
                                _210 = _4761;
                            }
                            float _4774 = (((uintBitsToFloat(_3947) != 0.0) || isnan(uintBitsToFloat(_3947))) ? _4663 : 1.0) * _210;
                            float _4782 = fma(_2940, -_4464, fma(_2930, -_4460, _4711));
                            float _4785 = 0.0 + _4782;
                            _183 = _4456;
                            _184 = _4003;
                            _185 = _4460;
                            _186 = 1.0;
                            _187 = _4464;
                            _188 = _4002;
                            _189 = _4004;
                            _190 = _4782;
                            _191 = _4774;
                            _192 = _3489;
                            _193 = spvNClamp(_4785, 0.0, 1.0);
                            _194 = spvNClamp(fma(_2940, _4667, fma(_2930, _4648, _4652)), 0.0, 1.0);
                            _195 = spvNClamp(fma(-_4464, _4667, fma(-_4460, _4648, _4659)), 0.0, 1.0);
                            _196 = _4774;
                            _197 = floatBitsToInt(_125);
                            _198 = 1;
                        }
                        else
                        {
                            if (!(_3871 != 2u))
                            {
                                float _4801 = _1285 + (-uintBitsToFloat(_4054.y));
                                float _4808 = _2294 + (-uintBitsToFloat(_4054.x));
                                float _4815 = _2302 + (-uintBitsToFloat(_4054.z));
                                float _4820 = _3449 * 2.0;
                                float _4824 = _4801 * _4801;
                                float _4829 = fma(_2930, _4820, _3364);
                                float _4839 = fma(_2940, _4820, _3405);
                                float _4844 = fma(_4815, _4815, fma(_4808, _4808, _4824));
                                float _4847 = inversesqrt(_4844);
                                float _4850 = sqrt(_4844);
                                float _4854 = _4808 * _4847;
                                float _4858 = _4801 * _4847;
                                float _4862 = _4815 * _4847;
                                float _4867 = fma(_2380, _4820, _3382);
                                float _4874 = _2380 * (-_4858);
                                float _4878 = _4850 * _4854;
                                float _4882 = _4850 * _4858;
                                float _4886 = _4850 * _4862;
                                float _4898 = _4878 * _4829;
                                float _4925 = fma(-_4886, _4839, fma(-_4882, _4867, -_4898));
                                float _4930 = fma(_4867, _4925, _4882);
                                float _4935 = fma(_4829, _4925, _4878);
                                float _4940 = fma(_4839, _4925, _4886);
                                float _4944 = _4930 * _4930;
                                float _4961 = uintBitsToFloat(_4054.w) * sqrt(fma(_4940, _4940, fma(_4935, _4935, _4944)));
                                float _4965 = uintBitsToFloat(_4054.w) * _4850;
                                float _4969 = uintBitsToFloat(_3997.w) * _4850;
                                float _4972 = 1.0 / _4965;
                                float _4976 = _4969 * _4969;
                                float _4986 = spvNClamp(fma(-_4976, _4976, 1.0), 0.0, 1.0);
                                float _4989 = 1.0 / _4961;
                                float _5001 = 1.0 / spvNClamp(fma(_4972, 0.3333333432674407958984375, _3493), 0.0, 1.0);
                                float _5004 = 0.0 + _4989;
                                float _5007 = spvNClamp(_5004, 0.0, 1.0);
                                float _5015 = fma(_4930, _5007, -_4882);
                                float _5023 = fma(_4935, _5007, -_4878);
                                float _5031 = fma(_4940, _5007, -_4886);
                                float _5035 = _5015 * _5015;
                                float _5048 = inversesqrt(fma(_5031, _5031, fma(_5023, _5023, _5035)));
                                float _5052 = _5015 * _5048;
                                float _5056 = _5023 * _5048;
                                float _5060 = _5031 * _5048;
                                float _5063 = spvNMax(_4965, 1.0);
                                float _5070 = (-_3382) + _5052;
                                float _5077 = (-_3364) + _5056;
                                float _5084 = (-_3405) + _5060;
                                float _5088 = _2380 * _5052;
                                float _5092 = _5070 * _5070;
                                float _5096 = _5063 * _5063;
                                float _5100 = _4986 * _4986;
                                float _5114 = _3493 * _5001;
                                float _5117 = 1.0 / _5096;
                                float _5134 = _5114 * _5114;
                                float _5137 = inversesqrt(fma(_5084, _5084, fma(_5077, _5077, _5092)));
                                float _5141 = _5100 * _5117;
                                float _5145 = _5134 * _5141;
                                float _5149 = _5070 * _5137;
                                float _5153 = _5077 * _5137;
                                float _5157 = _5084 * _5137;
                                float _5161 = _5052 * _5149;
                                float _5165 = _2380 * _5149;
                                _183 = _4858;
                                _184 = _4003;
                                _185 = _4854;
                                _186 = 1.0;
                                _187 = _4862;
                                _188 = _4002;
                                _189 = _4004;
                                _190 = fma(_2940, -_4862, fma(_2930, -_4854, _4874));
                                _191 = _5141;
                                _192 = _3489;
                                _193 = spvNClamp(fma(_2940, _5060, fma(_2930, _5056, _5088)), 0.0, 1.0);
                                _194 = spvNClamp(fma(_2940, _5157, fma(_2930, _5153, _5165)), 0.0, 1.0);
                                _195 = spvNClamp(fma(_5060, _5157, fma(_5056, _5153, _5161)), 0.0, 1.0);
                                _196 = _5145;
                                _197 = floatBitsToInt(_125);
                                _198 = 1;
                            }
                            else
                            {
                                uint _5203 = uint(int(min(uint(floatBitsToInt(uintBitsToFloat(_3871)) + (-100)), 4u)) << 2) >> 2u;
                                uint _5207 = _26(_42._m6[9u])._m0[_5203 >> 2u][_5203 & 3u];
                                if (!(_5207 == 12176u))
                                {
                                    _212 = _5207 == 15104u;
                                    if (!_212)
                                    {
                                        _213 = _5207 == 13648u;
                                        if (!_213)
                                        {
                                            uint _5236 = _35(_42._m0)._m0[100u].x;
                                            float _5237 = uintBitsToFloat(_5236);
                                            int _214 = floatBitsToInt(_1444);
                                            int _215 = floatBitsToInt(_1448);
                                            int _216 = floatBitsToInt(_3479);
                                            int _217 = floatBitsToInt(_3470);
                                            if (_5236 != 0u)
                                            {
                                                int _5246 = floatBitsToInt(_5237) & 255;
                                                int _218 = floatBitsToInt(_1444);
                                                if (uint(_5246) != 0u)
                                                {
                                                    int _5261 = (123 - _5246) << 23;
                                                    float _5268 = spvNClamp(_1444, 0.0, 1.0) * uintBitsToFloat(uint((_5246 + 131) << 23));
                                                    float _5271 = floor(_5268);
                                                    if (uint(_5246) > 10u)
                                                    {
                                                        float _5281 = _5271 * 0.0625;
                                                        float _5284 = floor(_5281);
                                                        float _5291 = _5281 + (-_5284);
                                                        float _5296 = _5271 * uintBitsToFloat(uint(_5261));
                                                        float _5303 = _5291 + (-_5296);
                                                        float _5308 = _5303 + (-0.5);
                                                        float _5315 = _5284 + ceil(_5308);
                                                        _219 = _5315;
                                                    }
                                                    else
                                                    {
                                                        float _5318 = _5271 * 0.0625;
                                                        float _5321 = _5318 + (-0.5);
                                                        float _5326 = _5271 * uintBitsToFloat(uint(_5261));
                                                        float _5333 = _5321 + (-_5326);
                                                        _219 = ceil(_5333);
                                                    }
                                                    float _5346 = _219 / float(uint((1 << _5246) - 1));
                                                    _218 = floatBitsToInt(_5346);
                                                }
                                                int _5351 = floatBitsToInt(_5237) & 255;
                                                int _220 = floatBitsToInt(_1448);
                                                if (uint(_5351) != 0u)
                                                {
                                                    int _5360 = (123 - _5351) << 23;
                                                    float _5367 = spvNClamp(_1448, 0.0, 1.0) * uintBitsToFloat(uint((_5351 + 131) << 23));
                                                    float _5370 = floor(_5367);
                                                    if (uint(_5351) > 10u)
                                                    {
                                                        float _5378 = _5370 * 0.0625;
                                                        float _5381 = floor(_5378);
                                                        float _5388 = _5378 + (-_5381);
                                                        float _5393 = _5370 * uintBitsToFloat(uint(_5360));
                                                        float _5400 = _5388 + (-_5393);
                                                        float _5403 = _5400 + (-0.5);
                                                        float _5410 = _5381 + ceil(_5403);
                                                        _221 = _5410;
                                                    }
                                                    else
                                                    {
                                                        float _5413 = _5370 * 0.0625;
                                                        float _5416 = _5413 + (-0.5);
                                                        float _5421 = _5370 * uintBitsToFloat(uint(_5360));
                                                        float _5428 = _5416 + (-_5421);
                                                        _221 = ceil(_5428);
                                                    }
                                                    float _5441 = _221 / float(uint((1 << _5351) - 1));
                                                    _220 = floatBitsToInt(_5441);
                                                }
                                                int _5446 = floatBitsToInt(_5237) & 255;
                                                int _222 = floatBitsToInt(_3479);
                                                if (uint(_5446) != 0u)
                                                {
                                                    int _5455 = (123 - _5446) << 23;
                                                    float _5462 = spvNClamp(_3479, 0.0, 1.0) * uintBitsToFloat(uint((_5446 + 131) << 23));
                                                    float _5465 = floor(_5462);
                                                    if (uint(_5446) > 10u)
                                                    {
                                                        float _5473 = _5465 * 0.0625;
                                                        float _5476 = floor(_5473);
                                                        float _5483 = _5473 + (-_5476);
                                                        float _5488 = _5465 * uintBitsToFloat(uint(_5455));
                                                        float _5495 = _5483 + (-_5488);
                                                        float _5498 = _5495 + (-0.5);
                                                        float _5505 = _5476 + ceil(_5498);
                                                        _223 = _5505;
                                                    }
                                                    else
                                                    {
                                                        float _5508 = _5465 * 0.0625;
                                                        float _5511 = _5508 + (-0.5);
                                                        float _5516 = _5465 * uintBitsToFloat(uint(_5455));
                                                        float _5523 = _5511 + (-_5516);
                                                        _223 = ceil(_5523);
                                                    }
                                                    float _5536 = _223 / float(uint((1 << _5446) - 1));
                                                    _222 = floatBitsToInt(_5536);
                                                }
                                                int _5542 = int(_5236 >> 8u) & 255;
                                                int _224 = floatBitsToInt(_3470);
                                                if (uint(_5542) != 0u)
                                                {
                                                    if (uint(_5542) == 2u)
                                                    {
                                                        float _5559 = spvNClamp(_3470, 0.0, 1.0) * 16384.0;
                                                        float _5562 = floor(_5559);
                                                        float _5565 = _5562 * 0.0625;
                                                        float _5568 = _5565 + (-0.5);
                                                        float _5573 = _5562 * 6.103515625e-05;
                                                        float _5580 = _5568 + (-_5573);
                                                        float _5583 = ceil(_5580);
                                                        float _5591 = 0.0 + ((_5583 < 192.0) ? 0.0 : 1.0);
                                                        float _5600 = _5591 + ((_5583 < 512.0) ? 0.0 : 1.0);
                                                        float _5609 = _5600 + ((_5583 < 832.0) ? 0.0 : 1.0);
                                                        float _5614 = _5609 / 3.0;
                                                        _224 = floatBitsToInt(_5614);
                                                    }
                                                    else
                                                    {
                                                        int _5620 = (123 - _5542) << 23;
                                                        float _5627 = spvNClamp(_3470, 0.0, 1.0) * uintBitsToFloat(uint((_5542 + 131) << 23));
                                                        float _5630 = floor(_5627);
                                                        if (uint(_5542) > 10u)
                                                        {
                                                            float _5638 = _5630 * 0.0625;
                                                            float _5641 = floor(_5638);
                                                            float _5648 = _5638 + (-_5641);
                                                            float _5653 = _5630 * uintBitsToFloat(uint(_5620));
                                                            float _5660 = _5648 + (-_5653);
                                                            float _5663 = _5660 + (-0.5);
                                                            float _5670 = _5641 + ceil(_5663);
                                                            _225 = _5670;
                                                        }
                                                        else
                                                        {
                                                            float _5673 = _5630 * 0.0625;
                                                            float _5676 = _5673 + (-0.5);
                                                            float _5681 = _5630 * uintBitsToFloat(uint(_5620));
                                                            float _5688 = _5676 + (-_5681);
                                                            _225 = ceil(_5688);
                                                        }
                                                        float _5701 = _225 / float(uint((1 << _5542) - 1));
                                                        _224 = floatBitsToInt(_5701);
                                                    }
                                                }
                                                _214 = _218;
                                                _215 = _220;
                                                _216 = _222;
                                                _217 = _224;
                                            }
                                            _92.x = uintBitsToFloat(uint(_214));
                                            _92.y = uintBitsToFloat(uint(_215));
                                            _92.z = uintBitsToFloat(uint(_216));
                                            _92.w = uintBitsToFloat(uint(_217));
                                            return;
                                        }
                                    }
                                }
                                if (!_212)
                                {
                                    if (!_213)
                                    {
                                        float _5734 = _1285 + (-uintBitsToFloat(_4054.y));
                                        float _5741 = _2294 + (-uintBitsToFloat(_4054.x));
                                        float _5748 = _2302 + (-uintBitsToFloat(_4054.z));
                                        float _5751 = _3449 * 2.0;
                                        float _5755 = _5734 * _5734;
                                        float _5760 = fma(_2930, _5751, _3364);
                                        float _5770 = fma(_2940, _5751, _3405);
                                        float _5775 = fma(_5748, _5748, fma(_5741, _5741, _5755));
                                        float _5778 = inversesqrt(_5775);
                                        float _5781 = sqrt(_5775);
                                        float _5785 = _5741 * _5778;
                                        float _5789 = _5734 * _5778;
                                        float _5793 = _5748 * _5778;
                                        float _5798 = fma(_2380, _5751, _3382);
                                        float _5802 = _5781 * _5785;
                                        float _5806 = _5781 * _5789;
                                        float _5810 = _5781 * _5793;
                                        float _5817 = (-uintBitsToFloat(_3947)) + _5781;
                                        float _5821 = _5802 * _5760;
                                        float _5837 = spvNMax(_5817, 0.001000000047497451305389404296875);
                                        float _5845 = fma(-_5810, _5770, fma(-_5806, _5798, -_5821));
                                        float _5854 = fma(_5798, _5845, _5806);
                                        float _5859 = fma(_5760, _5845, _5802);
                                        float _5864 = fma(_5770, _5845, _5810);
                                        float _5868 = _5854 * _5854;
                                        float _5871 = 1.0 / fma(_5837, _5837, 1.0);
                                        float _5888 = uintBitsToFloat(_4054.w) * sqrt(fma(_5864, _5864, fma(_5859, _5859, _5868)));
                                        float _5892 = uintBitsToFloat(_4054.w) * _5781;
                                        float _5895 = 1.0 / _5888;
                                        float _5898 = 1.0 / _5892;
                                        float _5901 = 0.0 + _5895;
                                        float _5904 = spvNClamp(_5901, 0.0, 1.0);
                                        float _5912 = fma(_5854, _5904, -_5806);
                                        float _5920 = fma(_5859, _5904, -_5802);
                                        float _5928 = fma(_5864, _5904, -_5810);
                                        float _5932 = _5912 * _5912;
                                        float _5947 = 1.0 / spvNClamp(fma(_5898, 0.3333333432674407958984375, _3493), 0.0, 1.0);
                                        float _5955 = inversesqrt(fma(_5928, _5928, fma(_5920, _5920, _5932)));
                                        float _5959 = uintBitsToFloat(_3997.w) * _5781;
                                        float _5973 = _5959 * _5959;
                                        float _5984 = _3493 * _5947;
                                        float _5994 = spvNClamp(fma(-_5973, _5973, 1.0), 0.0, 1.0);
                                        float _5998 = fma(spvNClamp(fma(_3077, 2.1276595592498779296875, -0.063829787075519561767578125), 0.0, 1.0), 0.670000016689300537109375, 0.02999999932944774627685546875) * _5871;
                                        float _6002 = _5984 * _5984;
                                        float _6006 = _5994 * _5994;
                                        float _6010 = _5912 * _5955;
                                        float _6014 = _5920 * _5955;
                                        float _6018 = _5928 * _5955;
                                        float _6022 = _6002 * _5998;
                                        float _6029 = (-_3382) + _6010;
                                        float _6036 = (-_3364) + _6014;
                                        float _6043 = (-_3405) + _6018;
                                        float _6047 = _6006 * _6022;
                                        float _6051 = _6029 * _6029;
                                        float _6055 = _2380 * _6010;
                                        float _6059 = _6006 * _5871;
                                        float _6072 = inversesqrt(fma(_6043, _6043, fma(_6036, _6036, _6051)));
                                        float _6076 = _6029 * _6072;
                                        float _6080 = _6036 * _6072;
                                        float _6084 = _6043 * _6072;
                                        float _6088 = _6010 * _6076;
                                        float _6092 = _2380 * _6076;
                                        float _6114 = _2380 * (-_5789);
                                        _183 = _5789;
                                        _184 = _4003;
                                        _185 = _5785;
                                        _186 = 1.0;
                                        _187 = _5793;
                                        _188 = _4002;
                                        _189 = _4004;
                                        _190 = fma(_2940, -_5793, fma(_2930, -_5785, _6114));
                                        _191 = _6059;
                                        _192 = _3489;
                                        _193 = spvNClamp(fma(_2940, _6018, fma(_2930, _6014, _6055)), 0.0, 1.0);
                                        _194 = spvNClamp(fma(_2940, _6084, fma(_2930, _6080, _6092)), 0.0, 1.0);
                                        _195 = spvNClamp(fma(_6018, _6084, fma(_6014, _6080, _6088)), 0.0, 1.0);
                                        _196 = _6047;
                                        _197 = floatBitsToInt(_125);
                                        _198 = 1;
                                    }
                                }
                                if ((false || _213) || _212)
                                {
                                    if (!_212)
                                    {
                                        _213 = false;
                                        float _6173 = (-0.0) + unpackHalf2x16(_3997.z).y;
                                        float _6179 = (-0.0) + unpackHalf2x16(_4054.x).y;
                                        float _6185 = (-0.0) + unpackHalf2x16(_3997.x).y;
                                        float _6189 = _1285 * _6173;
                                        float _6195 = (-0.0) + unpackHalf2x16(_3997.z).x;
                                        float _6199 = _1285 * _6179;
                                        float _6205 = (-0.0) + unpackHalf2x16(_4054.x).x;
                                        float _6209 = _1285 * _6185;
                                        float _6215 = (-0.0) + unpackHalf2x16(_3997.x).x;
                                        float _6226 = (-0.0) + unpackHalf2x16(_3997.w).x;
                                        float _6237 = (-0.0) + unpackHalf2x16(_4054.y).x;
                                        float _6248 = (-0.0) + unpackHalf2x16(_3997.y).x;
                                        float _6259 = (-0.0) + unpackHalf2x16(_3997.w).y;
                                        float _6270 = (-0.0) + unpackHalf2x16(_4054.y).y;
                                        float _6281 = (-0.0) + unpackHalf2x16(_3997.y).y;
                                        float _6285 = _6259 + fma(_2302, _6226, fma(_2294, _6195, _6189));
                                        float _6289 = _6270 + fma(_2302, _6237, fma(_2294, _6205, _6199));
                                        float _6293 = _6281 + fma(_2302, _6248, fma(_2294, _6215, _6209));
                                        float _6299 = abs(_6285) * 2.0;
                                        _226 = _6299;
                                        float _6305 = abs(_6289) * 2.0;
                                        _227 = _6305;
                                        float _6311 = abs(_6293) * 2.0;
                                        _228 = _6311;
                                        _229 = ((_228 <= 1.0) && (!((_226 > 1.0) || isnan(_226)))) && (_227 <= 1.0);
                                    }
                                    if ((!_229) && (!_212))
                                    {
                                        _183 = 0.0;
                                        _184 = 0.0;
                                        _185 = 0.0;
                                        _186 = 0.0;
                                        _187 = 0.0;
                                        _188 = 0.0;
                                        _189 = 0.0;
                                        _190 = 0.0;
                                        _191 = 0.0;
                                        _192 = 0.0;
                                        _193 = 0.0;
                                        _194 = 0.0;
                                        _195 = 0.0;
                                        _196 = 0.0;
                                        _197 = floatBitsToInt(_125);
                                        _198 = 0;
                                    }
                                    else
                                    {
                                        if (!_212)
                                        {
                                            float _6347 = (-uintBitsToFloat(_4111.x)) + 1.0;
                                            float _6364 = float(int(_4054.z >> 8u) & 255);
                                            float _6370 = float(floatBitsToInt(uintBitsToFloat(_4054.z)) & 255);
                                            float _6379 = (-_6364) + float(int(_4054.w >> 8u) & 255);
                                            float _6388 = (-_6370) + float(floatBitsToInt(_4062) & 255);
                                            float _6391 = float(int(_4054.z >> 16u) & 255);
                                            float _6396 = _6379 * 0.0039215688593685626983642578125;
                                            float _6402 = _6388 * 0.0039215688593685626983642578125;
                                            float _6421 = (-_6391) + float(int(_4054.w >> 16u) & 255);
                                            float _6424 = 1.0 / _6396;
                                            float _6432 = _6421 * 0.0039215688593685626983642578125;
                                            float _6435 = 1.0 / _6402;
                                            float _6438 = 1.0 / _6432;
                                            float _6442 = fma(_6364, -0.0039215688593685626983642578125, _226) * _6424;
                                            float _6445 = spvNClamp(_6442, 0.0, 1.0);
                                            float _6449 = _6445 * _6445;
                                            float _6453 = fma(_6370, -0.0039215688593685626983642578125, _228) * _6435;
                                            float _6456 = spvNClamp(_6453, 0.0, 1.0);
                                            float _6465 = fma(_6391, -0.0039215688593685626983642578125, _227) * _6438;
                                            float _6468 = spvNClamp(_6465, 0.0, 1.0);
                                            float _6479 = 0.0 + sqrt(fma(_6468, _6468, fma(_6456, _6456, _6449)));
                                            _183 = 0.0;
                                            _184 = 0.0;
                                            _185 = 0.0;
                                            _186 = 0.0;
                                            _187 = 0.0;
                                            _188 = 0.0;
                                            _189 = 0.0;
                                            _190 = 0.0;
                                            _191 = 0.0;
                                            _192 = 0.0;
                                            _193 = 0.0;
                                            _194 = 0.0;
                                            _195 = 0.0;
                                            _196 = 0.0;
                                            _197 = floatBitsToInt(fma(spvNClamp(_6479, 0.0, 1.0), _6347, uintBitsToFloat(_4111.x)));
                                            _198 = 0;
                                        }
                                        if (false || _212)
                                        {
                                            _212 = false;
                                            bool _6495 = _3871 != 103u;
                                            int _230 = floatBitsToInt(uintBitsToFloat(_5207)) >> 31;
                                            if (_6495)
                                            {
                                                _230 = 0;
                                            }
                                            _183 = _152;
                                            _184 = _151;
                                            _185 = _150;
                                            _186 = _149;
                                            _187 = _148;
                                            _188 = _147;
                                            _189 = _146;
                                            _190 = _145;
                                            _191 = _144;
                                            _192 = _143;
                                            _193 = _142;
                                            _194 = _141;
                                            _195 = _140;
                                            _196 = _139;
                                            _197 = floatBitsToInt(_125);
                                            _198 = _230;
                                            if (!_6495)
                                            {
                                                float _6508 = _1285 + (-uintBitsToFloat(_4054.y));
                                                float _6515 = _2294 + (-uintBitsToFloat(_4054.x));
                                                float _6522 = _2302 + (-uintBitsToFloat(_4054.z));
                                                float _6525 = 1.0 / uintBitsToFloat(_4111.w);
                                                float _6529 = _6508 * _6508;
                                                float _6543 = uintBitsToFloat(_4111.y) * _6508;
                                                float _6551 = inversesqrt(fma(_6522, _6522, fma(_6515, _6515, _6529)));
                                                float _6560 = fma(uintBitsToFloat(_4111.z), _6522, fma(uintBitsToFloat(_4111.x), _6515, _6543)) * _6525;
                                                float _6563 = spvNClamp(_6560, 0.0, 1.0);
                                                float _6585 = (-_1285) + fma(uintBitsToFloat(_4111.y), _6563, uintBitsToFloat(_4054.y));
                                                float _6589 = _6508 * _6551;
                                                float _6593 = _6515 * _6551;
                                                float _6600 = (-_2294) + fma(uintBitsToFloat(_4111.x), _6563, uintBitsToFloat(_4054.x));
                                                float _6604 = _6585 * _6585;
                                                float _6614 = (-_3382) + (-_6589);
                                                float _6624 = (-_3364) + (-_6593);
                                                float _6628 = _6522 * _6551;
                                                float _6635 = (-_2302) + fma(uintBitsToFloat(_4111.z), _6563, uintBitsToFloat(_4054.z));
                                                float _6639 = _6614 * _6614;
                                                float _6649 = (-_3405) + (-_6628);
                                                float _6674 = spvNMax(fma(_6635, _6635, fma(_6600, _6600, _6604)), 9.9999997473787516355514526367188e-05);
                                                float _6677 = inversesqrt(fma(_6649, _6649, fma(_6624, _6624, _6639)));
                                                float _6683 = inversesqrt(_6674);
                                                float _6687 = _6614 * _6677;
                                                float _6691 = _6624 * _6677;
                                                float _6695 = _6649 * _6677;
                                                float _6699 = _2380 * _6687;
                                                float _6706 = _6589 * (-_6687);
                                                float _6710 = uintBitsToFloat(_3997.w) * sqrt(_6674);
                                                float _6727 = _6710 * _6710;
                                                float _6750 = _6585 * _6683;
                                                float _6754 = _6600 * _6683;
                                                float _6764 = spvNClamp(fma(-_6727, _6727, 1.0), 0.0, 1.0);
                                                float _6768 = _6635 * _6683;
                                                float _6772 = _2380 * _6750;
                                                float _6776 = _6683 * _6683;
                                                float _6780 = _6764 * _6764;
                                                float _6789 = _6776 * _6780;
                                                float _6801 = _2380 * (-_6589);
                                                _183 = _6589;
                                                _184 = _4003;
                                                _185 = _6593;
                                                _186 = 1.0;
                                                _187 = _6628;
                                                _188 = _4002;
                                                _189 = _4004;
                                                _190 = fma(_2940, _6768, fma(_2930, _6754, _6772));
                                                _191 = _6789;
                                                _192 = _3489;
                                                _193 = spvNClamp(fma(_2940, -_6628, fma(_2930, -_6593, _6801)), 0.0, 1.0);
                                                _194 = spvNClamp(fma(_2940, _6695, fma(_2930, _6691, _6699)), 0.0, 1.0);
                                                _195 = spvNClamp(fma(-_6628, _6695, fma(-_6593, _6691, _6706)), 0.0, 1.0);
                                                _196 = 0.0;
                                                _197 = floatBitsToInt(_125);
                                                _198 = 1;
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                    _29 _6840 = _32(_42._m6[10u])._m0[0u];
                    float _6845 = _183 * uintBitsToFloat(_6840._m0[0].y);
                    _29 _6848 = _32(_42._m6[10u])._m0[0u];
                    float _6853 = _183 * uintBitsToFloat(_6848._m0[1].y);
                    _29 _6856 = _32(_42._m6[10u])._m0[0u];
                    float _6861 = _183 * uintBitsToFloat(_6856._m0[2].y);
                    _29 _6864 = _32(_42._m6[10u])._m0[0u];
                    _29 _6873 = _32(_42._m6[10u])._m0[0u];
                    _29 _6882 = _32(_42._m6[10u])._m0[0u];
                    _29 _6891 = _32(_42._m6[10u])._m0[0u];
                    _29 _6900 = _32(_42._m6[10u])._m0[0u];
                    _29 _6909 = _32(_42._m6[10u])._m0[0u];
                    _153 = _198;
                    _154 = fma(_187, uintBitsToFloat(_6891._m0[0].z), fma(_185, uintBitsToFloat(_6864._m0[0].x), _6845));
                    _155 = fma(_187, uintBitsToFloat(_6900._m0[1].z), fma(_185, uintBitsToFloat(_6873._m0[1].x), _6853));
                    _156 = fma(_187, uintBitsToFloat(_6909._m0[2].z), fma(_185, uintBitsToFloat(_6882._m0[2].x), _6861));
                    _157 = _193;
                    _158 = _192;
                    _159 = _194;
                    _160 = _195;
                    _161 = _190;
                    _162 = _188;
                    _163 = _191;
                    _164 = _186;
                    _165 = _184;
                    _166 = _189;
                    _167 = _196;
                    _168 = _197;
                    _169 = _196;
                    _170 = _195;
                    _171 = _194;
                    _172 = _193;
                    _173 = _192;
                    _174 = _191;
                    _175 = _190;
                    _176 = _189;
                    _177 = _188;
                    _178 = _187;
                    _179 = _186;
                    _180 = _185;
                    _181 = _184;
                    _182 = _183;
                }
            }
            _231 = _168;
            float _232 = _119;
            float _233 = _123;
            float _234 = _122;
            float _235 = _118;
            float _236 = _117;
            float _237 = _116;
            float _238 = _124;
            float _239 = _121;
            float _240 = _120;
            if (uint(_153 & 1) != 0u)
            {
                float _6954 = _2993 * _154;
                _29 _6958 = _32(_42._m6[12u])._m0[5u];
                float _6962 = 1.0 / uintBitsToFloat(_6958._m0[1].y);
                float _6965 = fma(_3077, 0.5, 0.5);
                float _6979 = _6965 * 0.5;
                float _6983 = _6979 * _6965;
                float _6997 = (-_6983) + 1.0;
                float _7014 = _3493 * _3493;
                float _7020 = 1.0 / fma(_6997, _158, _6983);
                float _7035 = 1.0 / fma(_6997, _157, _6983);
                float _7049 = 1.0 / spvNMax(fma(fma(_7014, _159, -_159), _159, 1.0), 9.9999999747524270787835121154785e-07);
                float _7052 = _7035 * 0.25;
                float _7056 = _7052 * _7020;
                float _7063 = log2(abs(spvNMin(spvNMax(fma(-_3067, _156, fma(-_2973, _155, -_6954)), 0.001000000047497451305389404296875), 1.0))) * _6962;
                float _7074 = fma(_160, -5.554729938507080078125, -6.9831600189208984375) * _160;
                _29 _7081 = _32(_42._m6[12u])._m0[5u];
                float _7085 = (-1.0) + uintBitsToFloat(_7081._m0[1].y);
                float _7089 = _3493 * _7049;
                _29 _7093 = _32(_42._m6[12u])._m0[5u];
                float _7097 = 1.0 + uintBitsToFloat(_7093._m0[2].w);
                float _7101 = _7085 * _7085;
                float _7105 = _7089 * _7089;
                float _7113 = _7105 * 0.3183098733425140380859375;
                float _7122 = _7113 * spvNMax(0.0, _7056);
                _29 _7137 = _32(_42._m6[12u])._m0[5u];
                float _7141 = 1.0 + uintBitsToFloat(_7137._m0[1].y);
                float _7144 = 1.0 / _7097;
                float _7148 = _7141 * fma(_7101, -0.4000000059604644775390625, 0.4000000059604644775390625);
                _29 _7158 = _32(_42._m6[12u])._m0[5u];
                float _7168 = _7122 * _157;
                float _7171 = fma(_7101, uintBitsToFloat(_7158._m0[1].y), _7148) * 6.283185482025146484375;
                float _7175 = fma(exp2(_7074), 0.959999978542327880859375, 0.039999999105930328369140625) * _7168;
                float _7178 = 1.0 / _7171;
                float _7182 = _7141 * _7178;
                _29 _7185 = _32(_42._m6[12u])._m0[5u];
                float _7190 = _161 + uintBitsToFloat(_7185._m0[2].w);
                float _7193 = spvNClamp(_7190, 0.0, 1.0);
                float _7197 = fma(_7101, exp2(_7063), fma(_7101, -0.20000000298023223876953125, 0.20000000298023223876953125)) * _7182;
                float _7203 = (-_7193) + 1.0;
                float _7206 = 0.0 + _161;
                float _7209 = spvNClamp(_7206, 0.0, 1.0);
                _29 _7213 = _32(_42._m6[12u])._m0[5u];
                float _7218 = _7197 * uintBitsToFloat(_7213._m0[1].x);
                _29 _7221 = _32(_42._m6[12u])._m0[5u];
                float _7231 = _1448 + _7209;
                float _7238 = _1444 + _7209;
                float _7245 = _7193 * fma(_7203, uintBitsToFloat(_7221._m0[3].x), _7193);
                float _7252 = _1460 + _7209;
                _29 _7258 = _32(_42._m6[12u])._m0[5u];
                float _7265 = 1.0 + (-uintBitsToFloat(_7258._m0[1].x));
                float _7272 = spvNMin(_7245, 1.0) * _7144;
                float _7276 = _7272 * spvNClamp(_7231, 0.0, 1.0);
                float _7278 = _3564 ? _3483 : 1.0;
                float _7281 = _7272 * spvNClamp(_7238, 0.0, 1.0);
                float _7285 = _7272 * spvNClamp(_7252, 0.0, 1.0);
                float _7289 = _3111 * _7276;
                float _7293 = spvNClamp(_7265, 0.0, 1.0) * _7278;
                float _7297 = _162 * _163;
                float _7301 = _3120 * _7281;
                float _7305 = _3125 * _7285;
                float _7309 = _7297 * _7293;
                float _7313 = _1448 * _7297;
                float _7317 = _7289 * _7309;
                float _7320 = _164 * 0.3183098733425140380859375;
                float _7324 = _165 * _163;
                float _7333 = _7324 * _7293;
                float _7337 = _1444 * _7324;
                float _7341 = _7301 * _7333;
                float _7345 = _166 * _163;
                float _7354 = _7345 * _7293;
                float _7358 = _1460 * _7345;
                float _7362 = _7305 * _7354;
                float _7366 = _7358 * _7218;
                _29 _7375 = _32(_42._m6[12u])._m0[12u];
                float _7382 = 1.0 + (-uintBitsToFloat(_7375._m0[2].x));
                float _7386 = _7278 * _167;
                float _7390 = _3501 + _7382;
                float _7397 = _7175 * _7386;
                float _7400 = (!_3564) ? spvNClamp(_7390, 0.0, 1.0) : 1.0;
                float _7403 = _164 * _7397;
                float _7407 = _7400 * _7218;
                _232 = fma(_7366, _7400, _119);
                _233 = fma(_7337, _7407, _123);
                _234 = fma(_7313, _7407, _122);
                _235 = fma(_7362, _7320, _118);
                _236 = fma(_7341, _7320, _117);
                _237 = fma(_7317, _7320, _116);
                _238 = fma(_166, _7403, _124);
                _239 = fma(_165, _7403, _121);
                _240 = fma(_162, _7403, _120);
            }
            _241 = _232;
            _242 = _233;
            _243 = _234;
            _244 = _235;
            _245 = _236;
            _246 = _237;
            _247 = _238;
            _248 = _239;
            _249 = _240;
        }
        int _7448 = _114 + 1;
        _250 = _7448 >= _3513;
        if (!_250)
        {
            _114 = _7448;
            _115 = _167;
            _116 = _246;
            _117 = _245;
            _118 = _244;
            _119 = _241;
            _120 = _249;
            _121 = _248;
            _122 = _243;
            _123 = _242;
            _124 = _247;
            _125 = intBitsToFloat(_231);
            _126 = _166;
            _127 = _165;
            _128 = _164;
            _129 = _163;
            _130 = _162;
            _131 = _161;
            _132 = _160;
            _133 = _159;
            _134 = _158;
            _135 = _157;
            _136 = _156;
            _137 = _155;
            _138 = _154;
            _139 = _169;
            _140 = _170;
            _141 = _171;
            _142 = _172;
            _143 = _173;
            _144 = _174;
            _145 = _175;
            _146 = _176;
            _147 = _177;
            _148 = _178;
            _149 = _179;
            _150 = _180;
            _151 = _181;
            _152 = _182;
            do
            {
                bool _3564 = true;
                if (!_3564)
                {
                    _29 _3573 = _32(_42._m6[13u])._m0[5u];
                    float _3581 = (-_3382) + (-uintBitsToFloat(_3573._m0[3].y));
                    _29 _3588 = _32(_42._m6[13u])._m0[5u];
                    float _3596 = (-_3364) + (-uintBitsToFloat(_3588._m0[3].x));
                    _29 _3603 = _32(_42._m6[13u])._m0[5u];
                    float _3611 = (-_3405) + (-uintBitsToFloat(_3603._m0[3].z));
                    float _3615 = _3581 * _3581;
                    float _3628 = inversesqrt(fma(_3611, _3611, fma(_3596, _3596, _3615)));
                    float _3632 = _3581 * _3628;
                    float _3636 = _3596 * _3628;
                    float _3640 = _2380 * _3632;
                    _29 _3643 = _32(_42._m6[13u])._m0[5u];
                    float _3651 = _3632 * (-uintBitsToFloat(_3643._m0[3].y));
                    float _3655 = _3611 * _3628;
                    _29 _3663 = _32(_42._m6[13u])._m0[5u];
                    float _3671 = _2380 * (-uintBitsToFloat(_3663._m0[3].y));
                    _29 _3674 = _32(_42._m6[13u])._m0[5u];
                    _29 _3694 = _32(_42._m6[13u])._m0[5u];
                    _29 _3706 = _32(_42._m6[13u])._m0[5u];
                    _29 _3721 = _32(_42._m6[13u])._m0[5u];
                    float _3730 = fma(_2940, -uintBitsToFloat(_3721._m0[3].z), fma(_2930, -uintBitsToFloat(_3694._m0[3].x), _3671));
                    float _3733 = 0.0 + _3730;
                    _153 = 1;
                    _29 _3739 = _32(_42._m6[13u])._m0[1u];
                    _154 = uintBitsToFloat(_3739._m0[0].x);
                    _29 _3744 = _32(_42._m6[13u])._m0[1u];
                    _155 = uintBitsToFloat(_3744._m0[0].y);
                    _29 _3749 = _32(_42._m6[13u])._m0[1u];
                    _156 = uintBitsToFloat(_3749._m0[0].z);
                    _157 = spvNClamp(_3733, 0.0, 1.0);
                    _158 = _3489;
                    _159 = spvNClamp(fma(_2940, _3655, fma(_2930, _3636, _3640)), 0.0, 1.0);
                    _160 = spvNClamp(fma(_3655, -uintBitsToFloat(_3706._m0[3].z), fma(_3636, -uintBitsToFloat(_3674._m0[3].x), _3651)), 0.0, 1.0);
                    _161 = _3730;
                    _162 = _100;
                    _163 = 1.0;
                    _164 = _3501;
                    _165 = _101;
                    _166 = _102;
                    _167 = 1.0;
                    _168 = floatBitsToInt(_125);
                    _169 = _139;
                    _170 = _140;
                    _171 = _141;
                    _172 = _142;
                    _173 = _143;
                    _174 = _144;
                    _175 = _145;
                    _176 = _146;
                    _177 = _147;
                    _178 = _148;
                    _179 = _149;
                    _180 = _150;
                    _181 = _151;
                    _182 = _152;
                }
                else
                {
                    _29 _3760 = _32(_42._m6[10u])._m0[37u];
                    int _3765 = (((floatBitsToInt(_2021) + 1073741823) + _114) + int(_3760._m0[1].x)) << 2;
                    _29 _3767 = _32(_42._m6[8u])._m0[20u];
                    int _3771 = _3765 + int(_3767._m0[1].x);
                    _29 _3779 = _32(_42._m6[8u])._m0[20u];
                    uint _3784 = uint(_3771);
                    uint _3794 = _35(_42._m0)._m0[108u].x;
                    uint _3799 = _35(_42._m0)._m0[108u].y;
                    uint64_t _3809 = _10(((uint64_t(_3799) << 32u) | uint64_t(_3794)) + (uint64_t(((uint(int(_3779._m0[1].y) + (int((uint(_3771) < uint(_3765)) ? 4294967295u : 0u) & 1)) << 2u) | (_3784 >> 30u)) & 1023u) * 16ul))._m0;
                    uint _3814 = uintPointer(_3809 + uint64_t(_3784 & 1073741823u)).value;
                    float _3815 = uintBitsToFloat(_3814);
                    int _3820 = (floatBitsToInt(_3815) * 96) + 16;
                    _29 _3823 = _32(_42._m6[8u])._m0[20u];
                    int _3827 = _3820 + int(_3823._m0[2].x);
                    _29 _3836 = _32(_42._m6[8u])._m0[20u];
                    uint _3841 = uint(_3827);
                    uint _3851 = _35(_42._m0)._m0[108u].x;
                    uint _3856 = _35(_42._m0)._m0[108u].y;
                    uint64_t _3866 = _10(((uint64_t(_3856) << 32u) | uint64_t(_3851)) + (uint64_t(((uint(int(_3836._m0[2].y) + (int((uint(_3827) < uint(_3820)) ? 4294967295u : 0u) & 1)) << 2u) | (_3841 >> 30u)) & 1023u) * 16ul))._m0;
                    uint _3871 = uintPointer(_3866 + uint64_t(_3841 & 1073741823u)).value;
                    if (!(_3871 != 5u))
                    {
                        _153 = 0;
                        _154 = _138;
                        _155 = _137;
                        _156 = _136;
                        _157 = _135;
                        _158 = _134;
                        _159 = _133;
                        _160 = _132;
                        _161 = _131;
                        _162 = _130;
                        _163 = _129;
                        _164 = _128;
                        _165 = _127;
                        _166 = _126;
                        _167 = _115;
                        _168 = floatBitsToInt(_125);
                        _169 = _139;
                        _170 = _140;
                        _171 = _141;
                        _172 = _142;
                        _173 = _143;
                        _174 = _144;
                        _175 = _145;
                        _176 = _146;
                        _177 = _147;
                        _178 = _148;
                        _179 = _149;
                        _180 = _150;
                        _181 = _151;
                        _182 = _152;
                    }
                    else
                    {
                        int _3883 = (floatBitsToInt(_3815) * 96) + 32;
                        int _3886 = _3883 + 64;
                        int _3887 = _3883 + 16;
                        int _3888 = _3883 + 32;
                        int _3890 = _3883 + 48;
                        _29 _3892 = _32(_42._m6[8u])._m0[20u];
                        int _3896 = _3886 + int(_3892._m0[2].x);
                        _29 _3904 = _32(_42._m6[8u])._m0[20u];
                        int _3909 = _3896 + 4;
                        uint _3917 = uint(_3909);
                        uint _3927 = _35(_42._m0)._m0[108u].x;
                        uint _3932 = _35(_42._m0)._m0[108u].y;
                        uint64_t _3942 = _10(((uint64_t(_3932) << 32u) | uint64_t(_3927)) + (uint64_t(((uint((int(_3904._m0[2].y) + (int((uint(_3896) < uint(_3886)) ? 4294967295u : 0u) & 1)) + (int((uint(_3909) < uint(_3896)) ? 4294967295u : 0u) & 1)) << 2u) | (_3917 >> 30u)) & 1023u) * 16ul))._m0;
                        uint _3947 = uintPointer(_3942 + uint64_t(_3917 & 1073741823u)).value;
                        _29 _3950 = _32(_42._m6[8u])._m0[20u];
                        int _3954 = _3883 + int(_3950._m0[2].x);
                        _29 _3962 = _32(_42._m6[8u])._m0[20u];
                        uint _3967 = uint(_3954);
                        uint _3977 = _35(_42._m0)._m0[108u].x;
                        uint _3982 = _35(_42._m0)._m0[108u].y;
                        uint64_t _3992 = _10(((uint64_t(_3982) << 32u) | uint64_t(_3977)) + (uint64_t(((uint(int(_3962._m0[2].y) + (int((uint(_3954) < uint(_3883)) ? 4294967295u : 0u) & 1)) << 2u) | (_3967 >> 30u)) & 1023u) * 16ul))._m0;
                        uvec4 _3997 = uvec4Pointer(_3992 + uint64_t(_3967 & 1073741823u)).value;
                        float _4002 = uintBitsToFloat(_3997.x);
                        float _4003 = uintBitsToFloat(_3997.y);
                        float _4004 = uintBitsToFloat(_3997.z);
                        _29 _4007 = _32(_42._m6[8u])._m0[20u];
                        int _4011 = _3887 + int(_4007._m0[2].x);
                        _29 _4019 = _32(_42._m6[8u])._m0[20u];
                        uint _4024 = uint(_4011);
                        uint _4034 = _35(_42._m0)._m0[108u].x;
                        uint _4039 = _35(_42._m0)._m0[108u].y;
                        uint64_t _4049 = _10(((uint64_t(_4039) << 32u) | uint64_t(_4034)) + (uint64_t(((uint(int(_4019._m0[2].y) + (int((uint(_4011) < uint(_3887)) ? 4294967295u : 0u) & 1)) << 2u) | (_4024 >> 30u)) & 1023u) * 16ul))._m0;
                        uvec4 _4054 = uvec4Pointer(_4049 + uint64_t(_4024 & 1073741823u)).value;
                        float _4062 = uintBitsToFloat(_4054.w);
                        _29 _4064 = _32(_42._m6[8u])._m0[20u];
                        int _4068 = _3888 + int(_4064._m0[2].x);
                        _29 _4076 = _32(_42._m6[8u])._m0[20u];
                        uint _4081 = uint(_4068);
                        uint _4091 = _35(_42._m0)._m0[108u].x;
                        uint _4096 = _35(_42._m0)._m0[108u].y;
                        uint64_t _4106 = _10(((uint64_t(_4096) << 32u) | uint64_t(_4091)) + (uint64_t(((uint(int(_4076._m0[2].y) + (int((uint(_4068) < uint(_3888)) ? 4294967295u : 0u) & 1)) << 2u) | (_4081 >> 30u)) & 1023u) * 16ul))._m0;
                        uvec4 _4111 = uvec4Pointer(_4106 + uint64_t(_4081 & 1073741823u)).value;
                        _29 _4121 = _32(_42._m6[8u])._m0[20u];
                        int _4125 = _3890 + int(_4121._m0[2].x);
                        _29 _4133 = _32(_42._m6[8u])._m0[20u];
                        uint _4138 = uint(_4125);
                        uint _4148 = _35(_42._m0)._m0[108u].x;
                        uint _4153 = _35(_42._m0)._m0[108u].y;
                        uint64_t _4163 = _10(((uint64_t(_4153) << 32u) | uint64_t(_4148)) + (uint64_t(((uint(int(_4133._m0[2].y) + (int((uint(_4125) < uint(_3890)) ? 4294967295u : 0u) & 1)) << 2u) | (_4138 >> 30u)) & 1023u) * 16ul))._m0;
                        uvec4 _4168 = uvec4Pointer(_4163 + uint64_t(_4138 & 1073741823u)).value;
                        if (!(_3871 != 0u))
                        {
                            float _4186 = _1285 + (-uintBitsToFloat(_4054.y));
                            float _4193 = _2294 + (-uintBitsToFloat(_4054.x));
                            float _4200 = _2302 + (-uintBitsToFloat(_4054.z));
                            float _4204 = _4186 * _4186;
                            float _4214 = fma(_4200, _4200, fma(_4193, _4193, _4204));
                            float _4217 = inversesqrt(_4214);
                            float _4221 = _4186 * _4217;
                            float _4225 = _4193 * _4217;
                            float _4229 = _4200 * _4217;
                            float _4232 = sqrt(_4214);
                            float _4242 = (-_3382) + (-_4221);
                            float _4252 = (-_3364) + (-_4225);
                            float _4262 = (-_3405) + (-_4229);
                            float _4269 = _2380 * (-_4221);
                            float _4273 = _4242 * _4242;
                            float _4294 = fma(_2940, -_4229, fma(_2930, -_4225, _4269));
                            float _4308 = uintBitsToFloat(_3997.w) * _4232;
                            float _4311 = 0.0 + _4294;
                            float _4317 = inversesqrt(fma(_4262, _4262, fma(_4252, _4252, _4273)));
                            float _4326 = _4308 * _4308;
                            float _4336 = spvNClamp(fma(-_4326, _4326, 1.0), 0.0, 1.0);
                            float _4339 = 1.0 / fma(uintBitsToFloat(_4111.z), _4214, fma(uintBitsToFloat(_4111.y), _4232, uintBitsToFloat(_4111.x)));
                            float _4343 = _4336 * _4336;
                            float _4347 = _4242 * _4317;
                            float _4351 = _4252 * _4317;
                            float _4355 = _4262 * _4317;
                            float _4359 = _2380 * _4347;
                            float _4366 = _4221 * (-_4347);
                            float _4370 = _4343 * _4339;
                            _183 = _4221;
                            _184 = _4003;
                            _185 = _4225;
                            _186 = 1.0;
                            _187 = _4229;
                            _188 = _4002;
                            _189 = _4004;
                            _190 = _4294;
                            _191 = _4370;
                            _192 = _3489;
                            _193 = spvNClamp(_4311, 0.0, 1.0);
                            _194 = spvNClamp(fma(_2940, _4355, fma(_2930, _4351, _4359)), 0.0, 1.0);
                            _195 = spvNClamp(fma(-_4229, _4355, fma(-_4225, _4351, _4366)), 0.0, 1.0);
                            _196 = _4370;
                            _197 = floatBitsToInt(_125);
                            _198 = 1;
                        }
                        else
                        {
                            if (!(_3871 != 1u))
                            {
                                float _4415 = _1285 + (-uintBitsToFloat(_4054.y));
                                float _4422 = _2294 + (-uintBitsToFloat(_4054.x));
                                float _4429 = _2302 + (-uintBitsToFloat(_4054.z));
                                float _4432 = 1.0 / uintBitsToFloat(_3947);
                                float _4436 = _4415 * _4415;
                                float _4446 = fma(_4429, _4429, fma(_4422, _4422, _4436));
                                float _4449 = inversesqrt(_4446);
                                float _4452 = sqrt(_4446);
                                float _4456 = _4415 * _4449;
                                float _4460 = _4422 * _4449;
                                float _4464 = _4429 * _4449;
                                float _4474 = (-_3382) + (-_4456);
                                float _4484 = (-_3364) + (-_4460);
                                float _4488 = uintBitsToFloat(_4168.y) * _4456;
                                float _4498 = (-_3405) + (-_4464);
                                float _4502 = _4474 * _4474;
                                float _4511 = _4452 * _4432;
                                float _4514 = spvNClamp(_4511, 0.0, 1.0);
                                float _4524 = fma(uintBitsToFloat(_4168.z), _4464, fma(uintBitsToFloat(_4168.x), _4460, _4488));
                                float _4528 = _4514 * _4514;
                                bool _4550 = ((_4524 >= uintBitsToFloat(_4111.w)) || isnan(_4524)) || isnan(uintBitsToFloat(_4111.w));
                                float _4552 = inversesqrt(fma(_4498, _4498, fma(_4484, _4484, _4502)));
                                float _4556 = _4528 * _4528;
                                float _4560 = _4528 * _4556;
                                float _4564 = _4474 * _4552;
                                float _199 = _4474;
                                if (!_4550)
                                {
                                    _199 = 0.0;
                                }
                                float _200 = _199;
                                if (_4550)
                                {
                                    bool _4580 = ((uintBitsToFloat(_4054.w) >= _4524) || isnan(uintBitsToFloat(_4054.w))) || isnan(_4524);
                                    float _201 = _4062;
                                    if (_4580)
                                    {
                                        float _4588 = uintBitsToFloat(_4054.w) + (-uintBitsToFloat(_4111.w));
                                        _201 = _4588;
                                    }
                                    float _202 = uintBitsToFloat(_4111.w);
                                    if (_4580)
                                    {
                                        float _4598 = (-uintBitsToFloat(_4111.w)) + _4524;
                                        _202 = _4598;
                                    }
                                    float _203 = _199;
                                    if (_4580)
                                    {
                                        float _4604 = 1.0 / _201;
                                        _203 = _4604;
                                    }
                                    float _204 = _202;
                                    if (_4580)
                                    {
                                        float _4611 = _202 * _203;
                                        _204 = spvNClamp(_4611, 0.0, 1.0);
                                    }
                                    float _205 = _203;
                                    if (!_4580)
                                    {
                                        _205 = 1.0;
                                    }
                                    float _206 = _4528;
                                    if (_4580)
                                    {
                                        _206 = log2(abs(_204));
                                    }
                                    float _207 = _206;
                                    if (_4580)
                                    {
                                        float _4634 = uintBitsToFloat(_4168.w) * _206;
                                        _207 = _4634;
                                    }
                                    float _208 = _205;
                                    if (_4580)
                                    {
                                        _208 = exp2(_207);
                                    }
                                    _200 = _208;
                                }
                                bool _4645 = _200 > 0.0;
                                float _4648 = _4484 * _4552;
                                float _4652 = _2380 * _4564;
                                float _4659 = _4456 * (-_4564);
                                float _4663 = _4560 * fma(_4514, -6.0, 7.0);
                                float _4667 = _4498 * _4552;
                                float _4711 = _2380 * (-_4456);
                                float _209 = _144;
                                if (!_4645)
                                {
                                    _209 = 0.0;
                                }
                                float _210 = _209;
                                if (_4645)
                                {
                                    float _4727 = uintBitsToFloat(_3997.w) * _4452;
                                    float _4736 = _4727 * _4727;
                                    float _4739 = 1.0 / fma(uintBitsToFloat(_4111.z), _4446, fma(uintBitsToFloat(_4111.y), _4452, uintBitsToFloat(_4111.x)));
                                    float _4749 = spvNClamp(fma(-_4736, _4736, 1.0), 0.0, 1.0);
                                    float _4753 = _4749 * _4749;
                                    float _4757 = _4753 * _4739;
                                    float _4761 = _4757 * _200;
                                    _210 = _4761;
                                }
                                float _4774 = (((uintBitsToFloat(_3947) != 0.0) || isnan(uintBitsToFloat(_3947))) ? _4663 : 1.0) * _210;
                                float _4782 = fma(_2940, -_4464, fma(_2930, -_4460, _4711));
                                float _4785 = 0.0 + _4782;
                                _183 = _4456;
                                _184 = _4003;
                                _185 = _4460;
                                _186 = 1.0;
                                _187 = _4464;
                                _188 = _4002;
                                _189 = _4004;
                                _190 = _4782;
                                _191 = _4774;
                                _192 = _3489;
                                _193 = spvNClamp(_4785, 0.0, 1.0);
                                _194 = spvNClamp(fma(_2940, _4667, fma(_2930, _4648, _4652)), 0.0, 1.0);
                                _195 = spvNClamp(fma(-_4464, _4667, fma(-_4460, _4648, _4659)), 0.0, 1.0);
                                _196 = _4774;
                                _197 = floatBitsToInt(_125);
                                _198 = 1;
                            }
                            else
                            {
                                if (!(_3871 != 2u))
                                {
                                    float _4801 = _1285 + (-uintBitsToFloat(_4054.y));
                                    float _4808 = _2294 + (-uintBitsToFloat(_4054.x));
                                    float _4815 = _2302 + (-uintBitsToFloat(_4054.z));
                                    float _4820 = _3449 * 2.0;
                                    float _4824 = _4801 * _4801;
                                    float _4829 = fma(_2930, _4820, _3364);
                                    float _4839 = fma(_2940, _4820, _3405);
                                    float _4844 = fma(_4815, _4815, fma(_4808, _4808, _4824));
                                    float _4847 = inversesqrt(_4844);
                                    float _4850 = sqrt(_4844);
                                    float _4854 = _4808 * _4847;
                                    float _4858 = _4801 * _4847;
                                    float _4862 = _4815 * _4847;
                                    float _4867 = fma(_2380, _4820, _3382);
                                    float _4874 = _2380 * (-_4858);
                                    float _4878 = _4850 * _4854;
                                    float _4882 = _4850 * _4858;
                                    float _4886 = _4850 * _4862;
                                    float _4898 = _4878 * _4829;
                                    float _4925 = fma(-_4886, _4839, fma(-_4882, _4867, -_4898));
                                    float _4930 = fma(_4867, _4925, _4882);
                                    float _4935 = fma(_4829, _4925, _4878);
                                    float _4940 = fma(_4839, _4925, _4886);
                                    float _4944 = _4930 * _4930;
                                    float _4961 = uintBitsToFloat(_4054.w) * sqrt(fma(_4940, _4940, fma(_4935, _4935, _4944)));
                                    float _4965 = uintBitsToFloat(_4054.w) * _4850;
                                    float _4969 = uintBitsToFloat(_3997.w) * _4850;
                                    float _4972 = 1.0 / _4965;
                                    float _4976 = _4969 * _4969;
                                    float _4986 = spvNClamp(fma(-_4976, _4976, 1.0), 0.0, 1.0);
                                    float _4989 = 1.0 / _4961;
                                    float _5001 = 1.0 / spvNClamp(fma(_4972, 0.3333333432674407958984375, _3493), 0.0, 1.0);
                                    float _5004 = 0.0 + _4989;
                                    float _5007 = spvNClamp(_5004, 0.0, 1.0);
                                    float _5015 = fma(_4930, _5007, -_4882);
                                    float _5023 = fma(_4935, _5007, -_4878);
                                    float _5031 = fma(_4940, _5007, -_4886);
                                    float _5035 = _5015 * _5015;
                                    float _5048 = inversesqrt(fma(_5031, _5031, fma(_5023, _5023, _5035)));
                                    float _5052 = _5015 * _5048;
                                    float _5056 = _5023 * _5048;
                                    float _5060 = _5031 * _5048;
                                    float _5063 = spvNMax(_4965, 1.0);
                                    float _5070 = (-_3382) + _5052;
                                    float _5077 = (-_3364) + _5056;
                                    float _5084 = (-_3405) + _5060;
                                    float _5088 = _2380 * _5052;
                                    float _5092 = _5070 * _5070;
                                    float _5096 = _5063 * _5063;
                                    float _5100 = _4986 * _4986;
                                    float _5114 = _3493 * _5001;
                                    float _5117 = 1.0 / _5096;
                                    float _5134 = _5114 * _5114;
                                    float _5137 = inversesqrt(fma(_5084, _5084, fma(_5077, _5077, _5092)));
                                    float _5141 = _5100 * _5117;
                                    float _5145 = _5134 * _5141;
                                    float _5149 = _5070 * _5137;
                                    float _5153 = _5077 * _5137;
                                    float _5157 = _5084 * _5137;
                                    float _5161 = _5052 * _5149;
                                    float _5165 = _2380 * _5149;
                                    _183 = _4858;
                                    _184 = _4003;
                                    _185 = _4854;
                                    _186 = 1.0;
                                    _187 = _4862;
                                    _188 = _4002;
                                    _189 = _4004;
                                    _190 = fma(_2940, -_4862, fma(_2930, -_4854, _4874));
                                    _191 = _5141;
                                    _192 = _3489;
                                    _193 = spvNClamp(fma(_2940, _5060, fma(_2930, _5056, _5088)), 0.0, 1.0);
                                    _194 = spvNClamp(fma(_2940, _5157, fma(_2930, _5153, _5165)), 0.0, 1.0);
                                    _195 = spvNClamp(fma(_5060, _5157, fma(_5056, _5153, _5161)), 0.0, 1.0);
                                    _196 = _5145;
                                    _197 = floatBitsToInt(_125);
                                    _198 = 1;
                                }
                                else
                                {
                                    uint _5203 = uint(int(min(uint(floatBitsToInt(uintBitsToFloat(_3871)) + (-100)), 4u)) << 2) >> 2u;
                                    uint _5207 = _26(_42._m6[9u])._m0[_5203 >> 2u][_5203 & 3u];
                                    if (!(_5207 == 12176u))
                                    {
                                        _212 = _5207 == 15104u;
                                        if (!_212)
                                        {
                                            _213 = _5207 == 13648u;
                                            if (!_213)
                                            {
                                                uint _5236 = _35(_42._m0)._m0[100u].x;
                                                float _5237 = uintBitsToFloat(_5236);
                                                int _214 = floatBitsToInt(_1444);
                                                int _215 = floatBitsToInt(_1448);
                                                int _216 = floatBitsToInt(_3479);
                                                int _217 = floatBitsToInt(_3470);
                                                if (_5236 != 0u)
                                                {
                                                    int _5246 = floatBitsToInt(_5237) & 255;
                                                    int _218 = floatBitsToInt(_1444);
                                                    if (uint(_5246) != 0u)
                                                    {
                                                        int _5261 = (123 - _5246) << 23;
                                                        float _5268 = spvNClamp(_1444, 0.0, 1.0) * uintBitsToFloat(uint((_5246 + 131) << 23));
                                                        float _5271 = floor(_5268);
                                                        if (uint(_5246) > 10u)
                                                        {
                                                            float _5281 = _5271 * 0.0625;
                                                            float _5284 = floor(_5281);
                                                            float _5291 = _5281 + (-_5284);
                                                            float _5296 = _5271 * uintBitsToFloat(uint(_5261));
                                                            float _5303 = _5291 + (-_5296);
                                                            float _5308 = _5303 + (-0.5);
                                                            float _5315 = _5284 + ceil(_5308);
                                                            _219 = _5315;
                                                        }
                                                        else
                                                        {
                                                            float _5318 = _5271 * 0.0625;
                                                            float _5321 = _5318 + (-0.5);
                                                            float _5326 = _5271 * uintBitsToFloat(uint(_5261));
                                                            float _5333 = _5321 + (-_5326);
                                                            _219 = ceil(_5333);
                                                        }
                                                        float _5346 = _219 / float(uint((1 << _5246) - 1));
                                                        _218 = floatBitsToInt(_5346);
                                                    }
                                                    int _5351 = floatBitsToInt(_5237) & 255;
                                                    int _220 = floatBitsToInt(_1448);
                                                    if (uint(_5351) != 0u)
                                                    {
                                                        int _5360 = (123 - _5351) << 23;
                                                        float _5367 = spvNClamp(_1448, 0.0, 1.0) * uintBitsToFloat(uint((_5351 + 131) << 23));
                                                        float _5370 = floor(_5367);
                                                        if (uint(_5351) > 10u)
                                                        {
                                                            float _5378 = _5370 * 0.0625;
                                                            float _5381 = floor(_5378);
                                                            float _5388 = _5378 + (-_5381);
                                                            float _5393 = _5370 * uintBitsToFloat(uint(_5360));
                                                            float _5400 = _5388 + (-_5393);
                                                            float _5403 = _5400 + (-0.5);
                                                            float _5410 = _5381 + ceil(_5403);
                                                            _221 = _5410;
                                                        }
                                                        else
                                                        {
                                                            float _5413 = _5370 * 0.0625;
                                                            float _5416 = _5413 + (-0.5);
                                                            float _5421 = _5370 * uintBitsToFloat(uint(_5360));
                                                            float _5428 = _5416 + (-_5421);
                                                            _221 = ceil(_5428);
                                                        }
                                                        float _5441 = _221 / float(uint((1 << _5351) - 1));
                                                        _220 = floatBitsToInt(_5441);
                                                    }
                                                    int _5446 = floatBitsToInt(_5237) & 255;
                                                    int _222 = floatBitsToInt(_3479);
                                                    if (uint(_5446) != 0u)
                                                    {
                                                        int _5455 = (123 - _5446) << 23;
                                                        float _5462 = spvNClamp(_3479, 0.0, 1.0) * uintBitsToFloat(uint((_5446 + 131) << 23));
                                                        float _5465 = floor(_5462);
                                                        if (uint(_5446) > 10u)
                                                        {
                                                            float _5473 = _5465 * 0.0625;
                                                            float _5476 = floor(_5473);
                                                            float _5483 = _5473 + (-_5476);
                                                            float _5488 = _5465 * uintBitsToFloat(uint(_5455));
                                                            float _5495 = _5483 + (-_5488);
                                                            float _5498 = _5495 + (-0.5);
                                                            float _5505 = _5476 + ceil(_5498);
                                                            _223 = _5505;
                                                        }
                                                        else
                                                        {
                                                            float _5508 = _5465 * 0.0625;
                                                            float _5511 = _5508 + (-0.5);
                                                            float _5516 = _5465 * uintBitsToFloat(uint(_5455));
                                                            float _5523 = _5511 + (-_5516);
                                                            _223 = ceil(_5523);
                                                        }
                                                        float _5536 = _223 / float(uint((1 << _5446) - 1));
                                                        _222 = floatBitsToInt(_5536);
                                                    }
                                                    int _5542 = int(_5236 >> 8u) & 255;
                                                    int _224 = floatBitsToInt(_3470);
                                                    if (uint(_5542) != 0u)
                                                    {
                                                        if (uint(_5542) == 2u)
                                                        {
                                                            float _5559 = spvNClamp(_3470, 0.0, 1.0) * 16384.0;
                                                            float _5562 = floor(_5559);
                                                            float _5565 = _5562 * 0.0625;
                                                            float _5568 = _5565 + (-0.5);
                                                            float _5573 = _5562 * 6.103515625e-05;
                                                            float _5580 = _5568 + (-_5573);
                                                            float _5583 = ceil(_5580);
                                                            float _5591 = 0.0 + ((_5583 < 192.0) ? 0.0 : 1.0);
                                                            float _5600 = _5591 + ((_5583 < 512.0) ? 0.0 : 1.0);
                                                            float _5609 = _5600 + ((_5583 < 832.0) ? 0.0 : 1.0);
                                                            float _5614 = _5609 / 3.0;
                                                            _224 = floatBitsToInt(_5614);
                                                        }
                                                        else
                                                        {
                                                            int _5620 = (123 - _5542) << 23;
                                                            float _5627 = spvNClamp(_3470, 0.0, 1.0) * uintBitsToFloat(uint((_5542 + 131) << 23));
                                                            float _5630 = floor(_5627);
                                                            if (uint(_5542) > 10u)
                                                            {
                                                                float _5638 = _5630 * 0.0625;
                                                                float _5641 = floor(_5638);
                                                                float _5648 = _5638 + (-_5641);
                                                                float _5653 = _5630 * uintBitsToFloat(uint(_5620));
                                                                float _5660 = _5648 + (-_5653);
                                                                float _5663 = _5660 + (-0.5);
                                                                float _5670 = _5641 + ceil(_5663);
                                                                _225 = _5670;
                                                            }
                                                            else
                                                            {
                                                                float _5673 = _5630 * 0.0625;
                                                                float _5676 = _5673 + (-0.5);
                                                                float _5681 = _5630 * uintBitsToFloat(uint(_5620));
                                                                float _5688 = _5676 + (-_5681);
                                                                _225 = ceil(_5688);
                                                            }
                                                            float _5701 = _225 / float(uint((1 << _5542) - 1));
                                                            _224 = floatBitsToInt(_5701);
                                                        }
                                                    }
                                                    _214 = _218;
                                                    _215 = _220;
                                                    _216 = _222;
                                                    _217 = _224;
                                                }
                                                _92.x = uintBitsToFloat(uint(_214));
                                                _92.y = uintBitsToFloat(uint(_215));
                                                _92.z = uintBitsToFloat(uint(_216));
                                                _92.w = uintBitsToFloat(uint(_217));
                                                return;
                                            }
                                        }
                                    }
                                    if (!_212)
                                    {
                                        if (!_213)
                                        {
                                            float _5734 = _1285 + (-uintBitsToFloat(_4054.y));
                                            float _5741 = _2294 + (-uintBitsToFloat(_4054.x));
                                            float _5748 = _2302 + (-uintBitsToFloat(_4054.z));
                                            float _5751 = _3449 * 2.0;
                                            float _5755 = _5734 * _5734;
                                            float _5760 = fma(_2930, _5751, _3364);
                                            float _5770 = fma(_2940, _5751, _3405);
                                            float _5775 = fma(_5748, _5748, fma(_5741, _5741, _5755));
                                            float _5778 = inversesqrt(_5775);
                                            float _5781 = sqrt(_5775);
                                            float _5785 = _5741 * _5778;
                                            float _5789 = _5734 * _5778;
                                            float _5793 = _5748 * _5778;
                                            float _5798 = fma(_2380, _5751, _3382);
                                            float _5802 = _5781 * _5785;
                                            float _5806 = _5781 * _5789;
                                            float _5810 = _5781 * _5793;
                                            float _5817 = (-uintBitsToFloat(_3947)) + _5781;
                                            float _5821 = _5802 * _5760;
                                            float _5837 = spvNMax(_5817, 0.001000000047497451305389404296875);
                                            float _5845 = fma(-_5810, _5770, fma(-_5806, _5798, -_5821));
                                            float _5854 = fma(_5798, _5845, _5806);
                                            float _5859 = fma(_5760, _5845, _5802);
                                            float _5864 = fma(_5770, _5845, _5810);
                                            float _5868 = _5854 * _5854;
                                            float _5871 = 1.0 / fma(_5837, _5837, 1.0);
                                            float _5888 = uintBitsToFloat(_4054.w) * sqrt(fma(_5864, _5864, fma(_5859, _5859, _5868)));
                                            float _5892 = uintBitsToFloat(_4054.w) * _5781;
                                            float _5895 = 1.0 / _5888;
                                            float _5898 = 1.0 / _5892;
                                            float _5901 = 0.0 + _5895;
                                            float _5904 = spvNClamp(_5901, 0.0, 1.0);
                                            float _5912 = fma(_5854, _5904, -_5806);
                                            float _5920 = fma(_5859, _5904, -_5802);
                                            float _5928 = fma(_5864, _5904, -_5810);
                                            float _5932 = _5912 * _5912;
                                            float _5947 = 1.0 / spvNClamp(fma(_5898, 0.3333333432674407958984375, _3493), 0.0, 1.0);
                                            float _5955 = inversesqrt(fma(_5928, _5928, fma(_5920, _5920, _5932)));
                                            float _5959 = uintBitsToFloat(_3997.w) * _5781;
                                            float _5973 = _5959 * _5959;
                                            float _5984 = _3493 * _5947;
                                            float _5994 = spvNClamp(fma(-_5973, _5973, 1.0), 0.0, 1.0);
                                            float _5998 = fma(spvNClamp(fma(_3077, 2.1276595592498779296875, -0.063829787075519561767578125), 0.0, 1.0), 0.670000016689300537109375, 0.02999999932944774627685546875) * _5871;
                                            float _6002 = _5984 * _5984;
                                            float _6006 = _5994 * _5994;
                                            float _6010 = _5912 * _5955;
                                            float _6014 = _5920 * _5955;
                                            float _6018 = _5928 * _5955;
                                            float _6022 = _6002 * _5998;
                                            float _6029 = (-_3382) + _6010;
                                            float _6036 = (-_3364) + _6014;
                                            float _6043 = (-_3405) + _6018;
                                            float _6047 = _6006 * _6022;
                                            float _6051 = _6029 * _6029;
                                            float _6055 = _2380 * _6010;
                                            float _6059 = _6006 * _5871;
                                            float _6072 = inversesqrt(fma(_6043, _6043, fma(_6036, _6036, _6051)));
                                            float _6076 = _6029 * _6072;
                                            float _6080 = _6036 * _6072;
                                            float _6084 = _6043 * _6072;
                                            float _6088 = _6010 * _6076;
                                            float _6092 = _2380 * _6076;
                                            float _6114 = _2380 * (-_5789);
                                            _183 = _5789;
                                            _184 = _4003;
                                            _185 = _5785;
                                            _186 = 1.0;
                                            _187 = _5793;
                                            _188 = _4002;
                                            _189 = _4004;
                                            _190 = fma(_2940, -_5793, fma(_2930, -_5785, _6114));
                                            _191 = _6059;
                                            _192 = _3489;
                                            _193 = spvNClamp(fma(_2940, _6018, fma(_2930, _6014, _6055)), 0.0, 1.0);
                                            _194 = spvNClamp(fma(_2940, _6084, fma(_2930, _6080, _6092)), 0.0, 1.0);
                                            _195 = spvNClamp(fma(_6018, _6084, fma(_6014, _6080, _6088)), 0.0, 1.0);
                                            _196 = _6047;
                                            _197 = floatBitsToInt(_125);
                                            _198 = 1;
                                        }
                                    }
                                    if ((false || _213) || _212)
                                    {
                                        if (!_212)
                                        {
                                            _213 = false;
                                            float _6173 = (-0.0) + unpackHalf2x16(_3997.z).y;
                                            float _6179 = (-0.0) + unpackHalf2x16(_4054.x).y;
                                            float _6185 = (-0.0) + unpackHalf2x16(_3997.x).y;
                                            float _6189 = _1285 * _6173;
                                            float _6195 = (-0.0) + unpackHalf2x16(_3997.z).x;
                                            float _6199 = _1285 * _6179;
                                            float _6205 = (-0.0) + unpackHalf2x16(_4054.x).x;
                                            float _6209 = _1285 * _6185;
                                            float _6215 = (-0.0) + unpackHalf2x16(_3997.x).x;
                                            float _6226 = (-0.0) + unpackHalf2x16(_3997.w).x;
                                            float _6237 = (-0.0) + unpackHalf2x16(_4054.y).x;
                                            float _6248 = (-0.0) + unpackHalf2x16(_3997.y).x;
                                            float _6259 = (-0.0) + unpackHalf2x16(_3997.w).y;
                                            float _6270 = (-0.0) + unpackHalf2x16(_4054.y).y;
                                            float _6281 = (-0.0) + unpackHalf2x16(_3997.y).y;
                                            float _6285 = _6259 + fma(_2302, _6226, fma(_2294, _6195, _6189));
                                            float _6289 = _6270 + fma(_2302, _6237, fma(_2294, _6205, _6199));
                                            float _6293 = _6281 + fma(_2302, _6248, fma(_2294, _6215, _6209));
                                            float _6299 = abs(_6285) * 2.0;
                                            _226 = _6299;
                                            float _6305 = abs(_6289) * 2.0;
                                            _227 = _6305;
                                            float _6311 = abs(_6293) * 2.0;
                                            _228 = _6311;
                                            _229 = ((_228 <= 1.0) && (!((_226 > 1.0) || isnan(_226)))) && (_227 <= 1.0);
                                        }
                                        if ((!_229) && (!_212))
                                        {
                                            _183 = 0.0;
                                            _184 = 0.0;
                                            _185 = 0.0;
                                            _186 = 0.0;
                                            _187 = 0.0;
                                            _188 = 0.0;
                                            _189 = 0.0;
                                            _190 = 0.0;
                                            _191 = 0.0;
                                            _192 = 0.0;
                                            _193 = 0.0;
                                            _194 = 0.0;
                                            _195 = 0.0;
                                            _196 = 0.0;
                                            _197 = floatBitsToInt(_125);
                                            _198 = 0;
                                        }
                                        else
                                        {
                                            if (!_212)
                                            {
                                                float _6347 = (-uintBitsToFloat(_4111.x)) + 1.0;
                                                float _6364 = float(int(_4054.z >> 8u) & 255);
                                                float _6370 = float(floatBitsToInt(uintBitsToFloat(_4054.z)) & 255);
                                                float _6379 = (-_6364) + float(int(_4054.w >> 8u) & 255);
                                                float _6388 = (-_6370) + float(floatBitsToInt(_4062) & 255);
                                                float _6391 = float(int(_4054.z >> 16u) & 255);
                                                float _6396 = _6379 * 0.0039215688593685626983642578125;
                                                float _6402 = _6388 * 0.0039215688593685626983642578125;
                                                float _6421 = (-_6391) + float(int(_4054.w >> 16u) & 255);
                                                float _6424 = 1.0 / _6396;
                                                float _6432 = _6421 * 0.0039215688593685626983642578125;
                                                float _6435 = 1.0 / _6402;
                                                float _6438 = 1.0 / _6432;
                                                float _6442 = fma(_6364, -0.0039215688593685626983642578125, _226) * _6424;
                                                float _6445 = spvNClamp(_6442, 0.0, 1.0);
                                                float _6449 = _6445 * _6445;
                                                float _6453 = fma(_6370, -0.0039215688593685626983642578125, _228) * _6435;
                                                float _6456 = spvNClamp(_6453, 0.0, 1.0);
                                                float _6465 = fma(_6391, -0.0039215688593685626983642578125, _227) * _6438;
                                                float _6468 = spvNClamp(_6465, 0.0, 1.0);
                                                float _6479 = 0.0 + sqrt(fma(_6468, _6468, fma(_6456, _6456, _6449)));
                                                _183 = 0.0;
                                                _184 = 0.0;
                                                _185 = 0.0;
                                                _186 = 0.0;
                                                _187 = 0.0;
                                                _188 = 0.0;
                                                _189 = 0.0;
                                                _190 = 0.0;
                                                _191 = 0.0;
                                                _192 = 0.0;
                                                _193 = 0.0;
                                                _194 = 0.0;
                                                _195 = 0.0;
                                                _196 = 0.0;
                                                _197 = floatBitsToInt(fma(spvNClamp(_6479, 0.0, 1.0), _6347, uintBitsToFloat(_4111.x)));
                                                _198 = 0;
                                            }
                                            if (false || _212)
                                            {
                                                _212 = false;
                                                bool _6495 = _3871 != 103u;
                                                int _230 = floatBitsToInt(uintBitsToFloat(_5207)) >> 31;
                                                if (_6495)
                                                {
                                                    _230 = 0;
                                                }
                                                _183 = _152;
                                                _184 = _151;
                                                _185 = _150;
                                                _186 = _149;
                                                _187 = _148;
                                                _188 = _147;
                                                _189 = _146;
                                                _190 = _145;
                                                _191 = _144;
                                                _192 = _143;
                                                _193 = _142;
                                                _194 = _141;
                                                _195 = _140;
                                                _196 = _139;
                                                _197 = floatBitsToInt(_125);
                                                _198 = _230;
                                                if (!_6495)
                                                {
                                                    float _6508 = _1285 + (-uintBitsToFloat(_4054.y));
                                                    float _6515 = _2294 + (-uintBitsToFloat(_4054.x));
                                                    float _6522 = _2302 + (-uintBitsToFloat(_4054.z));
                                                    float _6525 = 1.0 / uintBitsToFloat(_4111.w);
                                                    float _6529 = _6508 * _6508;
                                                    float _6543 = uintBitsToFloat(_4111.y) * _6508;
                                                    float _6551 = inversesqrt(fma(_6522, _6522, fma(_6515, _6515, _6529)));
                                                    float _6560 = fma(uintBitsToFloat(_4111.z), _6522, fma(uintBitsToFloat(_4111.x), _6515, _6543)) * _6525;
                                                    float _6563 = spvNClamp(_6560, 0.0, 1.0);
                                                    float _6585 = (-_1285) + fma(uintBitsToFloat(_4111.y), _6563, uintBitsToFloat(_4054.y));
                                                    float _6589 = _6508 * _6551;
                                                    float _6593 = _6515 * _6551;
                                                    float _6600 = (-_2294) + fma(uintBitsToFloat(_4111.x), _6563, uintBitsToFloat(_4054.x));
                                                    float _6604 = _6585 * _6585;
                                                    float _6614 = (-_3382) + (-_6589);
                                                    float _6624 = (-_3364) + (-_6593);
                                                    float _6628 = _6522 * _6551;
                                                    float _6635 = (-_2302) + fma(uintBitsToFloat(_4111.z), _6563, uintBitsToFloat(_4054.z));
                                                    float _6639 = _6614 * _6614;
                                                    float _6649 = (-_3405) + (-_6628);
                                                    float _6674 = spvNMax(fma(_6635, _6635, fma(_6600, _6600, _6604)), 9.9999997473787516355514526367188e-05);
                                                    float _6677 = inversesqrt(fma(_6649, _6649, fma(_6624, _6624, _6639)));
                                                    float _6683 = inversesqrt(_6674);
                                                    float _6687 = _6614 * _6677;
                                                    float _6691 = _6624 * _6677;
                                                    float _6695 = _6649 * _6677;
                                                    float _6699 = _2380 * _6687;
                                                    float _6706 = _6589 * (-_6687);
                                                    float _6710 = uintBitsToFloat(_3997.w) * sqrt(_6674);
                                                    float _6727 = _6710 * _6710;
                                                    float _6750 = _6585 * _6683;
                                                    float _6754 = _6600 * _6683;
                                                    float _6764 = spvNClamp(fma(-_6727, _6727, 1.0), 0.0, 1.0);
                                                    float _6768 = _6635 * _6683;
                                                    float _6772 = _2380 * _6750;
                                                    float _6776 = _6683 * _6683;
                                                    float _6780 = _6764 * _6764;
                                                    float _6789 = _6776 * _6780;
                                                    float _6801 = _2380 * (-_6589);
                                                    _183 = _6589;
                                                    _184 = _4003;
                                                    _185 = _6593;
                                                    _186 = 1.0;
                                                    _187 = _6628;
                                                    _188 = _4002;
                                                    _189 = _4004;
                                                    _190 = fma(_2940, _6768, fma(_2930, _6754, _6772));
                                                    _191 = _6789;
                                                    _192 = _3489;
                                                    _193 = spvNClamp(fma(_2940, -_6628, fma(_2930, -_6593, _6801)), 0.0, 1.0);
                                                    _194 = spvNClamp(fma(_2940, _6695, fma(_2930, _6691, _6699)), 0.0, 1.0);
                                                    _195 = spvNClamp(fma(-_6628, _6695, fma(-_6593, _6691, _6706)), 0.0, 1.0);
                                                    _196 = 0.0;
                                                    _197 = floatBitsToInt(_125);
                                                    _198 = 1;
                                                }
                                            }
                                        }
                                    }
                                }
                            }
                        }
                        _29 _6840 = _32(_42._m6[10u])._m0[0u];
                        float _6845 = _183 * uintBitsToFloat(_6840._m0[0].y);
                        _29 _6848 = _32(_42._m6[10u])._m0[0u];
                        float _6853 = _183 * uintBitsToFloat(_6848._m0[1].y);
                        _29 _6856 = _32(_42._m6[10u])._m0[0u];
                        float _6861 = _183 * uintBitsToFloat(_6856._m0[2].y);
                        _29 _6864 = _32(_42._m6[10u])._m0[0u];
                        _29 _6873 = _32(_42._m6[10u])._m0[0u];
                        _29 _6882 = _32(_42._m6[10u])._m0[0u];
                        _29 _6891 = _32(_42._m6[10u])._m0[0u];
                        _29 _6900 = _32(_42._m6[10u])._m0[0u];
                        _29 _6909 = _32(_42._m6[10u])._m0[0u];
                        _153 = _198;
                        _154 = fma(_187, uintBitsToFloat(_6891._m0[0].z), fma(_185, uintBitsToFloat(_6864._m0[0].x), _6845));
                        _155 = fma(_187, uintBitsToFloat(_6900._m0[1].z), fma(_185, uintBitsToFloat(_6873._m0[1].x), _6853));
                        _156 = fma(_187, uintBitsToFloat(_6909._m0[2].z), fma(_185, uintBitsToFloat(_6882._m0[2].x), _6861));
                        _157 = _193;
                        _158 = _192;
                        _159 = _194;
                        _160 = _195;
                        _161 = _190;
                        _162 = _188;
                        _163 = _191;
                        _164 = _186;
                        _165 = _184;
                        _166 = _189;
                        _167 = _196;
                        _168 = _197;
                        _169 = _196;
                        _170 = _195;
                        _171 = _194;
                        _172 = _193;
                        _173 = _192;
                        _174 = _191;
                        _175 = _190;
                        _176 = _189;
                        _177 = _188;
                        _178 = _187;
                        _179 = _186;
                        _180 = _185;
                        _181 = _184;
                        _182 = _183;
                    }
                }
                _231 = _168;
                float _232 = _119;
                float _233 = _123;
                float _234 = _122;
                float _235 = _118;
                float _236 = _117;
                float _237 = _116;
                float _238 = _124;
                float _239 = _121;
                float _240 = _120;
                if (uint(_153 & 1) != 0u)
                {
                    float _6954 = _2993 * _154;
                    _29 _6958 = _32(_42._m6[12u])._m0[5u];
                    float _6962 = 1.0 / uintBitsToFloat(_6958._m0[1].y);
                    float _6965 = fma(_3077, 0.5, 0.5);
                    float _6979 = _6965 * 0.5;
                    float _6983 = _6979 * _6965;
                    float _6997 = (-_6983) + 1.0;
                    float _7014 = _3493 * _3493;
                    float _7020 = 1.0 / fma(_6997, _158, _6983);
                    float _7035 = 1.0 / fma(_6997, _157, _6983);
                    float _7049 = 1.0 / spvNMax(fma(fma(_7014, _159, -_159), _159, 1.0), 9.9999999747524270787835121154785e-07);
                    float _7052 = _7035 * 0.25;
                    float _7056 = _7052 * _7020;
                    float _7063 = log2(abs(spvNMin(spvNMax(fma(-_3067, _156, fma(-_2973, _155, -_6954)), 0.001000000047497451305389404296875), 1.0))) * _6962;
                    float _7074 = fma(_160, -5.554729938507080078125, -6.9831600189208984375) * _160;
                    _29 _7081 = _32(_42._m6[12u])._m0[5u];
                    float _7085 = (-1.0) + uintBitsToFloat(_7081._m0[1].y);
                    float _7089 = _3493 * _7049;
                    _29 _7093 = _32(_42._m6[12u])._m0[5u];
                    float _7097 = 1.0 + uintBitsToFloat(_7093._m0[2].w);
                    float _7101 = _7085 * _7085;
                    float _7105 = _7089 * _7089;
                    float _7113 = _7105 * 0.3183098733425140380859375;
                    float _7122 = _7113 * spvNMax(0.0, _7056);
                    _29 _7137 = _32(_42._m6[12u])._m0[5u];
                    float _7141 = 1.0 + uintBitsToFloat(_7137._m0[1].y);
                    float _7144 = 1.0 / _7097;
                    float _7148 = _7141 * fma(_7101, -0.4000000059604644775390625, 0.4000000059604644775390625);
                    _29 _7158 = _32(_42._m6[12u])._m0[5u];
                    float _7168 = _7122 * _157;
                    float _7171 = fma(_7101, uintBitsToFloat(_7158._m0[1].y), _7148) * 6.283185482025146484375;
                    float _7175 = fma(exp2(_7074), 0.959999978542327880859375, 0.039999999105930328369140625) * _7168;
                    float _7178 = 1.0 / _7171;
                    float _7182 = _7141 * _7178;
                    _29 _7185 = _32(_42._m6[12u])._m0[5u];
                    float _7190 = _161 + uintBitsToFloat(_7185._m0[2].w);
                    float _7193 = spvNClamp(_7190, 0.0, 1.0);
                    float _7197 = fma(_7101, exp2(_7063), fma(_7101, -0.20000000298023223876953125, 0.20000000298023223876953125)) * _7182;
                    float _7203 = (-_7193) + 1.0;
                    float _7206 = 0.0 + _161;
                    float _7209 = spvNClamp(_7206, 0.0, 1.0);
                    _29 _7213 = _32(_42._m6[12u])._m0[5u];
                    float _7218 = _7197 * uintBitsToFloat(_7213._m0[1].x);
                    _29 _7221 = _32(_42._m6[12u])._m0[5u];
                    float _7231 = _1448 + _7209;
                    float _7238 = _1444 + _7209;
                    float _7245 = _7193 * fma(_7203, uintBitsToFloat(_7221._m0[3].x), _7193);
                    float _7252 = _1460 + _7209;
                    _29 _7258 = _32(_42._m6[12u])._m0[5u];
                    float _7265 = 1.0 + (-uintBitsToFloat(_7258._m0[1].x));
                    float _7272 = spvNMin(_7245, 1.0) * _7144;
                    float _7276 = _7272 * spvNClamp(_7231, 0.0, 1.0);
                    float _7278 = _3564 ? _3483 : 1.0;
                    float _7281 = _7272 * spvNClamp(_7238, 0.0, 1.0);
                    float _7285 = _7272 * spvNClamp(_7252, 0.0, 1.0);
                    float _7289 = _3111 * _7276;
                    float _7293 = spvNClamp(_7265, 0.0, 1.0) * _7278;
                    float _7297 = _162 * _163;
                    float _7301 = _3120 * _7281;
                    float _7305 = _3125 * _7285;
                    float _7309 = _7297 * _7293;
                    float _7313 = _1448 * _7297;
                    float _7317 = _7289 * _7309;
                    float _7320 = _164 * 0.3183098733425140380859375;
                    float _7324 = _165 * _163;
                    float _7333 = _7324 * _7293;
                    float _7337 = _1444 * _7324;
                    float _7341 = _7301 * _7333;
                    float _7345 = _166 * _163;
                    float _7354 = _7345 * _7293;
                    float _7358 = _1460 * _7345;
                    float _7362 = _7305 * _7354;
                    float _7366 = _7358 * _7218;
                    _29 _7375 = _32(_42._m6[12u])._m0[12u];
                    float _7382 = 1.0 + (-uintBitsToFloat(_7375._m0[2].x));
                    float _7386 = _7278 * _167;
                    float _7390 = _3501 + _7382;
                    float _7397 = _7175 * _7386;
                    float _7400 = (!_3564) ? spvNClamp(_7390, 0.0, 1.0) : 1.0;
                    float _7403 = _164 * _7397;
                    float _7407 = _7400 * _7218;
                    _232 = fma(_7366, _7400, _119);
                    _233 = fma(_7337, _7407, _123);
                    _234 = fma(_7313, _7407, _122);
                    _235 = fma(_7362, _7320, _118);
                    _236 = fma(_7341, _7320, _117);
                    _237 = fma(_7317, _7320, _116);
                    _238 = fma(_166, _7403, _124);
                    _239 = fma(_165, _7403, _121);
                    _240 = fma(_162, _7403, _120);
                }
                _241 = _232;
                _242 = _233;
                _243 = _234;
                _244 = _235;
                _245 = _236;
                _246 = _237;
                _247 = _238;
                _248 = _239;
                _249 = _240;
                int _7448 = _114 + 1;
                _250 = _7448 >= _3513;
                if (_250)
                {
                    break;
                }
                _114 = _7448;
                _115 = _167;
                _116 = _246;
                _117 = _245;
                _118 = _244;
                _119 = _241;
                _120 = _249;
                _121 = _248;
                _122 = _243;
                _123 = _242;
                _124 = _247;
                _125 = intBitsToFloat(_231);
                _126 = _166;
                _127 = _165;
                _128 = _164;
                _129 = _163;
                _130 = _162;
                _131 = _161;
                _132 = _160;
                _133 = _159;
                _134 = _158;
                _135 = _157;
                _136 = _156;
                _137 = _155;
                _138 = _154;
                _139 = _169;
                _140 = _170;
                _141 = _171;
                _142 = _172;
                _143 = _173;
                _144 = _174;
                _145 = _175;
                _146 = _176;
                _147 = _177;
                _148 = _178;
                _149 = _179;
                _150 = _180;
                _151 = _181;
                _152 = _182;
            } while (true);
        }
        _250 = false;
        _103 = intBitsToFloat(_231);
        _104 = _249;
        _105 = _248;
        _106 = _247;
        _107 = _246;
        _108 = _245;
        _109 = _244;
        _110 = _243;
        _111 = _242;
        _112 = _241;
    }
    _29 _7499 = _32(_42._m6[13u])._m0[24u];
    float _7504 = _3077 * uintBitsToFloat(_7499._m0[1].x);
    float _7524 = 1.0 / spvNMax(abs(_3479), spvNMax(abs(_3284), abs(_3470)));
    float _7534 = 1.0 / spvNMax(abs(_2940), spvNMax(abs(_2930), abs(_2380)));
    float _7538 = _3284 * _7524;
    float _7542 = _3470 * _7524;
    float _7549 = _3479 * (-_7524);
    float _7553 = _2930 * _7534;
    float _7560 = _2940 * (-_7534);
    float _7564 = _2380 * _7534;
    uint _7568 = _348 >> 20u;
    uint _7569 = uint(int(_348) & 1048575);
    vec4 _7592 = textureLod(nonuniformEXT(samplerCube(_70[(_7569 <= 1048575u) ? _7569 : 1048575u], _60[(_7568 <= 4095u) ? _7568 : 4095u])), vec3(isnan(_7538) ? 0.0 : _7538, isnan(_7542) ? 0.0 : _7542, isnan(_7549) ? 0.0 : _7549), _7504);
    uint _7599 = _348 >> 20u;
    _29 _7601 = _32(_42._m6[13u])._m0[24u];
    uint _7604 = uint(int(_348) & 1048575);
    vec4 _7626 = textureLod(nonuniformEXT(samplerCube(_70[(_7604 <= 1048575u) ? _7604 : 1048575u], _60[(_7599 <= 4095u) ? _7599 : 4095u])), vec3(isnan(_7553) ? 0.0 : _7553, isnan(_7564) ? 0.0 : _7564, isnan(_7560) ? 0.0 : _7560), uintBitsToFloat(_7601._m0[1].x));
    float _7635 = (-_3077) + 1.0;
    float _7639 = _3483 * _103;
    float _7643 = _7635 * _7635;
    _29 _7654 = _32(_42._m6[13u])._m0[17u];
    float _7659 = _7639 * uintBitsToFloat(_7654._m0[0].x);
    float _7663 = _7643 * _7643;
    float _7673 = _1241 * _3396;
    float _7704 = _7663 * fma(_7663, 1.894999980926513671875, -0.16879999637603759765625);
    float _7714 = _2430 * _7673;
    _29 _7734 = _32(_42._m6[13u])._m0[18u];
    _29 _7742 = _32(_42._m6[13u])._m0[18u];
    float _7747 = (-uintBitsToFloat(_7734._m0[2].y)) + uintBitsToFloat(_7742._m0[1].y);
    _29 _7751 = _32(_42._m6[13u])._m0[18u];
    _29 _7759 = _32(_42._m6[13u])._m0[18u];
    float _7764 = (-uintBitsToFloat(_7751._m0[2].z)) + uintBitsToFloat(_7759._m0[1].z);
    float _7775 = 0.0 + spvNMin(_7704, fma(_3489, fma(_3489, fma(_3489, -5.068999767303466796875, 8.40400028228759765625), -4.853000164031982421875), 0.990299999713897705078125));
    float _7778 = spvNClamp(_7775, 0.0, 1.0);
    _29 _7782 = _32(_42._m6[13u])._m0[18u];
    _29 _7790 = _32(_42._m6[13u])._m0[18u];
    float _7795 = (-uintBitsToFloat(_7782._m0[2].x)) + uintBitsToFloat(_7790._m0[1].x);
    _29 _7798 = _32(_42._m6[13u])._m0[18u];
    float _7811 = (-_7778) + spvNClamp(fma(_3489, fma(_3489, 0.19390000402927398681640625, fma(_7663, 1.4040000438690185546875, -0.522800028324127197265625)), fma(_7663, fma(_7663, fma(_7663, 2.6610000133514404296875, -3.6029999256134033203125), 1.69900000095367431640625), 0.604499995708465576171875)), 0.0, 1.0);
    _29 _7823 = _32(_42._m6[13u])._m0[18u];
    _29 _7832 = _32(_42._m6[13u])._m0[18u];
    _29 _7864 = _32(_42._m6[10u])._m0[16u];
    float _7869 = log2(abs(_7592.w)) * uintBitsToFloat(_7864._m0[0].y);
    _29 _7875 = _32(_42._m6[10u])._m0[16u];
    float _7880 = log2(abs(_7626.w)) * uintBitsToFloat(_7875._m0[0].y);
    _29 _7887 = _32(_42._m6[10u])._m0[16u];
    float _7892 = exp2(_7869) * uintBitsToFloat(_7887._m0[0].x);
    float _7896 = _3125 * fma(_2486, _7659, fma(_2416, _7764, uintBitsToFloat(_7832._m0[2].z)));
    float _7900 = fma(_7811, 0.039999999105930328369140625, _7778) * _7892;
    _29 _7903 = _32(_42._m6[10u])._m0[16u];
    float _7908 = exp2(_7880) * uintBitsToFloat(_7903._m0[0].x);
    float _7912 = _7714 * _7900;
    _29 _7915 = _32(_42._m6[13u])._m0[17u];
    float _7922 = (-uintBitsToFloat(_7915._m0[0].x)) + 1.0;
    float _7926 = _7592.z * _7900;
    float _7930 = _7626.x * _7908;
    float _7934 = _7626.y * _7908;
    _29 _7937 = _32(_42._m6[14u])._m0[0u];
    float _7942 = _7922 * uintBitsToFloat(_7937._m0[2].x);
    float _7946 = _7626.z * _7908;
    float _7950 = _3111 * fma(_2461, _7659, fma(_2416, _7795, uintBitsToFloat(_7823._m0[2].x)));
    float _7954 = _3111 * _7930;
    float _7958 = _7714 * _7942;
    float _7962 = _3120 * fma(_2481, _7659, fma(_2416, _7747, uintBitsToFloat(_7798._m0[2].y)));
    float _7966 = _3120 * _7934;
    float _7970 = _3125 * _7946;
    float _7974 = _7592.x * _7912;
    float _7978 = _7592.y * _7912;
    float _7983 = fma(_7954, _7958, _7950);
    float _7988 = fma(_7966, _7958, _7962);
    float _7993 = fma(_7970, _7958, _7896);
    _29 _7996 = _32(_42._m6[14u])._m0[0u];
    float _8001 = _7974 * uintBitsToFloat(_7996._m0[2].y);
    _29 _8004 = _32(_42._m6[14u])._m0[0u];
    float _8009 = _7978 * uintBitsToFloat(_8004._m0[2].y);
    float _8013 = _7926 * _7714;
    float _251 = _7978;
    if (!_2287)
    {
        _251 = _7988;
    }
    float _252 = _7974;
    if (!_2287)
    {
        _252 = _8001;
    }
    _29 _8024 = _32(_42._m6[14u])._m0[0u];
    float _8029 = _8013 * uintBitsToFloat(_8024._m0[2].y);
    float _253 = _7962;
    if (!_2287)
    {
        _253 = _8009;
    }
    float _254 = _7983;
    float _255 = _251;
    float _256 = _7993;
    float _257 = _104;
    float _258 = _105;
    float _259 = _106;
    float _260 = _252;
    float _261 = _253;
    float _262 = _8029;
    if (_2287)
    {
        _29 _8039 = _32(_42._m6[13u])._m0[18u];
        _29 _8044 = _32(_42._m6[13u])._m0[18u];
        float _8050 = fma(_2302, uintBitsToFloat(_8039._m0[3].w), uintBitsToFloat(_8044._m0[3].z));
        _29 _8053 = _32(_42._m6[13u])._m0[18u];
        _29 _8058 = _32(_42._m6[13u])._m0[18u];
        float _8064 = fma(_2294, uintBitsToFloat(_8053._m0[3].w), uintBitsToFloat(_8058._m0[3].x));
        _29 _8067 = _32(_42._m6[13u])._m0[18u];
        _29 _8072 = _32(_42._m6[13u])._m0[18u];
        float _8078 = fma(_1285, uintBitsToFloat(_8067._m0[3].w), uintBitsToFloat(_8072._m0[3].y));
        uint _8083 = _335 >> 20u;
        uint _8084 = uint(int(_335) & 1048575);
        float _8100 = isnan(_8064) ? 0.0 : _8064;
        float _8102 = isnan(_8078) ? 0.0 : _8078;
        float _8104 = isnan(_8050) ? 0.0 : _8050;
        vec3 _8105 = vec3(_8100, _8102, _8104);
        vec3 _8110 = texture(nonuniformEXT(sampler3D(_75[(_8084 <= 1048575u) ? _8084 : 1048575u], _60[(_8083 <= 4095u) ? _8083 : 4095u])), vec3(_8100, _8102, _8104)).xyz;
        int _8114 = _1539 << 5;
        float _8116 = _1522 + 9.9999997473787516355514526367188e-05;
        _29 _8124 = _32(_42._m6[13u])._m0[19u];
        float _8129 = (-_1285) + uintBitsToFloat(_8124._m0[3].x);
        uint _8135 = uint(_8114 + 740) >> 2u;
        uint _8139 = _26(_42._m6[13u])._m0[_8135 >> 2u][_8135 & 3u];
        _29 _8146 = _32(_42._m6[13u])._m0[14u];
        float _8151 = _2481 * uintBitsToFloat(_8146._m0[0].y);
        float _8159 = _3501 + (-1.0);
        float _8164 = _8151 * 0.586610972881317138671875;
        _29 _8167 = _32(_42._m6[13u])._m0[14u];
        float _8172 = _2486 * uintBitsToFloat(_8167._m0[0].y);
        uint _8176 = uint(_8114 + 720) >> 2u;
        uint _8180 = _26(_42._m6[13u])._m0[_8176 >> 2u][_8176 & 3u];
        uint _8184 = uint(int(_8176) + 1);
        uint _8188 = _26(_42._m6[13u])._m0[_8184 >> 2u][_8184 & 3u];
        _29 _8192 = _32(_42._m6[13u])._m0[19u];
        float _8203 = fma(_2050, uintBitsToFloat(_2258._m0[0].z), fma(_2033, uintBitsToFloat(_2229._m0[0].x), _2209)) + 1.0;
        _29 _8210 = _32(_42._m6[13u])._m0[19u];
        float _8215 = _3111 * uintBitsToFloat(_8210._m0[0].x);
        _29 _8219 = _32(_42._m6[13u])._m0[19u];
        float _8224 = _3120 * uintBitsToFloat(_8219._m0[0].y);
        uint _8228 = uint(_8114 + 728) >> 2u;
        uint _8232 = _26(_42._m6[13u])._m0[_8228 >> 2u][_8228 & 3u];
        float _8239 = _8116 + (-floor(_8116));
        _29 _8244 = _32(_42._m6[13u])._m0[14u];
        float _8249 = _2461 * uintBitsToFloat(_8244._m0[0].y);
        float _8252 = (!(_8239 >= 0.5)) ? _1524 : _8129;
        float _8264 = _8252 * 2.0;
        float _8278 = fma(floor(fma(_1522, 2.0, 0.00019999999494757503271102905273438)), -0.5, _8116) * 10.0;
        float _8282 = _1524 * uintBitsToFloat(_8139);
        float _8289 = _8282 * (-uintBitsToFloat(_8180));
        float _8295 = 0.0 + (-_8252);
        float _8303 = _8252 * 0.0476190485060214996337890625;
        float _8317 = _8282 * (-uintBitsToFloat(_8188));
        float _8323 = (-spvNClamp(_8303, 0.0, 1.0)) + 1.0;
        float _8330 = _8282 * (-uintBitsToFloat(_8232));
        float _8333 = exp2(_8289);
        float _8337 = spvNMax(spvNClamp(_8295, 0.0, 1.0), spvNClamp(_8264, 0.0, 1.0)) * _8323;
        float _8340 = fma(_8172, 0.114477999508380889892578125, fma(_8249, 0.298911988735198974609375, _8164)) + (-1.0);
        float _8344 = _8337 * fma(_8159, uintBitsToFloat(_8192._m0[0].w), 1.0);
        _29 _8347 = _32(_42._m6[13u])._m0[17u];
        float _8355 = exp2(_8317);
        float _8359 = spvNClamp(_8203, 0.0, 1.0) * _8344;
        float _8363 = fma(_8340, uintBitsToFloat(_8347._m0[0].x), 1.0) * _8359;
        _29 _8367 = _32(_42._m6[13u])._m0[19u];
        float _8372 = _3125 * uintBitsToFloat(_8367._m0[0].z);
        float _8375 = exp2(_8330);
        float _8379 = _7983 * _8333;
        float _8383 = _8278 * _8363;
        float _8387 = _8001 * _8333;
        float _8391 = _7988 * _8355;
        float _8395 = _8009 * _8355;
        float _8399 = _7993 * _8375;
        float _8403 = _8029 * _8375;
        float _8407 = _8110.x * _8215;
        float _8411 = _8110.y * _8224;
        float _8415 = _8110.z * _8372;
        _254 = _8379;
        _255 = _8391;
        _256 = _8399;
        _257 = fma(_8407, _8383, _104);
        _258 = fma(_8411, _8383, _105);
        _259 = fma(_8415, _8383, _106);
        _260 = _8387;
        _261 = _8395;
        _262 = _8403;
    }
    float _8443 = _107 + _254;
    float _8447 = _108 + _255;
    float _8451 = _109 + _256;
    float _8455 = _8443 + _257;
    float _8459 = _8447 + _258;
    float _8463 = _8451 + _259;
    float _8467 = _8455 + _260;
    float _8471 = _8459 + _261;
    float _8475 = _8463 + _262;
    _29 _8479 = _32(_42._m6[12u])._m0[6u];
    float _8484 = _1051.w * uintBitsToFloat(_8479._m0[2].w);
    float _8488 = _8467 + _110;
    float _8492 = _8471 + _111;
    float _8496 = _8475 + _112;
    uint _8502 = _35(_42._m0)._m0[100u].x;
    float _8503 = uintBitsToFloat(_8502);
    int _263 = floatBitsToInt(_8488);
    int _264 = floatBitsToInt(_8492);
    int _265 = floatBitsToInt(_8496);
    int _266 = floatBitsToInt(_8484);
    if (_8502 != 0u)
    {
        int _8512 = floatBitsToInt(_8503) & 255;
        int _267 = floatBitsToInt(_8488);
        if (uint(_8512) != 0u)
        {
            int _8521 = (123 - _8512) << 23;
            float _8528 = spvNClamp(_8488, 0.0, 1.0) * uintBitsToFloat(uint((_8512 + 131) << 23));
            float _8531 = floor(_8528);
            float _268;
            if (uint(_8512) > 10u)
            {
                float _8539 = _8531 * 0.0625;
                float _8542 = floor(_8539);
                float _8549 = _8539 + (-_8542);
                float _8554 = _8531 * uintBitsToFloat(uint(_8521));
                float _8561 = _8549 + (-_8554);
                float _8564 = _8561 + (-0.5);
                float _8571 = _8542 + ceil(_8564);
                _268 = _8571;
            }
            else
            {
                float _8574 = _8531 * 0.0625;
                float _8577 = _8574 + (-0.5);
                float _8582 = _8531 * uintBitsToFloat(uint(_8521));
                float _8589 = _8577 + (-_8582);
                _268 = ceil(_8589);
            }
            float _8602 = _268 / float(uint((1 << _8512) - 1));
            _267 = floatBitsToInt(_8602);
        }
        int _8607 = floatBitsToInt(_8503) & 255;
        int _269 = floatBitsToInt(_8492);
        if (uint(_8607) != 0u)
        {
            int _8616 = (123 - _8607) << 23;
            float _8623 = spvNClamp(_8492, 0.0, 1.0) * uintBitsToFloat(uint((_8607 + 131) << 23));
            float _8626 = floor(_8623);
            float _270;
            if (uint(_8607) > 10u)
            {
                float _8634 = _8626 * 0.0625;
                float _8637 = floor(_8634);
                float _8644 = _8634 + (-_8637);
                float _8649 = _8626 * uintBitsToFloat(uint(_8616));
                float _8656 = _8644 + (-_8649);
                float _8659 = _8656 + (-0.5);
                float _8666 = _8637 + ceil(_8659);
                _270 = _8666;
            }
            else
            {
                float _8669 = _8626 * 0.0625;
                float _8672 = _8669 + (-0.5);
                float _8677 = _8626 * uintBitsToFloat(uint(_8616));
                float _8684 = _8672 + (-_8677);
                _270 = ceil(_8684);
            }
            float _8697 = _270 / float(uint((1 << _8607) - 1));
            _269 = floatBitsToInt(_8697);
        }
        int _8702 = floatBitsToInt(_8503) & 255;
        int _271 = floatBitsToInt(_8496);
        if (uint(_8702) != 0u)
        {
            int _8711 = (123 - _8702) << 23;
            float _8718 = spvNClamp(_8496, 0.0, 1.0) * uintBitsToFloat(uint((_8702 + 131) << 23));
            float _8721 = floor(_8718);
            float _272;
            if (uint(_8702) > 10u)
            {
                float _8729 = _8721 * 0.0625;
                float _8732 = floor(_8729);
                float _8739 = _8729 + (-_8732);
                float _8744 = _8721 * uintBitsToFloat(uint(_8711));
                float _8751 = _8739 + (-_8744);
                float _8754 = _8751 + (-0.5);
                float _8761 = _8732 + ceil(_8754);
                _272 = _8761;
            }
            else
            {
                float _8764 = _8721 * 0.0625;
                float _8767 = _8764 + (-0.5);
                float _8772 = _8721 * uintBitsToFloat(uint(_8711));
                float _8779 = _8767 + (-_8772);
                _272 = ceil(_8779);
            }
            float _8792 = _272 / float(uint((1 << _8702) - 1));
            _271 = floatBitsToInt(_8792);
        }
        int _8798 = int(_8502 >> 8u) & 255;
        int _273 = floatBitsToInt(_8484);
        if (uint(_8798) != 0u)
        {
            if (uint(_8798) == 2u)
            {
                float _8813 = spvNClamp(_8484, 0.0, 1.0) * 16384.0;
                float _8816 = floor(_8813);
                float _8819 = _8816 * 0.0625;
                float _8822 = _8819 + (-0.5);
                float _8825 = _8816 * 6.103515625e-05;
                float _8832 = _8822 + (-_8825);
                float _8835 = ceil(_8832);
                float _8841 = 0.0 + ((_8835 < 192.0) ? 0.0 : 1.0);
                float _8848 = _8841 + ((_8835 < 512.0) ? 0.0 : 1.0);
                float _8855 = _8848 + ((_8835 < 832.0) ? 0.0 : 1.0);
                float _8858 = _8855 / 3.0;
                _273 = floatBitsToInt(_8858);
            }
            else
            {
                int _8864 = (123 - _8798) << 23;
                float _8871 = spvNClamp(_8484, 0.0, 1.0) * uintBitsToFloat(uint((_8798 + 131) << 23));
                float _8874 = floor(_8871);
                float _274;
                if (uint(_8798) > 10u)
                {
                    float _8882 = _8874 * 0.0625;
                    float _8885 = floor(_8882);
                    float _8892 = _8882 + (-_8885);
                    float _8897 = _8874 * uintBitsToFloat(uint(_8864));
                    float _8904 = _8892 + (-_8897);
                    float _8907 = _8904 + (-0.5);
                    float _8914 = _8885 + ceil(_8907);
                    _274 = _8914;
                }
                else
                {
                    float _8917 = _8874 * 0.0625;
                    float _8920 = _8917 + (-0.5);
                    float _8925 = _8874 * uintBitsToFloat(uint(_8864));
                    float _8932 = _8920 + (-_8925);
                    _274 = ceil(_8932);
                }
                float _8945 = _274 / float(uint((1 << _8798) - 1));
                _273 = floatBitsToInt(_8945);
            }
        }
        _263 = _267;
        _264 = _269;
        _265 = _271;
        _266 = _273;
    }
    _92.x = uintBitsToFloat(uint(_263));
    _92.y = uintBitsToFloat(uint(_264));
    _92.z = uintBitsToFloat(uint(_265));
    _92.w = uintBitsToFloat(uint(_266));
}

