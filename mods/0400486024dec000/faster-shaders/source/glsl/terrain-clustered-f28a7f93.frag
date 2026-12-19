#version 450
#if defined(GL_ARB_gpu_shader_int64)
#extension GL_ARB_gpu_shader_int64 : require
#else
#error No extension available for 64-bit integers.
#endif
#extension GL_EXT_buffer_reference2 : require
#extension GL_EXT_nonuniform_qualifier : require
#extension GL_EXT_shader_quad_control : require
#extension GL_KHR_shader_subgroup_basic : require
#extension GL_KHR_shader_subgroup_shuffle : require
#extension GL_EXT_spirv_intrinsics : require
#extension GL_EXT_fragment_shading_rate : require
spirv_execution_mode(extensions = ["SPV_KHR_float_controls"], capabilities = [4466], 4461, 32);
layout(full_quads) in;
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
layout(set = 5, binding = 0) uniform texture2DArray _65[1048576];
layout(set = 6, binding = 0) uniform textureCube _70[1048576];
layout(set = 7, binding = 0) uniform texture3D _75[1048576];

layout(location = 8) centroid in vec4 _80;
layout(location = 19) in vec4 _83;
layout(location = 14) in vec4 _84;
layout(location = 15) in vec4 _85;
layout(location = 1) in vec4 _86;
layout(location = 9) in vec4 _87;
layout(location = 0) in vec4 _88;
layout(location = 2) in vec4 _89;
layout(location = 3) in vec4 _90;
layout(location = 4) in vec4 _91;
layout(location = 0, index = 0) out vec4 _93;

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
    uint64_t _433 = _23(_42._m1[1u])._m0[8u];
    uint _434 = uint(_433);
    uint64_t _436 = _23(_42._m1[1u])._m0[9u];
    uint _437 = uint(_436);
    uint64_t _439 = _23(_42._m1[1u])._m0[10u];
    uint _440 = uint(_439);
    uint64_t _442 = _23(_42._m1[1u])._m0[11u];
    uint _443 = uint(_442);
    uint64_t _445 = _23(_42._m1[1u])._m0[12u];
    uint _446 = uint(_445);
    uint64_t _448 = _23(_42._m1[1u])._m0[13u];
    uint _449 = uint(_448);
    uint64_t _451 = _23(_42._m1[1u])._m0[14u];
    uint _452 = uint(_451);
    uint64_t _454 = _23(_42._m1[1u])._m0[15u];
    uint _455 = uint(_454);
    uint64_t _458 = _23(_42._m1[1u])._m0[16u];
    uint _459 = uint(_458);
    uint64_t _462 = _23(_42._m1[1u])._m0[17u];
    uint _463 = uint(_462);
    uint64_t _466 = _23(_42._m1[1u])._m0[18u];
    uint _467 = uint(_466);
    uint64_t _470 = _23(_42._m1[1u])._m0[19u];
    uint _471 = uint(_470);
    uint64_t _474 = _23(_42._m1[1u])._m0[20u];
    uint _475 = uint(_474);
    uint64_t _478 = _23(_42._m1[1u])._m0[21u];
    uint _479 = uint(_478);
    uint64_t _482 = _23(_42._m1[1u])._m0[22u];
    uint _483 = uint(_482);
    bool _348 = false;
    bool _311 = false;
    bool _312 = false;
    float _498 = _80.x * gl_FragCoord.w;
    float _509 = _80.z * gl_FragCoord.w;
    uint _519 = _35(_42._m0)._m0[12u].x;
    float _523 = gl_FragCoord.x / uintBitsToFloat(_519);
    uint _530 = _35(_42._m0)._m0[10u].x;
    float _537 = _523 + (-uintBitsToFloat(_530));
    uint _546 = _35(_42._m0)._m0[12u].x;
    float _550 = gl_FragCoord.y / uintBitsToFloat(_546);
    uint _557 = _35(_42._m0)._m0[10u].y;
    float _564 = _550 + (-uintBitsToFloat(_557));
    float _569 = 1.0 / gl_FragCoord.w;
    _29 _573 = _32(_42._m6[10u])._m0[4u];
    float _578 = _537 * uintBitsToFloat(_573._m0[2].z);
    float _581 = dFdxCoarse(_578);
    float _584 = dFdyCoarse(_578);
    float _587 = dFdxCoarse(_578);
    float _590 = dFdyCoarse(_578);
    float _593 = dFdxCoarse(_578);
    float _596 = dFdyCoarse(_578);
    _29 _600 = _32(_42._m6[10u])._m0[4u];
    float _605 = _564 * uintBitsToFloat(_600._m0[2].w);
    float _608 = dFdxCoarse(_605);
    float _611 = dFdyCoarse(_605);
    float _614 = dFdxCoarse(_605);
    float _617 = dFdyCoarse(_605);
    float _620 = dFdxCoarse(_605);
    float _623 = dFdyCoarse(_605);
    float _627 = _80.x;
    float _631 = _80.z;
    _29 _634 = _32(_42._m6[15u])._m0[1u];
    _29 _638 = _32(_42._m6[15u])._m0[1u];
    float _644 = fma(_627, uintBitsToFloat(_634._m0[1].x), uintBitsToFloat(_638._m0[1].z));
    _29 _647 = _32(_42._m6[15u])._m0[1u];
    _29 _652 = _32(_42._m6[15u])._m0[1u];
    float _658 = fma(_631, uintBitsToFloat(_647._m0[1].x), uintBitsToFloat(_652._m0[1].w));
    _29 _662 = _32(_42._m6[15u])._m0[1u];
    _29 _667 = _32(_42._m6[15u])._m0[1u];
    _29 _676 = _32(_42._m6[15u])._m0[1u];
    _29 _681 = _32(_42._m6[15u])._m0[1u];
    _29 _691 = _32(_42._m6[15u])._m0[2u];
    _29 _696 = _32(_42._m6[15u])._m0[2u];
    float _702 = fma(_658, uintBitsToFloat(_691._m0[1].x), uintBitsToFloat(_696._m0[1].w));
    _29 _706 = _32(_42._m6[15u])._m0[2u];
    _29 _711 = _32(_42._m6[15u])._m0[2u];
    float _717 = fma(_658, uintBitsToFloat(_706._m0[0].x), uintBitsToFloat(_711._m0[0].w));
    _29 _720 = _32(_42._m6[15u])._m0[2u];
    _29 _725 = _32(_42._m6[15u])._m0[2u];
    float _731 = fma(_644, uintBitsToFloat(_720._m0[1].x), uintBitsToFloat(_725._m0[1].z));
    _29 _734 = _32(_42._m6[15u])._m0[2u];
    _29 _739 = _32(_42._m6[15u])._m0[2u];
    float _745 = fma(_644, uintBitsToFloat(_734._m0[0].x), uintBitsToFloat(_739._m0[0].z));
    uint _751 = _459 >> 20u;
    uint _752 = uint(int(_459) & 1048575);
    float _770 = isnan(_578) ? 0.0 : _578;
    float _772 = isnan(_605) ? 0.0 : _605;
    vec2 _773 = vec2(_770, _772);
    vec2 _774 = dFdxCoarse(_773);
    vec2 _775 = dFdyCoarse(_773);
    vec4 _777 = texture(nonuniformEXT(sampler2D(_55[(_752 <= 1048575u) ? _752 : 1048575u], _60[(_751 <= 4095u) ? _751 : 4095u])), vec2(_770, _772));
    float _778 = _777.x;
    float _779 = _777.y;
    uint _784 = _443 >> 20u;
    uint _785 = uint(int(_443) & 1048575);
    vec2 _800 = textureLod(nonuniformEXT(sampler2D(_55[(_785 <= 1048575u) ? _785 : 1048575u], _60[(_784 <= 4095u) ? _784 : 4095u])), vec2(fma(_644, uintBitsToFloat(_662._m0[3].x), uintBitsToFloat(_667._m0[3].z)), fma(_658, uintBitsToFloat(_676._m0[3].x), uintBitsToFloat(_681._m0[3].w))), 0.0).xy;
    uint _805 = _449 >> 20u;
    uint _806 = uint(int(_449) & 1048575);
    float _820 = isnan(_731) ? 0.0 : _731;
    float _822 = isnan(_702) ? 0.0 : _702;
    vec2 _823 = vec2(_820, _822);
    vec2 _824 = dFdxCoarse(_823);
    vec2 _825 = dFdyCoarse(_823);
    vec2 _828 = texture(nonuniformEXT(sampler2D(_55[(_806 <= 1048575u) ? _806 : 1048575u], _60[(_805 <= 4095u) ? _805 : 4095u])), vec2(_820, _822)).xy;
    uint _833 = _446 >> 20u;
    uint _834 = uint(int(_446) & 1048575);
    float _850 = float(0);
    vec4 _852 = textureGather(nonuniformEXT(sampler2DArray(_65[(_834 <= 1048575u) ? _834 : 1048575u], _60[(_833 <= 4095u) ? _833 : 4095u])), vec3(_745, _717, _850));
    float _853 = _852.x;
    float _854 = _852.y;
    float _855 = _852.z;
    float _856 = _852.w;
    uint _859 = _446 >> 20u;
    uint _860 = uint(int(_446) & 1048575);
    float _874 = float(1);
    vec4 _876 = textureGather(nonuniformEXT(sampler2DArray(_65[(_860 <= 1048575u) ? _860 : 1048575u], _60[(_859 <= 4095u) ? _859 : 4095u])), vec3(_745, _717, _874));
    float _877 = _876.x;
    float _878 = _876.y;
    float _879 = _876.z;
    float _880 = _876.w;
    uint _883 = _446 >> 20u;
    uint _884 = uint(int(_446) & 1048575);
    float _897 = float(0);
    vec4 _899 = textureGather(nonuniformEXT(sampler2DArray(_65[(_884 <= 1048575u) ? _884 : 1048575u], _60[(_883 <= 4095u) ? _883 : 4095u])), vec3(_745, _717, _897), int(1u));
    float _900 = _899.x;
    float _901 = _899.y;
    float _902 = _899.z;
    float _903 = _899.w;
    uint _906 = _446 >> 20u;
    uint _907 = uint(int(_446) & 1048575);
    float _920 = float(1);
    vec4 _922 = textureGather(nonuniformEXT(sampler2DArray(_65[(_907 <= 1048575u) ? _907 : 1048575u], _60[(_906 <= 4095u) ? _906 : 4095u])), vec3(_745, _717, _920), int(1u));
    float _923 = _922.x;
    float _924 = _922.y;
    float _925 = _922.z;
    float _926 = _922.w;
    uint _929 = _446 >> 20u;
    uint _930 = uint(int(_446) & 1048575);
    float _943 = float(0);
    vec4 _945 = textureGather(nonuniformEXT(sampler2DArray(_65[(_930 <= 1048575u) ? _930 : 1048575u], _60[(_929 <= 4095u) ? _929 : 4095u])), vec3(_745, _717, _943), int(2u));
    float _946 = _945.x;
    float _947 = _945.y;
    float _948 = _945.z;
    float _949 = _945.w;
    uint _952 = _446 >> 20u;
    uint _953 = uint(int(_446) & 1048575);
    float _966 = float(1);
    vec4 _968 = textureGather(nonuniformEXT(sampler2DArray(_65[(_953 <= 1048575u) ? _953 : 1048575u], _60[(_952 <= 4095u) ? _952 : 4095u])), vec3(_745, _717, _966), int(2u));
    float _969 = _968.x;
    float _970 = _968.y;
    float _971 = _968.z;
    float _972 = _968.w;
    uint _977 = floatBitsToUint(_631);
    uint _979 = gl_SubgroupInvocationID & 31u;
    uint _980 = 7171u >> 8u;
    uint _981 = _980 & 31u;
    uint _983 = 2u & 31u;
    uint _985 = 7171u & 31u;
    uint _988 = _979 ^ _983;
    bool _989 = _988 <= ((_985 & (~_981)) | (_979 & _981));
    uint _994 = subgroupShuffle(_977, (gl_SubgroupInvocationID & 96u) | (_989 ? _988 : _979));
    _29 _998 = _32(_42._m6[14u])._m0[0u];
    float _1005 = fma(_745, uintBitsToFloat(_998._m0[3].x), -0.498046875);
    _29 _1008 = _32(_42._m6[14u])._m0[0u];
    float _1013 = fma(_717, uintBitsToFloat(_1008._m0[3].x), -0.498046875);
    uint _1015 = floatBitsToUint(_627);
    uint _1017 = gl_SubgroupInvocationID & 31u;
    uint _1018 = 7171u >> 8u;
    uint _1019 = _1018 & 31u;
    uint _1021 = 1u & 31u;
    uint _1023 = 7171u & 31u;
    uint _1026 = _1017 ^ _1021;
    bool _1027 = _1026 <= ((_1023 & (~_1019)) | (_1017 & _1019));
    uint _1031 = subgroupShuffle(_1015, (gl_SubgroupInvocationID & 96u) | (_1027 ? _1026 : _1017));
    uint _1037 = floatBitsToUint(_631);
    uint _1039 = gl_SubgroupInvocationID & 31u;
    uint _1040 = 7171u >> 8u;
    uint _1041 = _1040 & 31u;
    uint _1043 = 1u & 31u;
    uint _1045 = 7171u & 31u;
    uint _1048 = _1039 ^ _1043;
    bool _1049 = _1048 <= ((_1045 & (~_1041)) | (_1039 & _1041));
    uint _1053 = subgroupShuffle(_1037, (gl_SubgroupInvocationID & 96u) | (_1049 ? _1048 : _1039));
    float _1064 = _1005 + (-floor(_1005));
    uint _1066 = floatBitsToUint(_627);
    uint _1068 = gl_SubgroupInvocationID & 31u;
    uint _1069 = 7171u >> 8u;
    uint _1070 = _1069 & 31u;
    uint _1072 = 2u & 31u;
    uint _1074 = 7171u & 31u;
    uint _1077 = _1068 ^ _1072;
    bool _1078 = _1077 <= ((_1074 & (~_1070)) | (_1068 & _1070));
    uint _1082 = subgroupShuffle(_1066, (gl_SubgroupInvocationID & 96u) | (_1078 ? _1077 : _1068));
    float _1093 = _80.y * gl_FragCoord.w;
    uint _1101 = (90u >> ((gl_SubgroupInvocationID & 3u) << 1u)) & 3u;
    float _1110 = (uintBitsToFloat(_989 ? _994 : _977) * vec4(1.0, -1.0, 1.0, 0.0)[_1101]) + (_631 * vec4(1.0, 1.0, -1.0, 1.0)[_1101]);
    uint _1122 = (102u >> ((gl_SubgroupInvocationID & 3u) << 1u)) & 3u;
    float _1128 = (uintBitsToFloat(_1027 ? _1031 : _1015) * vec4(1.0, -1.0, 1.0, 0.0)[_1122]) + (_627 * vec4(1.0, 1.0, -1.0, 1.0)[_1122]);
    float _1135 = _1013 + (-floor(_1013));
    float _1147 = _83.x * gl_FragCoord.w;
    float _1150 = 1.0 / gl_FragCoord.w;
    uint _1157 = (102u >> ((gl_SubgroupInvocationID & 3u) << 1u)) & 3u;
    float _1163 = (uintBitsToFloat(_1049 ? _1053 : _1037) * vec4(1.0, -1.0, 1.0, 0.0)[_1157]) + (_631 * vec4(1.0, 1.0, -1.0, 1.0)[_1157]);
    int _1171 = (((!(_1064 >= 0.5)) ? 0 : 1) + ((_1135 >= 0.5) ? 0 : 2)) << 4;
    uint _1177 = (90u >> ((gl_SubgroupInvocationID & 3u) << 1u)) & 3u;
    float _1183 = (uintBitsToFloat(_1078 ? _1082 : _1066) * vec4(1.0, -1.0, 1.0, 0.0)[_1177]) + (_627 * vec4(1.0, 1.0, -1.0, 1.0)[_1177]);
    bool _1186 = uint(_1171) == 0u;
    bool _1188 = uint(_1171) == 16u;
    bool _1190 = uint(_1171) == 32u;
    float _1193 = _80.y;
    bool _1196 = uint(_1171) == 48u;
    uint _1197 = floatBitsToUint(_1193);
    uint _1199 = gl_SubgroupInvocationID & 31u;
    uint _1200 = 7171u >> 8u;
    uint _1201 = _1200 & 31u;
    uint _1203 = 2u & 31u;
    uint _1205 = 7171u & 31u;
    uint _1208 = _1199 ^ _1203;
    bool _1209 = _1208 <= ((_1205 & (~_1201)) | (_1199 & _1201));
    uint _1213 = subgroupShuffle(_1197, (gl_SubgroupInvocationID & 96u) | (_1209 ? _1208 : _1199));
    float _1218 = _1150 * _1147;
    uint _1220 = floatBitsToUint(_1193);
    uint _1222 = gl_SubgroupInvocationID & 31u;
    uint _1223 = 7171u >> 8u;
    uint _1224 = _1223 & 31u;
    uint _1226 = 1u & 31u;
    uint _1228 = 7171u & 31u;
    uint _1231 = _1222 ^ _1226;
    bool _1232 = _1231 <= ((_1228 & (~_1224)) | (_1222 & _1224));
    uint _1236 = subgroupShuffle(_1220, (gl_SubgroupInvocationID & 96u) | (_1232 ? _1231 : _1222));
    uint _1244 = (90u >> ((gl_SubgroupInvocationID & 3u) << 1u)) & 3u;
    float _1250 = (uintBitsToFloat(_1209 ? _1213 : _1197) * vec4(1.0, -1.0, 1.0, 0.0)[_1244]) + (_1193 * vec4(1.0, 1.0, -1.0, 1.0)[_1244]);
    uint _1257 = (102u >> ((gl_SubgroupInvocationID & 3u) << 1u)) & 3u;
    float _1263 = (uintBitsToFloat(_1232 ? _1236 : _1220) * vec4(1.0, -1.0, 1.0, 0.0)[_1257]) + (_1193 * vec4(1.0, 1.0, -1.0, 1.0)[_1257]);
    _29 _1267 = _32(_42._m6[10u])._m0[3u];
    float _1272 = _777.z + uintBitsToFloat(_1267._m0[0].w);
    float _1278 = fma(_800.y, 2.0078737735748291015625, -1.0);
    float _1281 = fma(_800.x, 2.0078737735748291015625, -1.0);
    _29 _1284 = _32(_42._m6[10u])._m0[0u];
    float _1289 = _1193 * uintBitsToFloat(_1284._m0[2].y);
    float _1296 = _1278 * _1278;
    _29 _1299 = _32(_42._m6[14u])._m0[0u];
    float _1304 = _1281 * uintBitsToFloat(_1299._m0[0].z);
    _29 _1307 = _32(_42._m6[10u])._m0[0u];
    _29 _1316 = _32(_42._m6[14u])._m0[0u];
    float _1321 = _1278 * uintBitsToFloat(_1316._m0[0].z);
    float _1331 = spvNMin(spvNMax(0.0, _777.w), 4.599999904632568359375);
    _29 _1334 = _32(_42._m6[10u])._m0[0u];
    float _99 = 0.0;
    if (_1186)
    {
        _99 = _853;
    }
    float _1349 = (-fma(_1281, _1281, _1296)) + 1.0;
    float _100 = 0.0;
    if (_1186)
    {
        _100 = _900;
    }
    _29 _1358 = _32(_42._m6[10u])._m0[0u];
    float _1363 = fma(_631, uintBitsToFloat(_1334._m0[2].z), fma(_627, uintBitsToFloat(_1307._m0[2].x), _1289)) + uintBitsToFloat(_1358._m0[2].w);
    float _101 = _99;
    if (_1188)
    {
        _101 = _854;
    }
    float _1369 = trunc(_1331);
    int _1388 = isnan(_1369) ? 0 : ((_1369 >= 2147483648.0) ? 2147483647 : ((_1369 < (-2147483648.0)) ? int(0x80000000) : int(_1369)));
    float _102 = _100;
    if (_1188)
    {
        _102 = _901;
    }
    float _103 = _101;
    if (_1190)
    {
        _103 = _856;
    }
    float _104 = _102;
    if (_1190)
    {
        _104 = _903;
    }
    float _105 = _103;
    if (_1196)
    {
        _105 = _855;
    }
    float _106 = _104;
    if (_1196)
    {
        _106 = _902;
    }
    float _107 = 0.0;
    if (_1186)
    {
        _107 = _946;
    }
    float _108 = _107;
    if (_1188)
    {
        _108 = _947;
    }
    bool _1427 = spvNMax(_105, _106) > 0.501860797405242919921875;
    float _1433 = (-_1193) + _1272;
    float _109 = _108;
    if (_1190)
    {
        _109 = _949;
    }
    float _110 = _109;
    if (_1196)
    {
        _110 = _948;
    }
    _29 _1443 = _32(_42._m6[15u])._m0[1u];
    float _1448 = sqrt(spvNClamp(_1349, 0.0, 1.0)) * uintBitsToFloat(_1443._m0[3].y);
    float _1452 = _1448 * _1448;
    _29 _1466 = _32(_42._m6[10u])._m0[3u];
    float _1474 = inversesqrt(fma(_1321, _1321, fma(_1304, _1304, _1452)));
    bool _1478 = spvNMin(-_1363, _779) > spvNMax(_778, uintBitsToFloat(_1466._m0[2].x));
    _29 _1480 = _32(_42._m6[10u])._m0[0u];
    float _1485 = _1193 * uintBitsToFloat(_1480._m0[0].y);
    _29 _1488 = _32(_42._m6[10u])._m0[0u];
    _29 _1497 = _32(_42._m6[10u])._m0[0u];
    float _1502 = _1193 * uintBitsToFloat(_1497._m0[1].y);
    _29 _1505 = _32(_42._m6[10u])._m0[0u];
    _29 _1514 = _32(_42._m6[10u])._m0[0u];
    _29 _1523 = _32(_42._m6[10u])._m0[0u];
    float _1528 = fma(_631, uintBitsToFloat(_1505._m0[0].z), fma(_627, uintBitsToFloat(_1488._m0[0].x), _1485)) + uintBitsToFloat(_1523._m0[0].w);
    float _1532 = _1304 * _1474;
    _29 _1535 = _32(_42._m6[10u])._m0[0u];
    float _1545 = _1448 * _1474;
    float _1549 = _1321 * _1474;
    _29 _1553 = _32(_42._m6[10u])._m0[0u];
    float _1558 = fma(_631, uintBitsToFloat(_1535._m0[1].z), fma(_627, uintBitsToFloat(_1514._m0[1].x), _1502)) + uintBitsToFloat(_1553._m0[1].w);
    float _1562 = _1558 * _1558;
    _29 _1566 = _32(_42._m6[10u])._m0[9u];
    float _1571 = _1558 * uintBitsToFloat(_1566._m0[0].y);
    _29 _1575 = _32(_42._m6[10u])._m0[9u];
    float _1580 = _1558 * uintBitsToFloat(_1575._m0[2].y);
    _29 _1584 = _32(_42._m6[10u])._m0[9u];
    float _1589 = _1558 * uintBitsToFloat(_1584._m0[3].y);
    _29 _1598 = _32(_42._m6[10u])._m0[9u];
    _29 _1608 = _32(_42._m6[10u])._m0[9u];
    float _1613 = _1558 * uintBitsToFloat(_1608._m0[1].y);
    _29 _1617 = _32(_42._m6[10u])._m0[9u];
    float _1628 = fma(_1363, _1363, fma(_1528, _1528, _1562));
    _29 _1632 = _32(_42._m6[10u])._m0[8u];
    float _1637 = _1558 * uintBitsToFloat(_1632._m0[3].y);
    _29 _1641 = _32(_42._m6[10u])._m0[9u];
    _29 _1651 = _32(_42._m6[10u])._m0[9u];
    float _1660 = inversesqrt(_1628);
    _29 _1664 = _32(_42._m6[10u])._m0[10u];
    float _1669 = _1558 * uintBitsToFloat(_1664._m0[0].y);
    _29 _1673 = _32(_42._m6[10u])._m0[9u];
    _29 _1683 = _32(_42._m6[10u])._m0[9u];
    _29 _1693 = _32(_42._m6[10u])._m0[8u];
    _29 _1703 = _32(_42._m6[10u])._m0[9u];
    _29 _1713 = _32(_42._m6[10u])._m0[9u];
    float _1718 = fma(_1363, uintBitsToFloat(_1651._m0[0].z), fma(_1528, uintBitsToFloat(_1598._m0[0].x), _1571)) + uintBitsToFloat(_1713._m0[0].w);
    _29 _1722 = _32(_42._m6[10u])._m0[10u];
    _29 _1732 = _32(_42._m6[10u])._m0[9u];
    _29 _1742 = _32(_42._m6[10u])._m0[9u];
    float _1747 = fma(_1363, uintBitsToFloat(_1683._m0[2].z), fma(_1528, uintBitsToFloat(_1617._m0[2].x), _1580)) + uintBitsToFloat(_1742._m0[2].w);
    _29 _1751 = _32(_42._m6[10u])._m0[8u];
    float _1759 = _1478 ? _1433 : 0.0;
    _29 _1762 = _32(_42._m6[10u])._m0[9u];
    float _1767 = fma(_1363, uintBitsToFloat(_1703._m0[3].z), fma(_1528, uintBitsToFloat(_1641._m0[3].x), _1589)) + uintBitsToFloat(_1762._m0[3].w);
    _29 _1771 = _32(_42._m6[10u])._m0[10u];
    _29 _1784 = _32(_42._m6[10u])._m0[8u];
    float _1789 = fma(_1363, uintBitsToFloat(_1751._m0[3].z), fma(_1528, uintBitsToFloat(_1693._m0[3].x), _1637)) + uintBitsToFloat(_1784._m0[3].w);
    float _1793 = _1558 * _1660;
    float _1797 = _1528 * _1660;
    float _1801 = _1363 * _1660;
    _29 _1805 = _32(_42._m6[10u])._m0[9u];
    float _1810 = fma(_1363, uintBitsToFloat(_1732._m0[1].z), fma(_1528, uintBitsToFloat(_1673._m0[1].x), _1613)) + uintBitsToFloat(_1805._m0[1].w);
    _29 _1814 = _32(_42._m6[10u])._m0[3u];
    float _1819 = _1793 * uintBitsToFloat(_1814._m0[0].y);
    _29 _1823 = _32(_42._m6[10u])._m0[3u];
    float _1828 = _1793 * uintBitsToFloat(_1823._m0[1].y);
    _29 _1832 = _32(_42._m6[10u])._m0[10u];
    float _1837 = fma(_1363, uintBitsToFloat(_1771._m0[0].z), fma(_1528, uintBitsToFloat(_1722._m0[0].x), _1669)) + uintBitsToFloat(_1832._m0[0].w);
    _29 _1841 = _32(_42._m6[10u])._m0[2u];
    float _1846 = _1793 * uintBitsToFloat(_1841._m0[3].y);
    _29 _1849 = _32(_42._m6[10u])._m0[3u];
    _29 _1859 = _32(_42._m6[10u])._m0[3u];
    bool _112 = _1478;
    if (_1427)
    {
        _112 = true;
    }
    _29 _1872 = _32(_42._m6[10u])._m0[2u];
    _29 _1882 = _32(_42._m6[10u])._m0[3u];
    float _1888 = fma(_1801, uintBitsToFloat(_1882._m0[0].z), fma(_1797, uintBitsToFloat(_1849._m0[0].x), _1819));
    _29 _1892 = _32(_42._m6[10u])._m0[3u];
    float _1898 = fma(_1801, uintBitsToFloat(_1892._m0[1].z), fma(_1797, uintBitsToFloat(_1859._m0[1].x), _1828));
    _29 _1902 = _32(_42._m6[10u])._m0[2u];
    float _1908 = fma(_1801, uintBitsToFloat(_1902._m0[3].z), fma(_1797, uintBitsToFloat(_1872._m0[3].x), _1846));
    bool _113 = _112;
    float _114 = _106;
    float _115 = _110;
    float _116 = _105;
    float _117 = _946;
    float _118 = _853;
    float _119 = _900;
    if (!_1427)
    {
        float _1919 = (-_1064) + 1.0;
        uint _121 = floatBitsToUint(_853);
        if (_853 > 0.501860797405242919921875)
        {
            float _1939 = _853 + (-0.501960813999176025390625);
            _121 = floatBitsToUint(_1939);
        }
        uint _122 = floatBitsToUint(_900);
        if (_900 > 0.501860797405242919921875)
        {
            float _1949 = _900 + (-0.501960813999176025390625);
            _122 = floatBitsToUint(_1949);
        }
        uint _123 = floatBitsToUint(_854);
        if (_854 > 0.501860797405242919921875)
        {
            float _1957 = _854 + (-0.501960813999176025390625);
            _123 = floatBitsToUint(_1957);
        }
        uint _124 = floatBitsToUint(_856);
        if (_856 > 0.501860797405242919921875)
        {
            float _1965 = _856 + (-0.501960813999176025390625);
            _124 = floatBitsToUint(_1965);
        }
        uint _1969 = min(_121, _122);
        uint _125 = floatBitsToUint(_903);
        if (_903 > 0.501860797405242919921875)
        {
            float _1974 = _903 + (-0.501960813999176025390625);
            _125 = floatBitsToUint(_1974);
        }
        uint _1979 = max(floatBitsToUint(_946), _123);
        uint _126 = floatBitsToUint(_855);
        if (_855 > 0.501860797405242919921875)
        {
            float _1984 = _855 + (-0.501960813999176025390625);
            _126 = floatBitsToUint(_1984);
        }
        uint _1988 = max(_121, _122);
        uint _127 = floatBitsToUint(_902);
        if (_902 > 0.501860797405242919921875)
        {
            float _1993 = _902 + (-0.501960813999176025390625);
            _127 = floatBitsToUint(_1993);
        }
        uint _1998 = min(floatBitsToUint(_946), _123);
        uint _128 = floatBitsToUint(_901);
        if (_901 > 0.501860797405242919921875)
        {
            float _2003 = _901 + (-0.501960813999176025390625);
            _128 = floatBitsToUint(_2003);
        }
        uint _2007 = min(_124, _125);
        uint _2008 = max(_1969, _1979);
        uint _2010 = max(floatBitsToUint(_947), _128);
        uint _2011 = min(_1969, _1979);
        uint _2012 = max(_1988, _1998);
        uint _2013 = min(_1988, _1998);
        uint _2014 = min(_2010, _2007);
        uint _2015 = max(_2010, _2007);
        uint _2017 = min(floatBitsToUint(_947), _128);
        uint _2018 = max(_124, _125);
        uint _2020 = max(floatBitsToUint(_949), _126);
        uint _2022 = min(floatBitsToUint(_948), _127);
        uint _2023 = min(_2017, _2018);
        uint _2025 = min(floatBitsToUint(_949), _126);
        uint _2027 = max(floatBitsToUint(_948), _127);
        uint _2028 = max(_2017, _2018);
        uint _2029 = max(_2020, _2022);
        uint _2030 = min(_2020, _2022);
        uint _2031 = max(_2008, _2012);
        uint _2032 = min(_2014, _2023);
        uint _2033 = max(_2025, _2027);
        uint _2034 = min(_2025, _2027);
        uint _2035 = min(_2008, _2012);
        uint _2036 = max(_2014, _2023);
        uint _2037 = min(_2015, _2028);
        uint _2038 = max(_2015, _2028);
        uint _2039 = max(_2011, _2013);
        uint _2040 = min(_2011, _2013);
        uint _2041 = min(_2031, _2032);
        uint _2042 = max(_2031, _2032);
        uint _2043 = min(_2035, _2036);
        uint _2044 = max(_2033, _2029);
        uint _2045 = min(_2033, _2029);
        uint _2046 = max(_2035, _2036);
        uint _2047 = min(_2039, _2037);
        uint _2048 = min(_2040, _2038);
        uint _2049 = max(_2039, _2037);
        uint _2050 = max(_2040, _2038);
        uint _2051 = min(_2041, _2047);
        uint _2052 = min(_2043, _2048);
        uint _2053 = max(_2041, _2047);
        uint _2054 = max(_2043, _2048);
        uint _2055 = max(_2034, _2030);
        uint _2056 = min(_2034, _2030);
        uint _2057 = min(_2042, _2049);
        uint _2058 = max(_2042, _2049);
        uint _2059 = min(_2046, _2050);
        uint _2060 = max(_2046, _2050);
        uint _2061 = min(_2051, _2052);
        uint _2062 = max(_2051, _2052);
        uint _2063 = min(_2053, _2054);
        uint _2064 = max(_2053, _2054);
        uint _2065 = min(_2057, _2059);
        uint _2066 = max(_2057, _2059);
        float _2069 = _1064 * _1135;
        uint _2071 = min(_2058, _2060);
        uint _2072 = max(_2058, _2060);
        float _2077 = (-_1135) + 1.0;
        uint _2079 = max(_2061, _2044);
        float _2082 = _1135 * _1919;
        uint _2084 = max(_2062, _2045);
        float _2087 = _1064 * _2077;
        uint _2089 = max(_2063, _2055);
        float _2092 = _1919 * _2077;
        uint _2094 = max(_2064, _2056);
        uint _2095 = max(_2065, _2079);
        uint _2096 = max(_2066, _2084);
        uint _2097 = max(_2071, _2089);
        uint _2098 = max(_2072, _2094);
        uint _2099 = max(_2095, _2097);
        uint _2100 = max(_2096, _2098);
        uint _2101 = min(_2065, _2079);
        uint _2102 = max(_2099, _2100);
        uint _2103 = min(_2095, _2097);
        bool _2110 = (uintBitsToFloat(_2102) != 0.4980392158031463623046875) || isnan(uintBitsToFloat(_2102));
        uint _2111 = min(_2099, _2100);
        uint _2112 = min(_2096, _2098);
        float _129 = _1919;
        if (!_2110)
        {
            _129 = 0.4980392158031463623046875;
        }
        float _130 = _129;
        uint _131 = 0u;
        uint _132 = 0u;
        uint _133 = 0u;
        if (_2110)
        {
            float _2129 = _923 * float(uintBitsToFloat(_122) == uintBitsToFloat(_2102));
            float _2137 = _924 * float(uintBitsToFloat(_128) == uintBitsToFloat(_2102));
            float _2177 = _2069 * fma(_970, float(_947 == uintBitsToFloat(_2102)), fma(_878, float(uintBitsToFloat(_123) == uintBitsToFloat(_2102)), _2137));
            float _2181 = _925 * float(uintBitsToFloat(_127) == uintBitsToFloat(_2102));
            float _2207 = _926 * float(uintBitsToFloat(_125) == uintBitsToFloat(_2102));
            float _2245 = fma(_2087, fma(_971, float(_948 == uintBitsToFloat(_2102)), fma(_879, float(uintBitsToFloat(_126) == uintBitsToFloat(_2102)), _2181)), fma(_2092, fma(_972, float(_949 == uintBitsToFloat(_2102)), fma(_880, float(uintBitsToFloat(_124) == uintBitsToFloat(_2102)), _2207)), fma(_2082, fma(_969, float(_946 == uintBitsToFloat(_2102)), fma(_877, float(uintBitsToFloat(_121) == uintBitsToFloat(_2102)), _2129)), _2177)));
            float _2248 = trunc(fma(uintBitsToFloat(_2102), 255.0, 0.5));
            int _2264 = isnan(_2248) ? 0 : ((_2248 >= 4294967296.0) ? (-1) : ((_2248 < 0.0) ? 0 : int(uint(_2248))));
            int _2276 = (_2264 & (127 | floatBitsToInt(_2245))) | ((~_2264) & ((-128) & floatBitsToInt(_2245)));
            uint _2278 = min(uint(_2276), 0u);
            _130 = uintBitsToFloat(_2102);
            _131 = max(uint(_2276), 0u);
            _132 = max(_2278, 0u);
            _133 = max(min(_2278, 0u), 0u);
        }
        float _134 = _130;
        uint _135 = _131;
        uint _136 = _132;
        uint _137 = _133;
        if (((_130 != uintBitsToFloat(_2111)) || isnan(_130)) || isnan(uintBitsToFloat(_2111)))
        {
            float _2310 = _924 * float(uintBitsToFloat(_128) == uintBitsToFloat(_2111));
            float _2318 = _923 * float(uintBitsToFloat(_122) == uintBitsToFloat(_2111));
            float _2358 = _2069 * fma(_970, float(_947 == uintBitsToFloat(_2111)), fma(_878, float(uintBitsToFloat(_123) == uintBitsToFloat(_2111)), _2310));
            float _2371 = _925 * float(uintBitsToFloat(_127) == uintBitsToFloat(_2111));
            float _2379 = _926 * float(uintBitsToFloat(_125) == uintBitsToFloat(_2111));
            float _2421 = fma(_2087, fma(_971, float(_948 == uintBitsToFloat(_2111)), fma(_879, float(uintBitsToFloat(_126) == uintBitsToFloat(_2111)), _2371)), fma(_2092, fma(_972, float(_949 == uintBitsToFloat(_2111)), fma(_880, float(uintBitsToFloat(_124) == uintBitsToFloat(_2111)), _2379)), fma(_2082, fma(_969, float(_946 == uintBitsToFloat(_2111)), fma(_877, float(uintBitsToFloat(_121) == uintBitsToFloat(_2111)), _2318)), _2358)));
            float _2427 = trunc(fma(uintBitsToFloat(_2111), 255.0, 0.5));
            int _2440 = isnan(_2427) ? 0 : ((_2427 >= 4294967296.0) ? (-1) : ((_2427 < 0.0) ? 0 : int(uint(_2427))));
            int _2448 = (_2440 & (127 | floatBitsToInt(_2421))) | ((~_2440) & ((-128) & floatBitsToInt(_2421)));
            uint _2450 = min(uint(_2448), _131);
            _134 = uintBitsToFloat(_2111);
            _135 = max(uint(_2448), _131);
            _136 = max(_2450, _132);
            _137 = max(min(_2450, _132), _133);
        }
        uint _2461 = max(_2103, _2112);
        uint _2462 = min(_2103, _2112);
        float _138 = _134;
        uint _139 = _135;
        uint _140 = _136;
        uint _141 = _137;
        if (((_134 != uintBitsToFloat(_2461)) || isnan(_134)) || isnan(uintBitsToFloat(_2461)))
        {
            float _2484 = _924 * float(uintBitsToFloat(_128) == uintBitsToFloat(_2461));
            float _2492 = _923 * float(uintBitsToFloat(_122) == uintBitsToFloat(_2461));
            float _2532 = _2069 * fma(_970, float(_947 == uintBitsToFloat(_2461)), fma(_878, float(uintBitsToFloat(_123) == uintBitsToFloat(_2461)), _2484));
            float _2545 = _925 * float(uintBitsToFloat(_127) == uintBitsToFloat(_2461));
            float _2553 = _926 * float(uintBitsToFloat(_125) == uintBitsToFloat(_2461));
            float _2595 = fma(_2087, fma(_971, float(_948 == uintBitsToFloat(_2461)), fma(_879, float(uintBitsToFloat(_126) == uintBitsToFloat(_2461)), _2545)), fma(_2092, fma(_972, float(_949 == uintBitsToFloat(_2461)), fma(_880, float(uintBitsToFloat(_124) == uintBitsToFloat(_2461)), _2553)), fma(_2082, fma(_969, float(_946 == uintBitsToFloat(_2461)), fma(_877, float(uintBitsToFloat(_121) == uintBitsToFloat(_2461)), _2492)), _2532)));
            float _2601 = trunc(fma(uintBitsToFloat(_2461), 255.0, 0.5));
            int _2614 = isnan(_2601) ? 0 : ((_2601 >= 4294967296.0) ? (-1) : ((_2601 < 0.0) ? 0 : int(uint(_2601))));
            int _2622 = (_2614 & (127 | floatBitsToInt(_2595))) | ((~_2614) & ((-128) & floatBitsToInt(_2595)));
            uint _2624 = min(uint(_2622), _135);
            _138 = uintBitsToFloat(_2461);
            _139 = max(uint(_2622), _135);
            _140 = max(_2624, _136);
            _141 = max(min(_2624, _136), _137);
        }
        uint _2644 = min(_2066, _2084);
        uint _2645 = min(_2071, _2089);
        uint _2646 = min(_2072, _2094);
        uint _2647 = max(_2101, _2645);
        uint _2648 = max(_2644, _2646);
        uint _2649 = max(_2647, _2648);
        float _142 = _138;
        uint _143 = _139;
        uint _144 = _140;
        uint _145 = _141;
        if (((_138 != uintBitsToFloat(_2462)) || isnan(_138)) || isnan(uintBitsToFloat(_2462)))
        {
            float _2662 = _924 * float(uintBitsToFloat(_128) == uintBitsToFloat(_2462));
            float _2670 = _923 * float(uintBitsToFloat(_122) == uintBitsToFloat(_2462));
            float _2710 = _2069 * fma(_970, float(_947 == uintBitsToFloat(_2462)), fma(_878, float(uintBitsToFloat(_123) == uintBitsToFloat(_2462)), _2662));
            float _2723 = _925 * float(uintBitsToFloat(_127) == uintBitsToFloat(_2462));
            float _2731 = _926 * float(uintBitsToFloat(_125) == uintBitsToFloat(_2462));
            float _2773 = fma(_2087, fma(_971, float(_948 == uintBitsToFloat(_2462)), fma(_879, float(uintBitsToFloat(_126) == uintBitsToFloat(_2462)), _2723)), fma(_2092, fma(_972, float(_949 == uintBitsToFloat(_2462)), fma(_880, float(uintBitsToFloat(_124) == uintBitsToFloat(_2462)), _2731)), fma(_2082, fma(_969, float(_946 == uintBitsToFloat(_2462)), fma(_877, float(uintBitsToFloat(_121) == uintBitsToFloat(_2462)), _2670)), _2710)));
            float _2779 = trunc(fma(uintBitsToFloat(_2462), 255.0, 0.5));
            int _2792 = isnan(_2779) ? 0 : ((_2779 >= 4294967296.0) ? (-1) : ((_2779 < 0.0) ? 0 : int(uint(_2779))));
            int _2800 = (_2792 & (127 | floatBitsToInt(_2773))) | ((~_2792) & ((-128) & floatBitsToInt(_2773)));
            uint _2802 = min(uint(_2800), _139);
            _142 = uintBitsToFloat(_2462);
            _143 = max(uint(_2800), _139);
            _144 = max(_2802, _140);
            _145 = max(min(_2802, _140), _141);
        }
        uint _2822 = min(_2647, _2648);
        float _146 = _142;
        uint _147 = _143;
        uint _148 = _144;
        uint _149 = _145;
        if (((_142 != uintBitsToFloat(_2649)) || isnan(_142)) || isnan(uintBitsToFloat(_2649)))
        {
            float _2839 = _924 * float(uintBitsToFloat(_128) == uintBitsToFloat(_2649));
            float _2847 = _923 * float(uintBitsToFloat(_122) == uintBitsToFloat(_2649));
            float _2855 = _926 * float(uintBitsToFloat(_125) == uintBitsToFloat(_2649));
            float _2890 = _2069 * fma(_970, float(_947 == uintBitsToFloat(_2649)), fma(_878, float(uintBitsToFloat(_123) == uintBitsToFloat(_2649)), _2839));
            float _2918 = _925 * float(uintBitsToFloat(_127) == uintBitsToFloat(_2649));
            float _2942 = trunc(fma(uintBitsToFloat(_2649), 255.0, 0.5));
            int _2955 = isnan(_2942) ? 0 : ((_2942 >= 4294967296.0) ? (-1) : ((_2942 < 0.0) ? 0 : int(uint(_2942))));
            float _2964 = fma(_2087, fma(_971, float(_948 == uintBitsToFloat(_2649)), fma(_879, float(uintBitsToFloat(_126) == uintBitsToFloat(_2649)), _2918)), fma(_2092, fma(_972, float(_949 == uintBitsToFloat(_2649)), fma(_880, float(uintBitsToFloat(_124) == uintBitsToFloat(_2649)), _2855)), fma(_2082, fma(_969, float(_946 == uintBitsToFloat(_2649)), fma(_877, float(uintBitsToFloat(_121) == uintBitsToFloat(_2649)), _2847)), _2890)));
            int _2973 = (_2955 & (127 | floatBitsToInt(_2964))) | ((~_2955) & ((-128) & floatBitsToInt(_2964)));
            uint _2975 = min(uint(_2973), _143);
            _146 = uintBitsToFloat(_2649);
            _147 = max(uint(_2973), _143);
            _148 = max(_2975, _144);
            _149 = max(min(_2975, _144), _145);
        }
        uint _2995 = min(_2101, _2645);
        uint _2996 = min(_2644, _2646);
        uint _2997 = max(_2995, _2996);
        float _150 = _146;
        uint _151 = _147;
        uint _152 = _148;
        uint _153 = _149;
        if (((_146 != uintBitsToFloat(_2822)) || isnan(_146)) || isnan(uintBitsToFloat(_2822)))
        {
            float _3014 = _924 * float(uintBitsToFloat(_128) == uintBitsToFloat(_2822));
            float _3031 = _923 * float(uintBitsToFloat(_122) == uintBitsToFloat(_2822));
            float _3048 = _926 * float(uintBitsToFloat(_125) == uintBitsToFloat(_2822));
            float _3070 = _2069 * fma(_970, float(_947 == uintBitsToFloat(_2822)), fma(_878, float(uintBitsToFloat(_123) == uintBitsToFloat(_2822)), _3014));
            float _3084 = _925 * float(uintBitsToFloat(_127) == uintBitsToFloat(_2822));
            float _3108 = trunc(fma(uintBitsToFloat(_2822), 255.0, 0.5));
            int _3121 = isnan(_3108) ? 0 : ((_3108 >= 4294967296.0) ? (-1) : ((_3108 < 0.0) ? 0 : int(uint(_3108))));
            float _3139 = fma(_2087, fma(_971, float(_948 == uintBitsToFloat(_2822)), fma(_879, float(uintBitsToFloat(_126) == uintBitsToFloat(_2822)), _3084)), fma(_2092, fma(_972, float(_949 == uintBitsToFloat(_2822)), fma(_880, float(uintBitsToFloat(_124) == uintBitsToFloat(_2822)), _3048)), fma(_2082, fma(_969, float(_946 == uintBitsToFloat(_2822)), fma(_877, float(uintBitsToFloat(_121) == uintBitsToFloat(_2822)), _3031)), _3070)));
            int _3148 = (_3121 & (127 | floatBitsToInt(_3139))) | ((~_3121) & ((-128) & floatBitsToInt(_3139)));
            uint _3150 = min(uint(_3148), _147);
            _150 = uintBitsToFloat(_2822);
            _151 = max(uint(_3148), _147);
            _152 = max(_3150, _148);
            _153 = max(min(_3150, _148), _149);
        }
        uint _3170 = min(_2995, _2996);
        float _154 = _150;
        uint _155 = _151;
        uint _156 = _152;
        uint _157 = _153;
        if (((_150 != uintBitsToFloat(_2997)) || isnan(_150)) || isnan(uintBitsToFloat(_2997)))
        {
            float _3187 = _923 * float(uintBitsToFloat(_122) == uintBitsToFloat(_2997));
            float _3195 = _924 * float(uintBitsToFloat(_128) == uintBitsToFloat(_2997));
            float _3212 = _926 * float(uintBitsToFloat(_125) == uintBitsToFloat(_2997));
            float _3229 = _925 * float(uintBitsToFloat(_127) == uintBitsToFloat(_2997));
            float _3268 = _2069 * fma(_970, float(_947 == uintBitsToFloat(_2997)), fma(_878, float(uintBitsToFloat(_123) == uintBitsToFloat(_2997)), _3195));
            float _3271 = trunc(fma(uintBitsToFloat(_2997), 255.0, 0.5));
            int _3284 = isnan(_3271) ? 0 : ((_3271 >= 4294967296.0) ? (-1) : ((_3271 < 0.0) ? 0 : int(uint(_3271))));
            float _3312 = fma(_2087, fma(_971, float(_948 == uintBitsToFloat(_2997)), fma(_879, float(uintBitsToFloat(_126) == uintBitsToFloat(_2997)), _3229)), fma(_2092, fma(_972, float(_949 == uintBitsToFloat(_2997)), fma(_880, float(uintBitsToFloat(_124) == uintBitsToFloat(_2997)), _3212)), fma(_2082, fma(_969, float(_946 == uintBitsToFloat(_2997)), fma(_877, float(uintBitsToFloat(_121) == uintBitsToFloat(_2997)), _3187)), _3268)));
            int _3321 = (_3284 & (127 | floatBitsToInt(_3312))) | ((~_3284) & ((-128) & floatBitsToInt(_3312)));
            uint _3323 = min(uint(_3321), _151);
            _154 = uintBitsToFloat(_2997);
            _155 = max(uint(_3321), _151);
            _156 = max(_3323, _152);
            _157 = max(min(_3323, _152), _153);
        }
        uint _3343 = min(_2061, _2044);
        uint _3344 = min(_2062, _2045);
        uint _3345 = min(_2063, _2055);
        uint _3346 = min(_2064, _2056);
        uint _3347 = max(_3343, _3345);
        uint _3348 = max(_3344, _3346);
        uint _3349 = max(_3347, _3348);
        float _158 = _154;
        uint _159 = _155;
        uint _160 = _156;
        uint _161 = _157;
        if (((_154 != uintBitsToFloat(_3170)) || isnan(_154)) || isnan(uintBitsToFloat(_3170)))
        {
            float _3366 = _923 * float(uintBitsToFloat(_122) == uintBitsToFloat(_3170));
            float _3383 = _924 * float(uintBitsToFloat(_128) == uintBitsToFloat(_3170));
            float _3404 = _925 * float(uintBitsToFloat(_127) == uintBitsToFloat(_3170));
            float _3408 = _926 * float(uintBitsToFloat(_125) == uintBitsToFloat(_3170));
            float _3447 = _2069 * fma(_970, float(_947 == uintBitsToFloat(_3170)), fma(_878, float(uintBitsToFloat(_123) == uintBitsToFloat(_3170)), _3383));
            float _3450 = trunc(fma(uintBitsToFloat(_3170), 255.0, 0.5));
            int _3463 = isnan(_3450) ? 0 : ((_3450 >= 4294967296.0) ? (-1) : ((_3450 < 0.0) ? 0 : int(uint(_3450))));
            float _3491 = fma(_2087, fma(_971, float(_948 == uintBitsToFloat(_3170)), fma(_879, float(uintBitsToFloat(_126) == uintBitsToFloat(_3170)), _3404)), fma(_2092, fma(_972, float(_949 == uintBitsToFloat(_3170)), fma(_880, float(uintBitsToFloat(_124) == uintBitsToFloat(_3170)), _3408)), fma(_2082, fma(_969, float(_946 == uintBitsToFloat(_3170)), fma(_877, float(uintBitsToFloat(_121) == uintBitsToFloat(_3170)), _3366)), _3447)));
            int _3500 = (_3463 & (127 | floatBitsToInt(_3491))) | ((~_3463) & ((-128) & floatBitsToInt(_3491)));
            uint _3502 = min(uint(_3500), _155);
            _158 = uintBitsToFloat(_3170);
            _159 = max(uint(_3500), _155);
            _160 = max(_3502, _156);
            _161 = max(min(_3502, _156), _157);
        }
        uint _3522 = min(_3347, _3348);
        float _162 = _158;
        uint _163 = _159;
        uint _164 = _160;
        uint _165 = _161;
        if (((_158 != uintBitsToFloat(_3349)) || isnan(_158)) || isnan(uintBitsToFloat(_3349)))
        {
            float _3539 = _923 * float(uintBitsToFloat(_122) == uintBitsToFloat(_3349));
            float _3556 = _924 * float(uintBitsToFloat(_128) == uintBitsToFloat(_3349));
            float _3573 = _925 * float(uintBitsToFloat(_127) == uintBitsToFloat(_3349));
            float _3581 = _926 * float(uintBitsToFloat(_125) == uintBitsToFloat(_3349));
            float _3620 = _2069 * fma(_970, float(_947 == uintBitsToFloat(_3349)), fma(_878, float(uintBitsToFloat(_123) == uintBitsToFloat(_3349)), _3556));
            float _3623 = trunc(fma(uintBitsToFloat(_3349), 255.0, 0.5));
            int _3636 = isnan(_3623) ? 0 : ((_3623 >= 4294967296.0) ? (-1) : ((_3623 < 0.0) ? 0 : int(uint(_3623))));
            float _3664 = fma(_2087, fma(_971, float(_948 == uintBitsToFloat(_3349)), fma(_879, float(uintBitsToFloat(_126) == uintBitsToFloat(_3349)), _3573)), fma(_2092, fma(_972, float(_949 == uintBitsToFloat(_3349)), fma(_880, float(uintBitsToFloat(_124) == uintBitsToFloat(_3349)), _3581)), fma(_2082, fma(_969, float(_946 == uintBitsToFloat(_3349)), fma(_877, float(uintBitsToFloat(_121) == uintBitsToFloat(_3349)), _3539)), _3620)));
            int _3673 = (_3636 & (127 | floatBitsToInt(_3664))) | ((~_3636) & ((-128) & floatBitsToInt(_3664)));
            uint _3675 = min(uint(_3673), _159);
            _162 = uintBitsToFloat(_3349);
            _163 = max(uint(_3673), _159);
            _164 = max(_3675, _160);
            _165 = max(min(_3675, _160), _161);
        }
        uint _3695 = min(_3343, _3345);
        uint _3696 = min(_3344, _3346);
        uint _3697 = max(_3695, _3696);
        float _166 = _162;
        uint _167 = _163;
        uint _168 = _164;
        uint _169 = _165;
        if (((_162 != uintBitsToFloat(_3522)) || isnan(_162)) || isnan(uintBitsToFloat(_3522)))
        {
            float _3714 = _923 * float(uintBitsToFloat(_122) == uintBitsToFloat(_3522));
            float _3731 = _924 * float(uintBitsToFloat(_128) == uintBitsToFloat(_3522));
            float _3748 = _925 * float(uintBitsToFloat(_127) == uintBitsToFloat(_3522));
            float _3756 = _926 * float(uintBitsToFloat(_125) == uintBitsToFloat(_3522));
            float _3795 = _2069 * fma(_970, float(_947 == uintBitsToFloat(_3522)), fma(_878, float(uintBitsToFloat(_123) == uintBitsToFloat(_3522)), _3731));
            float _3798 = trunc(fma(uintBitsToFloat(_3522), 255.0, 0.5));
            int _3811 = isnan(_3798) ? 0 : ((_3798 >= 4294967296.0) ? (-1) : ((_3798 < 0.0) ? 0 : int(uint(_3798))));
            float _3839 = fma(_2087, fma(_971, float(_948 == uintBitsToFloat(_3522)), fma(_879, float(uintBitsToFloat(_126) == uintBitsToFloat(_3522)), _3748)), fma(_2092, fma(_972, float(_949 == uintBitsToFloat(_3522)), fma(_880, float(uintBitsToFloat(_124) == uintBitsToFloat(_3522)), _3756)), fma(_2082, fma(_969, float(_946 == uintBitsToFloat(_3522)), fma(_877, float(uintBitsToFloat(_121) == uintBitsToFloat(_3522)), _3714)), _3795)));
            int _3848 = (_3811 & (127 | floatBitsToInt(_3839))) | ((~_3811) & ((-128) & floatBitsToInt(_3839)));
            uint _3850 = min(uint(_3848), _163);
            _166 = uintBitsToFloat(_3522);
            _167 = max(uint(_3848), _163);
            _168 = max(_3850, _164);
            _169 = max(min(_3850, _164), _165);
        }
        uint _3870 = min(_3695, _3696);
        float _170 = _166;
        uint _171 = _167;
        uint _172 = _168;
        uint _173 = _169;
        if (((_166 != uintBitsToFloat(_3697)) || isnan(_166)) || isnan(uintBitsToFloat(_3697)))
        {
            float _3887 = _923 * float(uintBitsToFloat(_122) == uintBitsToFloat(_3697));
            float _3904 = _924 * float(uintBitsToFloat(_128) == uintBitsToFloat(_3697));
            float _3921 = _925 * float(uintBitsToFloat(_127) == uintBitsToFloat(_3697));
            float _3929 = _926 * float(uintBitsToFloat(_125) == uintBitsToFloat(_3697));
            float _3968 = _2069 * fma(_970, float(_947 == uintBitsToFloat(_3697)), fma(_878, float(uintBitsToFloat(_123) == uintBitsToFloat(_3697)), _3904));
            float _3971 = trunc(fma(uintBitsToFloat(_3697), 255.0, 0.5));
            int _3984 = isnan(_3971) ? 0 : ((_3971 >= 4294967296.0) ? (-1) : ((_3971 < 0.0) ? 0 : int(uint(_3971))));
            float _4012 = fma(_2087, fma(_971, float(_948 == uintBitsToFloat(_3697)), fma(_879, float(uintBitsToFloat(_126) == uintBitsToFloat(_3697)), _3921)), fma(_2092, fma(_972, float(_949 == uintBitsToFloat(_3697)), fma(_880, float(uintBitsToFloat(_124) == uintBitsToFloat(_3697)), _3929)), fma(_2082, fma(_969, float(_946 == uintBitsToFloat(_3697)), fma(_877, float(uintBitsToFloat(_121) == uintBitsToFloat(_3697)), _3887)), _3968)));
            int _4021 = (_3984 & (127 | floatBitsToInt(_4012))) | ((~_3984) & ((-128) & floatBitsToInt(_4012)));
            uint _4023 = min(uint(_4021), _167);
            _170 = uintBitsToFloat(_3697);
            _171 = max(uint(_4021), _167);
            _172 = max(_4023, _168);
            _173 = max(min(_4023, _168), _169);
        }
        uint _174 = _171;
        uint _175 = _172;
        uint _176 = _173;
        if (((_170 != uintBitsToFloat(_3870)) || isnan(_170)) || isnan(uintBitsToFloat(_3870)))
        {
            float _4059 = _924 * float(uintBitsToFloat(_128) == uintBitsToFloat(_3870));
            float _4067 = _923 * float(uintBitsToFloat(_122) == uintBitsToFloat(_3870));
            float _4075 = _926 * float(uintBitsToFloat(_125) == uintBitsToFloat(_3870));
            float _4088 = _925 * float(uintBitsToFloat(_127) == uintBitsToFloat(_3870));
            float _4127 = _2069 * fma(_970, float(_947 == uintBitsToFloat(_3870)), fma(_878, float(uintBitsToFloat(_123) == uintBitsToFloat(_3870)), _4059));
            float _4157 = trunc(fma(uintBitsToFloat(_3870), 255.0, 0.5));
            int _4170 = isnan(_4157) ? 0 : ((_4157 >= 4294967296.0) ? (-1) : ((_4157 < 0.0) ? 0 : int(uint(_4157))));
            float _4184 = fma(_2087, fma(_971, float(_948 == uintBitsToFloat(_3870)), fma(_879, float(uintBitsToFloat(_126) == uintBitsToFloat(_3870)), _4088)), fma(_2092, fma(_972, float(_949 == uintBitsToFloat(_3870)), fma(_880, float(uintBitsToFloat(_124) == uintBitsToFloat(_3870)), _4075)), fma(_2082, fma(_969, float(_946 == uintBitsToFloat(_3870)), fma(_877, float(uintBitsToFloat(_121) == uintBitsToFloat(_3870)), _4067)), _4127)));
            int _4193 = (_4170 & (127 | floatBitsToInt(_4184))) | ((~_4170) & ((-128) & floatBitsToInt(_4184)));
            uint _4195 = min(uint(_4193), _171);
            _174 = max(uint(_4193), _171);
            _175 = max(_4195, _172);
            _176 = max(min(_4195, _172), _173);
        }
        float _4216 = float(bitfieldExtract(_174, int(0u), int(7u))) * 0.0039215688593685626983642578125;
        float _4219 = float(bitfieldExtract(_175, int(0u), int(7u))) * 0.0039215688593685626983642578125;
        float _4222 = float(bitfieldExtract(_176, int(0u), int(7u))) * 0.0039215688593685626983642578125;
        _113 = false;
        _114 = _4219;
        _115 = _4222;
        _116 = _4216;
        _117 = uintBitsToFloat(_176);
        _118 = uintBitsToFloat(_174);
        _119 = uintBitsToFloat(_175);
    }
    int _178;
    int _179;
    uint _180;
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
    float _197;
    float _198;
    float _199;
    float _200;
    float _201;
    float _202;
    float _203;
    if (_113)
    {
        float _4239 = _1545 * _1545;
        float _4243 = _1532 * _1532;
        _178 = 160;
        _179 = 160;
        _180 = 160u;
        _181 = 0.0;
        _182 = 0.0;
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
        _197 = 0.0;
        _198 = 0.0;
        _199 = _4243;
        _200 = _4239;
        _201 = 0.0;
        _202 = 0.0;
        _203 = 0.0;
    }
    else
    {
        float _4248 = _1532 * _1532;
        float _4252 = _1545 * _1545;
        float _4256 = _1549 * _1549;
        int _4269 = (1 & (3 | floatBitsToInt(_4248))) | ((-2) & ((-4) & floatBitsToInt(_4248)));
        int _4278 = (2 & (3 | floatBitsToInt(_4252))) | ((-3) & ((-4) & floatBitsToInt(_4252)));
        int _4286 = (-4) & floatBitsToInt(_4256);
        uint _4292 = min(uint(_4269), uint(_4278));
        uint _4295 = max(uint(_4269), uint(_4278));
        float _4297 = trunc(fma(_114, 255.0, 0.5));
        uint _4312 = max(uint(_4286), _4292);
        uint _4314 = min(uint(_4286), _4292);
        uint _4315 = max(_4295, _4312);
        uint _4316 = min(_4295, _4312);
        float _4318 = trunc(fma(_115, 255.0, 0.5));
        uint _4332 = bitfieldExtract(_4314, int(0u), int(2u));
        float _4335 = uintBitsToFloat(_4315) * _117;
        float _4339 = uintBitsToFloat(_4314) * _118;
        float _4343 = uintBitsToFloat(_4315) * _119;
        uint _4345 = bitfieldExtract(_4315, int(0u), int(2u));
        float _4348 = uintBitsToFloat(_4315) * _118;
        float _4352 = uintBitsToFloat(_4316) * _118;
        float _4355 = trunc(fma(_116, 255.0, 0.5));
        int _4368 = isnan(_4355) ? 0 : ((_4355 >= 4294967296.0) ? (-1) : ((_4355 < 0.0) ? 0 : int(uint(_4355))));
        uint _4369 = bitfieldExtract(_4316, int(0u), int(2u));
        int _4370 = (isnan(_4297) ? 0 : ((_4297 >= 4294967296.0) ? (-1) : ((_4297 < 0.0) ? 0 : int(uint(_4297))))) << 2;
        int _4380 = (int(_4345) & (3 | floatBitsToInt(_4343))) | ((~int(_4345)) & ((-4) & floatBitsToInt(_4343)));
        int _4390 = (int(_4332) & (3 | floatBitsToInt(_4339))) | ((~int(_4332)) & ((-4) & floatBitsToInt(_4339)));
        int _4391 = (isnan(_4318) ? 0 : ((_4318 >= 4294967296.0) ? (-1) : ((_4318 < 0.0) ? 0 : int(uint(_4318))))) << 2;
        int _4401 = (int(_4369) & (3 | floatBitsToInt(_4352))) | ((~int(_4369)) & ((-4) & floatBitsToInt(_4352)));
        int _4411 = (int(_4345) & (3 | floatBitsToInt(_4335))) | ((~int(_4345)) & ((-4) & floatBitsToInt(_4335)));
        int _4421 = (_4370 & (1020 | _4380)) | ((~_4370) & ((-1021) & _4380));
        int _4422 = _4368 << 2;
        int _4423 = _4368 << 2;
        int _4429 = (_4391 & (1020 | _4411)) | ((~_4391) & ((-1021) & _4411));
        int _4435 = (_4422 & (1020 | _4390)) | ((~_4422) & ((-1021) & _4390));
        int _4441 = (_4423 & (1020 | _4401)) | ((~_4423) & ((-1021) & _4401));
        int _4451 = (int(_4345) & (3 | floatBitsToInt(_4348))) | ((~int(_4345)) & ((-4) & floatBitsToInt(_4348)));
        int _4452 = _4368 << 2;
        uint _4465 = max(min(uint(_4421), uint(_4429)), max(uint(_4441), uint(_4435)));
        uint _4466 = max(max(uint(_4421), uint(_4429)), min(uint(_4441), uint(_4435)));
        int _4472 = (_4452 & (1020 | _4451)) | ((~_4452) & ((-1021) & _4451));
        uint _4473 = max(_4465, _4466);
        uint _4474 = min(_4465, _4466);
        float _4479 = (-_1218) + 1.0;
        uint _4482 = bitfieldExtract(uint(_4472), int(0u), int(2u));
        uint _4483 = bitfieldExtract(_4474, int(0u), int(2u));
        float _4486 = uintBitsToFloat(_4474) * _4479;
        float _4491 = uintBitsToFloat(uint(_4472)) + uintBitsToFloat(_4473);
        int _4496 = bitfieldExtract(int(_4482), int(0u), int(1u));
        float _4500 = _4486 + _4491;
        uint _4502 = bitfieldExtract(_4473, int(0u), int(2u));
        int _4513 = bitfieldExtract(int(_4482) >> 1, int(0u), int(1u));
        float _4516 = 1.0 / spvNMax(_4500, 0.00200000009499490261077880859375);
        int _4519 = bitfieldExtract(int(_4502), int(0u), int(1u));
        int _4522 = bitfieldExtract(int(_4483), int(0u), int(1u));
        int _4525 = bitfieldExtract(int(_4502) >> 1, int(0u), int(1u));
        int _4528 = bitfieldExtract(int(_4483) >> 1, int(0u), int(1u));
        float _4577 = uintBitsToFloat(uint(_4472)) * _4516;
        float _4592 = _4486 * _4516;
        float _4607 = uintBitsToFloat(_4473) * _4516;
        _178 = (int(bitfieldExtract(uint(_4472) >> 2u, int(0u), int(8u))) << 4) + 160;
        _179 = (int(bitfieldExtract(_4473 >> 2u, int(0u), int(8u))) << 4) + 160;
        _180 = uint((int(bitfieldExtract(_4474 >> 2u, int(0u), int(8u))) << 4) + 160);
        _181 = intBitsToFloat((floatBitsToInt(_1128) & ((~_4496) | floatBitsToInt(_1163))) | ((~floatBitsToInt(_1128)) & (_4496 & floatBitsToInt(_1163))));
        _182 = intBitsToFloat((floatBitsToInt(_627) & ((~_4496) | floatBitsToInt(_631))) | ((~floatBitsToInt(_627)) & (_4496 & floatBitsToInt(_631))));
        _183 = intBitsToFloat((floatBitsToInt(_1183) & ((~_4496) | floatBitsToInt(_1110))) | ((~floatBitsToInt(_1183)) & (_4496 & floatBitsToInt(_1110))));
        _184 = intBitsToFloat((floatBitsToInt(_1193) & ((~_4513) | floatBitsToInt(_631))) | ((~floatBitsToInt(_1193)) & (_4513 & floatBitsToInt(_631))));
        _185 = intBitsToFloat((floatBitsToInt(_1263) & ((~_4513) | floatBitsToInt(_1163))) | ((~floatBitsToInt(_1263)) & (_4513 & floatBitsToInt(_1163))));
        _186 = intBitsToFloat((floatBitsToInt(_1250) & ((~_4513) | floatBitsToInt(_1110))) | ((~floatBitsToInt(_1250)) & (_4513 & floatBitsToInt(_1110))));
        _187 = intBitsToFloat((floatBitsToInt(_1128) & ((~_4519) | floatBitsToInt(_1163))) | ((~floatBitsToInt(_1128)) & (_4519 & floatBitsToInt(_1163))));
        _188 = intBitsToFloat((floatBitsToInt(_627) & ((~_4519) | floatBitsToInt(_631))) | ((~floatBitsToInt(_627)) & (_4519 & floatBitsToInt(_631))));
        _189 = intBitsToFloat((floatBitsToInt(_1183) & ((~_4519) | floatBitsToInt(_1110))) | ((~floatBitsToInt(_1183)) & (_4519 & floatBitsToInt(_1110))));
        _190 = intBitsToFloat((floatBitsToInt(_1263) & ((~_4525) | floatBitsToInt(_1163))) | ((~floatBitsToInt(_1263)) & (_4525 & floatBitsToInt(_1163))));
        _191 = intBitsToFloat((floatBitsToInt(_1193) & ((~_4525) | floatBitsToInt(_631))) | ((~floatBitsToInt(_1193)) & (_4525 & floatBitsToInt(_631))));
        _192 = intBitsToFloat((floatBitsToInt(_1250) & ((~_4525) | floatBitsToInt(_1110))) | ((~floatBitsToInt(_1250)) & (_4525 & floatBitsToInt(_1110))));
        _193 = intBitsToFloat((floatBitsToInt(_627) & ((~_4522) | floatBitsToInt(_631))) | ((~floatBitsToInt(_627)) & (_4522 & floatBitsToInt(_631))));
        _194 = intBitsToFloat((floatBitsToInt(_1128) & ((~_4522) | floatBitsToInt(_1163))) | ((~floatBitsToInt(_1128)) & (_4522 & floatBitsToInt(_1163))));
        _195 = intBitsToFloat((floatBitsToInt(_1183) & ((~_4522) | floatBitsToInt(_1110))) | ((~floatBitsToInt(_1183)) & (_4522 & floatBitsToInt(_1110))));
        _196 = intBitsToFloat((floatBitsToInt(_1263) & ((~_4528) | floatBitsToInt(_1163))) | ((~floatBitsToInt(_1263)) & (_4528 & floatBitsToInt(_1163))));
        _197 = intBitsToFloat((floatBitsToInt(_1193) & ((~_4528) | floatBitsToInt(_631))) | ((~floatBitsToInt(_1193)) & (_4528 & floatBitsToInt(_631))));
        _198 = intBitsToFloat((floatBitsToInt(_1250) & ((~_4528) | floatBitsToInt(_1110))) | ((~floatBitsToInt(_1250)) & (_4528 & floatBitsToInt(_1110))));
        _199 = _4248;
        _200 = _4252;
        _201 = _4592;
        _202 = _4577;
        _203 = _4607;
    }
    uint _4805 = uint(_178 + 8) >> 2u;
    uint _4809 = _26(_42._m6[14u])._m0[_4805 >> 2u][_4805 & 3u];
    float _4819 = _84.y * gl_FragCoord.w;
    float _4829 = _85.x * gl_FragCoord.w;
    float _4832 = 1.0 / _1837;
    float _4842 = _84.x * gl_FragCoord.w;
    float _4852 = _85.y * gl_FragCoord.w;
    _29 _4856 = _32(_42._m6[11u])._m0[4u];
    uint _4863 = uint(_178) >> 2u;
    uint _4867 = _26(_42._m6[14u])._m0[_4863 >> 2u][_4863 & 3u];
    uint _4871 = uint(int(_4863) + 1);
    uint _4875 = _26(_42._m6[14u])._m0[_4871 >> 2u][_4871 & 3u];
    _29 _4879 = _32(_42._m6[11u])._m0[4u];
    float _4886 = 1.0 / _1810;
    uint _4890 = uint(_179 + 8) >> 2u;
    uint _4894 = _26(_42._m6[14u])._m0[_4890 >> 2u][_4890 & 3u];
    float _4898 = _1747 * _4832;
    float _4902 = _1767 * _4832;
    float _4905 = roundEven(float(int(_4856._m0[1].z)));
    uint _4924 = uint(_179) >> 2u;
    uint _4928 = _26(_42._m6[14u])._m0[_4924 >> 2u][_4924 & 3u];
    uint _4932 = uint(int(_4924) + 1);
    uint _4936 = _26(_42._m6[14u])._m0[_4932 >> 2u][_4932 & 3u];
    float _4940 = _1789 * _4886;
    float _4944 = _1718 * _4886;
    float _4947 = roundEven(float(int(_4879._m0[1].w)));
    uint _4962 = _180 >> 2u;
    uint _4966 = _26(_42._m6[14u])._m0[_4962 >> 2u][_4962 & 3u];
    uint _4970 = uint(int(_4962) + 1);
    uint _4974 = _26(_42._m6[14u])._m0[_4970 >> 2u][_4970 & 3u];
    float _4978 = _1150 * _4819;
    float _4982 = _1150 * _4829;
    float _4986 = _1150 * _4842;
    float _4990 = _1150 * _4852;
    uint _4995 = uint(int(_180) + 8) >> 2u;
    uint _4999 = _26(_42._m6[14u])._m0[_4995 >> 2u][_4995 & 3u];
    float _5002 = roundEven(uintBitsToFloat(_4809));
    int _5015 = isnan(_5002) ? 0 : ((_5002 >= 65536.0) ? 65535 : ((_5002 < 0.0) ? 0 : int(uint(_5002))));
    float _5018 = _181 * uintBitsToFloat(_4867);
    float _5022 = _182 * uintBitsToFloat(_4867);
    float _5026 = _183 * uintBitsToFloat(_4867);
    float _5030 = _184 * uintBitsToFloat(_4875);
    float _5034 = _185 * uintBitsToFloat(_4875);
    float _5038 = _186 * uintBitsToFloat(_4875);
    float _5041 = roundEven(uintBitsToFloat(_4894));
    int _5054 = isnan(_5041) ? 0 : ((_5041 >= 65536.0) ? 65535 : ((_5041 < 0.0) ? 0 : int(uint(_5041))));
    float _5057 = _187 * uintBitsToFloat(_4928);
    float _5061 = _188 * uintBitsToFloat(_4928);
    float _5065 = _189 * uintBitsToFloat(_4928);
    float _5069 = _190 * uintBitsToFloat(_4936);
    float _5073 = _191 * uintBitsToFloat(_4936);
    float _5077 = _192 * uintBitsToFloat(_4936);
    float _5081 = _193 * uintBitsToFloat(_4966);
    float _5085 = _194 * uintBitsToFloat(_4966);
    float _5089 = _195 * uintBitsToFloat(_4966);
    float _5093 = _196 * uintBitsToFloat(_4974);
    _29 _5096 = _32(_42._m6[15u])._m0[1u];
    _29 _5100 = _32(_42._m6[15u])._m0[1u];
    uint _5112 = _434 >> 20u;
    uint _5113 = uint(int(_434) & 1048575);
    vec4 _5135 = textureGrad(nonuniformEXT(sampler2DArray(_65[(_5113 <= 1048575u) ? _5113 : 1048575u], _60[(_5112 <= 4095u) ? _5112 : 4095u])), vec3(_5022, _5030, float(_5015 & 65535)), vec2(_5018, _5034), vec2(_5026, _5038));
    float _5136 = _5135.x;
    float _5137 = _5135.y;
    float _5138 = _5135.z;
    float _5142 = _197 * uintBitsToFloat(_4974);
    float _5146 = _198 * uintBitsToFloat(_4974);
    _29 _5149 = _32(_42._m6[15u])._m0[2u];
    _29 _5154 = _32(_42._m6[15u])._m0[2u];
    float _5160 = fma(fma(_631, uintBitsToFloat(_5096._m0[1].x), uintBitsToFloat(_5100._m0[1].w)), uintBitsToFloat(_5149._m0[3].x), uintBitsToFloat(_5154._m0[3].w));
    float _5163 = roundEven(uintBitsToFloat(_4999));
    int _5176 = isnan(_5163) ? 0 : ((_5163 >= 65536.0) ? 65535 : ((_5163 < 0.0) ? 0 : int(uint(_5163))));
    uint _5180 = _434 >> 20u;
    uint _5181 = uint(int(_434) & 1048575);
    vec4 _5203 = textureGrad(nonuniformEXT(sampler2DArray(_65[(_5181 <= 1048575u) ? _5181 : 1048575u], _60[(_5180 <= 4095u) ? _5180 : 4095u])), vec3(_5061, _5073, float(_5054 & 65535)), vec2(_5057, _5069), vec2(_5065, _5077));
    _29 _5209 = _32(_42._m6[15u])._m0[1u];
    _29 _5213 = _32(_42._m6[15u])._m0[1u];
    _29 _5222 = _32(_42._m6[15u])._m0[2u];
    _29 _5226 = _32(_42._m6[15u])._m0[2u];
    float _5232 = fma(fma(_627, uintBitsToFloat(_5209._m0[1].x), uintBitsToFloat(_5213._m0[1].z)), uintBitsToFloat(_5222._m0[3].x), uintBitsToFloat(_5226._m0[3].z));
    uint _5237 = _434 >> 20u;
    uint _5238 = uint(int(_434) & 1048575);
    vec4 _5260 = textureGrad(nonuniformEXT(sampler2DArray(_65[(_5238 <= 1048575u) ? _5238 : 1048575u], _60[(_5237 <= 4095u) ? _5237 : 4095u])), vec3(_5081, _5142, float(_5176 & 65535)), vec2(_5085, _5093), vec2(_5089, _5146));
    uint _5268 = _437 >> 20u;
    uint _5269 = uint(int(_437) & 1048575);
    vec3 _5292 = textureGrad(nonuniformEXT(sampler2DArray(_65[(_5269 <= 1048575u) ? _5269 : 1048575u], _60[(_5268 <= 4095u) ? _5268 : 4095u])), vec3(_5022, _5030, float(_5015 & 65535)), vec2(_5018, _5034), vec2(_5026, _5038)).xyz;
    float _5293 = _5292.x;
    float _5294 = _5292.y;
    float _5295 = _5292.z;
    uint _5299 = _437 >> 20u;
    uint _5300 = uint(int(_437) & 1048575);
    vec3 _5323 = textureGrad(nonuniformEXT(sampler2DArray(_65[(_5300 <= 1048575u) ? _5300 : 1048575u], _60[(_5299 <= 4095u) ? _5299 : 4095u])), vec3(_5061, _5073, float(_5054 & 65535)), vec2(_5057, _5069), vec2(_5065, _5077)).xyz;
    uint _5330 = _437 >> 20u;
    uint _5331 = uint(int(_437) & 1048575);
    vec3 _5354 = textureGrad(nonuniformEXT(sampler2DArray(_65[(_5331 <= 1048575u) ? _5331 : 1048575u], _60[(_5330 <= 4095u) ? _5330 : 4095u])), vec3(_5081, _5142, float(_5176 & 65535)), vec2(_5085, _5093), vec2(_5089, _5146)).xyz;
    uint _5360 = _440 >> 20u;
    uint _5361 = uint(int(_440) & 1048575);
    float _5376 = float(int(floatBitsToUint(isnan(_4905) ? 0.0 : intBitsToFloat((_4905 >= 65536.0) ? 65535 : ((_4905 < 0.0) ? 0 : int(uint(_4905)))))));
    float _5378 = isnan(_4986) ? 0.0 : _4986;
    float _5380 = isnan(_4978) ? 0.0 : _4978;
    vec2 _5383 = vec2(_5378, _5380);
    vec2 _5384 = dFdxCoarse(_5383);
    vec2 _5385 = dFdyCoarse(_5383);
    vec2 _5388 = texture(nonuniformEXT(sampler2DArray(_65[(_5361 <= 1048575u) ? _5361 : 1048575u], _60[(_5360 <= 4095u) ? _5360 : 4095u])), vec3(_5378, _5380, isnan(_5376) ? 0.0 : _5376)).xy;
    uint _5393 = _440 >> 20u;
    uint _5394 = uint(int(_440) & 1048575);
    float _5409 = float(int(floatBitsToUint(isnan(_4947) ? 0.0 : intBitsToFloat((_4947 >= 65536.0) ? 65535 : ((_4947 < 0.0) ? 0 : int(uint(_4947)))))));
    float _5411 = isnan(_4982) ? 0.0 : _4982;
    float _5413 = isnan(_4990) ? 0.0 : _4990;
    vec2 _5416 = vec2(_5411, _5413);
    vec2 _5417 = dFdxCoarse(_5416);
    vec2 _5418 = dFdyCoarse(_5416);
    vec2 _5421 = texture(nonuniformEXT(sampler2DArray(_65[(_5394 <= 1048575u) ? _5394 : 1048575u], _60[(_5393 <= 4095u) ? _5393 : 4095u])), vec3(_5411, _5413, isnan(_5409) ? 0.0 : _5409)).xy;
    uint _5426 = _452 >> 20u;
    uint _5427 = uint(int(_452) & 1048575);
    float _5441 = isnan(_5232) ? 0.0 : _5232;
    float _5443 = isnan(_5160) ? 0.0 : _5160;
    vec2 _5444 = vec2(_5441, _5443);
    vec2 _5445 = dFdxCoarse(_5444);
    vec2 _5446 = dFdyCoarse(_5444);
    vec3 _5449 = texture(nonuniformEXT(sampler2D(_55[(_5427 <= 1048575u) ? _5427 : 1048575u], _60[(_5426 <= 4095u) ? _5426 : 4095u])), vec2(_5441, _5443)).xyz;
    uint _5455 = _467 >> 20u;
    uint _5456 = uint(int(_467) & 1048575);
    vec4 _5476 = textureGrad(nonuniformEXT(sampler2D(_55[(_5456 <= 1048575u) ? _5456 : 1048575u], _60[(_5455 <= 4095u) ? _5455 : 4095u])), vec2(_578, _605), vec2(_581, _608), vec2(_584, _611));
    uint _5484 = _483 >> 20u;
    uint _5485 = uint(int(_483) & 1048575);
    vec4 _5505 = textureGrad(nonuniformEXT(sampler2D(_55[(_5485 <= 1048575u) ? _5485 : 1048575u], _60[(_5484 <= 4095u) ? _5484 : 4095u])), vec2(_578, _605), vec2(_587, _614), vec2(_590, _617));
    float _5508 = _5505.z;
    float _5509 = _5505.w;
    uint _5512 = _475 >> 20u;
    uint _5513 = uint(int(_475) & 1048575);
    float _5527 = isnan(_4898) ? 0.0 : _4898;
    float _5529 = isnan(_4902) ? 0.0 : _4902;
    vec2 _5530 = vec2(_5527, _5529);
    vec2 _5531 = dFdxCoarse(_5530);
    vec2 _5532 = dFdyCoarse(_5530);
    uint _5539 = _471 >> 20u;
    uint _5540 = uint(int(_471) & 1048575);
    float _5554 = isnan(_4940) ? 0.0 : _4940;
    float _5556 = isnan(_4944) ? 0.0 : _4944;
    vec2 _5557 = vec2(_5554, _5556);
    vec2 _5558 = dFdxCoarse(_5557);
    vec2 _5559 = dFdyCoarse(_5557);
    bool _5565 = _1759 > 0.0;
    float _5568 = _199 + _200;
    bool _5574 = (_778 != 0.0) || isnan(_778);
    float _5584 = inversesqrt(_5568);
    _29 _5589 = _32(_42._m6[10u])._m0[37u];
    _29 _5604 = _32(_42._m6[10u])._m0[37u];
    _29 _5610 = _32(_42._m6[10u])._m0[0u];
    float _5615 = _1545 * uintBitsToFloat(_5610._m0[0].y);
    _29 _5618 = _32(_42._m6[10u])._m0[0u];
    float _5623 = _1545 * uintBitsToFloat(_5618._m0[1].y);
    float _5632 = float((_201 >= 0.064999997615814208984375) || isnan(_201));
    _29 _5634 = _32(_42._m6[10u])._m0[0u];
    _29 _5643 = _32(_42._m6[10u])._m0[0u];
    _29 _5652 = _32(_42._m6[10u])._m0[0u];
    float _5657 = _1545 * uintBitsToFloat(_5652._m0[2].y);
    int _204 = floatBitsToInt(_5065);
    if (_5565)
    {
        _204 = _1388 << 5;
    }
    _29 _5666 = _32(_42._m6[10u])._m0[0u];
    float _5672 = fma(_1549, uintBitsToFloat(_5666._m0[0].z), fma(_1532, uintBitsToFloat(_5634._m0[0].x), _5615));
    _29 _5681 = _32(_42._m6[10u])._m0[0u];
    _29 _5690 = _32(_42._m6[10u])._m0[0u];
    float _5696 = fma(_1549, uintBitsToFloat(_5690._m0[1].z), fma(_1532, uintBitsToFloat(_5643._m0[1].x), _5623));
    float _205 = _5657;
    if (_5565)
    {
        uint _5704 = uint(_204 + 736) >> 2u;
        uint _5708 = _26(_42._m6[12u])._m0[_5704 >> 2u][_5704 & 3u];
        _205 = uintBitsToFloat(_5708);
    }
    float _206 = _5085;
    if (_5565)
    {
        _29 _5715 = _32(_42._m6[12u])._m0[5u];
        float _5722 = 1.0 / (-uintBitsToFloat(_5715._m0[3].y));
        _206 = _5722;
    }
    _29 _5726 = _32(_42._m6[10u])._m0[0u];
    float _5732 = fma(_1549, uintBitsToFloat(_5726._m0[2].z), fma(_1532, uintBitsToFloat(_5681._m0[2].x), _5657));
    _29 _5735 = _32(_42._m6[10u])._m0[37u];
    float _5743 = _1532 * _5584;
    float _5747 = _1545 * _5584;
    float _207 = _5061;
    if (_5565)
    {
        uint _5755 = uint(_204 + 728) >> 2u;
        uint _5759 = _26(_42._m6[12u])._m0[_5755 >> 2u][_5755 & 3u];
        _207 = uintBitsToFloat(_5759);
    }
    float _5770 = _86.x * gl_FragCoord.w;
    float _5774 = _1150 * _5770;
    float _5779 = _5135.w * 1.7999999523162841796875;
    float _5784 = fma(_5779, float((_202 >= 0.064999997615814208984375) || isnan(_202)), _202);
    float _5793 = _5203.w * 1.7999999523162841796875;
    float _5798 = fma(_5793, float((_203 >= 0.064999997615814208984375) || isnan(_203)), _203);
    float _5803 = _5784 + 0.300000011920928955078125;
    float _5806 = _5798 + 0.300000011920928955078125;
    float _5810 = spvNMax(_5784, _5798);
    float _5817 = _5260.w * 1.7999999523162841796875;
    float _5828 = (-_5293) + _5323.x;
    float _5835 = (-_5798) + spvNMin(_5810, _5806);
    float _5840 = fma(_5817, _5632, _201);
    float _5847 = (-_5784) + spvNMin(_5803, _5810);
    float _5854 = (-_5784) + _5798;
    float _5862 = _5840 + 0.300000011920928955078125;
    float _208 = _5632;
    if (_5565)
    {
        float _5868 = _1759 * _206;
        _208 = _5868;
    }
    float _5873 = _578 * float(int(_5735._m0[1].y));
    float _5879 = fma(_5847, 1.66666662693023681640625, fma(_5835, -1.66666662693023681640625, 0.5));
    float _209 = _208;
    if (_5565)
    {
        float _5889 = _208 * _205;
        _209 = _5889;
    }
    float _5895 = fma(_5879, _5854, _5784);
    float _5904 = fma(_5879, _5828, _5293);
    float _210 = _5784;
    float _211 = _5862;
    if (_5565)
    {
        uint _5912 = uint(_204 + 720) >> 2u;
        uint _5916 = _26(_42._m6[12u])._m0[_5912 >> 2u][_5912 & 3u];
        uint _5920 = uint(int(_5912) + 1);
        uint _5924 = _26(_42._m6[12u])._m0[_5920 >> 2u][_5920 & 3u];
        _210 = uintBitsToFloat(_5916);
        _211 = uintBitsToFloat(_5924);
    }
    float _5929 = _5895 + 0.300000011920928955078125;
    float _5940 = (-_5840) + spvNMin(_5862, spvNMax(_5784, _5840));
    float _5947 = (-_5294) + _5323.y;
    float _5950 = trunc(_5873);
    float _5974 = fma(_5879, _5947, _5294);
    _29 _5977 = _32(_42._m6[10u])._m0[37u];
    float _5991 = _87.x * gl_FragCoord.w;
    float _5998 = (-_5895) + spvNMin(_5929, spvNMax(_5895, _5840));
    float _6005 = _5354.y + (-_5974);
    _29 _6008 = _32(_42._m6[10u])._m0[0u];
    float _6016 = _5743 * (-uintBitsToFloat(_6008._m0[0].y));
    _29 _6019 = _32(_42._m6[10u])._m0[0u];
    float _6027 = _5743 * (-uintBitsToFloat(_6019._m0[1].y));
    float _6031 = fma(_5998, 1.66666662693023681640625, fma(_5940, -1.66666662693023681640625, 0.5));
    float _6035 = _605 * float(int(_5977._m0[0].x));
    _29 _6038 = _32(_42._m6[10u])._m0[0u];
    float _6046 = _5743 * (-uintBitsToFloat(_6038._m0[2].y));
    float _6053 = _5354.x + (-_5904);
    float _6058 = fma(_6031, _6005, _5974);
    float _6061 = trunc(_6035);
    _29 _6076 = _32(_42._m6[10u])._m0[0u];
    float _6082 = fma(_5747, uintBitsToFloat(_6076._m0[0].x), _6016);
    _29 _6085 = _32(_42._m6[10u])._m0[0u];
    float _6091 = fma(_5747, uintBitsToFloat(_6085._m0[2].x), _6046);
    float _6096 = fma(_6031, _6053, _5904);
    float _212 = _207;
    if (_5565)
    {
        float _6105 = _209 * (-_207);
        _212 = _6105;
    }
    _29 _6109 = _32(_42._m6[10u])._m0[0u];
    float _6115 = fma(_5747, uintBitsToFloat(_6109._m0[1].x), _6027);
    float _6128 = _88.y * gl_FragCoord.w;
    float _6138 = _88.z * gl_FragCoord.w;
    _29 _6142 = _32(_42._m6[10u])._m0[37u];
    float _6147 = _1363 * uintBitsToFloat(_6142._m0[3].x);
    float _6161 = _89.w * gl_FragCoord.w;
    _29 _6165 = _32(_42._m6[10u])._m0[37u];
    float _6178 = fma(_6058, 2.007874011993408203125, -1.007874011993408203125);
    float _6181 = fma(_6096, 2.007874011993408203125, -1.007874011993408203125);
    float _6191 = _6178 * _6178;
    float _6216 = (-fma(_6181, _6181, _6191)) + 1.0;
    float _213 = _5081;
    if (_5565)
    {
        float _6228 = _209 * (-_210);
        _213 = _6228;
    }
    float _214 = intBitsToFloat(_5054);
    if (_5565)
    {
        float _6239 = _209 * (-_211);
        _214 = _6239;
    }
    float _6244 = _1150 * _5991;
    float _6248 = _5672 * _6091;
    float _6251 = sqrt(spvNClamp(_6216, 0.0, 1.0));
    float _6255 = _5732 * _6115;
    float _6259 = _6244 * _6178;
    float _6267 = fma(_5732, _6082, -_6248);
    float _6271 = _5696 * _6082;
    float _6279 = fma(_5696, _6091, -_6255);
    _29 _6282 = _32(_42._m6[10u])._m0[37u];
    float _6290 = _6267 * _6259;
    float _6297 = (-_5136) + _5203.x;
    float _6305 = fma(_5672, _6115, -_6271);
    float _6309 = _6279 * _6259;
    float _6319 = fma(_5879, _6297, _5136);
    float _6323 = _6305 * _6259;
    float _6328 = log2(spvNMax(_6147, 1.0)) * 0.693147182464599609375;
    float _6338 = fma(_5696, _6251, fma(_6115, _6181, _6290));
    _29 _6347 = _32(_42._m6[10u])._m0[37u];
    float _6352 = _6328 * uintBitsToFloat(_6347._m0[2].w);
    float _6357 = fma(_5672, _6251, fma(_6082, _6181, _6309));
    float _6361 = _6338 * _6338;
    float _6366 = fma(_5732, _6251, fma(_6091, _6181, _6323));
    float _6373 = (-_5138) + _5203.z;
    float _6383 = _89.y * gl_FragCoord.w;
    float _6391 = trunc(_6352);
    float _6413 = _88.x * gl_FragCoord.w;
    float _6418 = fma(_5879, _6373, _5138);
    float _6433 = _89.x * gl_FragCoord.w;
    float _6440 = _5260.x + (-_6319);
    float _6447 = (-_5137) + _5203.y;
    float _6457 = _89.z * gl_FragCoord.w;
    float _6460 = inversesqrt(fma(_6366, _6366, fma(_6357, _6357, _6361)));
    float _6465 = fma(_6031, _6440, _6319);
    float _6470 = fma(_5879, _6447, _5137);
    float _6480 = _5260.z + (-_6418);
    float _6490 = _5260.y + (-_6470);
    float _6498 = fma(_6031, _6480, _6418);
    float _6511 = _88.w * gl_FragCoord.w;
    float _6516 = fma(_6031, _6490, _6470);
    float _215 = _213;
    if (_5565)
    {
        _215 = exp2(_213);
    }
    float _6530 = _6338 * _6460;
    float _6534 = _6357 * _6460;
    _29 _6538 = _32(_42._m6[10u])._m0[37u];
    float _6546 = _6366 * _6460;
    float _6556 = _86.w * gl_FragCoord.w;
    _29 _6559 = _32(_42._m6[10u])._m0[3u];
    float _6564 = _6530 * uintBitsToFloat(_6559._m0[0].y);
    _29 _6567 = _32(_42._m6[10u])._m0[2u];
    float _6572 = _6530 * uintBitsToFloat(_6567._m0[3].y);
    float _6576 = _1150 * _6383;
    _29 _6586 = _32(_42._m6[10u])._m0[3u];
    float _6596 = _1150 * _6413;
    _29 _6599 = _32(_42._m6[10u])._m0[2u];
    float _6609 = _1150 * _6433;
    _29 _6612 = _32(_42._m6[10u])._m0[3u];
    float _6618 = fma(_6546, uintBitsToFloat(_6612._m0[0].z), fma(_6534, uintBitsToFloat(_6586._m0[0].x), _6564));
    float _6622 = _6596 * _6596;
    float _6632 = _86.y * gl_FragCoord.w;
    _29 _6635 = _32(_42._m6[10u])._m0[2u];
    float _6641 = fma(_6546, uintBitsToFloat(_6635._m0[3].z), fma(_6534, uintBitsToFloat(_6599._m0[3].x), _6572));
    float _6645 = _6618 * _6596;
    float _6649 = _1150 * _6128;
    float _6656 = _1150 * _6138;
    float _6660 = _1150 * _6457;
    float _6664 = _6649 * _6649;
    float _6668 = _6618 * _6649;
    _29 _6686 = _32(_42._m6[10u])._m0[3u];
    float _6691 = _6530 * uintBitsToFloat(_6686._m0[1].y);
    _29 _6711 = _32(_42._m6[10u])._m0[3u];
    float _6721 = _1150 * _6161;
    float _6731 = _1150 * _6556;
    _29 _6734 = _32(_42._m6[10u])._m0[3u];
    float _6740 = fma(_6546, uintBitsToFloat(_6734._m0[1].z), fma(_6534, uintBitsToFloat(_6711._m0[1].x), _6691));
    float _6750 = _86.z * gl_FragCoord.w;
    float _6758 = _6721 * 0.2820949852466583251953125;
    float _6767 = _6656 * _6656;
    float _6777 = _90.y * gl_FragCoord.w;
    float _6781 = spvNMin(spvNMax(fma(_5388.y, 0.540000021457672119140625, -0.2700000107288360595703125), -1.0), 1.0) + spvNMin(spvNMax(fma(_5421.y, 0.800000011920928955078125, -0.4000000059604644775390625), -1.0), 1.0);
    float _6794 = _90.z * gl_FragCoord.w;
    float _6798 = _1150 * _6632;
    float _6813 = _90.x * gl_FragCoord.w;
    float _6829 = 1.0 / spvNMax(_6758, 9.9999997473787516355514526367188e-06);
    float _6836 = _6618 * _6656;
    float _6843 = _1150 * _6511;
    float _6853 = _6731 * 0.16547681391239166259765625;
    float _6859 = _6731 * 0.2820949852466583251953125;
    float _6868 = _6843 * 0.2820949852466583251953125;
    float _6878 = _1150 * _6750;
    float _6898 = spvNMin(spvNMax(fma(_5388.x, 0.540000021457672119140625, -0.2700000107288360595703125), -1.0), 1.0) + spvNMin(spvNMax(fma(_5421.x, 0.800000011920928955078125, -0.4000000059604644775390625), -1.0), 1.0);
    float _6902 = _1150 * _6777;
    _29 _6909 = _32(_42._m6[10u])._m0[37u];
    _29 _6916 = _32(_42._m6[10u])._m0[37u];
    float _6926 = _1150 * _6813;
    float _6930 = _6902 * _6902;
    float _6934 = spvNMin(spvNMax(_6781, -1.0), 1.0) + spvNMin(spvNMax(fma(_6058, 2.599999904632568359375, -1.2999999523162841796875), -1.0), 1.0);
    float _6938 = _1150 * _6794;
    float _6961 = 1.0 / spvNMax(_6859, 9.9999997473787516355514526367188e-06);
    int _6974 = ((((min(max(0, (isnan(_6391) ? 0 : ((_6391 >= 2147483648.0) ? 2147483647 : ((_6391 < (-2147483648.0)) ? int(0x80000000) : int(_6391))))), (int(_6165._m0[1].z) + (-1))) * int(_6538._m0[0].y)) + ((min(max(0, (isnan(_6061) ? 0 : ((_6061 >= 2147483648.0) ? 2147483647 : ((_6061 < (-2147483648.0)) ? int(0x80000000) : int(_6061))))), (int(_5604._m0[0].x) + (-1))) * int(_6282._m0[1].y)) + min(max(0, (isnan(_5950) ? 0 : ((_5950 >= 2147483648.0) ? 2147483647 : ((_5950 < (-2147483648.0)) ? int(0x80000000) : int(_5950))))), (int(_5589._m0[1].y) + (-1))))) * int(_6909._m0[0].w)) + int(_6916._m0[0].z)) << 2;
    float _6977 = spvNMin(spvNMax(_6898, -1.0), 1.0) + spvNMin(spvNMax(fma(_6096, 2.599999904632568359375, -1.2999999523162841796875), -1.0), 1.0);
    float _6980 = spvNMax(sqrt(fma(_5774, _5774, fma(_6609, _6609, _6622))), 9.9999997473787516355514526367188e-06);
    float _216 = _214;
    if (_5565)
    {
        _216 = exp2(_214);
    }
    _29 _6993 = _32(_42._m6[8u])._m0[20u];
    int _6997 = _6974 + int(_6993._m0[1].x);
    _29 _7006 = _32(_42._m6[8u])._m0[20u];
    uint _7011 = uint(_6997);
    uint _7024 = _35(_42._m0)._m0[108u].x;
    uint _7030 = _35(_42._m0)._m0[108u].y;
    uint64_t _7041 = _10(((uint64_t(_7030) << 32u) | uint64_t(_7024)) + (uint64_t(((uint(int(_7006._m0[1].y) + (int((uint(_6997) < uint(_6974)) ? 4294967295u : 0u) & 1)) << 2u) | (_7011 >> 30u)) & 1023u) * 16ul))._m0;
    uint _7047 = uintPointer(_7041 + uint64_t(_7011 & 1073741823u)).value;
    float _7050 = spvNMax(sqrt(fma(_6798, _6798, fma(_6576, _6576, _6664))), 9.9999997473787516355514526367188e-06);
    int _7052 = _6974 + 4;
    float _7057 = 1.0 / _6980;
    float _7072 = (-_5295) + _5323.z;
    _29 _7079 = _32(_42._m6[11u])._m0[12u];
    float _7084 = _5476.w * uintBitsToFloat(_7079._m0[2].z);
    float _7087 = 1.0 / _7050;
    float _7094 = fma(spvNMin(spvNMax(_6934, -1.0), 1.0), 1.0039370059967041015625, -0.0039370059967041015625);
    float _7097 = fma(spvNMin(spvNMax(_6977, -1.0), 1.0), 1.0039370059967041015625, -0.0039370059967041015625);
    float _7100 = spvNMax(sqrt(fma(_6878, _6878, fma(_6660, _6660, _6767))), 9.9999997473787516355514526367188e-06);
    float _7109 = _5476.z * 6.283185482025146484375;
    bool _7111 = ((_779 > (-_1363)) && (!_5574)) || ((_778 < (-_1363)) && _5574);
    float _7113 = 1.0 / spvNMax(_6868, 9.9999997473787516355514526367188e-06);
    float _7117 = fma(_6740, _5774, fma(_6641, _6609, _6645)) * _7057;
    _29 _7120 = _32(_42._m6[11u])._m0[2u];
    float _7125 = spvNMin(_5449.y, uintBitsToFloat(_7120._m0[0].w));
    float _7131 = (-_5505.y) + 1.0;
    float _7137 = (-_5505.x) + 1.0;
    float _7140 = _828.y + (-1.0);
    _29 _7143 = _32(_42._m6[8u])._m0[20u];
    int _7147 = _7052 + int(_7143._m0[1].x);
    _29 _7155 = _32(_42._m6[8u])._m0[20u];
    uint _7160 = uint(_7147);
    uint _7170 = _35(_42._m0)._m0[108u].x;
    uint _7175 = _35(_42._m0)._m0[108u].y;
    uint64_t _7185 = _10(((uint64_t(_7175) << 32u) | uint64_t(_7170)) + (uint64_t(((uint(int(_7155._m0[1].y) + (int((uint(_7147) < uint(_7052)) ? 4294967295u : 0u) & 1)) << 2u) | (_7160 >> 30u)) & 1023u) * 16ul))._m0;
    uint _7190 = uintPointer(_7185 + uint64_t(_7160 & 1073741823u)).value;
    float _7191 = uintBitsToFloat(_7190);
    float _7193 = inversesqrt(fma(_6938, _6938, fma(_6926, _6926, _6930)));
    float _7197 = fma(_6740, _6798, fma(_6641, _6576, _6668)) * _7087;
    float _7200 = 1.0 / _7100;
    float _7217 = _6980 * 0.1628679931163787841796875;
    float _7223 = log2(abs(spvNClamp(fma(_7117, 0.5, 0.5), 0.0, 1.0)));
    float _7227 = _7217 * _7113;
    float _217 = _212;
    if (_5565)
    {
        _217 = exp2(_212);
    }
    float _7240 = fma(_6740, _6878, fma(_6641, _6660, _6836)) * _7200;
    float _7248 = _7050 * 0.1628679931163787841796875;
    float _218 = _7117;
    if (!_5565)
    {
        _29 _7254 = _32(_42._m6[12u])._m0[1u];
        _218 = uintBitsToFloat(_7254._m0[1].x);
    }
    float _7267 = _6902 * _7193;
    float _7271 = _7094 * _7094;
    float _7275 = fma(spvNClamp(_7227, 0.0, 1.0), 2.0, 1.0) * _7223;
    float _219 = _218;
    if (_5565)
    {
        _29 _7286 = _32(_42._m6[12u])._m0[1u];
        float _7291 = _215 * uintBitsToFloat(_7286._m0[1].x);
        _219 = _7291;
    }
    float _7296 = _6868 + _7217;
    float _7300 = _7248 * _6961;
    float _220 = _215;
    if (!_5565)
    {
        _29 _7309 = _32(_42._m6[12u])._m0[1u];
        _220 = uintBitsToFloat(_7309._m0[1].y);
    }
    float _7316 = _6859 + _7248;
    float _221 = _7223;
    if (!_5565)
    {
        _29 _7322 = _32(_42._m6[12u])._m0[1u];
        _221 = uintBitsToFloat(_7322._m0[1].z);
    }
    float _222 = _220;
    if (_5565)
    {
        _29 _7330 = _32(_42._m6[12u])._m0[1u];
        float _7335 = _216 * uintBitsToFloat(_7330._m0[1].y);
        _222 = _7335;
    }
    float _223 = _221;
    if (_5565)
    {
        _29 _7341 = _32(_42._m6[12u])._m0[1u];
        float _7346 = _217 * uintBitsToFloat(_7341._m0[1].z);
        _223 = _7346;
    }
    float _7351 = _6926 * _7193;
    float _7355 = _6938 * _7193;
    float _7369 = _7100 * 0.1628679931163787841796875;
    float _7375 = (-fma(_7097, _7097, _7271)) + 1.0;
    float _7381 = 1.0 / _7296;
    float _7387 = 1.0 / _7316;
    float _7391 = _7369 * _6829;
    float _7398 = fma(spvNClamp(_7300, 0.0, 1.0), 2.0, 1.0) * log2(abs(spvNClamp(fma(_7197, 0.5, 0.5), 0.0, 1.0)));
    float _7402 = _6244 * _7094;
    float _7409 = _6868 + (-_7217);
    float _7415 = sqrt(spvNClamp(_7375, 0.0, 1.0));
    float _7419 = _6758 + _7369;
    float _7426 = _6859 + (-_7248);
    float _7430 = _7409 * _7381;
    float _7437 = fma(spvNClamp(_7391, 0.0, 1.0), 2.0, 1.0) * log2(abs(spvNClamp(fma(_7240, 0.5, 0.5), 0.0, 1.0)));
    float _7444 = _7426 * _7387;
    float _7451 = _6267 * _7402;
    float _7455 = _6279 * _7402;
    float _7458 = 1.0 / _7419;
    float _7470 = _6305 * _7402;
    float _7488 = fma(_5879, _7072, _5295);
    float _7495 = _6758 + (-_7369);
    float _7509 = _1793 * fma(_5696, _7415, fma(_6115, _7097, _7451));
    float _7513 = _7495 * _7458;
    float _7519 = _7296 * 2.0;
    float _7523 = _7519 * exp2(_7275);
    float _7536 = _7316 * 2.0;
    float _7540 = _7536 * exp2(_7398);
    float _7547 = _5354.z + (-_7488);
    float _7554 = _6868 + (-_7523);
    float _7557 = _7419 * 2.0;
    float _7561 = _7557 * exp2(_7437);
    float _7566 = fma(_1801, fma(_5732, _7415, fma(_6091, _7097, _7470)), fma(_1797, fma(_5672, _7415, fma(_6082, _7097, _7455)), _7509));
    float _7573 = _6859 + (-_7540);
    float _7578 = fma(_6031, _7547, _7488);
    float _7585 = _6758 + (-_7561);
    float _7590 = fma(spvNClamp(_7444, 0.0, 1.0), _7573, _7540);
    float _7603 = spvNClamp(fma(abs(_7566), 1.63934421539306640625, 0.1803278625011444091796875), 0.0, 1.0);
    float _7606 = _6465 * 2.0;
    float _7611 = fma(spvNClamp(_7513, 0.0, 1.0), _7585, _7561);
    float _7627 = fma(spvNClamp(_7430, 0.0, 1.0), _7554, _7523);
    float _7640 = (-_7606) + 2.0;
    float _7674 = _6516 * 2.0;
    float _7685 = fma(_7603, -0.4316836297512054443359375, 0.698039233684539794921875) * _7606;
    float _7696 = fma(_7603, -0.509636402130126953125, 0.784313738346099853515625) * _7674;
    float _7709 = (-_7674) + 2.0;
    float _7725 = (-_7685) + fma(-fma(_7603, 0.4316836297512054443359375, 0.301960766315460205078125), spvNClamp(_7640, 0.0, 1.0), 1.0);
    float _7728 = _6498 * 2.0;
    float _7753 = (-_7696) + fma(-fma(_7603, 0.509636402130126953125, 0.215686261653900146484375), spvNClamp(_7709, 0.0, 1.0), 1.0);
    float _7759 = (-_7728) + 2.0;
    float _7766 = fma(_7603, -0.315588891506195068359375, 0.3803921639919281005859375) * _7728;
    float _7792 = _7578 + fma(_7603, -0.449999988079071044921875, 0.449999988079071044921875);
    float _7802 = _5449.z * spvNClamp(fma(_1363, -0.16666667163372039794921875, -1.6666667461395263671875), 0.0, 1.0);
    float _7809 = (-_6516) + fma(float((_6516 >= 0.5) || isnan(_6516)), _7753, _7696);
    float _7816 = (-_7766) + fma(-fma(_7603, 0.315588891506195068359375, 0.61960780620574951171875), spvNClamp(_7759, 0.0, 1.0), 1.0);
    float _7822 = (-_7792) + 0.800000011920928955078125;
    float _7831 = fma(_7809, _7802, _6516);
    _29 _7845 = _32(_42._m6[12u])._m0[13u];
    float _7857 = (-_6465) + fma(float((_6465 >= 0.5) || isnan(_6465)), _7725, _7685);
    float _7864 = (-_6498) + fma(float((_6498 >= 0.5) || isnan(_6498)), _7816, _7766);
    float _7871 = (-_7578) + fma(spvNClamp(fma(abs(_7566), -4.3478260040283203125, 1.0), 0.0, 1.0), _7822, _7792);
    float _7874 = (!_7111) ? 0.0 : 1.0;
    float _7882 = fma(_7857, _7802, _6465);
    float _7887 = fma(_7864, _7802, _6498);
    float _7892 = fma(_7871, _7802, _7578);
    float _7898 = (-_7874) + 1.0;
    _29 _7902 = _32(_42._m6[12u])._m0[13u];
    float _7907 = spvNMax(spvNMax(_5449.x, _7084), spvNMax(spvNMax(_5476.x, _5476.y), uintBitsToFloat(_7845._m0[3].y))) + uintBitsToFloat(_7902._m0[3].w);
    float _7910 = spvNClamp(_7907, 0.0, 1.0);
    float _7914 = _7910 * _7898;
    float _7919 = _7109 * 0.15915493667125701904296875;
    float _7937 = fma(_7125, -_7887, _7887);
    float _7944 = _5672 + (-_6534);
    float _7947 = _7919 * 6.283185482025146484375;
    float _7953 = spvNClamp(fma(_7914, 1.8181817531585693359375, -0.8181817531585693359375), 0.0, 1.0) * 0.5;
    float _7960 = _5696 + (-_6530);
    float _7967 = _5732 + (-_6546);
    float _7972 = fma(_7953, _7944, _6534);
    float _7975 = _7919 * 6.283185482025146484375;
    float _7983 = fma(_7953, _7960, _6530);
    float _7988 = fma(_7953, _7967, _6546);
    _29 _7991 = _32(_42._m6[10u])._m0[0u];
    float _7999 = _7972 * (-uintBitsToFloat(_7991._m0[1].y));
    _29 _8003 = _32(_42._m6[12u])._m0[13u];
    float _8008 = _7084 * uintBitsToFloat(_8003._m0[3].z);
    _29 _8011 = _32(_42._m6[10u])._m0[0u];
    float _8019 = _7983 * (-uintBitsToFloat(_8011._m0[2].y));
    _29 _8022 = _32(_42._m6[10u])._m0[0u];
    float _8030 = _7988 * (-uintBitsToFloat(_8022._m0[0].y));
    _29 _8033 = _32(_42._m6[10u])._m0[0u];
    float _8045 = fma(_7983, -uintBitsToFloat(_8033._m0[0].y), -_7999);
    float _8049 = _8008 * cos(_7947);
    _29 _8052 = _32(_42._m6[10u])._m0[0u];
    float _8064 = fma(_7988, -uintBitsToFloat(_8052._m0[1].y), -_8019);
    _29 _8067 = _32(_42._m6[10u])._m0[0u];
    float _8079 = fma(_7972, -uintBitsToFloat(_8067._m0[2].y), -_8030);
    float _8083 = _7972 * _8045;
    float _8091 = fma(_7125, -_7882, _7882);
    float _8095 = _7988 * _8079;
    float _8107 = _8008 * sin(_7975);
    float _8120 = fma(_7125, -_7831, _7831);
    float _8130 = _91.x * gl_FragCoord.w;
    float _8140 = _91.y * gl_FragCoord.w;
    float _8150 = _91.z * gl_FragCoord.w;
    float _8160 = _90.w * gl_FragCoord.w;
    float _8164 = _7983 * _8064;
    float _8182 = fma(fma(_7988, _8064, -_8083), _8107, fma(_8079, _8049, _7983));
    _29 _8186 = _32(_42._m6[12u])._m0[15u];
    _29 _8194 = _32(_42._m6[12u])._m0[15u];
    float _8199 = uintBitsToFloat(_8194._m0[2].y) + (-uintBitsToFloat(_8186._m0[2].x));
    float _8217 = fma(fma(_7983, _8045, -_8095), _8107, fma(_8064, _8049, _7972));
    float _8221 = _8182 * _8182;
    float _8224 = 1.0 / _8199;
    float _8229 = fma(fma(_7972, _8079, -_8164), _8107, fma(_8045, _8049, _7988));
    _29 _8238 = _32(_42._m6[12u])._m0[15u];
    _29 _8246 = _32(_42._m6[12u])._m0[15u];
    float _8251 = uintBitsToFloat(_8246._m0[0].w) + (-uintBitsToFloat(_8238._m0[0].z));
    _29 _8260 = _32(_42._m6[12u])._m0[15u];
    _29 _8268 = _32(_42._m6[12u])._m0[15u];
    float _8273 = uintBitsToFloat(_8268._m0[2].w) + (-uintBitsToFloat(_8260._m0[2].z));
    float _8276 = inversesqrt(fma(_8229, _8229, fma(_8217, _8217, _8221)));
    _29 _8282 = _32(_42._m6[12u])._m0[15u];
    float _8290 = (-_1363) + (-uintBitsToFloat(_8282._m0[2].x));
    float _8293 = 1.0 / _8273;
    _29 _8297 = _32(_42._m6[11u])._m0[12u];
    _29 _8303 = _32(_42._m6[11u])._m0[12u];
    float _8310 = 1.0 / _8251;
    float _8313 = _828.x + (-1.0);
    float _8317 = _8290 * _8224;
    float _8324 = _1150 * _8130;
    float _8328 = _1150 * _8140;
    float _8332 = _1150 * _8150;
    float _8341 = _1150 * _8160;
    _29 _8347 = _32(_42._m6[12u])._m0[15u];
    float _8355 = (-_1363) + (-uintBitsToFloat(_8347._m0[2].z));
    float _8359 = _8217 * _8276;
    float _8366 = (-_7892) + fma(_7892, 0.300000011920928955078125, 0.100000001490116119384765625);
    float _8369 = 0.0 + _7914;
    _29 _8378 = _32(_42._m6[12u])._m0[15u];
    float _8386 = (-_1363) + (-uintBitsToFloat(_8378._m0[0].z));
    float _8390 = _8182 * _8276;
    float _8394 = _8355 * _8293;
    _29 _8404 = _32(_42._m6[12u])._m0[15u];
    float _8412 = (-_1363) + (-uintBitsToFloat(_8404._m0[1].x));
    float _8425 = fma(spvNClamp(_8369, 0.0, 1.0), _8366, _7892);
    float _8429 = _8386 * _8310;
    _29 _8439 = _32(_42._m6[12u])._m0[15u];
    float _8444 = _8412 * uintBitsToFloat(_8439._m0[1].y);
    float _8447 = spvNClamp(_8444, 0.0, 1.0);
    float _8464 = (-texture(nonuniformEXT(sampler2D(_55[(_5513 <= 1048575u) ? _5513 : 1048575u], _60[(_5512 <= 4095u) ? _5512 : 4095u])), vec2(_5527, _5529)).x) + 1.0;
    _29 _8468 = _32(_42._m6[12u])._m0[17u];
    float _8477 = _8229 * _8276;
    _29 _8481 = _32(_42._m6[10u])._m0[10u];
    float _8486 = _8447 * uintBitsToFloat(_8481._m0[1].x);
    float _8492 = (-_5509) + 1.0;
    float _8498 = (-texture(nonuniformEXT(sampler2D(_55[(_5540 <= 1048575u) ? _5540 : 1048575u], _60[(_5539 <= 4095u) ? _5539 : 4095u])), vec2(_5554, _5556)).x) + 1.0;
    float _8504 = (-spvNMax(0.0, _7137)) + 1.0;
    _29 _8508 = _32(_42._m6[10u])._m0[10u];
    float _8513 = _8464 * uintBitsToFloat(_8508._m0[1].y);
    float _8519 = (-spvNClamp(fma(-spvNClamp(_8394, 0.0, 1.0), _7140, fma(-_7131, spvNClamp(_8317, 0.0, 1.0), _7131)), 0.0, 1.0)) + 1.0;
    float _224 = _8091;
    float _225 = _8120;
    float _226 = _7937;
    float _227 = _8447;
    if ((0.0 != uintBitsToFloat(_8297._m0[2].y)) || isnan(uintBitsToFloat(_8303._m0[2].y)))
    {
        float _8524 = 0.0 + _8120;
        _29 _8535 = _32(_42._m6[11u])._m0[12u];
        float _8540 = fma(-0.800000011920928955078125, uintBitsToFloat(_8535._m0[2].y), 1.0);
        float _8545 = _8091 * 1.2000000476837158203125;
        float _8559 = _7937 * 0.800000011920928955078125;
        float _8576 = spvNClamp(fma(spvNMax(_7874, _7910), 1.8181817531585693359375, -0.8181817531585693359375), 0.0, 1.0);
        _29 _8579 = _32(_42._m6[11u])._m0[12u];
        float _8585 = fma(fma(spvNClamp(_8524, 0.0, 1.0), _8540, -_8120), uintBitsToFloat(_8579._m0[2].y), _8120);
        _29 _8596 = _32(_42._m6[11u])._m0[12u];
        float _8602 = fma(fma(spvNClamp(_8545, 0.0, 1.0), _8540, -_8091), uintBitsToFloat(_8596._m0[2].y), _8091);
        float _8607 = _8585 * 0.586600005626678466796875;
        _29 _8610 = _32(_42._m6[11u])._m0[12u];
        float _8616 = fma(fma(spvNClamp(_8559, 0.0, 1.0), _8540, -_7937), uintBitsToFloat(_8610._m0[2].y), _7937);
        float _8621 = _8602 + 0.014999999664723873138427734375;
        float _8630 = _8585 + 0.014999999664723873138427734375;
        float _8633 = _8616 + 0.014999999664723873138427734375;
        float _8643 = fma(_8616, 0.1143999993801116943359375, fma(_8602, 0.29890000820159912109375, _8607));
        float _8656 = _8643 * 77.0238037109375;
        float _8666 = (-_8602) + spvNMin(_8091, _8621);
        float _8673 = (-_8585) + spvNMin(_8120, _8630);
        float _8679 = (-spvNClamp(_8656, 0.0, 1.0)) + 1.0;
        float _8686 = (-_8616) + spvNMin(_7937, _8633);
        float _8691 = fma(_8679, _8666, _8602);
        float _8696 = fma(_8679, _8673, _8585);
        float _8701 = fma(_8679, _8686, _8616);
        float _8706 = _8691 + (-0.100000001490116119384765625);
        float _8709 = _8696 + (-0.100000001490116119384765625);
        float _8712 = _8701 + (-0.100000001490116119384765625);
        float _8722 = spvNClamp(fma(_8643, 7.77405452728271484375, -6.77405452728271484375), 0.0, 1.0);
        float _8741 = (-_8691) + spvNMax(_8091, _8706);
        float _8748 = (-_8696) + spvNMax(_8120, _8709);
        float _8755 = (-_8701) + spvNMax(_7937, _8712);
        float _8777 = (-_8091) + fma(_8722, _8741, _8691);
        float _8784 = (-_8120) + fma(_8722, _8748, _8696);
        float _8791 = (-_7937) + fma(_8722, _8755, _8701);
        _224 = fma(_8576, _8777, _8091);
        _225 = fma(_8576, _8784, _8120);
        _226 = fma(_8576, _8791, _7937);
        _227 = _8784;
    }
    _29 _8814 = _32(_42._m6[12u])._m0[28u];
    int _8819 = min(int(_7047), int(_8814._m0[1].x));
    int _8838 = _8819 + 1;
    float _8841 = _1908 * _6641;
    float _8844 = spvNMin(spvNMin(_8519, _8504), 1.0);
    float _8848 = fma(_8313, uintBitsToFloat(_8468._m0[0].y), 1.0) * fma(spvNClamp(_8429, 0.0, 1.0), _8492, _5509);
    float _8856 = (-spvNClamp(fma(_8486, _8498, _8513), 0.0, 1.0)) + 1.0;
    _29 _8875 = _32(_42._m6[13u])._m0[0u];
    float _8892 = fma(-_1898, _6740, fma(-_1888, _6618, -_8841));
    float _8896 = _5508 * _8848;
    float _8900 = fma(_5508, 0.800000011920928955078125, 0.20000000298023223876953125) * _8848;
    _29 _8903 = _32(_42._m6[13u])._m0[0u];
    float _8908 = spvNClamp(fma(_8844, _8856, uintBitsToFloat(_8875._m0[0].z)), 0.0, 1.0) * uintBitsToFloat(_8903._m0[0].y);
    float _8911 = 0.0 + _8892;
    float _8914 = spvNClamp(_8911, 0.0, 1.0);
    float _8918 = _1797 * _8359;
    float _8922 = _1793 * _8390;
    float _8926 = _1801 * _8477;
    float _8930 = _8425 * _8425;
    float _228;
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
    if (!(_8838 > 0))
    {
        _228 = 1.0;
        _229 = 0.0;
        _230 = 0.0;
        _231 = 0.0;
        _232 = 0.0;
        _233 = 0.0;
        _234 = 0.0;
        _235 = _8513;
        _236 = _8498;
        _237 = _8844;
        _238 = _8492;
        _239 = _227;
        _240 = intBitsToFloat(_8819);
    }
    else
    {
        int _241 = 0;
        float _242 = 0.0;
        float _243 = 0.0;
        float _244 = 0.0;
        float _245 = 0.0;
        float _246 = 0.0;
        float _247 = 0.0;
        float _248 = 0.0;
        float _249 = 0.0;
        float _250 = 0.0;
        float _251 = 0.0;
        float _252 = 0.0;
        float _253 = 0.0;
        float _254 = 0.0;
        float _255 = 0.0;
        float _256 = 0.0;
        float _257 = 0.0;
        float _258 = 0.0;
        float _259 = 0.0;
        float _260 = 0.0;
        float _261 = 0.0;
        float _262 = 1.0;
        float _263 = 0.0;
        float _264 = 0.0;
        float _265 = 0.0;
        float _266 = 0.0;
        float _267 = 0.0;
        float _268 = 0.0;
        float _269 = 0.0;
        float _270 = 0.0;
        float _271 = 0.0;
        float _272 = 0.0;
        int _273;
        float _274;
        float _275;
        float _276;
        float _277;
        float _278;
        float _279;
        float _280;
        float _281;
        float _282;
        float _283;
        float _284;
        float _285;
        float _286;
        float _287;
        float _288;
        int _289;
        float _290;
        float _291;
        float _292;
        float _293;
        float _294;
        float _295;
        float _296;
        float _297;
        float _298;
        float _318;
        float _320;
        float _322;
        float _324;
        float _325;
        float _326;
        float _327;
        bool _328;
        float _329;
        float _330;
        float _331;
        float _332;
        float _333;
        float _334;
        int _335;
        float _342;
        float _343;
        float _344;
        float _345;
        float _346;
        float _347;
        // The sun: the first iteration of the light loop.
        {
            bool _8974 = false;
            if (!_8974)
            {
                _29 _8983 = _32(_42._m6[12u])._m0[5u];
                float _8991 = (-_1888) + (-uintBitsToFloat(_8983._m0[3].y));
                _29 _8998 = _32(_42._m6[12u])._m0[5u];
                float _9006 = (-_1908) + (-uintBitsToFloat(_8998._m0[3].x));
                _29 _9013 = _32(_42._m6[12u])._m0[5u];
                float _9021 = (-_1898) + (-uintBitsToFloat(_9013._m0[3].z));
                float _9025 = _8991 * _8991;
                float _9038 = inversesqrt(fma(_9021, _9021, fma(_9006, _9006, _9025)));
                float _9042 = _8991 * _9038;
                float _9046 = _9006 * _9038;
                float _9050 = _9021 * _9038;
                float _9054 = _6618 * _9042;
                _29 _9057 = _32(_42._m6[12u])._m0[5u];
                float _9065 = _9042 * (-uintBitsToFloat(_9057._m0[3].y));
                _29 _9073 = _32(_42._m6[12u])._m0[5u];
                _29 _9093 = _32(_42._m6[12u])._m0[5u];
                float _9101 = _6618 * (-uintBitsToFloat(_9093._m0[3].y));
                _29 _9104 = _32(_42._m6[12u])._m0[5u];
                _29 _9119 = _32(_42._m6[12u])._m0[5u];
                _29 _9131 = _32(_42._m6[12u])._m0[5u];
                float _9140 = fma(_6740, -uintBitsToFloat(_9131._m0[3].z), fma(_6641, -uintBitsToFloat(_9119._m0[3].x), _9101));
                float _9143 = 0.0 + _9140;
                _273 = 1;
                _274 = spvNClamp(fma(_6740, _9050, fma(_6641, _9046, _9054)), 0.0, 1.0);
                _275 = spvNClamp(_9143, 0.0, 1.0);
                _276 = _8914;
                _277 = spvNClamp(fma(_9050, -uintBitsToFloat(_9104._m0[3].z), fma(_9046, -uintBitsToFloat(_9073._m0[3].x), _9065)), 0.0, 1.0);
                _278 = _9140;
                _279 = 0.0;
                _280 = 1.0;
                _281 = 1.0;
                _282 = _219;
                _283 = _223;
                _284 = _8908;
                _285 = _222;
                _286 = _242;
                _287 = _243;
                _288 = _244;
                _289 = floatBitsToInt(_262);
                _290 = _255;
                _291 = _254;
                _292 = _253;
                _293 = _252;
                _294 = _251;
                _295 = _250;
                _296 = _249;
                _297 = _248;
                _298 = _247;
            }
            else
            {
                _29 _9155 = _32(_42._m6[10u])._m0[37u];
                int _9160 = (((floatBitsToInt(_7191) + 1073741823) + _241) + int(_9155._m0[1].x)) << 2;
                _29 _9162 = _32(_42._m6[8u])._m0[20u];
                int _9166 = _9160 + int(_9162._m0[1].x);
                _29 _9174 = _32(_42._m6[8u])._m0[20u];
                uint _9179 = uint(_9166);
                uint _9189 = _35(_42._m0)._m0[108u].x;
                uint _9194 = _35(_42._m0)._m0[108u].y;
                uint64_t _9204 = _10(((uint64_t(_9194) << 32u) | uint64_t(_9189)) + (uint64_t(((uint(int(_9174._m0[1].y) + (int((uint(_9166) < uint(_9160)) ? 4294967295u : 0u) & 1)) << 2u) | (_9179 >> 30u)) & 1023u) * 16ul))._m0;
                uint _9209 = uintPointer(_9204 + uint64_t(_9179 & 1073741823u)).value;
                float _9210 = uintBitsToFloat(_9209);
                int _9215 = (floatBitsToInt(_9210) * 96) + 16;
                _29 _9218 = _32(_42._m6[8u])._m0[20u];
                int _9222 = _9215 + int(_9218._m0[2].x);
                _29 _9231 = _32(_42._m6[8u])._m0[20u];
                uint _9236 = uint(_9222);
                uint _9246 = _35(_42._m0)._m0[108u].x;
                uint _9251 = _35(_42._m0)._m0[108u].y;
                uint64_t _9261 = _10(((uint64_t(_9251) << 32u) | uint64_t(_9246)) + (uint64_t(((uint(int(_9231._m0[2].y) + (int((uint(_9222) < uint(_9215)) ? 4294967295u : 0u) & 1)) << 2u) | (_9236 >> 30u)) & 1023u) * 16ul))._m0;
                uint _9266 = uintPointer(_9261 + uint64_t(_9236 & 1073741823u)).value;
                if (!(_9266 != 5u))
                {
                    _273 = 0;
                    _274 = _272;
                    _275 = _271;
                    _276 = _270;
                    _277 = _269;
                    _278 = _268;
                    _279 = _267;
                    _280 = _266;
                    _281 = _265;
                    _282 = _246;
                    _283 = _264;
                    _284 = _263;
                    _285 = _245;
                    _286 = _242;
                    _287 = _243;
                    _288 = _244;
                    _289 = floatBitsToInt(_262);
                    _290 = _255;
                    _291 = _254;
                    _292 = _253;
                    _293 = _252;
                    _294 = _251;
                    _295 = _250;
                    _296 = _249;
                    _297 = _248;
                    _298 = _247;
                }
                else
                {
                    int _9278 = (floatBitsToInt(_9210) * 96) + 32;
                    int _9281 = _9278 + 64;
                    int _9282 = _9278 + 16;
                    int _9283 = _9278 + 32;
                    int _9285 = _9278 + 48;
                    _29 _9287 = _32(_42._m6[8u])._m0[20u];
                    int _9291 = _9281 + int(_9287._m0[2].x);
                    _29 _9299 = _32(_42._m6[8u])._m0[20u];
                    int _9304 = _9291 + 4;
                    uint _9312 = uint(_9304);
                    uint _9322 = _35(_42._m0)._m0[108u].x;
                    uint _9327 = _35(_42._m0)._m0[108u].y;
                    uint64_t _9337 = _10(((uint64_t(_9327) << 32u) | uint64_t(_9322)) + (uint64_t(((uint((int(_9299._m0[2].y) + (int((uint(_9291) < uint(_9281)) ? 4294967295u : 0u) & 1)) + (int((uint(_9304) < uint(_9291)) ? 4294967295u : 0u) & 1)) << 2u) | (_9312 >> 30u)) & 1023u) * 16ul))._m0;
                    uint _9342 = uintPointer(_9337 + uint64_t(_9312 & 1073741823u)).value;
                    _29 _9345 = _32(_42._m6[8u])._m0[20u];
                    int _9349 = _9278 + int(_9345._m0[2].x);
                    _29 _9357 = _32(_42._m6[8u])._m0[20u];
                    uint _9362 = uint(_9349);
                    uint _9372 = _35(_42._m0)._m0[108u].x;
                    uint _9377 = _35(_42._m0)._m0[108u].y;
                    uint64_t _9387 = _10(((uint64_t(_9377) << 32u) | uint64_t(_9372)) + (uint64_t(((uint(int(_9357._m0[2].y) + (int((uint(_9349) < uint(_9278)) ? 4294967295u : 0u) & 1)) << 2u) | (_9362 >> 30u)) & 1023u) * 16ul))._m0;
                    uvec4 _9392 = uvec4Pointer(_9387 + uint64_t(_9362 & 1073741823u)).value;
                    float _9397 = uintBitsToFloat(_9392.x);
                    float _9398 = uintBitsToFloat(_9392.y);
                    float _9399 = uintBitsToFloat(_9392.z);
                    _29 _9402 = _32(_42._m6[8u])._m0[20u];
                    int _9406 = _9282 + int(_9402._m0[2].x);
                    _29 _9414 = _32(_42._m6[8u])._m0[20u];
                    uint _9419 = uint(_9406);
                    uint _9429 = _35(_42._m0)._m0[108u].x;
                    uint _9434 = _35(_42._m0)._m0[108u].y;
                    uint64_t _9444 = _10(((uint64_t(_9434) << 32u) | uint64_t(_9429)) + (uint64_t(((uint(int(_9414._m0[2].y) + (int((uint(_9406) < uint(_9282)) ? 4294967295u : 0u) & 1)) << 2u) | (_9419 >> 30u)) & 1023u) * 16ul))._m0;
                    uvec4 _9449 = uvec4Pointer(_9444 + uint64_t(_9419 & 1073741823u)).value;
                    float _9457 = uintBitsToFloat(_9449.w);
                    _29 _9459 = _32(_42._m6[8u])._m0[20u];
                    int _9463 = _9283 + int(_9459._m0[2].x);
                    _29 _9471 = _32(_42._m6[8u])._m0[20u];
                    uint _9476 = uint(_9463);
                    uint _9486 = _35(_42._m0)._m0[108u].x;
                    uint _9491 = _35(_42._m0)._m0[108u].y;
                    uint64_t _9501 = _10(((uint64_t(_9491) << 32u) | uint64_t(_9486)) + (uint64_t(((uint(int(_9471._m0[2].y) + (int((uint(_9463) < uint(_9283)) ? 4294967295u : 0u) & 1)) << 2u) | (_9476 >> 30u)) & 1023u) * 16ul))._m0;
                    uvec4 _9506 = uvec4Pointer(_9501 + uint64_t(_9476 & 1073741823u)).value;
                    _29 _9516 = _32(_42._m6[8u])._m0[20u];
                    int _9520 = _9285 + int(_9516._m0[2].x);
                    _29 _9528 = _32(_42._m6[8u])._m0[20u];
                    uint _9533 = uint(_9520);
                    uint _9543 = _35(_42._m0)._m0[108u].x;
                    uint _9548 = _35(_42._m0)._m0[108u].y;
                    uint64_t _9558 = _10(((uint64_t(_9548) << 32u) | uint64_t(_9543)) + (uint64_t(((uint(int(_9528._m0[2].y) + (int((uint(_9520) < uint(_9285)) ? 4294967295u : 0u) & 1)) << 2u) | (_9533 >> 30u)) & 1023u) * 16ul))._m0;
                    uvec4 _9563 = uvec4Pointer(_9558 + uint64_t(_9533 & 1073741823u)).value;
                    if (!(_9266 != 0u))
                    {
                        float _9581 = _1193 + (-uintBitsToFloat(_9449.y));
                        float _9588 = _627 + (-uintBitsToFloat(_9449.x));
                        float _9595 = _631 + (-uintBitsToFloat(_9449.z));
                        float _9599 = _9581 * _9581;
                        float _9609 = fma(_9595, _9595, fma(_9588, _9588, _9599));
                        float _9612 = inversesqrt(_9609);
                        float _9616 = _9581 * _9612;
                        float _9620 = _9588 * _9612;
                        float _9624 = _9595 * _9612;
                        float _9634 = (-_1888) + (-_9616);
                        float _9644 = (-_1908) + (-_9620);
                        float _9647 = sqrt(_9609);
                        float _9657 = (-_1898) + (-_9624);
                        float _9661 = _9634 * _9634;
                        float _9674 = inversesqrt(fma(_9657, _9657, fma(_9644, _9644, _9661)));
                        float _9683 = uintBitsToFloat(_9392.w) * _9647;
                        float _9690 = _6618 * (-_9616);
                        float _9699 = _9683 * _9683;
                        float _9710 = 1.0 / fma(uintBitsToFloat(_9506.z), _9609, fma(uintBitsToFloat(_9506.y), _9647, uintBitsToFloat(_9506.x)));
                        float _9720 = spvNClamp(fma(-_9699, _9699, 1.0), 0.0, 1.0);
                        float _9724 = _9720 * _9720;
                        float _9728 = _9634 * _9674;
                        float _9732 = _9644 * _9674;
                        float _9736 = _9657 * _9674;
                        float _9743 = _9616 * (-_9728);
                        float _9747 = _6618 * _9728;
                        float _9768 = fma(_6740, -_9624, fma(_6641, -_9620, _9690));
                        float _9772 = _9724 * _9710;
                        float _9783 = spvNClamp(fma(-_9624, _9736, fma(-_9620, _9732, _9743)), 0.0, 1.0);
                        float _9791 = spvNClamp(fma(_6740, _9736, fma(_6641, _9732, _9747)), 0.0, 1.0);
                        float _9794 = 0.0 + _9768;
                        float _9797 = spvNClamp(_9794, 0.0, 1.0);
                        _273 = 1;
                        _274 = _9791;
                        _275 = _9797;
                        _276 = _8914;
                        _277 = _9783;
                        _278 = _9768;
                        _279 = 0.0;
                        _280 = _9772;
                        _281 = _9772;
                        _282 = _9397;
                        _283 = _9399;
                        _284 = 1.0;
                        _285 = _9398;
                        _286 = _9397;
                        _287 = _9398;
                        _288 = _9399;
                        _289 = floatBitsToInt(_262);
                        _290 = _9772;
                        _291 = _9783;
                        _292 = _9791;
                        _293 = _9797;
                        _294 = _8914;
                        _295 = _9772;
                        _296 = _9768;
                        _297 = 0.0;
                        _298 = 1.0;
                    }
                    else
                    {
                        if (!(_9266 != 1u))
                        {
                            float _9810 = _1193 + (-uintBitsToFloat(_9449.y));
                            float _9817 = _627 + (-uintBitsToFloat(_9449.x));
                            float _9824 = _631 + (-uintBitsToFloat(_9449.z));
                            float _9827 = 1.0 / uintBitsToFloat(_9342);
                            float _9831 = _9810 * _9810;
                            float _9846 = fma(_9824, _9824, fma(_9817, _9817, _9831));
                            float _9849 = inversesqrt(_9846);
                            float _9853 = _9810 * _9849;
                            float _9857 = _9817 * _9849;
                            float _9861 = _9824 * _9849;
                            float _9864 = sqrt(_9846);
                            float _9874 = (-_1888) + (-_9853);
                            float _9884 = (-_1908) + (-_9857);
                            float _9894 = (-_1898) + (-_9861);
                            float _9898 = uintBitsToFloat(_9563.y) * _9853;
                            float _9902 = _9874 * _9874;
                            float _9917 = fma(uintBitsToFloat(_9563.z), _9861, fma(uintBitsToFloat(_9563.x), _9857, _9898));
                            float _9926 = _9864 * _9827;
                            float _9929 = spvNClamp(_9926, 0.0, 1.0);
                            bool _9939 = ((_9917 >= uintBitsToFloat(_9506.w)) || isnan(_9917)) || isnan(uintBitsToFloat(_9506.w));
                            float _9941 = inversesqrt(fma(_9894, _9894, fma(_9884, _9884, _9902)));
                            float _9945 = _9929 * _9929;
                            float _9949 = _9945 * _9945;
                            float _9960 = _9945 * _9949;
                            float _9964 = _9874 * _9941;
                            float _9968 = _9894 * _9941;
                            float _9975 = _6618 * (-_9853);
                            float _9979 = _9884 * _9941;
                            float _9986 = _9853 * (-_9964);
                            float _299 = _9853;
                            if (!_9939)
                            {
                                _299 = 0.0;
                            }
                            float _300 = _299;
                            if (_9939)
                            {
                                bool _10002 = ((uintBitsToFloat(_9449.w) >= _9917) || isnan(uintBitsToFloat(_9449.w))) || isnan(_9917);
                                float _301 = _9457;
                                if (_10002)
                                {
                                    float _10010 = uintBitsToFloat(_9449.w) + (-uintBitsToFloat(_9506.w));
                                    _301 = _10010;
                                }
                                float _302 = uintBitsToFloat(_9506.w);
                                if (_10002)
                                {
                                    float _10020 = (-uintBitsToFloat(_9506.w)) + _9917;
                                    _302 = _10020;
                                }
                                float _303 = _299;
                                if (_10002)
                                {
                                    float _10026 = 1.0 / _301;
                                    _303 = _10026;
                                }
                                float _304 = _302;
                                if (_10002)
                                {
                                    float _10033 = _302 * _303;
                                    _304 = spvNClamp(_10033, 0.0, 1.0);
                                }
                                float _305 = _303;
                                if (!_10002)
                                {
                                    _305 = 1.0;
                                }
                                float _306 = _9917;
                                if (_10002)
                                {
                                    _306 = log2(abs(_304));
                                }
                                float _307 = uintBitsToFloat(_9563.w);
                                if (_10002)
                                {
                                    float _10056 = uintBitsToFloat(_9563.w) * _306;
                                    _307 = _10056;
                                }
                                float _308 = _305;
                                if (_10002)
                                {
                                    _308 = exp2(_307);
                                }
                                _300 = _308;
                            }
                            bool _10067 = _300 > 0.0;
                            float _10070 = _6618 * _9964;
                            float _10090 = _9960 * fma(_9929, -6.0, 7.0);
                            float _10103 = fma(_6740, -_9861, fma(_6641, -_9857, _9975));
                            float _10114 = spvNClamp(fma(-_9861, _9968, fma(-_9857, _9979, _9986)), 0.0, 1.0);
                            float _10122 = spvNClamp(fma(_6740, _9968, fma(_6641, _9979, _10070)), 0.0, 1.0);
                            float _309 = _9941;
                            if (!_10067)
                            {
                                _309 = 0.0;
                            }
                            float _310 = _309;
                            if (_10067)
                            {
                                float _10138 = uintBitsToFloat(_9392.w) * _9864;
                                float _10147 = _10138 * _10138;
                                float _10150 = 1.0 / fma(uintBitsToFloat(_9506.z), _9846, fma(uintBitsToFloat(_9506.y), _9864, uintBitsToFloat(_9506.x)));
                                float _10160 = spvNClamp(fma(-_10147, _10147, 1.0), 0.0, 1.0);
                                float _10164 = _10160 * _10160;
                                float _10168 = _10164 * _10150;
                                float _10172 = _10168 * _300;
                                _310 = _10172;
                            }
                            float _10177 = (((uintBitsToFloat(_9342) != 0.0) || isnan(uintBitsToFloat(_9342))) ? _10090 : 1.0) * _310;
                            float _10180 = 0.0 + _10103;
                            float _10183 = spvNClamp(_10180, 0.0, 1.0);
                            _273 = 1;
                            _274 = _10122;
                            _275 = _10183;
                            _276 = _8914;
                            _277 = _10114;
                            _278 = _10103;
                            _279 = 0.0;
                            _280 = _10177;
                            _281 = _10177;
                            _282 = _9397;
                            _283 = _9399;
                            _284 = 1.0;
                            _285 = _9398;
                            _286 = _9397;
                            _287 = _9398;
                            _288 = _9399;
                            _289 = floatBitsToInt(_262);
                            _290 = _10177;
                            _291 = _10114;
                            _292 = _10122;
                            _293 = _10183;
                            _294 = _8914;
                            _295 = _10177;
                            _296 = _10103;
                            _297 = 0.0;
                            _298 = 1.0;
                        }
                        else
                        {
                            if (!(_9266 != 2u))
                            {
                                float _10196 = _1193 + (-uintBitsToFloat(_9449.y));
                                float _10203 = _627 + (-uintBitsToFloat(_9449.x));
                                float _10210 = _631 + (-uintBitsToFloat(_9449.z));
                                float _10214 = _10196 * _10196;
                                float _10224 = fma(_10210, _10210, fma(_10203, _10203, _10214));
                                float _10227 = _8892 * 2.0;
                                float _10230 = inversesqrt(_10224);
                                float _10235 = fma(_6641, _10227, _1908);
                                float _10240 = fma(_6618, _10227, _1888);
                                float _10245 = fma(_6740, _10227, _1898);
                                float _10248 = sqrt(_10224);
                                float _10252 = _10203 * _10230;
                                float _10256 = _10196 * _10230;
                                float _10260 = _10210 * _10230;
                                float _10267 = _6618 * (-_10256);
                                float _10271 = _10248 * _10252;
                                float _10275 = _10248 * _10256;
                                float _10279 = _10248 * _10260;
                                float _10283 = _10271 * _10235;
                                float _10302 = fma(-_10279, _10245, fma(-_10275, _10240, -_10283));
                                float _10307 = fma(_10240, _10302, _10275);
                                float _10312 = fma(_10235, _10302, _10271);
                                float _10317 = fma(_10245, _10302, _10279);
                                float _10321 = _10307 * _10307;
                                float _10330 = uintBitsToFloat(_9449.w) * _10248;
                                float _10354 = fma(_6740, -_10260, fma(_6641, -_10252, _10267));
                                float _10363 = (-abs(_10354)) + 1.0;
                                float _10368 = spvNMax(_10363, 9.9999999747524270787835121154785e-07);
                                float _10371 = 1.0 / _10368;
                                float _10375 = uintBitsToFloat(_9449.w) * sqrt(fma(_10317, _10317, fma(_10312, _10312, _10321)));
                                float _10378 = spvNMax(_10330, 1.0);
                                float _10381 = 1.0 / _10375;
                                float _10385 = _10378 * _10378;
                                float _10396 = _10371 * (-3.1415927410125732421875);
                                float _10399 = 0.0 + _10381;
                                float _10402 = spvNClamp(_10399, 0.0, 1.0);
                                float _10405 = 1.0 / _10330;
                                float _10413 = fma(_10307, _10402, -_10275);
                                float _10421 = fma(_10312, _10402, -_10271);
                                float _10429 = fma(_10317, _10402, -_10279);
                                float _10433 = _10413 * _10413;
                                float _10437 = _10396 * log2(abs(_10378));
                                float _10453 = inversesqrt(fma(_10429, _10429, fma(_10421, _10421, _10433)));
                                float _10459 = (-exp2(_10437)) + 1.0;
                                float _10466 = _10413 * _10453;
                                float _10470 = _10421 * _10453;
                                float _10474 = _10429 * _10453;
                                float _10481 = (-_1888) + _10466;
                                float _10488 = (-_1908) + _10470;
                                float _10495 = (-_1898) + _10474;
                                float _10498 = 1.0 / _10385;
                                float _10502 = _10481 * _10481;
                                float _10516 = uintBitsToFloat(_9392.w) * _10248;
                                float _10522 = (-sqrt(_10459)) + 1.0;
                                float _10525 = inversesqrt(fma(_10495, _10495, fma(_10488, _10488, _10502)));
                                float _10529 = _10516 * _10516;
                                float _10532 = _10368 * 0.5;
                                float _10536 = _10532 * _10522;
                                float _10555 = spvNClamp(fma(-_10529, _10529, 1.0), 0.0, 1.0);
                                float _10559 = _10385 * _10536;
                                float _10563 = _6618 * _10466;
                                float _10566 = 1.0 / spvNClamp(fma(_10405, 0.3333333432674407958984375, _8930), 0.0, 1.0);
                                float _10570 = _10555 * _10555;
                                float _10579 = _10570 * _10498;
                                float _10587 = spvNClamp(fma(_6740, _10474, fma(_6641, _10470, _10563)), 0.0, 1.0);
                                float _10591 = _10481 * _10525;
                                float _10595 = _10488 * _10525;
                                float _10599 = _10495 * _10525;
                                float _10603 = _10466 * _10591;
                                float _10607 = _6618 * _10591;
                                float _10611 = _8930 * _10566;
                                float _10625 = _10611 * _10611;
                                float _10633 = spvNClamp(fma(_10474, _10599, fma(_10470, _10595, _10603)), 0.0, 1.0);
                                float _10641 = spvNClamp(fma(_6740, _10599, fma(_6641, _10595, _10607)), 0.0, 1.0);
                                float _10645 = _10625 * _10579;
                                _273 = 1;
                                _274 = _10641;
                                _275 = _10587;
                                _276 = _8914;
                                _277 = _10633;
                                _278 = _10354;
                                _279 = _10559;
                                _280 = _10579;
                                _281 = _10645;
                                _282 = _9397;
                                _283 = _9399;
                                _284 = 1.0;
                                _285 = _9398;
                                _286 = _9397;
                                _287 = _9398;
                                _288 = _9399;
                                _289 = floatBitsToInt(_262);
                                _290 = _10645;
                                _291 = _10633;
                                _292 = _10641;
                                _293 = _10587;
                                _294 = _8914;
                                _295 = _10579;
                                _296 = _10354;
                                _297 = _10559;
                                _298 = 1.0;
                            }
                            else
                            {
                                uint _10657 = uint(int(min(uint(floatBitsToInt(uintBitsToFloat(_9266)) + (-100)), 4u)) << 2) >> 2u;
                                uint _10661 = _26(_42._m6[9u])._m0[_10657 >> 2u][_10657 & 3u];
                                if (!(_10661 == 31152u))
                                {
                                    _311 = _10661 == 34368u;
                                    if (!_311)
                                    {
                                        _312 = _10661 == 32784u;
                                        if (!_312)
                                        {
                                            uint _10686 = _35(_42._m0)._m0[100u].x;
                                            float _10687 = uintBitsToFloat(_10686);
                                            int _313 = floatBitsToInt(_1898);
                                            int _314 = floatBitsToInt(_1888);
                                            int _315 = floatBitsToInt(_1908);
                                            int _316 = floatBitsToInt(_1801);
                                            if (_10686 != 0u)
                                            {
                                                int _10698 = floatBitsToInt(_10687) & 255;
                                                int _317 = floatBitsToInt(_1898);
                                                if (uint(_10698) != 0u)
                                                {
                                                    int _10712 = (123 - _10698) << 23;
                                                    float _10719 = spvNClamp(_1898, 0.0, 1.0) * uintBitsToFloat(uint((_10698 + 131) << 23));
                                                    float _10722 = floor(_10719);
                                                    if (uint(_10698) > 10u)
                                                    {
                                                        float _10732 = _10722 * 0.0625;
                                                        float _10735 = floor(_10732);
                                                        float _10742 = _10732 + (-_10735);
                                                        float _10747 = _10722 * uintBitsToFloat(uint(_10712));
                                                        float _10754 = _10742 + (-_10747);
                                                        float _10759 = _10754 + (-0.5);
                                                        float _10766 = _10735 + ceil(_10759);
                                                        _318 = _10766;
                                                    }
                                                    else
                                                    {
                                                        float _10769 = _10722 * 0.0625;
                                                        float _10772 = _10769 + (-0.5);
                                                        float _10777 = _10722 * uintBitsToFloat(uint(_10712));
                                                        float _10784 = _10772 + (-_10777);
                                                        _318 = ceil(_10784);
                                                    }
                                                    float _10797 = _318 / float(uint((1 << _10698) - 1));
                                                    _317 = floatBitsToInt(_10797);
                                                }
                                                int _10802 = floatBitsToInt(_10687) & 255;
                                                int _319 = floatBitsToInt(_1888);
                                                if (uint(_10802) != 0u)
                                                {
                                                    int _10811 = (123 - _10802) << 23;
                                                    float _10818 = spvNClamp(_1888, 0.0, 1.0) * uintBitsToFloat(uint((_10802 + 131) << 23));
                                                    float _10821 = floor(_10818);
                                                    if (uint(_10802) > 10u)
                                                    {
                                                        float _10829 = _10821 * 0.0625;
                                                        float _10832 = floor(_10829);
                                                        float _10839 = _10829 + (-_10832);
                                                        float _10844 = _10821 * uintBitsToFloat(uint(_10811));
                                                        float _10851 = _10839 + (-_10844);
                                                        float _10854 = _10851 + (-0.5);
                                                        float _10861 = _10832 + ceil(_10854);
                                                        _320 = _10861;
                                                    }
                                                    else
                                                    {
                                                        float _10864 = _10821 * 0.0625;
                                                        float _10867 = _10864 + (-0.5);
                                                        float _10872 = _10821 * uintBitsToFloat(uint(_10811));
                                                        float _10879 = _10867 + (-_10872);
                                                        _320 = ceil(_10879);
                                                    }
                                                    float _10892 = _320 / float(uint((1 << _10802) - 1));
                                                    _319 = floatBitsToInt(_10892);
                                                }
                                                int _10897 = floatBitsToInt(_10687) & 255;
                                                int _321 = floatBitsToInt(_1908);
                                                if (uint(_10897) != 0u)
                                                {
                                                    int _10906 = (123 - _10897) << 23;
                                                    float _10913 = spvNClamp(_1908, 0.0, 1.0) * uintBitsToFloat(uint((_10897 + 131) << 23));
                                                    float _10916 = floor(_10913);
                                                    if (uint(_10897) > 10u)
                                                    {
                                                        float _10924 = _10916 * 0.0625;
                                                        float _10927 = floor(_10924);
                                                        float _10934 = _10924 + (-_10927);
                                                        float _10939 = _10916 * uintBitsToFloat(uint(_10906));
                                                        float _10946 = _10934 + (-_10939);
                                                        float _10949 = _10946 + (-0.5);
                                                        float _10956 = _10927 + ceil(_10949);
                                                        _322 = _10956;
                                                    }
                                                    else
                                                    {
                                                        float _10959 = _10916 * 0.0625;
                                                        float _10962 = _10959 + (-0.5);
                                                        float _10967 = _10916 * uintBitsToFloat(uint(_10906));
                                                        float _10974 = _10962 + (-_10967);
                                                        _322 = ceil(_10974);
                                                    }
                                                    float _10987 = _322 / float(uint((1 << _10897) - 1));
                                                    _321 = floatBitsToInt(_10987);
                                                }
                                                int _10993 = int(_10686 >> 8u) & 255;
                                                int _323 = floatBitsToInt(_1801);
                                                if (uint(_10993) != 0u)
                                                {
                                                    if (uint(_10993) == 2u)
                                                    {
                                                        float _11010 = spvNClamp(_1801, 0.0, 1.0) * 16384.0;
                                                        float _11013 = floor(_11010);
                                                        float _11016 = _11013 * 0.0625;
                                                        float _11019 = _11016 + (-0.5);
                                                        float _11024 = _11013 * 6.103515625e-05;
                                                        float _11031 = _11019 + (-_11024);
                                                        float _11034 = ceil(_11031);
                                                        float _11042 = 0.0 + ((_11034 < 192.0) ? 0.0 : 1.0);
                                                        float _11051 = _11042 + ((_11034 < 512.0) ? 0.0 : 1.0);
                                                        float _11060 = _11051 + ((_11034 < 832.0) ? 0.0 : 1.0);
                                                        float _11065 = _11060 / 3.0;
                                                        _323 = floatBitsToInt(_11065);
                                                    }
                                                    else
                                                    {
                                                        int _11071 = (123 - _10993) << 23;
                                                        float _11078 = spvNClamp(_1801, 0.0, 1.0) * uintBitsToFloat(uint((_10993 + 131) << 23));
                                                        float _11081 = floor(_11078);
                                                        if (uint(_10993) > 10u)
                                                        {
                                                            float _11089 = _11081 * 0.0625;
                                                            float _11092 = floor(_11089);
                                                            float _11099 = _11089 + (-_11092);
                                                            float _11104 = _11081 * uintBitsToFloat(uint(_11071));
                                                            float _11111 = _11099 + (-_11104);
                                                            float _11114 = _11111 + (-0.5);
                                                            float _11121 = _11092 + ceil(_11114);
                                                            _324 = _11121;
                                                        }
                                                        else
                                                        {
                                                            float _11124 = _11081 * 0.0625;
                                                            float _11127 = _11124 + (-0.5);
                                                            float _11132 = _11081 * uintBitsToFloat(uint(_11071));
                                                            float _11139 = _11127 + (-_11132);
                                                            _324 = ceil(_11139);
                                                        }
                                                        float _11152 = _324 / float(uint((1 << _10993) - 1));
                                                        _323 = floatBitsToInt(_11152);
                                                    }
                                                }
                                                _313 = _317;
                                                _314 = _319;
                                                _315 = _321;
                                                _316 = _323;
                                            }
                                            _93.x = uintBitsToFloat(uint(_313));
                                            _93.y = uintBitsToFloat(uint(_314));
                                            _93.z = uintBitsToFloat(uint(_315));
                                            _93.w = uintBitsToFloat(uint(_316));
                                            return;
                                        }
                                    }
                                }
                                if (!_311)
                                {
                                    if (!_312)
                                    {
                                        float _11185 = _1193 + (-uintBitsToFloat(_9449.y));
                                        float _11192 = _627 + (-uintBitsToFloat(_9449.x));
                                        float _11199 = _631 + (-uintBitsToFloat(_9449.z));
                                        float _11202 = _8892 * 2.0;
                                        float _11206 = _11185 * _11185;
                                        float _11211 = fma(_6641, _11202, _1908);
                                        float _11221 = fma(_6618, _11202, _1888);
                                        float _11226 = fma(_6740, _11202, _1898);
                                        float _11231 = fma(_11199, _11199, fma(_11192, _11192, _11206));
                                        float _11234 = inversesqrt(_11231);
                                        float _11237 = sqrt(_11231);
                                        float _11241 = _11192 * _11234;
                                        float _11245 = _11185 * _11234;
                                        float _11249 = _11199 * _11234;
                                        float _11253 = _11237 * _11241;
                                        float _11257 = _11237 * _11245;
                                        float _11261 = _11237 * _11249;
                                        float _11268 = (-uintBitsToFloat(_9342)) + _11237;
                                        float _11272 = _11253 * _11211;
                                        float _11288 = spvNMax(_11268, 0.001000000047497451305389404296875);
                                        float _11296 = fma(-_11261, _11226, fma(-_11257, _11221, -_11272));
                                        float _11305 = fma(_11221, _11296, _11257);
                                        float _11310 = fma(_11211, _11296, _11253);
                                        float _11315 = fma(_11226, _11296, _11261);
                                        float _11319 = _11305 * _11305;
                                        float _11322 = 1.0 / fma(_11288, _11288, 1.0);
                                        float _11339 = uintBitsToFloat(_9449.w) * sqrt(fma(_11315, _11315, fma(_11310, _11310, _11319)));
                                        float _11342 = 1.0 / _11339;
                                        float _11345 = 0.0 + _11342;
                                        float _11348 = spvNClamp(_11345, 0.0, 1.0);
                                        float _11356 = fma(_11305, _11348, -_11257);
                                        float _11364 = fma(_11310, _11348, -_11253);
                                        float _11372 = fma(_11315, _11348, -_11261);
                                        float _11376 = uintBitsToFloat(_9449.w) * _11237;
                                        float _11380 = _11356 * _11356;
                                        float _11384 = uintBitsToFloat(_9392.w) * _11237;
                                        float _11392 = 1.0 / _11376;
                                        float _11400 = inversesqrt(fma(_11372, _11372, fma(_11364, _11364, _11380)));
                                        float _11410 = 1.0 / spvNClamp(fma(_11392, 0.3333333432674407958984375, _8930), 0.0, 1.0);
                                        float _11414 = _11356 * _11400;
                                        float _11418 = _11364 * _11400;
                                        float _11422 = _11372 * _11400;
                                        float _11429 = _6618 * (-_11245);
                                        float _11436 = (-_1888) + _11414;
                                        float _11443 = (-_1908) + _11418;
                                        float _11450 = (-_1898) + _11422;
                                        float _11454 = _11436 * _11436;
                                        float _11481 = _8930 * _11410;
                                        float _11485 = _11384 * _11384;
                                        float _11501 = _11481 * _11481;
                                        float _11511 = spvNClamp(fma(-_11485, _11485, 1.0), 0.0, 1.0);
                                        float _11514 = inversesqrt(fma(_11450, _11450, fma(_11443, _11443, _11454)));
                                        float _11518 = fma(spvNClamp(fma(_8425, 2.1276595592498779296875, -0.063829787075519561767578125), 0.0, 1.0), 0.670000016689300537109375, 0.02999999932944774627685546875) * _11322;
                                        float _11526 = fma(_6740, -_11249, fma(_6641, -_11241, _11429));
                                        float _11530 = _11511 * _11511;
                                        float _11534 = _11501 * _11518;
                                        float _11538 = _11530 * _11322;
                                        float _11542 = _11530 * _11534;
                                        float _11546 = _11436 * _11514;
                                        float _11550 = _6618 * _11414;
                                        float _11554 = _11443 * _11514;
                                        float _11558 = _11450 * _11514;
                                        float _11562 = _11414 * _11546;
                                        float _11566 = _6618 * _11546;
                                        float _11589 = spvNClamp(fma(_6740, _11422, fma(_6641, _11418, _11550)), 0.0, 1.0);
                                        float _11597 = spvNClamp(fma(_11422, _11558, fma(_11418, _11554, _11562)), 0.0, 1.0);
                                        float _11605 = spvNClamp(fma(_6740, _11558, fma(_6641, _11554, _11566)), 0.0, 1.0);
                                        _273 = 1;
                                        _274 = _11605;
                                        _275 = _11589;
                                        _276 = _8914;
                                        _277 = _11597;
                                        _278 = _11526;
                                        _279 = 0.0;
                                        _280 = _11538;
                                        _281 = _11542;
                                        _282 = _9397;
                                        _283 = _9399;
                                        _284 = 1.0;
                                        _285 = _9398;
                                        _286 = _9397;
                                        _287 = _9398;
                                        _288 = _9399;
                                        _289 = floatBitsToInt(_262);
                                        _290 = _11542;
                                        _291 = _11597;
                                        _292 = _11605;
                                        _293 = _11589;
                                        _294 = _8914;
                                        _295 = _11538;
                                        _296 = _11526;
                                        _297 = 0.0;
                                        _298 = 1.0;
                                    }
                                }
                                if ((false || _312) || _311)
                                {
                                    if (!_311)
                                    {
                                        _312 = false;
                                        float _11624 = (-0.0) + unpackHalf2x16(_9392.z).y;
                                        float _11630 = (-0.0) + unpackHalf2x16(_9392.x).y;
                                        float _11636 = (-0.0) + unpackHalf2x16(_9392.z).x;
                                        float _11640 = _1193 * _11624;
                                        float _11646 = (-0.0) + unpackHalf2x16(_9449.x).y;
                                        float _11650 = _1193 * _11630;
                                        float _11656 = (-0.0) + unpackHalf2x16(_9392.x).x;
                                        float _11667 = (-0.0) + unpackHalf2x16(_9392.w).x;
                                        float _11671 = _1193 * _11646;
                                        float _11677 = (-0.0) + unpackHalf2x16(_9449.x).x;
                                        float _11688 = (-0.0) + unpackHalf2x16(_9392.y).x;
                                        float _11699 = (-0.0) + unpackHalf2x16(_9392.w).y;
                                        float _11710 = (-0.0) + unpackHalf2x16(_9449.y).x;
                                        float _11721 = (-0.0) + unpackHalf2x16(_9392.y).y;
                                        float _11725 = _11699 + fma(_631, _11667, fma(_627, _11636, _11640));
                                        float _11731 = (-0.0) + unpackHalf2x16(_9449.y).y;
                                        float _11740 = _11721 + fma(_631, _11688, fma(_627, _11656, _11650));
                                        float _11746 = abs(_11725) * 2.0;
                                        _325 = _11746;
                                        float _11750 = _11731 + fma(_631, _11710, fma(_627, _11677, _11671));
                                        float _11756 = abs(_11740) * 2.0;
                                        _326 = _11756;
                                        float _11762 = abs(_11750) * 2.0;
                                        _327 = _11762;
                                        _328 = ((_326 <= 1.0) && (!((_325 > 1.0) || isnan(_325)))) && (_327 <= 1.0);
                                    }
                                    if ((!_328) && (!_311))
                                    {
                                        _273 = 0;
                                        _274 = 0.0;
                                        _275 = 0.0;
                                        _276 = 0.0;
                                        _277 = 0.0;
                                        _278 = 0.0;
                                        _279 = 0.0;
                                        _280 = 0.0;
                                        _281 = 0.0;
                                        _282 = 0.0;
                                        _283 = 0.0;
                                        _284 = 0.0;
                                        _285 = 0.0;
                                        _286 = 0.0;
                                        _287 = 0.0;
                                        _288 = 0.0;
                                        _289 = floatBitsToInt(_262);
                                        _290 = 0.0;
                                        _291 = 0.0;
                                        _292 = 0.0;
                                        _293 = 0.0;
                                        _294 = 0.0;
                                        _295 = 0.0;
                                        _296 = 0.0;
                                        _297 = 0.0;
                                        _298 = 0.0;
                                    }
                                    else
                                    {
                                        if (!_311)
                                        {
                                            float _11798 = (-uintBitsToFloat(_9506.x)) + 1.0;
                                            float _11815 = float(int(_9449.z >> 8u) & 255);
                                            float _11821 = float(floatBitsToInt(uintBitsToFloat(_9449.z)) & 255);
                                            float _11830 = (-_11815) + float(int(_9449.w >> 8u) & 255);
                                            float _11839 = (-_11821) + float(floatBitsToInt(_9457) & 255);
                                            float _11842 = float(int(_9449.z >> 16u) & 255);
                                            float _11845 = _11830 * 0.0039215688593685626983642578125;
                                            float _11851 = _11839 * 0.0039215688593685626983642578125;
                                            float _11861 = 1.0 / _11845;
                                            float _11873 = (-_11842) + float(int(_9449.w >> 16u) & 255);
                                            float _11881 = _11873 * 0.0039215688593685626983642578125;
                                            float _11884 = 1.0 / _11851;
                                            float _11887 = 1.0 / _11881;
                                            float _11891 = fma(_11815, -0.0039215688593685626983642578125, _325) * _11861;
                                            float _11894 = spvNClamp(_11891, 0.0, 1.0);
                                            float _11898 = _11894 * _11894;
                                            float _11902 = fma(_11821, -0.0039215688593685626983642578125, _326) * _11884;
                                            float _11905 = spvNClamp(_11902, 0.0, 1.0);
                                            float _11914 = fma(_11842, -0.0039215688593685626983642578125, _327) * _11887;
                                            float _11917 = spvNClamp(_11914, 0.0, 1.0);
                                            float _11928 = 0.0 + sqrt(fma(_11917, _11917, fma(_11905, _11905, _11898)));
                                            _273 = 0;
                                            _274 = 0.0;
                                            _275 = 0.0;
                                            _276 = 0.0;
                                            _277 = 0.0;
                                            _278 = 0.0;
                                            _279 = 0.0;
                                            _280 = 0.0;
                                            _281 = 0.0;
                                            _282 = 0.0;
                                            _283 = 0.0;
                                            _284 = 0.0;
                                            _285 = 0.0;
                                            _286 = 0.0;
                                            _287 = 0.0;
                                            _288 = 0.0;
                                            _289 = floatBitsToInt(fma(spvNClamp(_11928, 0.0, 1.0), _11798, uintBitsToFloat(_9506.x)));
                                            _290 = 0.0;
                                            _291 = 0.0;
                                            _292 = 0.0;
                                            _293 = 0.0;
                                            _294 = 0.0;
                                            _295 = 0.0;
                                            _296 = 0.0;
                                            _297 = 0.0;
                                            _298 = 0.0;
                                        }
                                        if (false || _311)
                                        {
                                            _311 = false;
                                            if (_9266 != 103u)
                                            {
                                                _273 = 0;
                                                _274 = _253;
                                                _275 = _252;
                                                _276 = _251;
                                                _277 = _254;
                                                _278 = _249;
                                                _279 = _248;
                                                _280 = _250;
                                                _281 = _255;
                                                _282 = _242;
                                                _283 = _244;
                                                _284 = _247;
                                                _285 = _243;
                                                _286 = _242;
                                                _287 = _243;
                                                _288 = _244;
                                                _289 = floatBitsToInt(_262);
                                                _290 = _255;
                                                _291 = _254;
                                                _292 = _253;
                                                _293 = _252;
                                                _294 = _251;
                                                _295 = _250;
                                                _296 = _249;
                                                _297 = _248;
                                                _298 = _247;
                                            }
                                            else
                                            {
                                                float _11954 = _1193 + (-uintBitsToFloat(_9449.y));
                                                float _11961 = _627 + (-uintBitsToFloat(_9449.x));
                                                float _11964 = 1.0 / uintBitsToFloat(_9506.w);
                                                float _11971 = _631 + (-uintBitsToFloat(_9449.z));
                                                float _11975 = _11954 * _11954;
                                                float _11984 = uintBitsToFloat(_9506.y) * _11954;
                                                float _11997 = inversesqrt(fma(_11971, _11971, fma(_11961, _11961, _11975)));
                                                float _12006 = fma(uintBitsToFloat(_9506.z), _11971, fma(uintBitsToFloat(_9506.x), _11961, _11984)) * _11964;
                                                float _12009 = spvNClamp(_12006, 0.0, 1.0);
                                                float _12031 = (-_1193) + fma(uintBitsToFloat(_9506.y), _12009, uintBitsToFloat(_9449.y));
                                                float _12038 = (-_627) + fma(uintBitsToFloat(_9506.x), _12009, uintBitsToFloat(_9449.x));
                                                float _12045 = (-_631) + fma(uintBitsToFloat(_9506.z), _12009, uintBitsToFloat(_9449.z));
                                                float _12049 = _11954 * _11997;
                                                float _12053 = _12031 * _12031;
                                                float _12057 = _11961 * _11997;
                                                float _12061 = _11971 * _11997;
                                                float _12071 = (-_1888) + (-_12049);
                                                float _12086 = (-_1908) + (-_12057);
                                                float _12096 = (-_1898) + (-_12061);
                                                float _12100 = _12071 * _12071;
                                                float _12112 = _6618 * (-_12049);
                                                float _12122 = spvNMax(fma(_12045, _12045, fma(_12038, _12038, _12053)), 9.9999997473787516355514526367188e-05);
                                                float _12149 = spvNClamp(fma(_6740, -_12061, fma(_6641, -_12057, _12112)), 0.0, 1.0);
                                                float _12152 = inversesqrt(fma(_12096, _12096, fma(_12086, _12086, _12100)));
                                                float _12155 = inversesqrt(_12122);
                                                float _12159 = uintBitsToFloat(_9392.w) * sqrt(_12122);
                                                float _12163 = _12159 * _12159;
                                                float _12167 = _12071 * _12152;
                                                float _12171 = _12086 * _12152;
                                                float _12181 = spvNClamp(fma(-_12163, _12163, 1.0), 0.0, 1.0);
                                                float _12185 = _12096 * _12152;
                                                float _12192 = _12049 * (-_12167);
                                                float _12196 = _12181 * _12181;
                                                float _12200 = _12031 * _12155;
                                                float _12204 = _12038 * _12155;
                                                float _12208 = _6618 * _12167;
                                                float _12220 = _6618 * _12200;
                                                float _12224 = _12045 * _12155;
                                                float _12233 = _12155 * _12155;
                                                float _12249 = spvNClamp(fma(-_12061, _12185, fma(-_12057, _12171, _12192)), 0.0, 1.0);
                                                float _12257 = spvNClamp(fma(_6740, _12185, fma(_6641, _12171, _12208)), 0.0, 1.0);
                                                float _12261 = _12233 * _12196;
                                                float _12266 = fma(_6740, _12224, fma(_6641, _12204, _12220));
                                                _273 = 1;
                                                _274 = _12257;
                                                _275 = _12149;
                                                _276 = _8914;
                                                _277 = _12249;
                                                _278 = _12266;
                                                _279 = 0.0;
                                                _280 = _12261;
                                                _281 = 0.0;
                                                _282 = _9397;
                                                _283 = _9399;
                                                _284 = 1.0;
                                                _285 = _9398;
                                                _286 = _9397;
                                                _287 = _9398;
                                                _288 = _9399;
                                                _289 = floatBitsToInt(_262);
                                                _290 = 0.0;
                                                _291 = _12249;
                                                _292 = _12257;
                                                _293 = _12149;
                                                _294 = _8914;
                                                _295 = _12261;
                                                _296 = _12266;
                                                _297 = 0.0;
                                                _298 = 1.0;
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
            _329 = _274;
            _330 = _275;
            _331 = _276;
            _332 = _277;
            _333 = _280;
            _334 = _283;
            _335 = _289;
            float _336 = _257;
            float _337 = _261;
            float _338 = _256;
            float _339 = _260;
            float _340 = _259;
            float _341 = _258;
            if (uint(_273 & 1) != 0u)
            {
                float _12302 = _8930 * _8930;
                float _12305 = fma(_8425, 0.5, 0.5);
                float _12318 = _12305 * 0.5;
                float _12322 = _12318 * _12305;
                float _12333 = (-_12322) + 1.0;
                float _12351 = 1.0 / fma(_12333, _330, _12322);
                float _12364 = fma(_332, -5.554729938507080078125, -6.9831600189208984375) * _332;
                float _12367 = 1.0 / fma(_12333, _331, _12322);
                float _12370 = 0.0 + _278;
                float _12377 = spvNClamp(_12370, 0.0, 1.0) + _279;
                float _12380 = 1.0 / spvNMax(fma(fma(_12302, _329, -_329), _329, 1.0), 9.9999999747524270787835121154785e-07);
                float _12385 = _12351 * 0.25;
                float _12389 = _12385 * _12367;
                float _12396 = _12377 * _224;
                float _12403 = _8930 * _12380;
                float _12407 = _12403 * _12403;
                float _12412 = _12407 * 0.3183098733425140380859375;
                float _12423 = _12412 * spvNMax(0.0, _12389);
                float _12427 = _12377 * _225;
                float _12431 = _12377 * _226;
                float _12436 = _12423 * _330;
                float _12440 = fma(exp2(_12364), 0.959999978542327880859375, 0.039999999105930328369140625) * _12436;
                float _12442 = _8974 ? _8900 : 1.0;
                float _12446 = _12442 * _333;
                float _12450 = _12442 * _281;
                float _12454 = _282 * _12446;
                float _12459 = _334 * _12446;
                float _12463 = _12440 * _12450;
                float _12467 = _12396 * _12454;
                float _12470 = _284 * 0.3183098733425140380859375;
                float _12474 = _12431 * _12459;
                float _12478 = _284 * _12463;
                float _12487 = _285 * _12446;
                float _12506 = _12427 * _12487;
                _336 = fma(_12474, _12470, _257);
                _337 = fma(_12506, _12470, _261);
                _338 = fma(_12467, _12470, _256);
                _339 = fma(_334, _12478, _260);
                _340 = fma(_285, _12478, _259);
                _341 = fma(_282, _12478, _258);
            }
            _342 = _336;
            _343 = _337;
            _344 = _338;
            _345 = _339;
            _346 = _340;
            _347 = _341;
        }
        int _12525 = _241 + 1;
        _348 = _12525 >= _8838;
        if (!_348)
        {
            _241 = _12525;
            _242 = _286;
            _243 = _287;
            _244 = _288;
            _245 = _285;
            _246 = _282;
            _247 = _298;
            _248 = _297;
            _249 = _296;
            _250 = _295;
            _251 = _294;
            _252 = _293;
            _253 = _292;
            _254 = _291;
            _255 = _290;
            _256 = _344;
            _257 = _342;
            _258 = _347;
            _259 = _346;
            _260 = _345;
            _261 = _343;
            _262 = intBitsToFloat(_335);
            _263 = _284;
            _264 = _334;
            _265 = _281;
            _266 = _333;
            _267 = _279;
            _268 = _278;
            _269 = _332;
            _270 = _331;
            _271 = _330;
            _272 = _329;
            do
            {
                bool _8974 = true;
                if (!_8974)
                {
                    _29 _8983 = _32(_42._m6[12u])._m0[5u];
                    float _8991 = (-_1888) + (-uintBitsToFloat(_8983._m0[3].y));
                    _29 _8998 = _32(_42._m6[12u])._m0[5u];
                    float _9006 = (-_1908) + (-uintBitsToFloat(_8998._m0[3].x));
                    _29 _9013 = _32(_42._m6[12u])._m0[5u];
                    float _9021 = (-_1898) + (-uintBitsToFloat(_9013._m0[3].z));
                    float _9025 = _8991 * _8991;
                    float _9038 = inversesqrt(fma(_9021, _9021, fma(_9006, _9006, _9025)));
                    float _9042 = _8991 * _9038;
                    float _9046 = _9006 * _9038;
                    float _9050 = _9021 * _9038;
                    float _9054 = _6618 * _9042;
                    _29 _9057 = _32(_42._m6[12u])._m0[5u];
                    float _9065 = _9042 * (-uintBitsToFloat(_9057._m0[3].y));
                    _29 _9073 = _32(_42._m6[12u])._m0[5u];
                    _29 _9093 = _32(_42._m6[12u])._m0[5u];
                    float _9101 = _6618 * (-uintBitsToFloat(_9093._m0[3].y));
                    _29 _9104 = _32(_42._m6[12u])._m0[5u];
                    _29 _9119 = _32(_42._m6[12u])._m0[5u];
                    _29 _9131 = _32(_42._m6[12u])._m0[5u];
                    float _9140 = fma(_6740, -uintBitsToFloat(_9131._m0[3].z), fma(_6641, -uintBitsToFloat(_9119._m0[3].x), _9101));
                    float _9143 = 0.0 + _9140;
                    _273 = 1;
                    _274 = spvNClamp(fma(_6740, _9050, fma(_6641, _9046, _9054)), 0.0, 1.0);
                    _275 = spvNClamp(_9143, 0.0, 1.0);
                    _276 = _8914;
                    _277 = spvNClamp(fma(_9050, -uintBitsToFloat(_9104._m0[3].z), fma(_9046, -uintBitsToFloat(_9073._m0[3].x), _9065)), 0.0, 1.0);
                    _278 = _9140;
                    _279 = 0.0;
                    _280 = 1.0;
                    _281 = 1.0;
                    _282 = _219;
                    _283 = _223;
                    _284 = _8908;
                    _285 = _222;
                    _286 = _242;
                    _287 = _243;
                    _288 = _244;
                    _289 = floatBitsToInt(_262);
                    _290 = _255;
                    _291 = _254;
                    _292 = _253;
                    _293 = _252;
                    _294 = _251;
                    _295 = _250;
                    _296 = _249;
                    _297 = _248;
                    _298 = _247;
                }
                else
                {
                    _29 _9155 = _32(_42._m6[10u])._m0[37u];
                    int _9160 = (((floatBitsToInt(_7191) + 1073741823) + _241) + int(_9155._m0[1].x)) << 2;
                    _29 _9162 = _32(_42._m6[8u])._m0[20u];
                    int _9166 = _9160 + int(_9162._m0[1].x);
                    _29 _9174 = _32(_42._m6[8u])._m0[20u];
                    uint _9179 = uint(_9166);
                    uint _9189 = _35(_42._m0)._m0[108u].x;
                    uint _9194 = _35(_42._m0)._m0[108u].y;
                    uint64_t _9204 = _10(((uint64_t(_9194) << 32u) | uint64_t(_9189)) + (uint64_t(((uint(int(_9174._m0[1].y) + (int((uint(_9166) < uint(_9160)) ? 4294967295u : 0u) & 1)) << 2u) | (_9179 >> 30u)) & 1023u) * 16ul))._m0;
                    uint _9209 = uintPointer(_9204 + uint64_t(_9179 & 1073741823u)).value;
                    float _9210 = uintBitsToFloat(_9209);
                    int _9215 = (floatBitsToInt(_9210) * 96) + 16;
                    _29 _9218 = _32(_42._m6[8u])._m0[20u];
                    int _9222 = _9215 + int(_9218._m0[2].x);
                    _29 _9231 = _32(_42._m6[8u])._m0[20u];
                    uint _9236 = uint(_9222);
                    uint _9246 = _35(_42._m0)._m0[108u].x;
                    uint _9251 = _35(_42._m0)._m0[108u].y;
                    uint64_t _9261 = _10(((uint64_t(_9251) << 32u) | uint64_t(_9246)) + (uint64_t(((uint(int(_9231._m0[2].y) + (int((uint(_9222) < uint(_9215)) ? 4294967295u : 0u) & 1)) << 2u) | (_9236 >> 30u)) & 1023u) * 16ul))._m0;
                    uint _9266 = uintPointer(_9261 + uint64_t(_9236 & 1073741823u)).value;
                    if (!(_9266 != 5u))
                    {
                        _273 = 0;
                        _274 = _272;
                        _275 = _271;
                        _276 = _270;
                        _277 = _269;
                        _278 = _268;
                        _279 = _267;
                        _280 = _266;
                        _281 = _265;
                        _282 = _246;
                        _283 = _264;
                        _284 = _263;
                        _285 = _245;
                        _286 = _242;
                        _287 = _243;
                        _288 = _244;
                        _289 = floatBitsToInt(_262);
                        _290 = _255;
                        _291 = _254;
                        _292 = _253;
                        _293 = _252;
                        _294 = _251;
                        _295 = _250;
                        _296 = _249;
                        _297 = _248;
                        _298 = _247;
                    }
                    else
                    {
                        int _9278 = (floatBitsToInt(_9210) * 96) + 32;
                        int _9281 = _9278 + 64;
                        int _9282 = _9278 + 16;
                        int _9283 = _9278 + 32;
                        int _9285 = _9278 + 48;
                        _29 _9287 = _32(_42._m6[8u])._m0[20u];
                        int _9291 = _9281 + int(_9287._m0[2].x);
                        _29 _9299 = _32(_42._m6[8u])._m0[20u];
                        int _9304 = _9291 + 4;
                        uint _9312 = uint(_9304);
                        uint _9322 = _35(_42._m0)._m0[108u].x;
                        uint _9327 = _35(_42._m0)._m0[108u].y;
                        uint64_t _9337 = _10(((uint64_t(_9327) << 32u) | uint64_t(_9322)) + (uint64_t(((uint((int(_9299._m0[2].y) + (int((uint(_9291) < uint(_9281)) ? 4294967295u : 0u) & 1)) + (int((uint(_9304) < uint(_9291)) ? 4294967295u : 0u) & 1)) << 2u) | (_9312 >> 30u)) & 1023u) * 16ul))._m0;
                        uint _9342 = uintPointer(_9337 + uint64_t(_9312 & 1073741823u)).value;
                        _29 _9345 = _32(_42._m6[8u])._m0[20u];
                        int _9349 = _9278 + int(_9345._m0[2].x);
                        _29 _9357 = _32(_42._m6[8u])._m0[20u];
                        uint _9362 = uint(_9349);
                        uint _9372 = _35(_42._m0)._m0[108u].x;
                        uint _9377 = _35(_42._m0)._m0[108u].y;
                        uint64_t _9387 = _10(((uint64_t(_9377) << 32u) | uint64_t(_9372)) + (uint64_t(((uint(int(_9357._m0[2].y) + (int((uint(_9349) < uint(_9278)) ? 4294967295u : 0u) & 1)) << 2u) | (_9362 >> 30u)) & 1023u) * 16ul))._m0;
                        uvec4 _9392 = uvec4Pointer(_9387 + uint64_t(_9362 & 1073741823u)).value;
                        float _9397 = uintBitsToFloat(_9392.x);
                        float _9398 = uintBitsToFloat(_9392.y);
                        float _9399 = uintBitsToFloat(_9392.z);
                        _29 _9402 = _32(_42._m6[8u])._m0[20u];
                        int _9406 = _9282 + int(_9402._m0[2].x);
                        _29 _9414 = _32(_42._m6[8u])._m0[20u];
                        uint _9419 = uint(_9406);
                        uint _9429 = _35(_42._m0)._m0[108u].x;
                        uint _9434 = _35(_42._m0)._m0[108u].y;
                        uint64_t _9444 = _10(((uint64_t(_9434) << 32u) | uint64_t(_9429)) + (uint64_t(((uint(int(_9414._m0[2].y) + (int((uint(_9406) < uint(_9282)) ? 4294967295u : 0u) & 1)) << 2u) | (_9419 >> 30u)) & 1023u) * 16ul))._m0;
                        uvec4 _9449 = uvec4Pointer(_9444 + uint64_t(_9419 & 1073741823u)).value;
                        float _9457 = uintBitsToFloat(_9449.w);
                        _29 _9459 = _32(_42._m6[8u])._m0[20u];
                        int _9463 = _9283 + int(_9459._m0[2].x);
                        _29 _9471 = _32(_42._m6[8u])._m0[20u];
                        uint _9476 = uint(_9463);
                        uint _9486 = _35(_42._m0)._m0[108u].x;
                        uint _9491 = _35(_42._m0)._m0[108u].y;
                        uint64_t _9501 = _10(((uint64_t(_9491) << 32u) | uint64_t(_9486)) + (uint64_t(((uint(int(_9471._m0[2].y) + (int((uint(_9463) < uint(_9283)) ? 4294967295u : 0u) & 1)) << 2u) | (_9476 >> 30u)) & 1023u) * 16ul))._m0;
                        uvec4 _9506 = uvec4Pointer(_9501 + uint64_t(_9476 & 1073741823u)).value;
                        _29 _9516 = _32(_42._m6[8u])._m0[20u];
                        int _9520 = _9285 + int(_9516._m0[2].x);
                        _29 _9528 = _32(_42._m6[8u])._m0[20u];
                        uint _9533 = uint(_9520);
                        uint _9543 = _35(_42._m0)._m0[108u].x;
                        uint _9548 = _35(_42._m0)._m0[108u].y;
                        uint64_t _9558 = _10(((uint64_t(_9548) << 32u) | uint64_t(_9543)) + (uint64_t(((uint(int(_9528._m0[2].y) + (int((uint(_9520) < uint(_9285)) ? 4294967295u : 0u) & 1)) << 2u) | (_9533 >> 30u)) & 1023u) * 16ul))._m0;
                        uvec4 _9563 = uvec4Pointer(_9558 + uint64_t(_9533 & 1073741823u)).value;
                        if (!(_9266 != 0u))
                        {
                            float _9581 = _1193 + (-uintBitsToFloat(_9449.y));
                            float _9588 = _627 + (-uintBitsToFloat(_9449.x));
                            float _9595 = _631 + (-uintBitsToFloat(_9449.z));
                            float _9599 = _9581 * _9581;
                            float _9609 = fma(_9595, _9595, fma(_9588, _9588, _9599));
                            float _9612 = inversesqrt(_9609);
                            float _9616 = _9581 * _9612;
                            float _9620 = _9588 * _9612;
                            float _9624 = _9595 * _9612;
                            float _9634 = (-_1888) + (-_9616);
                            float _9644 = (-_1908) + (-_9620);
                            float _9647 = sqrt(_9609);
                            float _9657 = (-_1898) + (-_9624);
                            float _9661 = _9634 * _9634;
                            float _9674 = inversesqrt(fma(_9657, _9657, fma(_9644, _9644, _9661)));
                            float _9683 = uintBitsToFloat(_9392.w) * _9647;
                            float _9690 = _6618 * (-_9616);
                            float _9699 = _9683 * _9683;
                            float _9710 = 1.0 / fma(uintBitsToFloat(_9506.z), _9609, fma(uintBitsToFloat(_9506.y), _9647, uintBitsToFloat(_9506.x)));
                            float _9720 = spvNClamp(fma(-_9699, _9699, 1.0), 0.0, 1.0);
                            float _9724 = _9720 * _9720;
                            float _9728 = _9634 * _9674;
                            float _9732 = _9644 * _9674;
                            float _9736 = _9657 * _9674;
                            float _9743 = _9616 * (-_9728);
                            float _9747 = _6618 * _9728;
                            float _9768 = fma(_6740, -_9624, fma(_6641, -_9620, _9690));
                            float _9772 = _9724 * _9710;
                            float _9783 = spvNClamp(fma(-_9624, _9736, fma(-_9620, _9732, _9743)), 0.0, 1.0);
                            float _9791 = spvNClamp(fma(_6740, _9736, fma(_6641, _9732, _9747)), 0.0, 1.0);
                            float _9794 = 0.0 + _9768;
                            float _9797 = spvNClamp(_9794, 0.0, 1.0);
                            _273 = 1;
                            _274 = _9791;
                            _275 = _9797;
                            _276 = _8914;
                            _277 = _9783;
                            _278 = _9768;
                            _279 = 0.0;
                            _280 = _9772;
                            _281 = _9772;
                            _282 = _9397;
                            _283 = _9399;
                            _284 = 1.0;
                            _285 = _9398;
                            _286 = _9397;
                            _287 = _9398;
                            _288 = _9399;
                            _289 = floatBitsToInt(_262);
                            _290 = _9772;
                            _291 = _9783;
                            _292 = _9791;
                            _293 = _9797;
                            _294 = _8914;
                            _295 = _9772;
                            _296 = _9768;
                            _297 = 0.0;
                            _298 = 1.0;
                        }
                        else
                        {
                            if (!(_9266 != 1u))
                            {
                                float _9810 = _1193 + (-uintBitsToFloat(_9449.y));
                                float _9817 = _627 + (-uintBitsToFloat(_9449.x));
                                float _9824 = _631 + (-uintBitsToFloat(_9449.z));
                                float _9827 = 1.0 / uintBitsToFloat(_9342);
                                float _9831 = _9810 * _9810;
                                float _9846 = fma(_9824, _9824, fma(_9817, _9817, _9831));
                                float _9849 = inversesqrt(_9846);
                                float _9853 = _9810 * _9849;
                                float _9857 = _9817 * _9849;
                                float _9861 = _9824 * _9849;
                                float _9864 = sqrt(_9846);
                                float _9874 = (-_1888) + (-_9853);
                                float _9884 = (-_1908) + (-_9857);
                                float _9894 = (-_1898) + (-_9861);
                                float _9898 = uintBitsToFloat(_9563.y) * _9853;
                                float _9902 = _9874 * _9874;
                                float _9917 = fma(uintBitsToFloat(_9563.z), _9861, fma(uintBitsToFloat(_9563.x), _9857, _9898));
                                float _9926 = _9864 * _9827;
                                float _9929 = spvNClamp(_9926, 0.0, 1.0);
                                bool _9939 = ((_9917 >= uintBitsToFloat(_9506.w)) || isnan(_9917)) || isnan(uintBitsToFloat(_9506.w));
                                float _9941 = inversesqrt(fma(_9894, _9894, fma(_9884, _9884, _9902)));
                                float _9945 = _9929 * _9929;
                                float _9949 = _9945 * _9945;
                                float _9960 = _9945 * _9949;
                                float _9964 = _9874 * _9941;
                                float _9968 = _9894 * _9941;
                                float _9975 = _6618 * (-_9853);
                                float _9979 = _9884 * _9941;
                                float _9986 = _9853 * (-_9964);
                                float _299 = _9853;
                                if (!_9939)
                                {
                                    _299 = 0.0;
                                }
                                float _300 = _299;
                                if (_9939)
                                {
                                    bool _10002 = ((uintBitsToFloat(_9449.w) >= _9917) || isnan(uintBitsToFloat(_9449.w))) || isnan(_9917);
                                    float _301 = _9457;
                                    if (_10002)
                                    {
                                        float _10010 = uintBitsToFloat(_9449.w) + (-uintBitsToFloat(_9506.w));
                                        _301 = _10010;
                                    }
                                    float _302 = uintBitsToFloat(_9506.w);
                                    if (_10002)
                                    {
                                        float _10020 = (-uintBitsToFloat(_9506.w)) + _9917;
                                        _302 = _10020;
                                    }
                                    float _303 = _299;
                                    if (_10002)
                                    {
                                        float _10026 = 1.0 / _301;
                                        _303 = _10026;
                                    }
                                    float _304 = _302;
                                    if (_10002)
                                    {
                                        float _10033 = _302 * _303;
                                        _304 = spvNClamp(_10033, 0.0, 1.0);
                                    }
                                    float _305 = _303;
                                    if (!_10002)
                                    {
                                        _305 = 1.0;
                                    }
                                    float _306 = _9917;
                                    if (_10002)
                                    {
                                        _306 = log2(abs(_304));
                                    }
                                    float _307 = uintBitsToFloat(_9563.w);
                                    if (_10002)
                                    {
                                        float _10056 = uintBitsToFloat(_9563.w) * _306;
                                        _307 = _10056;
                                    }
                                    float _308 = _305;
                                    if (_10002)
                                    {
                                        _308 = exp2(_307);
                                    }
                                    _300 = _308;
                                }
                                bool _10067 = _300 > 0.0;
                                float _10070 = _6618 * _9964;
                                float _10090 = _9960 * fma(_9929, -6.0, 7.0);
                                float _10103 = fma(_6740, -_9861, fma(_6641, -_9857, _9975));
                                float _10114 = spvNClamp(fma(-_9861, _9968, fma(-_9857, _9979, _9986)), 0.0, 1.0);
                                float _10122 = spvNClamp(fma(_6740, _9968, fma(_6641, _9979, _10070)), 0.0, 1.0);
                                float _309 = _9941;
                                if (!_10067)
                                {
                                    _309 = 0.0;
                                }
                                float _310 = _309;
                                if (_10067)
                                {
                                    float _10138 = uintBitsToFloat(_9392.w) * _9864;
                                    float _10147 = _10138 * _10138;
                                    float _10150 = 1.0 / fma(uintBitsToFloat(_9506.z), _9846, fma(uintBitsToFloat(_9506.y), _9864, uintBitsToFloat(_9506.x)));
                                    float _10160 = spvNClamp(fma(-_10147, _10147, 1.0), 0.0, 1.0);
                                    float _10164 = _10160 * _10160;
                                    float _10168 = _10164 * _10150;
                                    float _10172 = _10168 * _300;
                                    _310 = _10172;
                                }
                                float _10177 = (((uintBitsToFloat(_9342) != 0.0) || isnan(uintBitsToFloat(_9342))) ? _10090 : 1.0) * _310;
                                float _10180 = 0.0 + _10103;
                                float _10183 = spvNClamp(_10180, 0.0, 1.0);
                                _273 = 1;
                                _274 = _10122;
                                _275 = _10183;
                                _276 = _8914;
                                _277 = _10114;
                                _278 = _10103;
                                _279 = 0.0;
                                _280 = _10177;
                                _281 = _10177;
                                _282 = _9397;
                                _283 = _9399;
                                _284 = 1.0;
                                _285 = _9398;
                                _286 = _9397;
                                _287 = _9398;
                                _288 = _9399;
                                _289 = floatBitsToInt(_262);
                                _290 = _10177;
                                _291 = _10114;
                                _292 = _10122;
                                _293 = _10183;
                                _294 = _8914;
                                _295 = _10177;
                                _296 = _10103;
                                _297 = 0.0;
                                _298 = 1.0;
                            }
                            else
                            {
                                if (!(_9266 != 2u))
                                {
                                    float _10196 = _1193 + (-uintBitsToFloat(_9449.y));
                                    float _10203 = _627 + (-uintBitsToFloat(_9449.x));
                                    float _10210 = _631 + (-uintBitsToFloat(_9449.z));
                                    float _10214 = _10196 * _10196;
                                    float _10224 = fma(_10210, _10210, fma(_10203, _10203, _10214));
                                    float _10227 = _8892 * 2.0;
                                    float _10230 = inversesqrt(_10224);
                                    float _10235 = fma(_6641, _10227, _1908);
                                    float _10240 = fma(_6618, _10227, _1888);
                                    float _10245 = fma(_6740, _10227, _1898);
                                    float _10248 = sqrt(_10224);
                                    float _10252 = _10203 * _10230;
                                    float _10256 = _10196 * _10230;
                                    float _10260 = _10210 * _10230;
                                    float _10267 = _6618 * (-_10256);
                                    float _10271 = _10248 * _10252;
                                    float _10275 = _10248 * _10256;
                                    float _10279 = _10248 * _10260;
                                    float _10283 = _10271 * _10235;
                                    float _10302 = fma(-_10279, _10245, fma(-_10275, _10240, -_10283));
                                    float _10307 = fma(_10240, _10302, _10275);
                                    float _10312 = fma(_10235, _10302, _10271);
                                    float _10317 = fma(_10245, _10302, _10279);
                                    float _10321 = _10307 * _10307;
                                    float _10330 = uintBitsToFloat(_9449.w) * _10248;
                                    float _10354 = fma(_6740, -_10260, fma(_6641, -_10252, _10267));
                                    float _10363 = (-abs(_10354)) + 1.0;
                                    float _10368 = spvNMax(_10363, 9.9999999747524270787835121154785e-07);
                                    float _10371 = 1.0 / _10368;
                                    float _10375 = uintBitsToFloat(_9449.w) * sqrt(fma(_10317, _10317, fma(_10312, _10312, _10321)));
                                    float _10378 = spvNMax(_10330, 1.0);
                                    float _10381 = 1.0 / _10375;
                                    float _10385 = _10378 * _10378;
                                    float _10396 = _10371 * (-3.1415927410125732421875);
                                    float _10399 = 0.0 + _10381;
                                    float _10402 = spvNClamp(_10399, 0.0, 1.0);
                                    float _10405 = 1.0 / _10330;
                                    float _10413 = fma(_10307, _10402, -_10275);
                                    float _10421 = fma(_10312, _10402, -_10271);
                                    float _10429 = fma(_10317, _10402, -_10279);
                                    float _10433 = _10413 * _10413;
                                    float _10437 = _10396 * log2(abs(_10378));
                                    float _10453 = inversesqrt(fma(_10429, _10429, fma(_10421, _10421, _10433)));
                                    float _10459 = (-exp2(_10437)) + 1.0;
                                    float _10466 = _10413 * _10453;
                                    float _10470 = _10421 * _10453;
                                    float _10474 = _10429 * _10453;
                                    float _10481 = (-_1888) + _10466;
                                    float _10488 = (-_1908) + _10470;
                                    float _10495 = (-_1898) + _10474;
                                    float _10498 = 1.0 / _10385;
                                    float _10502 = _10481 * _10481;
                                    float _10516 = uintBitsToFloat(_9392.w) * _10248;
                                    float _10522 = (-sqrt(_10459)) + 1.0;
                                    float _10525 = inversesqrt(fma(_10495, _10495, fma(_10488, _10488, _10502)));
                                    float _10529 = _10516 * _10516;
                                    float _10532 = _10368 * 0.5;
                                    float _10536 = _10532 * _10522;
                                    float _10555 = spvNClamp(fma(-_10529, _10529, 1.0), 0.0, 1.0);
                                    float _10559 = _10385 * _10536;
                                    float _10563 = _6618 * _10466;
                                    float _10566 = 1.0 / spvNClamp(fma(_10405, 0.3333333432674407958984375, _8930), 0.0, 1.0);
                                    float _10570 = _10555 * _10555;
                                    float _10579 = _10570 * _10498;
                                    float _10587 = spvNClamp(fma(_6740, _10474, fma(_6641, _10470, _10563)), 0.0, 1.0);
                                    float _10591 = _10481 * _10525;
                                    float _10595 = _10488 * _10525;
                                    float _10599 = _10495 * _10525;
                                    float _10603 = _10466 * _10591;
                                    float _10607 = _6618 * _10591;
                                    float _10611 = _8930 * _10566;
                                    float _10625 = _10611 * _10611;
                                    float _10633 = spvNClamp(fma(_10474, _10599, fma(_10470, _10595, _10603)), 0.0, 1.0);
                                    float _10641 = spvNClamp(fma(_6740, _10599, fma(_6641, _10595, _10607)), 0.0, 1.0);
                                    float _10645 = _10625 * _10579;
                                    _273 = 1;
                                    _274 = _10641;
                                    _275 = _10587;
                                    _276 = _8914;
                                    _277 = _10633;
                                    _278 = _10354;
                                    _279 = _10559;
                                    _280 = _10579;
                                    _281 = _10645;
                                    _282 = _9397;
                                    _283 = _9399;
                                    _284 = 1.0;
                                    _285 = _9398;
                                    _286 = _9397;
                                    _287 = _9398;
                                    _288 = _9399;
                                    _289 = floatBitsToInt(_262);
                                    _290 = _10645;
                                    _291 = _10633;
                                    _292 = _10641;
                                    _293 = _10587;
                                    _294 = _8914;
                                    _295 = _10579;
                                    _296 = _10354;
                                    _297 = _10559;
                                    _298 = 1.0;
                                }
                                else
                                {
                                    uint _10657 = uint(int(min(uint(floatBitsToInt(uintBitsToFloat(_9266)) + (-100)), 4u)) << 2) >> 2u;
                                    uint _10661 = _26(_42._m6[9u])._m0[_10657 >> 2u][_10657 & 3u];
                                    if (!(_10661 == 31152u))
                                    {
                                        _311 = _10661 == 34368u;
                                        if (!_311)
                                        {
                                            _312 = _10661 == 32784u;
                                            if (!_312)
                                            {
                                                uint _10686 = _35(_42._m0)._m0[100u].x;
                                                float _10687 = uintBitsToFloat(_10686);
                                                int _313 = floatBitsToInt(_1898);
                                                int _314 = floatBitsToInt(_1888);
                                                int _315 = floatBitsToInt(_1908);
                                                int _316 = floatBitsToInt(_1801);
                                                if (_10686 != 0u)
                                                {
                                                    int _10698 = floatBitsToInt(_10687) & 255;
                                                    int _317 = floatBitsToInt(_1898);
                                                    if (uint(_10698) != 0u)
                                                    {
                                                        int _10712 = (123 - _10698) << 23;
                                                        float _10719 = spvNClamp(_1898, 0.0, 1.0) * uintBitsToFloat(uint((_10698 + 131) << 23));
                                                        float _10722 = floor(_10719);
                                                        if (uint(_10698) > 10u)
                                                        {
                                                            float _10732 = _10722 * 0.0625;
                                                            float _10735 = floor(_10732);
                                                            float _10742 = _10732 + (-_10735);
                                                            float _10747 = _10722 * uintBitsToFloat(uint(_10712));
                                                            float _10754 = _10742 + (-_10747);
                                                            float _10759 = _10754 + (-0.5);
                                                            float _10766 = _10735 + ceil(_10759);
                                                            _318 = _10766;
                                                        }
                                                        else
                                                        {
                                                            float _10769 = _10722 * 0.0625;
                                                            float _10772 = _10769 + (-0.5);
                                                            float _10777 = _10722 * uintBitsToFloat(uint(_10712));
                                                            float _10784 = _10772 + (-_10777);
                                                            _318 = ceil(_10784);
                                                        }
                                                        float _10797 = _318 / float(uint((1 << _10698) - 1));
                                                        _317 = floatBitsToInt(_10797);
                                                    }
                                                    int _10802 = floatBitsToInt(_10687) & 255;
                                                    int _319 = floatBitsToInt(_1888);
                                                    if (uint(_10802) != 0u)
                                                    {
                                                        int _10811 = (123 - _10802) << 23;
                                                        float _10818 = spvNClamp(_1888, 0.0, 1.0) * uintBitsToFloat(uint((_10802 + 131) << 23));
                                                        float _10821 = floor(_10818);
                                                        if (uint(_10802) > 10u)
                                                        {
                                                            float _10829 = _10821 * 0.0625;
                                                            float _10832 = floor(_10829);
                                                            float _10839 = _10829 + (-_10832);
                                                            float _10844 = _10821 * uintBitsToFloat(uint(_10811));
                                                            float _10851 = _10839 + (-_10844);
                                                            float _10854 = _10851 + (-0.5);
                                                            float _10861 = _10832 + ceil(_10854);
                                                            _320 = _10861;
                                                        }
                                                        else
                                                        {
                                                            float _10864 = _10821 * 0.0625;
                                                            float _10867 = _10864 + (-0.5);
                                                            float _10872 = _10821 * uintBitsToFloat(uint(_10811));
                                                            float _10879 = _10867 + (-_10872);
                                                            _320 = ceil(_10879);
                                                        }
                                                        float _10892 = _320 / float(uint((1 << _10802) - 1));
                                                        _319 = floatBitsToInt(_10892);
                                                    }
                                                    int _10897 = floatBitsToInt(_10687) & 255;
                                                    int _321 = floatBitsToInt(_1908);
                                                    if (uint(_10897) != 0u)
                                                    {
                                                        int _10906 = (123 - _10897) << 23;
                                                        float _10913 = spvNClamp(_1908, 0.0, 1.0) * uintBitsToFloat(uint((_10897 + 131) << 23));
                                                        float _10916 = floor(_10913);
                                                        if (uint(_10897) > 10u)
                                                        {
                                                            float _10924 = _10916 * 0.0625;
                                                            float _10927 = floor(_10924);
                                                            float _10934 = _10924 + (-_10927);
                                                            float _10939 = _10916 * uintBitsToFloat(uint(_10906));
                                                            float _10946 = _10934 + (-_10939);
                                                            float _10949 = _10946 + (-0.5);
                                                            float _10956 = _10927 + ceil(_10949);
                                                            _322 = _10956;
                                                        }
                                                        else
                                                        {
                                                            float _10959 = _10916 * 0.0625;
                                                            float _10962 = _10959 + (-0.5);
                                                            float _10967 = _10916 * uintBitsToFloat(uint(_10906));
                                                            float _10974 = _10962 + (-_10967);
                                                            _322 = ceil(_10974);
                                                        }
                                                        float _10987 = _322 / float(uint((1 << _10897) - 1));
                                                        _321 = floatBitsToInt(_10987);
                                                    }
                                                    int _10993 = int(_10686 >> 8u) & 255;
                                                    int _323 = floatBitsToInt(_1801);
                                                    if (uint(_10993) != 0u)
                                                    {
                                                        if (uint(_10993) == 2u)
                                                        {
                                                            float _11010 = spvNClamp(_1801, 0.0, 1.0) * 16384.0;
                                                            float _11013 = floor(_11010);
                                                            float _11016 = _11013 * 0.0625;
                                                            float _11019 = _11016 + (-0.5);
                                                            float _11024 = _11013 * 6.103515625e-05;
                                                            float _11031 = _11019 + (-_11024);
                                                            float _11034 = ceil(_11031);
                                                            float _11042 = 0.0 + ((_11034 < 192.0) ? 0.0 : 1.0);
                                                            float _11051 = _11042 + ((_11034 < 512.0) ? 0.0 : 1.0);
                                                            float _11060 = _11051 + ((_11034 < 832.0) ? 0.0 : 1.0);
                                                            float _11065 = _11060 / 3.0;
                                                            _323 = floatBitsToInt(_11065);
                                                        }
                                                        else
                                                        {
                                                            int _11071 = (123 - _10993) << 23;
                                                            float _11078 = spvNClamp(_1801, 0.0, 1.0) * uintBitsToFloat(uint((_10993 + 131) << 23));
                                                            float _11081 = floor(_11078);
                                                            if (uint(_10993) > 10u)
                                                            {
                                                                float _11089 = _11081 * 0.0625;
                                                                float _11092 = floor(_11089);
                                                                float _11099 = _11089 + (-_11092);
                                                                float _11104 = _11081 * uintBitsToFloat(uint(_11071));
                                                                float _11111 = _11099 + (-_11104);
                                                                float _11114 = _11111 + (-0.5);
                                                                float _11121 = _11092 + ceil(_11114);
                                                                _324 = _11121;
                                                            }
                                                            else
                                                            {
                                                                float _11124 = _11081 * 0.0625;
                                                                float _11127 = _11124 + (-0.5);
                                                                float _11132 = _11081 * uintBitsToFloat(uint(_11071));
                                                                float _11139 = _11127 + (-_11132);
                                                                _324 = ceil(_11139);
                                                            }
                                                            float _11152 = _324 / float(uint((1 << _10993) - 1));
                                                            _323 = floatBitsToInt(_11152);
                                                        }
                                                    }
                                                    _313 = _317;
                                                    _314 = _319;
                                                    _315 = _321;
                                                    _316 = _323;
                                                }
                                                _93.x = uintBitsToFloat(uint(_313));
                                                _93.y = uintBitsToFloat(uint(_314));
                                                _93.z = uintBitsToFloat(uint(_315));
                                                _93.w = uintBitsToFloat(uint(_316));
                                                return;
                                            }
                                        }
                                    }
                                    if (!_311)
                                    {
                                        if (!_312)
                                        {
                                            float _11185 = _1193 + (-uintBitsToFloat(_9449.y));
                                            float _11192 = _627 + (-uintBitsToFloat(_9449.x));
                                            float _11199 = _631 + (-uintBitsToFloat(_9449.z));
                                            float _11202 = _8892 * 2.0;
                                            float _11206 = _11185 * _11185;
                                            float _11211 = fma(_6641, _11202, _1908);
                                            float _11221 = fma(_6618, _11202, _1888);
                                            float _11226 = fma(_6740, _11202, _1898);
                                            float _11231 = fma(_11199, _11199, fma(_11192, _11192, _11206));
                                            float _11234 = inversesqrt(_11231);
                                            float _11237 = sqrt(_11231);
                                            float _11241 = _11192 * _11234;
                                            float _11245 = _11185 * _11234;
                                            float _11249 = _11199 * _11234;
                                            float _11253 = _11237 * _11241;
                                            float _11257 = _11237 * _11245;
                                            float _11261 = _11237 * _11249;
                                            float _11268 = (-uintBitsToFloat(_9342)) + _11237;
                                            float _11272 = _11253 * _11211;
                                            float _11288 = spvNMax(_11268, 0.001000000047497451305389404296875);
                                            float _11296 = fma(-_11261, _11226, fma(-_11257, _11221, -_11272));
                                            float _11305 = fma(_11221, _11296, _11257);
                                            float _11310 = fma(_11211, _11296, _11253);
                                            float _11315 = fma(_11226, _11296, _11261);
                                            float _11319 = _11305 * _11305;
                                            float _11322 = 1.0 / fma(_11288, _11288, 1.0);
                                            float _11339 = uintBitsToFloat(_9449.w) * sqrt(fma(_11315, _11315, fma(_11310, _11310, _11319)));
                                            float _11342 = 1.0 / _11339;
                                            float _11345 = 0.0 + _11342;
                                            float _11348 = spvNClamp(_11345, 0.0, 1.0);
                                            float _11356 = fma(_11305, _11348, -_11257);
                                            float _11364 = fma(_11310, _11348, -_11253);
                                            float _11372 = fma(_11315, _11348, -_11261);
                                            float _11376 = uintBitsToFloat(_9449.w) * _11237;
                                            float _11380 = _11356 * _11356;
                                            float _11384 = uintBitsToFloat(_9392.w) * _11237;
                                            float _11392 = 1.0 / _11376;
                                            float _11400 = inversesqrt(fma(_11372, _11372, fma(_11364, _11364, _11380)));
                                            float _11410 = 1.0 / spvNClamp(fma(_11392, 0.3333333432674407958984375, _8930), 0.0, 1.0);
                                            float _11414 = _11356 * _11400;
                                            float _11418 = _11364 * _11400;
                                            float _11422 = _11372 * _11400;
                                            float _11429 = _6618 * (-_11245);
                                            float _11436 = (-_1888) + _11414;
                                            float _11443 = (-_1908) + _11418;
                                            float _11450 = (-_1898) + _11422;
                                            float _11454 = _11436 * _11436;
                                            float _11481 = _8930 * _11410;
                                            float _11485 = _11384 * _11384;
                                            float _11501 = _11481 * _11481;
                                            float _11511 = spvNClamp(fma(-_11485, _11485, 1.0), 0.0, 1.0);
                                            float _11514 = inversesqrt(fma(_11450, _11450, fma(_11443, _11443, _11454)));
                                            float _11518 = fma(spvNClamp(fma(_8425, 2.1276595592498779296875, -0.063829787075519561767578125), 0.0, 1.0), 0.670000016689300537109375, 0.02999999932944774627685546875) * _11322;
                                            float _11526 = fma(_6740, -_11249, fma(_6641, -_11241, _11429));
                                            float _11530 = _11511 * _11511;
                                            float _11534 = _11501 * _11518;
                                            float _11538 = _11530 * _11322;
                                            float _11542 = _11530 * _11534;
                                            float _11546 = _11436 * _11514;
                                            float _11550 = _6618 * _11414;
                                            float _11554 = _11443 * _11514;
                                            float _11558 = _11450 * _11514;
                                            float _11562 = _11414 * _11546;
                                            float _11566 = _6618 * _11546;
                                            float _11589 = spvNClamp(fma(_6740, _11422, fma(_6641, _11418, _11550)), 0.0, 1.0);
                                            float _11597 = spvNClamp(fma(_11422, _11558, fma(_11418, _11554, _11562)), 0.0, 1.0);
                                            float _11605 = spvNClamp(fma(_6740, _11558, fma(_6641, _11554, _11566)), 0.0, 1.0);
                                            _273 = 1;
                                            _274 = _11605;
                                            _275 = _11589;
                                            _276 = _8914;
                                            _277 = _11597;
                                            _278 = _11526;
                                            _279 = 0.0;
                                            _280 = _11538;
                                            _281 = _11542;
                                            _282 = _9397;
                                            _283 = _9399;
                                            _284 = 1.0;
                                            _285 = _9398;
                                            _286 = _9397;
                                            _287 = _9398;
                                            _288 = _9399;
                                            _289 = floatBitsToInt(_262);
                                            _290 = _11542;
                                            _291 = _11597;
                                            _292 = _11605;
                                            _293 = _11589;
                                            _294 = _8914;
                                            _295 = _11538;
                                            _296 = _11526;
                                            _297 = 0.0;
                                            _298 = 1.0;
                                        }
                                    }
                                    if ((false || _312) || _311)
                                    {
                                        if (!_311)
                                        {
                                            _312 = false;
                                            float _11624 = (-0.0) + unpackHalf2x16(_9392.z).y;
                                            float _11630 = (-0.0) + unpackHalf2x16(_9392.x).y;
                                            float _11636 = (-0.0) + unpackHalf2x16(_9392.z).x;
                                            float _11640 = _1193 * _11624;
                                            float _11646 = (-0.0) + unpackHalf2x16(_9449.x).y;
                                            float _11650 = _1193 * _11630;
                                            float _11656 = (-0.0) + unpackHalf2x16(_9392.x).x;
                                            float _11667 = (-0.0) + unpackHalf2x16(_9392.w).x;
                                            float _11671 = _1193 * _11646;
                                            float _11677 = (-0.0) + unpackHalf2x16(_9449.x).x;
                                            float _11688 = (-0.0) + unpackHalf2x16(_9392.y).x;
                                            float _11699 = (-0.0) + unpackHalf2x16(_9392.w).y;
                                            float _11710 = (-0.0) + unpackHalf2x16(_9449.y).x;
                                            float _11721 = (-0.0) + unpackHalf2x16(_9392.y).y;
                                            float _11725 = _11699 + fma(_631, _11667, fma(_627, _11636, _11640));
                                            float _11731 = (-0.0) + unpackHalf2x16(_9449.y).y;
                                            float _11740 = _11721 + fma(_631, _11688, fma(_627, _11656, _11650));
                                            float _11746 = abs(_11725) * 2.0;
                                            _325 = _11746;
                                            float _11750 = _11731 + fma(_631, _11710, fma(_627, _11677, _11671));
                                            float _11756 = abs(_11740) * 2.0;
                                            _326 = _11756;
                                            float _11762 = abs(_11750) * 2.0;
                                            _327 = _11762;
                                            _328 = ((_326 <= 1.0) && (!((_325 > 1.0) || isnan(_325)))) && (_327 <= 1.0);
                                        }
                                        if ((!_328) && (!_311))
                                        {
                                            _273 = 0;
                                            _274 = 0.0;
                                            _275 = 0.0;
                                            _276 = 0.0;
                                            _277 = 0.0;
                                            _278 = 0.0;
                                            _279 = 0.0;
                                            _280 = 0.0;
                                            _281 = 0.0;
                                            _282 = 0.0;
                                            _283 = 0.0;
                                            _284 = 0.0;
                                            _285 = 0.0;
                                            _286 = 0.0;
                                            _287 = 0.0;
                                            _288 = 0.0;
                                            _289 = floatBitsToInt(_262);
                                            _290 = 0.0;
                                            _291 = 0.0;
                                            _292 = 0.0;
                                            _293 = 0.0;
                                            _294 = 0.0;
                                            _295 = 0.0;
                                            _296 = 0.0;
                                            _297 = 0.0;
                                            _298 = 0.0;
                                        }
                                        else
                                        {
                                            if (!_311)
                                            {
                                                float _11798 = (-uintBitsToFloat(_9506.x)) + 1.0;
                                                float _11815 = float(int(_9449.z >> 8u) & 255);
                                                float _11821 = float(floatBitsToInt(uintBitsToFloat(_9449.z)) & 255);
                                                float _11830 = (-_11815) + float(int(_9449.w >> 8u) & 255);
                                                float _11839 = (-_11821) + float(floatBitsToInt(_9457) & 255);
                                                float _11842 = float(int(_9449.z >> 16u) & 255);
                                                float _11845 = _11830 * 0.0039215688593685626983642578125;
                                                float _11851 = _11839 * 0.0039215688593685626983642578125;
                                                float _11861 = 1.0 / _11845;
                                                float _11873 = (-_11842) + float(int(_9449.w >> 16u) & 255);
                                                float _11881 = _11873 * 0.0039215688593685626983642578125;
                                                float _11884 = 1.0 / _11851;
                                                float _11887 = 1.0 / _11881;
                                                float _11891 = fma(_11815, -0.0039215688593685626983642578125, _325) * _11861;
                                                float _11894 = spvNClamp(_11891, 0.0, 1.0);
                                                float _11898 = _11894 * _11894;
                                                float _11902 = fma(_11821, -0.0039215688593685626983642578125, _326) * _11884;
                                                float _11905 = spvNClamp(_11902, 0.0, 1.0);
                                                float _11914 = fma(_11842, -0.0039215688593685626983642578125, _327) * _11887;
                                                float _11917 = spvNClamp(_11914, 0.0, 1.0);
                                                float _11928 = 0.0 + sqrt(fma(_11917, _11917, fma(_11905, _11905, _11898)));
                                                _273 = 0;
                                                _274 = 0.0;
                                                _275 = 0.0;
                                                _276 = 0.0;
                                                _277 = 0.0;
                                                _278 = 0.0;
                                                _279 = 0.0;
                                                _280 = 0.0;
                                                _281 = 0.0;
                                                _282 = 0.0;
                                                _283 = 0.0;
                                                _284 = 0.0;
                                                _285 = 0.0;
                                                _286 = 0.0;
                                                _287 = 0.0;
                                                _288 = 0.0;
                                                _289 = floatBitsToInt(fma(spvNClamp(_11928, 0.0, 1.0), _11798, uintBitsToFloat(_9506.x)));
                                                _290 = 0.0;
                                                _291 = 0.0;
                                                _292 = 0.0;
                                                _293 = 0.0;
                                                _294 = 0.0;
                                                _295 = 0.0;
                                                _296 = 0.0;
                                                _297 = 0.0;
                                                _298 = 0.0;
                                            }
                                            if (false || _311)
                                            {
                                                _311 = false;
                                                if (_9266 != 103u)
                                                {
                                                    _273 = 0;
                                                    _274 = _253;
                                                    _275 = _252;
                                                    _276 = _251;
                                                    _277 = _254;
                                                    _278 = _249;
                                                    _279 = _248;
                                                    _280 = _250;
                                                    _281 = _255;
                                                    _282 = _242;
                                                    _283 = _244;
                                                    _284 = _247;
                                                    _285 = _243;
                                                    _286 = _242;
                                                    _287 = _243;
                                                    _288 = _244;
                                                    _289 = floatBitsToInt(_262);
                                                    _290 = _255;
                                                    _291 = _254;
                                                    _292 = _253;
                                                    _293 = _252;
                                                    _294 = _251;
                                                    _295 = _250;
                                                    _296 = _249;
                                                    _297 = _248;
                                                    _298 = _247;
                                                }
                                                else
                                                {
                                                    float _11954 = _1193 + (-uintBitsToFloat(_9449.y));
                                                    float _11961 = _627 + (-uintBitsToFloat(_9449.x));
                                                    float _11964 = 1.0 / uintBitsToFloat(_9506.w);
                                                    float _11971 = _631 + (-uintBitsToFloat(_9449.z));
                                                    float _11975 = _11954 * _11954;
                                                    float _11984 = uintBitsToFloat(_9506.y) * _11954;
                                                    float _11997 = inversesqrt(fma(_11971, _11971, fma(_11961, _11961, _11975)));
                                                    float _12006 = fma(uintBitsToFloat(_9506.z), _11971, fma(uintBitsToFloat(_9506.x), _11961, _11984)) * _11964;
                                                    float _12009 = spvNClamp(_12006, 0.0, 1.0);
                                                    float _12031 = (-_1193) + fma(uintBitsToFloat(_9506.y), _12009, uintBitsToFloat(_9449.y));
                                                    float _12038 = (-_627) + fma(uintBitsToFloat(_9506.x), _12009, uintBitsToFloat(_9449.x));
                                                    float _12045 = (-_631) + fma(uintBitsToFloat(_9506.z), _12009, uintBitsToFloat(_9449.z));
                                                    float _12049 = _11954 * _11997;
                                                    float _12053 = _12031 * _12031;
                                                    float _12057 = _11961 * _11997;
                                                    float _12061 = _11971 * _11997;
                                                    float _12071 = (-_1888) + (-_12049);
                                                    float _12086 = (-_1908) + (-_12057);
                                                    float _12096 = (-_1898) + (-_12061);
                                                    float _12100 = _12071 * _12071;
                                                    float _12112 = _6618 * (-_12049);
                                                    float _12122 = spvNMax(fma(_12045, _12045, fma(_12038, _12038, _12053)), 9.9999997473787516355514526367188e-05);
                                                    float _12149 = spvNClamp(fma(_6740, -_12061, fma(_6641, -_12057, _12112)), 0.0, 1.0);
                                                    float _12152 = inversesqrt(fma(_12096, _12096, fma(_12086, _12086, _12100)));
                                                    float _12155 = inversesqrt(_12122);
                                                    float _12159 = uintBitsToFloat(_9392.w) * sqrt(_12122);
                                                    float _12163 = _12159 * _12159;
                                                    float _12167 = _12071 * _12152;
                                                    float _12171 = _12086 * _12152;
                                                    float _12181 = spvNClamp(fma(-_12163, _12163, 1.0), 0.0, 1.0);
                                                    float _12185 = _12096 * _12152;
                                                    float _12192 = _12049 * (-_12167);
                                                    float _12196 = _12181 * _12181;
                                                    float _12200 = _12031 * _12155;
                                                    float _12204 = _12038 * _12155;
                                                    float _12208 = _6618 * _12167;
                                                    float _12220 = _6618 * _12200;
                                                    float _12224 = _12045 * _12155;
                                                    float _12233 = _12155 * _12155;
                                                    float _12249 = spvNClamp(fma(-_12061, _12185, fma(-_12057, _12171, _12192)), 0.0, 1.0);
                                                    float _12257 = spvNClamp(fma(_6740, _12185, fma(_6641, _12171, _12208)), 0.0, 1.0);
                                                    float _12261 = _12233 * _12196;
                                                    float _12266 = fma(_6740, _12224, fma(_6641, _12204, _12220));
                                                    _273 = 1;
                                                    _274 = _12257;
                                                    _275 = _12149;
                                                    _276 = _8914;
                                                    _277 = _12249;
                                                    _278 = _12266;
                                                    _279 = 0.0;
                                                    _280 = _12261;
                                                    _281 = 0.0;
                                                    _282 = _9397;
                                                    _283 = _9399;
                                                    _284 = 1.0;
                                                    _285 = _9398;
                                                    _286 = _9397;
                                                    _287 = _9398;
                                                    _288 = _9399;
                                                    _289 = floatBitsToInt(_262);
                                                    _290 = 0.0;
                                                    _291 = _12249;
                                                    _292 = _12257;
                                                    _293 = _12149;
                                                    _294 = _8914;
                                                    _295 = _12261;
                                                    _296 = _12266;
                                                    _297 = 0.0;
                                                    _298 = 1.0;
                                                }
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
                _329 = _274;
                _330 = _275;
                _331 = _276;
                _332 = _277;
                _333 = _280;
                _334 = _283;
                _335 = _289;
                float _336 = _257;
                float _337 = _261;
                float _338 = _256;
                float _339 = _260;
                float _340 = _259;
                float _341 = _258;
                if (uint(_273 & 1) != 0u)
                {
                    float _12302 = _8930 * _8930;
                    float _12305 = fma(_8425, 0.5, 0.5);
                    float _12318 = _12305 * 0.5;
                    float _12322 = _12318 * _12305;
                    float _12333 = (-_12322) + 1.0;
                    float _12351 = 1.0 / fma(_12333, _330, _12322);
                    float _12364 = fma(_332, -5.554729938507080078125, -6.9831600189208984375) * _332;
                    float _12367 = 1.0 / fma(_12333, _331, _12322);
                    float _12370 = 0.0 + _278;
                    float _12377 = spvNClamp(_12370, 0.0, 1.0) + _279;
                    float _12380 = 1.0 / spvNMax(fma(fma(_12302, _329, -_329), _329, 1.0), 9.9999999747524270787835121154785e-07);
                    float _12385 = _12351 * 0.25;
                    float _12389 = _12385 * _12367;
                    float _12396 = _12377 * _224;
                    float _12403 = _8930 * _12380;
                    float _12407 = _12403 * _12403;
                    float _12412 = _12407 * 0.3183098733425140380859375;
                    float _12423 = _12412 * spvNMax(0.0, _12389);
                    float _12427 = _12377 * _225;
                    float _12431 = _12377 * _226;
                    float _12436 = _12423 * _330;
                    float _12440 = fma(exp2(_12364), 0.959999978542327880859375, 0.039999999105930328369140625) * _12436;
                    float _12442 = _8974 ? _8900 : 1.0;
                    float _12446 = _12442 * _333;
                    float _12450 = _12442 * _281;
                    float _12454 = _282 * _12446;
                    float _12459 = _334 * _12446;
                    float _12463 = _12440 * _12450;
                    float _12467 = _12396 * _12454;
                    float _12470 = _284 * 0.3183098733425140380859375;
                    float _12474 = _12431 * _12459;
                    float _12478 = _284 * _12463;
                    float _12487 = _285 * _12446;
                    float _12506 = _12427 * _12487;
                    _336 = fma(_12474, _12470, _257);
                    _337 = fma(_12506, _12470, _261);
                    _338 = fma(_12467, _12470, _256);
                    _339 = fma(_334, _12478, _260);
                    _340 = fma(_285, _12478, _259);
                    _341 = fma(_282, _12478, _258);
                }
                _342 = _336;
                _343 = _337;
                _344 = _338;
                _345 = _339;
                _346 = _340;
                _347 = _341;
                int _12525 = _241 + 1;
                _348 = _12525 >= _8838;
                if (_348)
                {
                    break;
                }
                _241 = _12525;
                _242 = _286;
                _243 = _287;
                _244 = _288;
                _245 = _285;
                _246 = _282;
                _247 = _298;
                _248 = _297;
                _249 = _296;
                _250 = _295;
                _251 = _294;
                _252 = _293;
                _253 = _292;
                _254 = _291;
                _255 = _290;
                _256 = _344;
                _257 = _342;
                _258 = _347;
                _259 = _346;
                _260 = _345;
                _261 = _343;
                _262 = intBitsToFloat(_335);
                _263 = _284;
                _264 = _334;
                _265 = _281;
                _266 = _333;
                _267 = _279;
                _268 = _278;
                _269 = _332;
                _270 = _331;
                _271 = _330;
                _272 = _329;
            } while (true);
        }
        _348 = false;
        _228 = intBitsToFloat(_335);
        _229 = _347;
        _230 = _346;
        _231 = _345;
        _232 = _344;
        _233 = _343;
        _234 = _342;
        _235 = _334;
        _236 = _332;
        _237 = _331;
        _238 = _333;
        _239 = _329;
        _240 = _330;
    }
    float _12575 = _8918 + _8922;
    float _12579 = _8926 + _12575;
    float _12583 = _12579 + _12579;
    float _12591 = fma(_8390, -_12583, _1793);
    float _12599 = fma(_8359, -_12583, _1797);
    float _12607 = fma(_8477, -_12583, _1801);
    _29 _12610 = _32(_42._m6[10u])._m0[2u];
    float _12615 = _12591 * uintBitsToFloat(_12610._m0[3].y);
    _29 _12618 = _32(_42._m6[10u])._m0[3u];
    float _12623 = _12591 * uintBitsToFloat(_12618._m0[0].y);
    _29 _12626 = _32(_42._m6[10u])._m0[3u];
    float _12631 = _12591 * uintBitsToFloat(_12626._m0[1].y);
    _29 _12647 = _32(_42._m6[10u])._m0[2u];
    _29 _12656 = _32(_42._m6[10u])._m0[3u];
    _29 _12665 = _32(_42._m6[10u])._m0[3u];
    _29 _12674 = _32(_42._m6[10u])._m0[2u];
    float _12680 = fma(_12607, uintBitsToFloat(_12674._m0[3].z), fma(_12599, uintBitsToFloat(_12647._m0[3].x), _12615));
    _29 _12683 = _32(_42._m6[10u])._m0[3u];
    float _12689 = fma(_12607, uintBitsToFloat(_12683._m0[0].z), fma(_12599, uintBitsToFloat(_12656._m0[0].x), _12623));
    _29 _12692 = _32(_42._m6[10u])._m0[3u];
    float _12698 = fma(_12607, uintBitsToFloat(_12692._m0[1].z), fma(_12599, uintBitsToFloat(_12665._m0[1].x), _12631));
    float _12735 = 1.0 / spvNMax(abs(_12698), spvNMax(abs(_12680), abs(_12689)));
    bool _12739 = bitfieldExtract(uint((256 << int(bitfieldExtract(uint(gl_ShadingRateEXT), int(2u), int(2u)))) | (65536 << (floatBitsToInt(uintBitsToFloat(uint(gl_ShadingRateEXT))) & 3))), int(8u), int(8u)) != 1u;
    float _12741 = 1.0 / spvNMax(abs(_6740), spvNMax(abs(_6641), abs(_6618)));
    float _12745 = _12680 * _12735;
    float _12749 = _12689 * _12735;
    float _12756 = _12698 * (-_12735);
    _29 _12760 = _32(_42._m6[12u])._m0[24u];
    float _12765 = _8425 * uintBitsToFloat(_12760._m0[1].x);
    float _12769 = _6641 * _12741;
    float _12776 = _6740 * (-_12741);
    float _12780 = _6618 * _12741;
    float _349 = _12741;
    if (!_12739)
    {
        uint _12787 = _455 >> 20u;
        uint _12788 = uint(int(_455) & 1048575);
        _349 = textureGrad(nonuniformEXT(sampler2D(_55[(_12788 <= 1048575u) ? _12788 : 1048575u], _60[(_12787 <= 4095u) ? _12787 : 4095u])), vec2(_578, _605), vec2(_593, _620), vec2(_596, _623)).x;
    }
    float _350 = _240;
    float _351 = _239;
    float _352 = _238;
    float _353 = _237;
    if (_12739)
    {
        uint _12816 = _455 >> 20u;
        uint _12817 = uint(int(_455) & 1048575);
        vec4 _12831 = textureGather(nonuniformEXT(sampler2D(_55[(_12817 <= 1048575u) ? _12817 : 1048575u], _60[(_12816 <= 4095u) ? _12816 : 4095u])), vec2(_578, _605));
        _350 = _12831.x;
        _351 = _12831.y;
        _352 = _12831.z;
        _353 = _12831.w;
    }
    uint _12842 = _479 >> 20u;
    _29 _12844 = _32(_42._m6[12u])._m0[24u];
    uint _12847 = uint(int(_479) & 1048575);
    vec4 _12870 = textureLod(nonuniformEXT(samplerCube(_70[(_12847 <= 1048575u) ? _12847 : 1048575u], _60[(_12842 <= 4095u) ? _12842 : 4095u])), vec3(isnan(_12769) ? 0.0 : _12769, isnan(_12780) ? 0.0 : _12780, isnan(_12776) ? 0.0 : _12776), uintBitsToFloat(_12844._m0[1].x));
    uint _12877 = _479 >> 20u;
    uint _12878 = uint(int(_479) & 1048575);
    vec4 _12900 = textureLod(nonuniformEXT(samplerCube(_70[(_12878 <= 1048575u) ? _12878 : 1048575u], _60[(_12877 <= 4095u) ? _12877 : 4095u])), vec3(isnan(_12745) ? 0.0 : _12745, isnan(_12749) ? 0.0 : _12749, isnan(_12756) ? 0.0 : _12756), _12765);
    float _12913 = spvNClamp(fma(sqrt(_1628), 0.0199999995529651641845703125, -2.0), 0.0, 1.0);
    bool _12919 = (-_12913) > (-1.0);
    float _354 = _236;
    float _355 = 0.0199999995529651641845703125;
    if (!_12919)
    {
        _354 = 0.0;
        _355 = 0.0;
    }
    float _356 = _235;
    if (!_12919)
    {
        _356 = 0.0;
    }
    float _357 = _355;
    float _358 = _354;
    float _359 = _356;
    if (_12919)
    {
        _29 _12932 = _32(_42._m6[10u])._m0[0u];
        float _12937 = _7267 * uintBitsToFloat(_12932._m0[1].y);
        _29 _12940 = _32(_42._m6[10u])._m0[0u];
        float _12945 = _7267 * uintBitsToFloat(_12940._m0[0].y);
        _29 _12948 = _32(_42._m6[10u])._m0[0u];
        float _12953 = _7267 * uintBitsToFloat(_12948._m0[2].y);
        _29 _12959 = _32(_42._m6[10u])._m0[0u];
        _29 _12968 = _32(_42._m6[10u])._m0[0u];
        _29 _12977 = _32(_42._m6[10u])._m0[0u];
        float _12986 = spvNMin(spvNMax(_8341, 9.9999999747524270787835121154785e-07), 1.0);
        _29 _12989 = _32(_42._m6[10u])._m0[0u];
        float _12995 = fma(_7355, uintBitsToFloat(_12989._m0[1].z), fma(_7351, uintBitsToFloat(_12959._m0[1].x), _12937));
        _29 _12998 = _32(_42._m6[10u])._m0[0u];
        float _13004 = fma(_7355, uintBitsToFloat(_12998._m0[0].z), fma(_7351, uintBitsToFloat(_12968._m0[0].x), _12945));
        _29 _13007 = _32(_42._m6[10u])._m0[0u];
        float _13013 = fma(_7355, uintBitsToFloat(_13007._m0[2].z), fma(_7351, uintBitsToFloat(_12977._m0[2].x), _12953));
        float _13023 = (-_8918) + (-_8922);
        float _13030 = (-_1793) + _12995;
        float _13037 = (-_1797) + _13004;
        float _13044 = (-_1801) + _13013;
        float _13048 = _12986 * _12986;
        float _13052 = _13030 * _13030;
        float _13059 = (-_8926) + _13023;
        float _13068 = (-_12913) + 1.0;
        float _13076 = 1.0 / _13048;
        float _13084 = fma(_8425, 0.5, 0.5);
        float _13087 = inversesqrt(fma(_13044, _13044, fma(_13037, _13037, _13052)));
        float _13090 = _13084 * 0.5;
        float _13094 = _13090 * _13084;
        float _13100 = (-_13094) + 1.0;
        float _13104 = _8930 * _13076;
        float _13117 = spvNMax(spvNClamp(_13104, 0.0, 1.0), 0.004999999888241291046142578125);
        float _13121 = _13030 * _13087;
        float _13125 = _13037 * _13087;
        float _13129 = _13044 * _13087;
        float _13133 = _13117 * _13117;
        float _13137 = _8390 * _13121;
        float _13141 = _8390 * _12995;
        float _13145 = _12995 * _13121;
        float _13168 = spvNClamp(fma(_8477, _13129, fma(_8359, _13125, _13137)), 0.0, 1.0);
        float _13176 = spvNClamp(fma(_8477, _13013, fma(_8359, _13004, _13141)), 0.0, 1.0);
        float _13179 = 1.0 / fma(_13100, spvNClamp(_13059, 0.0, 1.0), _13094);
        float _13187 = spvNClamp(fma(_13013, _13129, fma(_13004, _13125, _13145)), 0.0, 1.0);
        float _13210 = 1.0 / fma(_13100, _13176, _13094);
        float _13214 = _13187 * fma(_13187, -5.554729938507080078125, -6.9831600189208984375);
        float _13220 = 1.0 / spvNMax(fma(_13168, fma(_13168, _13133, -_13168), 1.0), 9.9999999747524270787835121154785e-07);
        float _13226 = _13210 * 0.25;
        float _13230 = _13226 * _13179;
        float _13237 = _13117 * _13220;
        float _13241 = _13237 * _13237;
        float _13244 = _13241 * 0.3183098733425140380859375;
        float _13251 = _13244 * spvNMax(0.0, _13230);
        float _13255 = _13176 * _13251;
        float _13259 = fma(exp2(_13214), 0.959999978542327880859375, 0.039999999105930328369140625) * _13255;
        float _13264 = _13259 * 3.1415927410125732421875;
        float _13268 = _13068 * _13264;
        float _13272 = _8332 * _13264;
        float _13276 = _8324 * _13268;
        float _13280 = _8328 * _13268;
        float _13284 = _13068 * _13272;
        _357 = _13276;
        _358 = _13280;
        _359 = _13284;
    }
    _29 _13291 = _32(_42._m6[8u])._m0[20u];
    _29 _13300 = _32(_42._m6[8u])._m0[20u];
    _29 _13306 = _32(_42._m6[8u])._m0[20u];
    int _13311 = int(_13306._m0[3].x) + 140;
    _29 _13313 = _32(_42._m6[8u])._m0[20u];
    uint _13322 = uint(_13311);
    uint _13332 = _35(_42._m0)._m0[108u].x;
    uint _13337 = _35(_42._m0)._m0[108u].y;
    uint64_t _13347 = _10(((uint64_t(_13337) << 32u) | uint64_t(_13332)) + (uint64_t(((uint((int(_13300._m0[3].y) + (int((_13291._m0[3].x < 0u) ? 4294967295u : 0u) & 1)) + (int((uint(_13311) < _13313._m0[3].x) ? 4294967295u : 0u) & 1)) << 2u) | (_13322 >> 30u)) & 1023u) * 16ul))._m0;
    uint _13352 = uintPointer(_13347 + uint64_t(_13322 & 1073741823u)).value;
    float _13358 = (-_8425) + 1.0;
    float _13368 = _13358 * _13358;
    float _13379 = _13368 * _13368;
    float _13383 = _8900 * _228;
    float _13419 = _13379 * fma(_13379, 1.894999980926513671875, -0.16879999637603759765625);
    float _13435 = fma(_6618, 0.5, 0.5);
    _29 _13455 = _32(_42._m6[12u])._m0[18u];
    _29 _13463 = _32(_42._m6[12u])._m0[18u];
    float _13468 = (-uintBitsToFloat(_13455._m0[2].x)) + uintBitsToFloat(_13463._m0[1].x);
    _29 _13472 = _32(_42._m6[12u])._m0[17u];
    float _13477 = _13383 * uintBitsToFloat(_13472._m0[0].x);
    float _13480 = 0.0 + spvNMin(_13419, fma(_8914, fma(_8914, fma(_8914, -5.068999767303466796875, 8.40400028228759765625), -4.853000164031982421875), 0.990299999713897705078125));
    float _13483 = spvNClamp(_13480, 0.0, 1.0);
    _29 _13494 = _32(_42._m6[12u])._m0[18u];
    _29 _13504 = _32(_42._m6[10u])._m0[16u];
    float _13509 = log2(abs(_12900.w)) * uintBitsToFloat(_13504._m0[0].y);
    float _13516 = (-_13483) + spvNClamp(fma(_8914, fma(_8914, 0.19390000402927398681640625, fma(_13379, 1.4040000438690185546875, -0.522800028324127197265625)), fma(_13379, fma(_13379, fma(_13379, 2.6610000133514404296875, -3.6029999256134033203125), 1.69900000095367431640625), 0.604499995708465576171875)), 0.0, 1.0);
    _29 _13528 = _32(_42._m6[10u])._m0[16u];
    float _13533 = log2(abs(_12870.w)) * uintBitsToFloat(_13528._m0[0].y);
    _29 _13537 = _32(_42._m6[12u])._m0[18u];
    _29 _13545 = _32(_42._m6[12u])._m0[18u];
    float _13550 = (-uintBitsToFloat(_13537._m0[2].y)) + uintBitsToFloat(_13545._m0[1].y);
    _29 _13554 = _32(_42._m6[12u])._m0[18u];
    _29 _13562 = _32(_42._m6[12u])._m0[18u];
    float _13567 = (-uintBitsToFloat(_13554._m0[2].z)) + uintBitsToFloat(_13562._m0[1].z);
    _29 _13573 = _32(_42._m6[12u])._m0[17u];
    float _13580 = (-uintBitsToFloat(_13573._m0[0].x)) + 1.0;
    _29 _13583 = _32(_42._m6[12u])._m0[18u];
    _29 _13592 = _32(_42._m6[12u])._m0[18u];
    float _360 = _350;
    if (_12739)
    {
        _360 = spvNMax(_350, _351);
    }
    _29 _13608 = _32(_42._m6[13u])._m0[0u];
    float _13613 = _13580 * uintBitsToFloat(_13608._m0[2].x);
    float _361 = _353;
    if (_12739)
    {
        _361 = spvNMax(_352, _353);
    }
    float _13632 = _8896 * _13613;
    float _362 = _349;
    if (_12739)
    {
        _362 = spvNMax(_360, _361);
    }
    float _13648 = fma(_7627, _13477, fma(_13435, _13468, uintBitsToFloat(_13494._m0[2].x))) * _224;
    float _13652 = _8896 * _228;
    _29 _13655 = _32(_42._m6[13u])._m0[0u];
    float _13660 = _8896 * uintBitsToFloat(_13655._m0[2].y);
    _29 _13663 = _32(_42._m6[10u])._m0[16u];
    float _13668 = exp2(_13509) * uintBitsToFloat(_13663._m0[0].x);
    _29 _13671 = _32(_42._m6[12u])._m0[17u];
    float _13676 = _13652 * uintBitsToFloat(_13671._m0[0].x);
    float _13680 = fma(_13516, 0.039999999105930328369140625, _13483) * _13668;
    float _13684 = _357 * _13676;
    float _13688 = _358 * _13676;
    float _13692 = _359 * _13676;
    _29 _13695 = _32(_42._m6[10u])._m0[16u];
    float _13700 = exp2(_13533) * uintBitsToFloat(_13695._m0[0].x);
    float _13704 = _12900.x * _13680;
    float _13708 = _12900.y * _13680;
    float _13712 = _12900.z * _13680;
    float _13716 = _12870.x * _13700;
    float _13720 = _12870.y * _13700;
    float _13724 = _12870.z * _13700;
    float _13728 = fma(_7590, _13477, fma(_13435, _13550, uintBitsToFloat(_13583._m0[2].y))) * _225;
    float _13732 = _13716 * _224;
    float _13736 = _13720 * _225;
    float _13740 = fma(_7611, _13477, fma(_13435, _13567, uintBitsToFloat(_13592._m0[2].z))) * _226;
    float _13744 = _13724 * _226;
    float _13749 = fma(_13732, _13632, _13648);
    float _13754 = fma(_13736, _13632, _13728);
    float _13759 = fma(_13744, _13632, _13740);
    _29 _13766 = _32(_42._m6[10u])._m0[3u];
    float _13775 = _13712 * _13660;
    float _13778 = 1.0 / fma(-_362, uintBitsToFloat(_13766._m0[2].w), 1.0);
    float _13781 = 1.0 / uintBitsToFloat(_13352);
    float _13785 = fma(_6721, 0.032271645963191986083984375, fma(_6843, 0.084318138659000396728515625, _6853)) * _13781;
    float _13791 = spvNMin(_13785, 1.0) + (-1.0);
    _29 _13794 = _32(_42._m6[12u])._m0[17u];
    float _13799 = fma(_13791, uintBitsToFloat(_13794._m0[0].x), 1.0);
    _29 _13803 = _32(_42._m6[11u])._m0[13u];
    float _13807 = 1.0 / uintBitsToFloat(_13803._m0[2].z);
    float _13811 = _13799 * _13660;
    float _13816 = fma(_13775, _13799, _13692);
    float _13821 = fma(_13704, _13811, _13684);
    float _13826 = fma(_13708, _13811, _13688);
    float _363 = _13704;
    if (!_7111)
    {
        _363 = _13821;
    }
    float _364 = _13708;
    if (!_7111)
    {
        _364 = _13826;
    }
    float _365 = _13749;
    float _366 = _13754;
    float _367 = _13759;
    float _368 = _229;
    float _369 = _230;
    float _370 = _231;
    float _371 = _363;
    float _372 = _364;
    float _373 = _13816;
    if (_7111)
    {
        _29 _13840 = _32(_42._m6[12u])._m0[18u];
        _29 _13845 = _32(_42._m6[12u])._m0[18u];
        float _13851 = fma(_631, uintBitsToFloat(_13840._m0[3].w), uintBitsToFloat(_13845._m0[3].z));
        _29 _13854 = _32(_42._m6[12u])._m0[18u];
        _29 _13859 = _32(_42._m6[12u])._m0[18u];
        float _13865 = fma(_627, uintBitsToFloat(_13854._m0[3].w), uintBitsToFloat(_13859._m0[3].x));
        _29 _13868 = _32(_42._m6[12u])._m0[18u];
        _29 _13873 = _32(_42._m6[12u])._m0[18u];
        float _13879 = fma(_1193, uintBitsToFloat(_13868._m0[3].w), uintBitsToFloat(_13873._m0[3].y));
        uint _13884 = _463 >> 20u;
        uint _13885 = uint(int(_463) & 1048575);
        float _13901 = isnan(_13865) ? 0.0 : _13865;
        float _13903 = isnan(_13879) ? 0.0 : _13879;
        float _13905 = isnan(_13851) ? 0.0 : _13851;
        vec3 _13906 = vec3(_13901, _13903, _13905);
        vec3 _13911 = texture(nonuniformEXT(sampler3D(_75[(_13885 <= 1048575u) ? _13885 : 1048575u], _60[(_13884 <= 4095u) ? _13884 : 4095u])), vec3(_13901, _13903, _13905)).xyz;
        int _13915 = _1388 << 5;
        float _13917 = _1331 + 9.9999997473787516355514526367188e-05;
        _29 _13924 = _32(_42._m6[12u])._m0[19u];
        float _13929 = (-_1193) + uintBitsToFloat(_13924._m0[3].x);
        uint _13935 = uint(_13915 + 740) >> 2u;
        uint _13939 = _26(_42._m6[12u])._m0[_13935 >> 2u][_13935 & 3u];
        _29 _13946 = _32(_42._m6[12u])._m0[14u];
        float _13951 = _7590 * uintBitsToFloat(_13946._m0[0].y);
        _29 _13954 = _32(_42._m6[12u])._m0[14u];
        float _13959 = _7627 * uintBitsToFloat(_13954._m0[0].y);
        float _13967 = _8908 + (-1.0);
        float _13972 = _13951 * 0.586610972881317138671875;
        _29 _13975 = _32(_42._m6[12u])._m0[14u];
        float _13980 = _7611 * uintBitsToFloat(_13975._m0[0].y);
        uint _13984 = uint(_13915 + 720) >> 2u;
        uint _13988 = _26(_42._m6[12u])._m0[_13984 >> 2u][_13984 & 3u];
        uint _13992 = uint(int(_13984) + 1);
        uint _13996 = _26(_42._m6[12u])._m0[_13992 >> 2u][_13992 & 3u];
        float _13999 = _1545 + 1.0;
        _29 _14015 = _32(_42._m6[12u])._m0[19u];
        float _14020 = _224 * uintBitsToFloat(_14015._m0[0].x);
        _29 _14024 = _32(_42._m6[12u])._m0[19u];
        float _14029 = _225 * uintBitsToFloat(_14024._m0[0].y);
        _29 _14033 = _32(_42._m6[12u])._m0[19u];
        float _14038 = _226 * uintBitsToFloat(_14033._m0[0].z);
        uint _14048 = uint(_13915 + 728) >> 2u;
        uint _14052 = _26(_42._m6[12u])._m0[_14048 >> 2u][_14048 & 3u];
        float _14059 = _13917 + (-floor(_13917));
        float _14062 = fma(_13980, 0.114477999508380889892578125, fma(_13959, 0.298911988735198974609375, _13972)) + (-1.0);
        _29 _14067 = _32(_42._m6[12u])._m0[17u];
        float _14075 = (!(_14059 >= 0.5)) ? _1759 : _13929;
        _29 _14082 = _32(_42._m6[12u])._m0[19u];
        float _14092 = fma(floor(fma(_1331, 2.0, 0.00019999999494757503271102905273438)), -0.5, _13917) * 10.0;
        float _14096 = _1759 * uintBitsToFloat(_13939);
        float _14099 = _14075 * 2.0;
        float _14109 = _14096 * (-uintBitsToFloat(_13988));
        float _14115 = 0.0 + (-_14075);
        float _14123 = _14075 * 0.0476190485060214996337890625;
        float _14137 = _14096 * (-uintBitsToFloat(_13996));
        float _14143 = (-spvNClamp(_14123, 0.0, 1.0)) + 1.0;
        float _14150 = _14096 * (-uintBitsToFloat(_14052));
        float _14153 = exp2(_14109);
        float _14157 = spvNMax(spvNClamp(_14115, 0.0, 1.0), spvNClamp(_14099, 0.0, 1.0)) * _14143;
        float _14161 = _14157 * fma(_13967, uintBitsToFloat(_14082._m0[0].w), 1.0);
        float _14164 = exp2(_14137);
        float _14168 = spvNClamp(_13999, 0.0, 1.0) * _14161;
        float _14172 = fma(_14062, uintBitsToFloat(_14067._m0[0].x), 1.0) * _14168;
        float _14175 = exp2(_14150);
        float _14179 = _13749 * _14153;
        float _14183 = _14092 * _14172;
        float _14187 = _13821 * _14153;
        float _14191 = _13754 * _14164;
        float _14195 = _13826 * _14164;
        float _14199 = _13759 * _14175;
        float _14203 = _13816 * _14175;
        float _14207 = _13911.x * _14020;
        float _14211 = _13911.y * _14029;
        float _14215 = _13911.z * _14038;
        _365 = _14179;
        _366 = _14191;
        _367 = _14199;
        _368 = fma(_14207, _14183, _229);
        _369 = fma(_14211, _14183, _230);
        _370 = fma(_14215, _14183, _231);
        _371 = _14187;
        _372 = _14195;
        _373 = _14203;
    }
    float _14243 = _232 + _365;
    float _14247 = _233 + _366;
    float _14251 = _234 + _367;
    _29 _14254 = _32(_42._m6[10u])._m0[3u];
    float _14264 = _14243 + _368;
    float _14268 = _14247 + _369;
    float _14272 = _14251 + _370;
    float _14276 = fma(_13778, uintBitsToFloat(_14254._m0[2].x), _1363) * _13807;
    float _14279 = spvNClamp(_14276, 0.0, 1.0);
    float _14283 = _14264 + _371;
    float _14287 = _14268 + _372;
    float _14291 = _14272 + _373;
    uint _14297 = _35(_42._m0)._m0[100u].x;
    float _14298 = uintBitsToFloat(_14297);
    int _374 = floatBitsToInt(_14283);
    int _375 = floatBitsToInt(_14287);
    int _376 = floatBitsToInt(_14291);
    int _377 = floatBitsToInt(_14279);
    if (_14297 != 0u)
    {
        int _14307 = floatBitsToInt(_14298) & 255;
        int _378 = floatBitsToInt(_14283);
        if (uint(_14307) != 0u)
        {
            int _14316 = (123 - _14307) << 23;
            float _14323 = spvNClamp(_14283, 0.0, 1.0) * uintBitsToFloat(uint((_14307 + 131) << 23));
            float _14326 = floor(_14323);
            float _379;
            if (uint(_14307) > 10u)
            {
                float _14334 = _14326 * 0.0625;
                float _14337 = floor(_14334);
                float _14344 = _14334 + (-_14337);
                float _14349 = _14326 * uintBitsToFloat(uint(_14316));
                float _14356 = _14344 + (-_14349);
                float _14359 = _14356 + (-0.5);
                float _14366 = _14337 + ceil(_14359);
                _379 = _14366;
            }
            else
            {
                float _14369 = _14326 * 0.0625;
                float _14372 = _14369 + (-0.5);
                float _14377 = _14326 * uintBitsToFloat(uint(_14316));
                float _14384 = _14372 + (-_14377);
                _379 = ceil(_14384);
            }
            float _14397 = _379 / float(uint((1 << _14307) - 1));
            _378 = floatBitsToInt(_14397);
        }
        int _14402 = floatBitsToInt(_14298) & 255;
        int _380 = floatBitsToInt(_14287);
        if (uint(_14402) != 0u)
        {
            int _14411 = (123 - _14402) << 23;
            float _14418 = spvNClamp(_14287, 0.0, 1.0) * uintBitsToFloat(uint((_14402 + 131) << 23));
            float _14421 = floor(_14418);
            float _381;
            if (uint(_14402) > 10u)
            {
                float _14429 = _14421 * 0.0625;
                float _14432 = floor(_14429);
                float _14439 = _14429 + (-_14432);
                float _14444 = _14421 * uintBitsToFloat(uint(_14411));
                float _14451 = _14439 + (-_14444);
                float _14454 = _14451 + (-0.5);
                float _14461 = _14432 + ceil(_14454);
                _381 = _14461;
            }
            else
            {
                float _14464 = _14421 * 0.0625;
                float _14467 = _14464 + (-0.5);
                float _14472 = _14421 * uintBitsToFloat(uint(_14411));
                float _14479 = _14467 + (-_14472);
                _381 = ceil(_14479);
            }
            float _14492 = _381 / float(uint((1 << _14402) - 1));
            _380 = floatBitsToInt(_14492);
        }
        int _14497 = floatBitsToInt(_14298) & 255;
        int _382 = floatBitsToInt(_14291);
        if (uint(_14497) != 0u)
        {
            int _14506 = (123 - _14497) << 23;
            float _14513 = spvNClamp(_14291, 0.0, 1.0) * uintBitsToFloat(uint((_14497 + 131) << 23));
            float _14516 = floor(_14513);
            float _383;
            if (uint(_14497) > 10u)
            {
                float _14524 = _14516 * 0.0625;
                float _14527 = floor(_14524);
                float _14534 = _14524 + (-_14527);
                float _14539 = _14516 * uintBitsToFloat(uint(_14506));
                float _14546 = _14534 + (-_14539);
                float _14549 = _14546 + (-0.5);
                float _14556 = _14527 + ceil(_14549);
                _383 = _14556;
            }
            else
            {
                float _14559 = _14516 * 0.0625;
                float _14562 = _14559 + (-0.5);
                float _14567 = _14516 * uintBitsToFloat(uint(_14506));
                float _14574 = _14562 + (-_14567);
                _383 = ceil(_14574);
            }
            float _14587 = _383 / float(uint((1 << _14497) - 1));
            _382 = floatBitsToInt(_14587);
        }
        int _14593 = int(_14297 >> 8u) & 255;
        int _384 = floatBitsToInt(_14279);
        if (uint(_14593) != 0u)
        {
            if (uint(_14593) == 2u)
            {
                float _14608 = spvNClamp(_14279, 0.0, 1.0) * 16384.0;
                float _14611 = floor(_14608);
                float _14614 = _14611 * 0.0625;
                float _14617 = _14614 + (-0.5);
                float _14620 = _14611 * 6.103515625e-05;
                float _14627 = _14617 + (-_14620);
                float _14630 = ceil(_14627);
                float _14636 = 0.0 + ((_14630 < 192.0) ? 0.0 : 1.0);
                float _14643 = _14636 + ((_14630 < 512.0) ? 0.0 : 1.0);
                float _14650 = _14643 + ((_14630 < 832.0) ? 0.0 : 1.0);
                float _14653 = _14650 / 3.0;
                _384 = floatBitsToInt(_14653);
            }
            else
            {
                int _14659 = (123 - _14593) << 23;
                float _14666 = spvNClamp(_14279, 0.0, 1.0) * uintBitsToFloat(uint((_14593 + 131) << 23));
                float _14669 = floor(_14666);
                float _385;
                if (uint(_14593) > 10u)
                {
                    float _14677 = _14669 * 0.0625;
                    float _14680 = floor(_14677);
                    float _14687 = _14677 + (-_14680);
                    float _14692 = _14669 * uintBitsToFloat(uint(_14659));
                    float _14699 = _14687 + (-_14692);
                    float _14702 = _14699 + (-0.5);
                    float _14709 = _14680 + ceil(_14702);
                    _385 = _14709;
                }
                else
                {
                    float _14712 = _14669 * 0.0625;
                    float _14715 = _14712 + (-0.5);
                    float _14720 = _14669 * uintBitsToFloat(uint(_14659));
                    float _14727 = _14715 + (-_14720);
                    _385 = ceil(_14727);
                }
                float _14740 = _385 / float(uint((1 << _14593) - 1));
                _384 = floatBitsToInt(_14740);
            }
        }
        _374 = _378;
        _375 = _380;
        _376 = _382;
        _377 = _384;
    }
    _93.x = uintBitsToFloat(uint(_374));
    _93.y = uintBitsToFloat(uint(_375));
    _93.z = uintBitsToFloat(uint(_376));
    _93.w = uintBitsToFloat(uint(_377));
}

