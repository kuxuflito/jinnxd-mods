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
spirv_execution_mode(extensions = ["SPV_KHR_float_controls"], capabilities = [4466], 4461, 32);
layout(full_quads) in;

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
layout(location = 9) in vec4 _81;
layout(location = 14) in vec4 _82;
layout(location = 15) in vec4 _83;
layout(location = 19) in vec4 _84;
layout(location = 0, index = 0) out vec4 _88;
layout(location = 1) in vec4 _90;
layout(location = 2) in vec4 _91;
layout(location = 0) in vec4 _92;
layout(location = 3) in vec4 _93;
layout(location = 4) in vec4 _94;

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
    uint64_t _363 = _23(_42._m1[1u])._m0[8u];
    uint64_t _367 = _23(_42._m1[1u])._m0[9u];
    uint _368 = uint(_367);
    uint64_t _370 = _23(_42._m1[1u])._m0[10u];
    uint _371 = uint(_370);
    uint64_t _373 = _23(_42._m1[1u])._m0[11u];
    uint _374 = uint(_373);
    uint64_t _376 = _23(_42._m1[1u])._m0[12u];
    uint _377 = uint(_376);
    uint64_t _379 = _23(_42._m1[1u])._m0[13u];
    uint _380 = uint(_379);
    uint64_t _382 = _23(_42._m1[1u])._m0[14u];
    uint _383 = uint(_382);
    uint64_t _385 = _23(_42._m1[1u])._m0[15u];
    uint _386 = uint(_385);
    uint64_t _389 = _23(_42._m1[1u])._m0[16u];
    uint _390 = uint(_389);
    uint64_t _393 = _23(_42._m1[1u])._m0[17u];
    uint _394 = uint(_393);
    uint64_t _397 = _23(_42._m1[1u])._m0[18u];
    uint _398 = uint(_397);
    uint64_t _401 = _23(_42._m1[1u])._m0[19u];
    uint _402 = uint(_401);
    uint64_t _405 = _23(_42._m1[1u])._m0[20u];
    uint _406 = uint(_405);
    uint64_t _409 = _23(_42._m1[1u])._m0[21u];
    uint _410 = uint(_409);
    uint64_t _413 = _23(_42._m1[1u])._m0[22u];
    uint _414 = uint(_413);
    bool _285 = false;
    bool _253 = false;
    bool _254 = false;
    float _429 = _80.x * gl_FragCoord.w;
    float _440 = _80.z * gl_FragCoord.w;
    uint _450 = _35(_42._m0)._m0[12u].x;
    float _454 = gl_FragCoord.x / uintBitsToFloat(_450);
    uint _461 = _35(_42._m0)._m0[10u].x;
    float _468 = _454 + (-uintBitsToFloat(_461));
    uint _477 = _35(_42._m0)._m0[12u].x;
    float _481 = gl_FragCoord.y / uintBitsToFloat(_477);
    uint _488 = _35(_42._m0)._m0[10u].y;
    float _495 = _481 + (-uintBitsToFloat(_488));
    float _500 = 1.0 / gl_FragCoord.w;
    _29 _504 = _32(_42._m6[10u])._m0[4u];
    float _509 = _468 * uintBitsToFloat(_504._m0[2].z);
    float _512 = dFdxCoarse(_509);
    float _515 = dFdyCoarse(_509);
    float _518 = dFdxCoarse(_509);
    float _521 = dFdyCoarse(_509);
    _29 _525 = _32(_42._m6[10u])._m0[4u];
    float _530 = _495 * uintBitsToFloat(_525._m0[2].w);
    float _533 = dFdxCoarse(_530);
    float _536 = dFdyCoarse(_530);
    float _539 = dFdxCoarse(_530);
    float _542 = dFdyCoarse(_530);
    float _546 = _80.x;
    float _550 = _80.z;
    _29 _553 = _32(_363)._m0[1u];
    _29 _557 = _32(_363)._m0[1u];
    float _563 = fma(_546, uintBitsToFloat(_553._m0[1].x), uintBitsToFloat(_557._m0[1].z));
    _29 _566 = _32(_363)._m0[1u];
    _29 _571 = _32(_363)._m0[1u];
    float _577 = fma(_550, uintBitsToFloat(_566._m0[1].x), uintBitsToFloat(_571._m0[1].w));
    _29 _581 = _32(_363)._m0[1u];
    _29 _586 = _32(_363)._m0[1u];
    _29 _595 = _32(_363)._m0[1u];
    _29 _600 = _32(_363)._m0[1u];
    _29 _610 = _32(_363)._m0[2u];
    _29 _615 = _32(_363)._m0[2u];
    float _621 = fma(_563, uintBitsToFloat(_610._m0[0].x), uintBitsToFloat(_615._m0[0].z));
    _29 _624 = _32(_363)._m0[2u];
    _29 _629 = _32(_363)._m0[2u];
    float _635 = fma(_577, uintBitsToFloat(_624._m0[0].x), uintBitsToFloat(_629._m0[0].w));
    uint _641 = _377 >> 20u;
    uint _642 = uint(int(_377) & 1048575);
    vec2 _661 = textureLod(nonuniformEXT(sampler2D(_55[(_642 <= 1048575u) ? _642 : 1048575u], _60[(_641 <= 4095u) ? _641 : 4095u])), vec2(fma(_563, uintBitsToFloat(_581._m0[3].x), uintBitsToFloat(_586._m0[3].z)), fma(_577, uintBitsToFloat(_595._m0[3].x), uintBitsToFloat(_600._m0[3].w))), 0.0).xy;
    uint _666 = _380 >> 20u;
    uint _667 = uint(int(_380) & 1048575);
    float _683 = float(0);
    vec4 _685 = textureGather(nonuniformEXT(sampler2DArray(_65[(_667 <= 1048575u) ? _667 : 1048575u], _60[(_666 <= 4095u) ? _666 : 4095u])), vec3(_621, _635, _683));
    float _686 = _685.x;
    float _687 = _685.y;
    float _688 = _685.z;
    float _689 = _685.w;
    uint _692 = _380 >> 20u;
    uint _693 = uint(int(_380) & 1048575);
    float _707 = float(1);
    vec4 _709 = textureGather(nonuniformEXT(sampler2DArray(_65[(_693 <= 1048575u) ? _693 : 1048575u], _60[(_692 <= 4095u) ? _692 : 4095u])), vec3(_621, _635, _707));
    float _710 = _709.x;
    float _711 = _709.y;
    float _712 = _709.z;
    float _713 = _709.w;
    uint _716 = _380 >> 20u;
    uint _717 = uint(int(_380) & 1048575);
    float _730 = float(0);
    vec4 _732 = textureGather(nonuniformEXT(sampler2DArray(_65[(_717 <= 1048575u) ? _717 : 1048575u], _60[(_716 <= 4095u) ? _716 : 4095u])), vec3(_621, _635, _730), int(1u));
    float _733 = _732.x;
    float _734 = _732.y;
    float _735 = _732.z;
    float _736 = _732.w;
    uint _739 = _390 >> 20u;
    uint _740 = uint(int(_390) & 1048575);
    float _754 = isnan(_509) ? 0.0 : _509;
    float _756 = isnan(_530) ? 0.0 : _530;
    vec2 _757 = vec2(_754, _756);
    vec2 _758 = dFdxCoarse(_757);
    vec2 _759 = dFdyCoarse(_757);
    vec4 _761 = texture(nonuniformEXT(sampler2D(_55[(_740 <= 1048575u) ? _740 : 1048575u], _60[(_739 <= 4095u) ? _739 : 4095u])), vec2(_754, _756));
    float _762 = _761.x;
    float _763 = _761.y;
    float _774 = _80.y * gl_FragCoord.w;
    float _787 = _81.x * gl_FragCoord.w;
    _29 _790 = _32(_42._m6[15u])._m0[0u];
    float _797 = fma(_621, uintBitsToFloat(_790._m0[3].x), -0.498046875);
    _29 _800 = _32(_42._m6[15u])._m0[0u];
    float _805 = fma(_635, uintBitsToFloat(_800._m0[3].x), -0.498046875);
    _29 _809 = _32(_363)._m0[2u];
    _29 _814 = _32(_363)._m0[2u];
    float _820 = fma(_563, uintBitsToFloat(_809._m0[1].x), uintBitsToFloat(_814._m0[1].z));
    float _823 = dFdxCoarse(_820);
    float _826 = dFdyCoarse(_820);
    _29 _829 = _32(_363)._m0[2u];
    _29 _834 = _32(_363)._m0[2u];
    float _840 = fma(_577, uintBitsToFloat(_829._m0[1].x), uintBitsToFloat(_834._m0[1].w));
    float _843 = dFdxCoarse(_840);
    float _846 = dFdyCoarse(_840);
    float _859 = _82.x * gl_FragCoord.w;
    float _869 = _82.y * gl_FragCoord.w;
    float _879 = _83.x * gl_FragCoord.w;
    float _889 = _83.y * gl_FragCoord.w;
    float _899 = _84.x * gl_FragCoord.w;
    uint _902 = floatBitsToUint(_546);
    uint _904 = gl_SubgroupInvocationID & 31u;
    uint _905 = 7171u >> 8u;
    uint _906 = _905 & 31u;
    uint _908 = 1u & 31u;
    uint _910 = 7171u & 31u;
    uint _913 = _904 ^ _908;
    bool _914 = _913 <= ((_910 & (~_906)) | (_904 & _906));
    uint _919 = subgroupShuffle(_902, (gl_SubgroupInvocationID & 96u) | (_914 ? _913 : _904));
    uint _925 = floatBitsToUint(_550);
    uint _927 = gl_SubgroupInvocationID & 31u;
    uint _928 = 7171u >> 8u;
    uint _929 = _928 & 31u;
    uint _931 = 1u & 31u;
    uint _933 = 7171u & 31u;
    uint _936 = _927 ^ _931;
    bool _937 = _936 <= ((_933 & (~_929)) | (_927 & _929));
    uint _941 = subgroupShuffle(_925, (gl_SubgroupInvocationID & 96u) | (_937 ? _936 : _927));
    uint _944 = floatBitsToUint(_546);
    uint _946 = gl_SubgroupInvocationID & 31u;
    uint _947 = 7171u >> 8u;
    uint _948 = _947 & 31u;
    uint _950 = 2u & 31u;
    uint _952 = 7171u & 31u;
    uint _955 = _946 ^ _950;
    bool _956 = _955 <= ((_952 & (~_948)) | (_946 & _948));
    uint _960 = subgroupShuffle(_944, (gl_SubgroupInvocationID & 96u) | (_956 ? _955 : _946));
    float _968 = _797 + (-floor(_797));
    uint _970 = floatBitsToUint(_550);
    uint _972 = gl_SubgroupInvocationID & 31u;
    uint _973 = 7171u >> 8u;
    uint _974 = _973 & 31u;
    uint _976 = 2u & 31u;
    uint _978 = 7171u & 31u;
    uint _981 = _972 ^ _976;
    bool _982 = _981 <= ((_978 & (~_974)) | (_972 & _974));
    uint _986 = subgroupShuffle(_970, (gl_SubgroupInvocationID & 96u) | (_982 ? _981 : _972));
    _29 _995 = _32(_363)._m0[2u];
    _29 _1000 = _32(_363)._m0[2u];
    float _1006 = fma(_563, uintBitsToFloat(_995._m0[3].x), uintBitsToFloat(_1000._m0[3].z));
    float _1009 = dFdxCoarse(_1006);
    float _1012 = dFdyCoarse(_1006);
    _29 _1015 = _32(_363)._m0[2u];
    _29 _1020 = _32(_363)._m0[2u];
    float _1026 = fma(_577, uintBitsToFloat(_1015._m0[3].x), uintBitsToFloat(_1020._m0[3].w));
    float _1029 = dFdxCoarse(_1026);
    float _1032 = dFdyCoarse(_1026);
    float _1039 = _805 + (-floor(_805));
    uint _1051 = (102u >> ((gl_SubgroupInvocationID & 3u) << 1u)) & 3u;
    float _1060 = (uintBitsToFloat(_914 ? _919 : _902) * vec4(1.0, -1.0, 1.0, 0.0)[_1051]) + (_546 * vec4(1.0, 1.0, -1.0, 1.0)[_1051]);
    float _1067 = _80.y;
    int _1070 = (((!(_968 >= 0.5)) ? 0 : 1) + ((_1039 >= 0.5) ? 0 : 2)) << 4;
    _29 _1072 = _32(_42._m6[10u])._m0[0u];
    float _1077 = _1067 * uintBitsToFloat(_1072._m0[1].y);
    uint _1079 = floatBitsToUint(_1067);
    uint _1081 = gl_SubgroupInvocationID & 31u;
    uint _1082 = 7171u >> 8u;
    uint _1083 = _1082 & 31u;
    uint _1085 = 1u & 31u;
    uint _1087 = 7171u & 31u;
    uint _1090 = _1081 ^ _1085;
    bool _1091 = _1090 <= ((_1087 & (~_1083)) | (_1081 & _1083));
    uint _1095 = subgroupShuffle(_1079, (gl_SubgroupInvocationID & 96u) | (_1091 ? _1090 : _1081));
    bool _1099 = uint(_1070) == 0u;
    bool _1101 = uint(_1070) == 16u;
    uint _1102 = floatBitsToUint(_1067);
    uint _1104 = gl_SubgroupInvocationID & 31u;
    uint _1105 = 7171u >> 8u;
    uint _1106 = _1105 & 31u;
    uint _1108 = 2u & 31u;
    uint _1110 = 7171u & 31u;
    uint _1113 = _1104 ^ _1108;
    bool _1114 = _1113 <= ((_1110 & (~_1106)) | (_1104 & _1106));
    uint _1118 = subgroupShuffle(_1102, (gl_SubgroupInvocationID & 96u) | (_1114 ? _1113 : _1104));
    bool _1122 = uint(_1070) == 32u;
    bool _1124 = uint(_1070) == 48u;
    uint _1130 = (102u >> ((gl_SubgroupInvocationID & 3u) << 1u)) & 3u;
    float _1136 = (uintBitsToFloat(_1091 ? _1095 : _1079) * vec4(1.0, -1.0, 1.0, 0.0)[_1130]) + (_1067 * vec4(1.0, 1.0, -1.0, 1.0)[_1130]);
    float _1142 = fma(_661.y, 2.0078737735748291015625, -1.0);
    float _1145 = fma(_661.x, 2.0078737735748291015625, -1.0);
    _29 _1148 = _32(_42._m6[10u])._m0[0u];
    float _1153 = _1067 * uintBitsToFloat(_1148._m0[2].y);
    float _1157 = _1142 * _1142;
    _29 _1160 = _32(_42._m6[15u])._m0[0u];
    float _1165 = _1142 * uintBitsToFloat(_1160._m0[0].z);
    _29 _1168 = _32(_42._m6[10u])._m0[0u];
    _29 _1182 = _32(_42._m6[15u])._m0[0u];
    float _1187 = _1145 * uintBitsToFloat(_1182._m0[0].z);
    float _98 = _774;
    if (_1099)
    {
        _98 = _686;
    }
    _29 _1193 = _32(_42._m6[10u])._m0[0u];
    float _1205 = (-fma(_1145, _1145, _1157)) + 1.0;
    float _99 = 0.0;
    if (_1099)
    {
        _99 = _733;
    }
    float _100 = _98;
    if (_1101)
    {
        _100 = _687;
    }
    _29 _1217 = _32(_42._m6[10u])._m0[0u];
    float _1222 = fma(_550, uintBitsToFloat(_1193._m0[2].z), fma(_546, uintBitsToFloat(_1168._m0[2].x), _1153)) + uintBitsToFloat(_1217._m0[2].w);
    float _101 = _99;
    if (_1101)
    {
        _101 = _734;
    }
    float _102 = _100;
    if (_1122)
    {
        _102 = _689;
    }
    float _103 = _101;
    if (_1122)
    {
        _103 = _736;
    }
    float _104 = _102;
    if (_1124)
    {
        _104 = _688;
    }
    float _105 = _103;
    if (_1124)
    {
        _105 = _735;
    }
    bool _1256 = spvNMax(_104, _105) > 0.501860797405242919921875;
    _29 _1259 = _32(_363)._m0[1u];
    float _1264 = sqrt(spvNClamp(_1205, 0.0, 1.0)) * uintBitsToFloat(_1259._m0[3].y);
    uint _1272 = (90u >> ((gl_SubgroupInvocationID & 3u) << 1u)) & 3u;
    float _1278 = (uintBitsToFloat(_956 ? _960 : _944) * vec4(1.0, -1.0, 1.0, 0.0)[_1272]) + (_546 * vec4(1.0, 1.0, -1.0, 1.0)[_1272]);
    float _1282 = _1264 * _1264;
    _29 _1291 = _32(_42._m6[10u])._m0[3u];
    float _1301 = fma(_1165, _1165, fma(_1187, _1187, _1282));
    float _1307 = 1.0 / gl_FragCoord.w;
    bool _107 = _1099;
    if (_1256)
    {
        _107 = true;
    }
    float _1313 = inversesqrt(_1301);
    float _108 = _1301;
    if (_1256)
    {
        _108 = 0.0;
    }
    float _1320 = _1187 * _1313;
    float _1324 = _1264 * _1313;
    float _1328 = _1165 * _1313;
    uint _1335 = (102u >> ((gl_SubgroupInvocationID & 3u) << 1u)) & 3u;
    float _1341 = (uintBitsToFloat(_937 ? _941 : _925) * vec4(1.0, -1.0, 1.0, 0.0)[_1335]) + (_550 * vec4(1.0, 1.0, -1.0, 1.0)[_1335]);
    float _109 = _1264;
    if (_1256)
    {
        _109 = 0.0;
    }
    uint _1351 = (90u >> ((gl_SubgroupInvocationID & 3u) << 1u)) & 3u;
    float _1357 = (uintBitsToFloat(_1114 ? _1118 : _1102) * vec4(1.0, -1.0, 1.0, 0.0)[_1351]) + (_1067 * vec4(1.0, 1.0, -1.0, 1.0)[_1351]);
    uint _1364 = (90u >> ((gl_SubgroupInvocationID & 3u) << 1u)) & 3u;
    float _1370 = (uintBitsToFloat(_982 ? _986 : _970) * vec4(1.0, -1.0, 1.0, 0.0)[_1364]) + (_550 * vec4(1.0, 1.0, -1.0, 1.0)[_1364]);
    bool _110 = _107;
    float _111 = _109;
    float _112 = _108;
    if (!_1256)
    {
        uint _1377 = _380 >> 20u;
        uint _1378 = uint(int(_380) & 1048575);
        float _1391 = float(1);
        vec4 _1393 = textureGather(nonuniformEXT(sampler2DArray(_65[(_1378 <= 1048575u) ? _1378 : 1048575u], _60[(_1377 <= 4095u) ? _1377 : 4095u])), vec3(_621, _635, _1391), int(1u));
        float _1394 = _1393.x;
        float _1395 = _1393.y;
        float _1396 = _1393.z;
        float _1397 = _1393.w;
        float _113 = _686;
        if (_686 > 0.501860797405242919921875)
        {
            float _1413 = _686 + (-0.501960813999176025390625);
            _113 = _1413;
        }
        float _114 = _733;
        if (_733 > 0.501860797405242919921875)
        {
            float _1421 = _733 + (-0.501960813999176025390625);
            _114 = _1421;
        }
        float _1430 = (-_1039) + 1.0;
        float _115 = _736;
        if (_736 > 0.501860797405242919921875)
        {
            float _1435 = _736 + (-0.501960813999176025390625);
            _115 = _1435;
        }
        float _116 = _687;
        if (_687 > 0.501860797405242919921875)
        {
            float _1441 = _687 + (-0.501960813999176025390625);
            _116 = _1441;
        }
        float _117 = _735;
        if (_735 > 0.501860797405242919921875)
        {
            float _1447 = _735 + (-0.501960813999176025390625);
            _117 = _1447;
        }
        float _118 = _734;
        if (_734 > 0.501860797405242919921875)
        {
            float _1457 = _734 + (-0.501960813999176025390625);
            _118 = _1457;
        }
        float _1464 = (-_968) + 1.0;
        float _119 = _689;
        if (_689 > 0.501860797405242919921875)
        {
            float _1469 = _689 + (-0.501960813999176025390625);
            _119 = _1469;
        }
        float _1478 = _968 * _1039;
        float _1484 = _1039 * _1464;
        float _1488 = _1464 * _1430;
        float _1492 = _968 * _1430;
        float _120 = _688;
        if (_688 > 0.501860797405242919921875)
        {
            float _1517 = _688 + (-0.501960813999176025390625);
            _120 = _1517;
        }
        float _1526 = _1394 * float(_114 == _104);
        float _1530 = _1394 * float(_114 == _105);
        float _1538 = _1395 * float(_118 == _104);
        float _1542 = _1397 * float(_115 == _104);
        float _1546 = _1397 * float(_115 == _105);
        float _1550 = _1396 * float(_117 == _104);
        float _1554 = _1396 * float(_117 == _105);
        float _1558 = _1395 * float(_118 == _105);
        float _1602 = _1478 * fma(_711, float(_116 == _104), _1538);
        float _1615 = fma(_711, float(_116 == _105), _1558) * _1478;
        _110 = false;
        _111 = fma(_1492, fma(_712, float(_120 == _104), _1550), fma(_1488, fma(_713, float(_119 == _104), _1542), fma(_1484, fma(_710, float(_113 == _104), _1526), _1602)));
        _112 = fma(fma(_712, float(_120 == _105), _1554), _1492, fma(fma(_713, float(_119 == _105), _1546), _1488, fma(fma(_710, float(_113 == _105), _1530), _1484, _1615)));
    }
    _29 _1670 = _32(_42._m6[10u])._m0[0u];
    float _1675 = _1067 * uintBitsToFloat(_1670._m0[0].y);
    _29 _1678 = _32(_42._m6[10u])._m0[0u];
    float _1691 = _1307 * _879;
    float _1694 = dFdxCoarse(_1691);
    float _1697 = dFdyCoarse(_1691);
    _29 _1700 = _32(_42._m6[10u])._m0[0u];
    _29 _1709 = _32(_42._m6[10u])._m0[0u];
    float _1719 = _1307 * _859;
    float _1722 = dFdxCoarse(_1719);
    float _1725 = dFdyCoarse(_1719);
    _29 _1729 = _32(_42._m6[10u])._m0[3u];
    float _1734 = _761.z + uintBitsToFloat(_1729._m0[0].w);
    _29 _1737 = _32(_42._m6[10u])._m0[0u];
    _29 _1747 = _32(_42._m6[10u])._m0[0u];
    float _1752 = fma(_550, uintBitsToFloat(_1709._m0[1].z), fma(_546, uintBitsToFloat(_1678._m0[1].x), _1077)) + uintBitsToFloat(_1747._m0[1].w);
    float _1759 = (-_1067) + _1734;
    _29 _1762 = _32(_42._m6[10u])._m0[0u];
    float _1767 = fma(_550, uintBitsToFloat(_1737._m0[0].z), fma(_546, uintBitsToFloat(_1700._m0[0].x), _1675)) + uintBitsToFloat(_1762._m0[0].w);
    float _1771 = _1752 * _1752;
    _29 _1775 = _32(_42._m6[10u])._m0[8u];
    float _1780 = _1752 * uintBitsToFloat(_1775._m0[3].y);
    _29 _1784 = _32(_42._m6[10u])._m0[9u];
    float _1789 = _1752 * uintBitsToFloat(_1784._m0[2].y);
    _29 _1793 = _32(_42._m6[10u])._m0[10u];
    float _1798 = _1752 * uintBitsToFloat(_1793._m0[0].y);
    _29 _1807 = _32(_42._m6[10u])._m0[8u];
    _29 _1817 = _32(_42._m6[10u])._m0[9u];
    float _1822 = _1752 * uintBitsToFloat(_1817._m0[0].y);
    _29 _1826 = _32(_42._m6[10u])._m0[9u];
    float _1837 = fma(_1222, _1222, fma(_1767, _1767, _1771));
    _29 _1841 = _32(_42._m6[10u])._m0[8u];
    _29 _1851 = _32(_42._m6[10u])._m0[10u];
    _29 _1861 = _32(_42._m6[10u])._m0[9u];
    float _1870 = inversesqrt(_1837);
    _29 _1874 = _32(_42._m6[10u])._m0[9u];
    _29 _1884 = _32(_42._m6[10u])._m0[8u];
    float _1889 = fma(_1222, uintBitsToFloat(_1841._m0[3].z), fma(_1767, uintBitsToFloat(_1807._m0[3].x), _1780)) + uintBitsToFloat(_1884._m0[3].w);
    float _1894 = spvNMin(spvNMax(0.0, _761.w), 4.599999904632568359375);
    _29 _1898 = _32(_42._m6[10u])._m0[9u];
    float _1903 = _1752 * uintBitsToFloat(_1898._m0[1].y);
    _29 _1907 = _32(_42._m6[10u])._m0[9u];
    _29 _1917 = _32(_42._m6[10u])._m0[9u];
    float _1922 = _1752 * uintBitsToFloat(_1917._m0[3].y);
    _29 _1926 = _32(_42._m6[10u])._m0[10u];
    float _1935 = trunc(_1894);
    int _1954 = isnan(_1935) ? 0 : ((_1935 >= 2147483648.0) ? 2147483647 : ((_1935 < (-2147483648.0)) ? int(0x80000000) : int(_1935)));
    _29 _1957 = _32(_42._m6[10u])._m0[9u];
    _29 _1967 = _32(_42._m6[10u])._m0[9u];
    float _1972 = fma(_1222, uintBitsToFloat(_1907._m0[0].z), fma(_1767, uintBitsToFloat(_1861._m0[0].x), _1822)) + uintBitsToFloat(_1967._m0[0].w);
    _29 _1976 = _32(_42._m6[10u])._m0[9u];
    float _1986 = _1307 * _787;
    _29 _1990 = _32(_42._m6[10u])._m0[9u];
    float _2000 = _1307 * _869;
    float _2003 = dFdxCoarse(_2000);
    float _2006 = dFdyCoarse(_2000);
    _29 _2010 = _32(_42._m6[10u])._m0[9u];
    float _2020 = _1752 * _1870;
    float _2024 = _1767 * _1870;
    float _2031 = _1222 * _1870;
    _29 _2035 = _32(_42._m6[10u])._m0[3u];
    float _2040 = _2020 * uintBitsToFloat(_2035._m0[0].y);
    _29 _2044 = _32(_42._m6[10u])._m0[2u];
    float _2049 = _2020 * uintBitsToFloat(_2044._m0[3].y);
    _29 _2053 = _32(_42._m6[10u])._m0[3u];
    float _2058 = _2020 * uintBitsToFloat(_2053._m0[1].y);
    float _2062 = _1307 * _889;
    float _2065 = dFdxCoarse(_2062);
    float _2068 = dFdyCoarse(_2062);
    _29 _2071 = _32(_42._m6[10u])._m0[3u];
    float _2081 = _1307 * _899;
    _29 _2085 = _32(_42._m6[10u])._m0[3u];
    _29 _2094 = _32(_42._m6[10u])._m0[2u];
    _29 _2104 = _32(_42._m6[10u])._m0[3u];
    float _2110 = fma(_2031, uintBitsToFloat(_2104._m0[0].z), fma(_2024, uintBitsToFloat(_2071._m0[0].x), _2040));
    _29 _2114 = _32(_42._m6[10u])._m0[9u];
    float _2119 = fma(_1222, uintBitsToFloat(_1990._m0[1].z), fma(_1767, uintBitsToFloat(_1957._m0[1].x), _1903)) + uintBitsToFloat(_2114._m0[1].w);
    _29 _2123 = _32(_42._m6[10u])._m0[9u];
    float _2128 = fma(_1222, uintBitsToFloat(_1874._m0[2].z), fma(_1767, uintBitsToFloat(_1826._m0[2].x), _1789)) + uintBitsToFloat(_2123._m0[2].w);
    _29 _2132 = _32(_42._m6[10u])._m0[9u];
    float _2137 = fma(_1222, uintBitsToFloat(_2010._m0[3].z), fma(_1767, uintBitsToFloat(_1976._m0[3].x), _1922)) + uintBitsToFloat(_2132._m0[3].w);
    _29 _2141 = _32(_42._m6[10u])._m0[10u];
    float _2146 = fma(_1222, uintBitsToFloat(_1926._m0[0].z), fma(_1767, uintBitsToFloat(_1851._m0[0].x), _1798)) + uintBitsToFloat(_2141._m0[0].w);
    _29 _2149 = _32(_42._m6[10u])._m0[2u];
    float _2155 = fma(_2031, uintBitsToFloat(_2149._m0[3].z), fma(_2024, uintBitsToFloat(_2094._m0[3].x), _2049));
    _29 _2159 = _32(_42._m6[10u])._m0[3u];
    float _2165 = fma(_2031, uintBitsToFloat(_2159._m0[1].z), fma(_2024, uintBitsToFloat(_2085._m0[1].x), _2058));
    float _2167 = (spvNMin(-_1222, _763) > spvNMax(_762, uintBitsToFloat(_1291._m0[2].x))) ? _1759 : 0.0;
    bool _121;
    int _123;
    int _124;
    float _125;
    float _126;
    float _127;
    float _128;
    float _129;
    float _130;
    float _131;
    float _132;
    float _133;
    float _134;
    float _135;
    float _136;
    float _137;
    float _138;
    if (_110)
    {
        _121 = true;
        _123 = 160;
        _124 = 160;
        _125 = 0.0;
        _126 = 0.0;
        _127 = 0.0;
        _128 = 0.0;
        _129 = 0.0;
        _130 = 0.0;
        _131 = 0.0;
        _132 = 0.0;
        _133 = 0.0;
        _134 = 0.0;
        _135 = 0.0;
        _136 = 0.0;
        _137 = 0.0;
        _138 = 0.0;
    }
    else
    {
        float _2174 = _1320 * _1320;
        float _2178 = _1324 * _1324;
        float _2182 = _1328 * _1328;
        int _2200 = (1 & (3 | floatBitsToInt(_2174))) | ((-2) & ((-4) & floatBitsToInt(_2174)));
        int _2212 = (2 & (3 | floatBitsToInt(_2178))) | ((-3) & ((-4) & floatBitsToInt(_2178)));
        float _2216 = trunc(fma(_105, 255.0, 0.5));
        uint _2238 = max(uint(_2200), uint(_2212));
        uint _2240 = max(uint((-4) & floatBitsToInt(_2182)), min(uint(_2200), uint(_2212)));
        float _2242 = trunc(fma(_104, 255.0, 0.5));
        int _2255 = isnan(_2242) ? 0 : ((_2242 >= 4294967296.0) ? (-1) : ((_2242 < 0.0) ? 0 : int(uint(_2242))));
        uint _2256 = min(_2238, _2240);
        uint _2257 = max(_2238, _2240);
        float _2260 = uintBitsToFloat(_2256) * _111;
        uint _2262 = bitfieldExtract(_2256, int(0u), int(2u));
        float _2265 = uintBitsToFloat(_2257) * _112;
        uint _2267 = bitfieldExtract(_2257, int(0u), int(2u));
        float _2270 = uintBitsToFloat(_2257) * _111;
        int _2281 = (int(_2262) & (3 | floatBitsToInt(_2260))) | ((~int(_2262)) & ((-4) & floatBitsToInt(_2260)));
        int _2282 = (isnan(_2216) ? 0 : ((_2216 >= 4294967296.0) ? (-1) : ((_2216 < 0.0) ? 0 : int(uint(_2216))))) << 2;
        int _2292 = (int(_2267) & (3 | floatBitsToInt(_2265))) | ((~int(_2267)) & ((-4) & floatBitsToInt(_2265)));
        int _2293 = _2255 << 2;
        int _2319 = (int(_2267) & (3 | floatBitsToInt(_2270))) | ((~int(_2267)) & ((-4) & floatBitsToInt(_2270)));
        int _2320 = _2255 << 2;
        float _2325 = (-_2081) + 1.0;
        uint _2329 = max(uint((_2282 & (1020 | _2292)) | ((~_2282) & ((-1021) & _2292))), uint((_2293 & (1020 | _2281)) | ((~_2293) & ((-1021) & _2281))));
        int _2335 = (_2320 & (1020 | _2319)) | ((~_2320) & ((-1021) & _2319));
        uint _2336 = bitfieldExtract(_2329, int(0u), int(2u));
        float _2339 = uintBitsToFloat(_2329) * _2325;
        uint _2342 = bitfieldExtract(uint(_2335), int(0u), int(2u));
        float _2348 = uintBitsToFloat(uint(_2335)) + _2339;
        int _2361 = bitfieldExtract(int(_2342), int(0u), int(1u));
        float _2364 = 1.0 / spvNMax(_2348, 0.00200000009499490261077880859375);
        int _2367 = bitfieldExtract(int(_2336), int(0u), int(1u));
        int _2370 = bitfieldExtract(int(_2342) >> 1, int(0u), int(1u));
        int _2373 = bitfieldExtract(int(_2336) >> 1, int(0u), int(1u));
        float _2413 = uintBitsToFloat(uint(_2335)) * _2364;
        float _2428 = _2339 * _2364;
        _121 = false;
        _123 = (int(bitfieldExtract(uint(_2335) >> 2u, int(0u), int(8u))) << 4) + 160;
        _124 = (int(bitfieldExtract(_2329 >> 2u, int(0u), int(8u))) << 4) + 160;
        _125 = intBitsToFloat((floatBitsToInt(_546) & ((~_2361) | floatBitsToInt(_550))) | ((~floatBitsToInt(_546)) & (_2361 & floatBitsToInt(_550))));
        _126 = intBitsToFloat((floatBitsToInt(_1060) & ((~_2361) | floatBitsToInt(_1341))) | ((~floatBitsToInt(_1060)) & (_2361 & floatBitsToInt(_1341))));
        _127 = intBitsToFloat((floatBitsToInt(_1278) & ((~_2361) | floatBitsToInt(_1370))) | ((~floatBitsToInt(_1278)) & (_2361 & floatBitsToInt(_1370))));
        _128 = intBitsToFloat((floatBitsToInt(_1067) & ((~_2370) | floatBitsToInt(_550))) | ((~floatBitsToInt(_1067)) & (_2370 & floatBitsToInt(_550))));
        _129 = intBitsToFloat((floatBitsToInt(_1136) & ((~_2370) | floatBitsToInt(_1341))) | ((~floatBitsToInt(_1136)) & (_2370 & floatBitsToInt(_1341))));
        _130 = intBitsToFloat((floatBitsToInt(_1357) & ((~_2370) | floatBitsToInt(_1370))) | ((~floatBitsToInt(_1357)) & (_2370 & floatBitsToInt(_1370))));
        _131 = intBitsToFloat((floatBitsToInt(_546) & ((~_2367) | floatBitsToInt(_550))) | ((~floatBitsToInt(_546)) & (_2367 & floatBitsToInt(_550))));
        _132 = intBitsToFloat((floatBitsToInt(_1060) & ((~_2367) | floatBitsToInt(_1341))) | ((~floatBitsToInt(_1060)) & (_2367 & floatBitsToInt(_1341))));
        _133 = intBitsToFloat((floatBitsToInt(_1278) & ((~_2367) | floatBitsToInt(_1370))) | ((~floatBitsToInt(_1278)) & (_2367 & floatBitsToInt(_1370))));
        _134 = intBitsToFloat((floatBitsToInt(_1067) & ((~_2373) | floatBitsToInt(_550))) | ((~floatBitsToInt(_1067)) & (_2373 & floatBitsToInt(_550))));
        _135 = intBitsToFloat((floatBitsToInt(_1136) & ((~_2373) | floatBitsToInt(_1341))) | ((~floatBitsToInt(_1136)) & (_2373 & floatBitsToInt(_1341))));
        _136 = intBitsToFloat((floatBitsToInt(_1357) & ((~_2373) | floatBitsToInt(_1370))) | ((~floatBitsToInt(_1357)) & (_2373 & floatBitsToInt(_1370))));
        _137 = _2413;
        _138 = _2428;
    }
    if (_121)
    {
        discard;
    }
    float _2556 = 1.0 / _2146;
    float _2559 = 1.0 / _2119;
    uint _2563 = _398 >> 20u;
    uint _2564 = uint(int(_398) & 1048575);
    vec4 _2584 = textureGrad(nonuniformEXT(sampler2D(_55[(_2564 <= 1048575u) ? _2564 : 1048575u], _60[(_2563 <= 4095u) ? _2563 : 4095u])), vec2(_509, _530), vec2(_512, _533), vec2(_515, _536));
    float _2591 = _2137 * _2556;
    float _2595 = _2128 * _2556;
    float _2599 = _1889 * _2559;
    float _2603 = _1972 * _2559;
    uint _2607 = _386 >> 20u;
    uint _2608 = uint(int(_386) & 1048575);
    vec3 _2629 = textureGrad(nonuniformEXT(sampler2D(_55[(_2608 <= 1048575u) ? _2608 : 1048575u], _60[(_2607 <= 4095u) ? _2607 : 4095u])), vec2(_1006, _1026), vec2(_1009, _1029), vec2(_1012, _1032)).xyz;
    uint _2635 = _406 >> 20u;
    uint _2636 = uint(int(_406) & 1048575);
    float _2650 = isnan(_2595) ? 0.0 : _2595;
    float _2652 = isnan(_2591) ? 0.0 : _2591;
    vec2 _2653 = vec2(_2650, _2652);
    vec2 _2654 = dFdxCoarse(_2653);
    vec2 _2655 = dFdyCoarse(_2653);
    uint _2662 = _402 >> 20u;
    uint _2663 = uint(int(_402) & 1048575);
    float _2677 = isnan(_2599) ? 0.0 : _2599;
    float _2679 = isnan(_2603) ? 0.0 : _2603;
    vec2 _2680 = vec2(_2677, _2679);
    vec2 _2681 = dFdxCoarse(_2680);
    vec2 _2682 = dFdyCoarse(_2680);
    uint _2690 = _414 >> 20u;
    uint _2691 = uint(int(_414) & 1048575);
    vec4 _2711 = textureGrad(nonuniformEXT(sampler2D(_55[(_2691 <= 1048575u) ? _2691 : 1048575u], _60[(_2690 <= 4095u) ? _2690 : 4095u])), vec2(_509, _530), vec2(_518, _539), vec2(_521, _542));
    float _2714 = _2711.z;
    float _2715 = _2711.w;
    uint _2718 = _383 >> 20u;
    uint _2719 = uint(int(_383) & 1048575);
    vec2 _2740 = textureGrad(nonuniformEXT(sampler2D(_55[(_2719 <= 1048575u) ? _2719 : 1048575u], _60[(_2718 <= 4095u) ? _2718 : 4095u])), vec2(_820, _840), vec2(_823, _843), vec2(_826, _846)).xy;
    if (_121)
    {
        uint _2751 = _35(_42._m0)._m0[100u].x;
        float _2752 = uintBitsToFloat(_2751);
        int _139 = 0;
        int _140 = 0;
        int _141 = 0;
        int _142 = 0;
        if (_2751 != 0u)
        {
            int _2759 = floatBitsToInt(_2752) & 255;
            int _143 = 0;
            if (uint(_2759) != 0u)
            {
                int _2772 = (123 - _2759) << 23;
                float _2773 = spvNClamp(0.0, 0.0, 1.0);
                float _2778 = _2773 * uintBitsToFloat(uint((_2759 + 131) << 23));
                float _2781 = floor(_2778);
                float _144;
                if (uint(_2759) > 10u)
                {
                    float _2791 = _2781 * 0.0625;
                    float _2794 = floor(_2791);
                    float _2801 = _2791 + (-_2794);
                    float _2806 = _2781 * uintBitsToFloat(uint(_2772));
                    float _2813 = _2801 + (-_2806);
                    float _2818 = _2813 + (-0.5);
                    float _2825 = _2794 + ceil(_2818);
                    _144 = _2825;
                }
                else
                {
                    float _2828 = _2781 * 0.0625;
                    float _2831 = _2828 + (-0.5);
                    float _2836 = _2781 * uintBitsToFloat(uint(_2772));
                    float _2843 = _2831 + (-_2836);
                    _144 = ceil(_2843);
                }
                float _2856 = _144 / float(uint((1 << _2759) - 1));
                _143 = floatBitsToInt(_2856);
            }
            int _2861 = floatBitsToInt(_2752) & 255;
            int _145 = 0;
            if (uint(_2861) != 0u)
            {
                int _2869 = (123 - _2861) << 23;
                float _2870 = spvNClamp(0.0, 0.0, 1.0);
                float _2875 = _2870 * uintBitsToFloat(uint((_2861 + 131) << 23));
                float _2878 = floor(_2875);
                float _146;
                if (uint(_2861) > 10u)
                {
                    float _2886 = _2878 * 0.0625;
                    float _2889 = floor(_2886);
                    float _2896 = _2886 + (-_2889);
                    float _2901 = _2878 * uintBitsToFloat(uint(_2869));
                    float _2908 = _2896 + (-_2901);
                    float _2911 = _2908 + (-0.5);
                    float _2918 = _2889 + ceil(_2911);
                    _146 = _2918;
                }
                else
                {
                    float _2921 = _2878 * 0.0625;
                    float _2924 = _2921 + (-0.5);
                    float _2929 = _2878 * uintBitsToFloat(uint(_2869));
                    float _2936 = _2924 + (-_2929);
                    _146 = ceil(_2936);
                }
                float _2949 = _146 / float(uint((1 << _2861) - 1));
                _145 = floatBitsToInt(_2949);
            }
            int _2954 = floatBitsToInt(_2752) & 255;
            int _147 = 0;
            if (uint(_2954) != 0u)
            {
                int _2962 = (123 - _2954) << 23;
                float _2963 = spvNClamp(0.0, 0.0, 1.0);
                float _2968 = _2963 * uintBitsToFloat(uint((_2954 + 131) << 23));
                float _2971 = floor(_2968);
                float _148;
                if (uint(_2954) > 10u)
                {
                    float _2979 = _2971 * 0.0625;
                    float _2982 = floor(_2979);
                    float _2989 = _2979 + (-_2982);
                    float _2994 = _2971 * uintBitsToFloat(uint(_2962));
                    float _3001 = _2989 + (-_2994);
                    float _3004 = _3001 + (-0.5);
                    float _3011 = _2982 + ceil(_3004);
                    _148 = _3011;
                }
                else
                {
                    float _3014 = _2971 * 0.0625;
                    float _3017 = _3014 + (-0.5);
                    float _3022 = _2971 * uintBitsToFloat(uint(_2962));
                    float _3029 = _3017 + (-_3022);
                    _148 = ceil(_3029);
                }
                float _3042 = _148 / float(uint((1 << _2954) - 1));
                _147 = floatBitsToInt(_3042);
            }
            int _3048 = int(_2751 >> 8u) & 255;
            int _149 = 0;
            if (uint(_3048) != 0u)
            {
                if (uint(_3048) == 2u)
                {
                    float _3058 = spvNClamp(0.0, 0.0, 1.0);
                    float _3063 = _3058 * 16384.0;
                    float _3066 = floor(_3063);
                    float _3069 = _3066 * 0.0625;
                    float _3072 = _3069 + (-0.5);
                    float _3077 = _3066 * 6.103515625e-05;
                    float _3084 = _3072 + (-_3077);
                    float _3087 = ceil(_3084);
                    float _3095 = 0.0 + ((_3087 < 192.0) ? 0.0 : 1.0);
                    float _3104 = _3095 + ((_3087 < 512.0) ? 0.0 : 1.0);
                    float _3113 = _3104 + ((_3087 < 832.0) ? 0.0 : 1.0);
                    float _3118 = _3113 / 3.0;
                    _149 = floatBitsToInt(_3118);
                }
                else
                {
                    int _3124 = (123 - _3048) << 23;
                    float _3125 = spvNClamp(0.0, 0.0, 1.0);
                    float _3130 = _3125 * uintBitsToFloat(uint((_3048 + 131) << 23));
                    float _3133 = floor(_3130);
                    float _150;
                    if (uint(_3048) > 10u)
                    {
                        float _3141 = _3133 * 0.0625;
                        float _3144 = floor(_3141);
                        float _3151 = _3141 + (-_3144);
                        float _3156 = _3133 * uintBitsToFloat(uint(_3124));
                        float _3163 = _3151 + (-_3156);
                        float _3166 = _3163 + (-0.5);
                        float _3173 = _3144 + ceil(_3166);
                        _150 = _3173;
                    }
                    else
                    {
                        float _3176 = _3133 * 0.0625;
                        float _3179 = _3176 + (-0.5);
                        float _3184 = _3133 * uintBitsToFloat(uint(_3124));
                        float _3191 = _3179 + (-_3184);
                        _150 = ceil(_3191);
                    }
                    float _3204 = _150 / float(uint((1 << _3048) - 1));
                    _149 = floatBitsToInt(_3204);
                }
            }
            _139 = _143;
            _140 = _145;
            _141 = _147;
            _142 = _149;
        }
        _88.x = uintBitsToFloat(uint(_139));
        _88.y = uintBitsToFloat(uint(_140));
        _88.z = uintBitsToFloat(uint(_141));
        _88.w = uintBitsToFloat(uint(_142));
        return;
    }
    uint _3227 = uint(_123 + 8) >> 2u;
    uint _3231 = _26(_42._m6[15u])._m0[_3227 >> 2u][_3227 & 3u];
    _29 _3235 = _32(_42._m6[12u])._m0[4u];
    _29 _3243 = _32(_42._m6[12u])._m0[4u];
    float _3250 = roundEven(float(int(_3235._m0[1].z)));
    uint _3270 = uint(_124 + 8) >> 2u;
    uint _3274 = _26(_42._m6[15u])._m0[_3270 >> 2u][_3270 & 3u];
    float _3277 = roundEven(float(int(_3243._m0[1].w)));
    uint _3293 = uint(_123) >> 2u;
    uint _3297 = _26(_42._m6[15u])._m0[_3293 >> 2u][_3293 & 3u];
    uint _3301 = uint(int(_3293) + 1);
    uint _3305 = _26(_42._m6[15u])._m0[_3301 >> 2u][_3301 & 3u];
    uint _3308 = uint(_124) >> 2u;
    uint _3312 = _26(_42._m6[15u])._m0[_3308 >> 2u][_3308 & 3u];
    uint _3316 = uint(int(_3308) + 1);
    uint _3320 = _26(_42._m6[15u])._m0[_3316 >> 2u][_3316 & 3u];
    float _3323 = roundEven(uintBitsToFloat(_3231));
    int _3336 = isnan(_3323) ? 0 : ((_3323 >= 65536.0) ? 65535 : ((_3323 < 0.0) ? 0 : int(uint(_3323))));
    float _3338 = roundEven(uintBitsToFloat(_3274));
    int _3351 = isnan(_3338) ? 0 : ((_3338 >= 65536.0) ? 65535 : ((_3338 < 0.0) ? 0 : int(uint(_3338))));
    float _3354 = _125 * uintBitsToFloat(_3297);
    float _3358 = _126 * uintBitsToFloat(_3297);
    float _3362 = _127 * uintBitsToFloat(_3297);
    float _3366 = _128 * uintBitsToFloat(_3305);
    float _3370 = _129 * uintBitsToFloat(_3305);
    float _3374 = _130 * uintBitsToFloat(_3305);
    float _3378 = _131 * uintBitsToFloat(_3312);
    float _3382 = _132 * uintBitsToFloat(_3312);
    float _3386 = _133 * uintBitsToFloat(_3312);
    float _3390 = _134 * uintBitsToFloat(_3320);
    float _3394 = _135 * uintBitsToFloat(_3320);
    float _3398 = _136 * uintBitsToFloat(_3320);
    uint _3404 = _368 >> 20u;
    uint _3405 = uint(int(_368) & 1048575);
    vec4 _3427 = textureGrad(nonuniformEXT(sampler2DArray(_65[(_3405 <= 1048575u) ? _3405 : 1048575u], _60[(_3404 <= 4095u) ? _3404 : 4095u])), vec3(_3354, _3366, float(_3336 & 65535)), vec2(_3358, _3370), vec2(_3362, _3374));
    float _3428 = _3427.x;
    float _3429 = _3427.y;
    float _3430 = _3427.z;
    uint _3435 = _368 >> 20u;
    uint _3436 = uint(int(_368) & 1048575);
    vec4 _3458 = textureGrad(nonuniformEXT(sampler2DArray(_65[(_3436 <= 1048575u) ? _3436 : 1048575u], _60[(_3435 <= 4095u) ? _3435 : 4095u])), vec3(_3378, _3390, float(_3351 & 65535)), vec2(_3382, _3394), vec2(_3386, _3398));
    uint _3466 = _371 >> 20u;
    uint _3467 = uint(int(_371) & 1048575);
    vec3 _3490 = textureGrad(nonuniformEXT(sampler2DArray(_65[(_3467 <= 1048575u) ? _3467 : 1048575u], _60[(_3466 <= 4095u) ? _3466 : 4095u])), vec3(_3354, _3366, float(_3336 & 65535)), vec2(_3358, _3370), vec2(_3362, _3374)).xyz;
    float _3491 = _3490.x;
    float _3492 = _3490.y;
    float _3493 = _3490.z;
    uint _3497 = _371 >> 20u;
    uint _3498 = uint(int(_371) & 1048575);
    vec3 _3521 = textureGrad(nonuniformEXT(sampler2DArray(_65[(_3498 <= 1048575u) ? _3498 : 1048575u], _60[(_3497 <= 4095u) ? _3497 : 4095u])), vec3(_3378, _3390, float(_3351 & 65535)), vec2(_3382, _3394), vec2(_3386, _3398)).xyz;
    uint _3527 = _374 >> 20u;
    uint _3528 = uint(int(_374) & 1048575);
    vec2 _3552 = textureGrad(nonuniformEXT(sampler2DArray(_65[(_3528 <= 1048575u) ? _3528 : 1048575u], _60[(_3527 <= 4095u) ? _3527 : 4095u])), vec3(_1719, _2000, float(int(floatBitsToUint(isnan(_3250) ? 0.0 : intBitsToFloat((_3250 >= 65536.0) ? 65535 : ((_3250 < 0.0) ? 0 : int(uint(_3250)))))))), vec2(_1722, _2003), vec2(_1725, _2006)).xy;
    uint _3557 = _374 >> 20u;
    uint _3558 = uint(int(_374) & 1048575);
    vec2 _3582 = textureGrad(nonuniformEXT(sampler2DArray(_65[(_3558 <= 1048575u) ? _3558 : 1048575u], _60[(_3557 <= 4095u) ? _3557 : 4095u])), vec3(_1691, _2062, float(int(floatBitsToUint(isnan(_3277) ? 0.0 : intBitsToFloat((_3277 >= 65536.0) ? 65535 : ((_3277 < 0.0) ? 0 : int(uint(_3277)))))))), vec2(_1694, _2065), vec2(_1697, _2068)).xy;
    bool _3586 = _2167 > 0.0;
    float _3590 = _2584.z * 6.283185482025146484375;
    _29 _3597 = _32(_42._m6[10u])._m0[0u];
    float _3602 = _1324 * uintBitsToFloat(_3597._m0[0].y);
    bool _3608 = (_762 != 0.0) || isnan(_762);
    float _3617 = _90.x * gl_FragCoord.w;
    float _3627 = _91.y * gl_FragCoord.w;
    _29 _3630 = _32(_42._m6[10u])._m0[0u];
    float _3635 = _1324 * uintBitsToFloat(_3630._m0[1].y);
    float _3648 = _3590 * 0.15915493667125701904296875;
    float _3658 = _90.y * gl_FragCoord.w;
    _29 _3661 = _32(_42._m6[10u])._m0[0u];
    float _3666 = _1324 * uintBitsToFloat(_3661._m0[2].y);
    float _3683 = _92.z * gl_FragCoord.w;
    int _151 = 0;
    if (_3586)
    {
        _151 = _1954 << 5;
    }
    float _3698 = _92.x * gl_FragCoord.w;
    float _3708 = _91.x * gl_FragCoord.w;
    _29 _3711 = _32(_42._m6[10u])._m0[0u];
    float _152 = _3398;
    if (_3586)
    {
        uint _3725 = uint(_151 + 736) >> 2u;
        uint _3729 = _26(_42._m6[13u])._m0[_3725 >> 2u][_3725 & 3u];
        _152 = uintBitsToFloat(_3729);
    }
    float _3740 = _92.w * gl_FragCoord.w;
    float _3750 = _92.y * gl_FragCoord.w;
    _29 _3753 = _32(_42._m6[10u])._m0[0u];
    float _3759 = fma(_1328, uintBitsToFloat(_3753._m0[0].z), fma(_1320, uintBitsToFloat(_3711._m0[0].x), _3602));
    float _3769 = _90.w * gl_FragCoord.w;
    _29 _3772 = _32(_42._m6[10u])._m0[0u];
    _29 _3781 = _32(_42._m6[10u])._m0[0u];
    float _153 = _3590;
    if (_3586)
    {
        uint _3795 = uint(_151 + 728) >> 2u;
        uint _3799 = _26(_42._m6[13u])._m0[_3795 >> 2u][_3795 & 3u];
        _153 = uintBitsToFloat(_3799);
    }
    float _3820 = _93.y * gl_FragCoord.w;
    _29 _3823 = _32(_42._m6[10u])._m0[0u];
    float _3829 = fma(_1328, uintBitsToFloat(_3823._m0[1].z), fma(_1320, uintBitsToFloat(_3772._m0[1].x), _3635));
    _29 _3832 = _32(_42._m6[10u])._m0[0u];
    float _3838 = fma(_1328, uintBitsToFloat(_3832._m0[2].z), fma(_1320, uintBitsToFloat(_3781._m0[2].x), _3666));
    float _154 = _3366;
    if (_3586)
    {
        _29 _3844 = _32(_42._m6[13u])._m0[5u];
        float _3851 = 1.0 / (-uintBitsToFloat(_3844._m0[3].y));
        _154 = _3851;
    }
    float _3862 = _93.x * gl_FragCoord.w;
    float _3872 = _93.z * gl_FragCoord.w;
    float _155 = _3358;
    float _156 = 0.16666667163372039794921875;
    if (_3586)
    {
        uint _3881 = uint(_151 + 720) >> 2u;
        uint _3885 = _26(_42._m6[13u])._m0[_3881 >> 2u][_3881 & 3u];
        uint _3889 = uint(int(_3881) + 1);
        uint _3893 = _26(_42._m6[13u])._m0[_3889 >> 2u][_3889 & 3u];
        _155 = uintBitsToFloat(_3885);
        _156 = uintBitsToFloat(_3893);
    }
    float _3905 = _90.z * gl_FragCoord.w;
    float _3915 = _91.z * gl_FragCoord.w;
    float _3919 = _1320 * _1320;
    float _3923 = _2629.z * spvNClamp(fma(_1222, -0.16666667163372039794921875, -1.6666667461395263671875), 0.0, 1.0);
    float _3926 = _3648 * 6.283185482025146484375;
    float _3939 = _91.w * gl_FragCoord.w;
    _29 _3948 = _32(_42._m6[12u])._m0[12u];
    float _3953 = _2584.w * uintBitsToFloat(_3948._m0[2].z);
    float _3959 = (-texture(nonuniformEXT(sampler2D(_55[(_2636 <= 1048575u) ? _2636 : 1048575u], _60[(_2635 <= 4095u) ? _2635 : 4095u])), vec2(_2650, _2652)).x) + 1.0;
    _29 _3963 = _32(_42._m6[13u])._m0[13u];
    _29 _3975 = _32(_42._m6[13u])._m0[15u];
    float _3983 = (-_1222) + (-uintBitsToFloat(_3975._m0[1].x));
    float _3986 = inversesqrt(fma(_1324, _1324, _3919));
    _29 _3994 = _32(_42._m6[13u])._m0[15u];
    float _3999 = _3983 * uintBitsToFloat(_3994._m0[1].y);
    _29 _4006 = _32(_42._m6[13u])._m0[13u];
    float _4011 = _3953 * uintBitsToFloat(_4006._m0[3].z);
    float _4015 = _1307 * _3740;
    float _4019 = _1307 * _3750;
    float _4027 = _1307 * _3698;
    float _4030 = _3648 * 6.283185482025146484375;
    float _4037 = _1307 * _3769;
    float _4042 = _4015 * 0.2820949852466583251953125;
    _29 _4046 = _32(_42._m6[10u])._m0[10u];
    float _4051 = spvNClamp(_3999, 0.0, 1.0) * uintBitsToFloat(_4046._m0[1].x);
    float _4055 = _4011 * cos(_3926);
    float _4058 = _4037 * 0.2820949852466583251953125;
    float _4062 = _1307 * _3708;
    float _4066 = _4027 * _4027;
    float _4070 = _1320 * _3986;
    float _4074 = _1307 * _3617;
    float _157 = _3617;
    if (_3586)
    {
        float _4080 = _2167 * _154;
        _157 = _4080;
    }
    float _4085 = _1307 * _3627;
    float _4089 = _4019 * _4019;
    float _4093 = _1307 * _3862;
    float _158 = intBitsToFloat(_151);
    if (_3586)
    {
        float _4100 = _157 * _152;
        _158 = _4100;
    }
    float _4105 = _1307 * _3658;
    _29 _4114 = _32(_42._m6[10u])._m0[10u];
    float _4119 = _3959 * uintBitsToFloat(_4114._m0[1].y);
    float _4124 = _4037 * 0.16547681391239166259765625;
    float _4128 = _1307 * _3872;
    float _4139 = (-texture(nonuniformEXT(sampler2D(_55[(_2663 <= 1048575u) ? _2663 : 1048575u], _60[(_2662 <= 4095u) ? _2662 : 4095u])), vec2(_2677, _2679)).x) + 1.0;
    float _4143 = _1307 * _3820;
    float _159 = _4124;
    if (_3586)
    {
        float _4158 = _158 * (-_153);
        _159 = _4158;
    }
    float _4163 = _1307 * _3683;
    float _4167 = _4143 * _4143;
    float _160 = _155;
    if (_3586)
    {
        float _4176 = _158 * (-_155);
        _160 = _4176;
    }
    float _4181 = _4011 * sin(_4030);
    float _161 = _156;
    if (_3586)
    {
        float _4190 = _158 * (-_156);
        _161 = _4190;
    }
    float _4200 = _1307 * _3905;
    float _4204 = _1307 * _3915;
    float _4208 = _4163 * _4163;
    float _4212 = _1324 * _3986;
    float _162 = _160;
    if (_3586)
    {
        _162 = exp2(_160);
    }
    _29 _4234 = _32(_42._m6[10u])._m0[0u];
    float _4242 = _4070 * (-uintBitsToFloat(_4234._m0[0].y));
    _29 _4245 = _32(_42._m6[10u])._m0[0u];
    float _4253 = _4070 * (-uintBitsToFloat(_4245._m0[1].y));
    _29 _4256 = _32(_42._m6[10u])._m0[0u];
    float _4264 = _4070 * (-uintBitsToFloat(_4256._m0[2].y));
    _29 _4277 = _32(_42._m6[10u])._m0[0u];
    float _4283 = fma(_4212, uintBitsToFloat(_4277._m0[0].x), _4242);
    _29 _4286 = _32(_42._m6[10u])._m0[0u];
    float _4292 = fma(_4212, uintBitsToFloat(_4286._m0[1].x), _4253);
    _29 _4295 = _32(_42._m6[10u])._m0[0u];
    float _4301 = fma(_4212, uintBitsToFloat(_4295._m0[2].x), _4264);
    float _163 = _159;
    if (_3586)
    {
        _163 = exp2(_159);
    }
    float _4321 = _1307 * _3939;
    float _164 = _3820;
    if (!_3586)
    {
        _29 _4327 = _32(_42._m6[13u])._m0[1u];
        _164 = uintBitsToFloat(_4327._m0[1].x);
    }
    float _4336 = (-_2711.y) + 1.0;
    float _165 = _164;
    if (_3586)
    {
        _29 _4346 = _32(_42._m6[13u])._m0[1u];
        float _4351 = _162 * uintBitsToFloat(_4346._m0[1].x);
        _165 = _4351;
    }
    float _4355 = _4321 * 0.2820949852466583251953125;
    float _4358 = inversesqrt(fma(_4128, _4128, fma(_4093, _4093, _4167)));
    float _166 = _4242;
    if (!_3586)
    {
        _29 _4373 = _32(_42._m6[13u])._m0[1u];
        _166 = uintBitsToFloat(_4373._m0[1].z);
    }
    float _4379 = _2740.y + (-1.0);
    float _4388 = (-_2711.x) + 1.0;
    float _167 = _4321;
    if (!_3586)
    {
        _29 _4394 = _32(_42._m6[13u])._m0[1u];
        _167 = uintBitsToFloat(_4394._m0[1].y);
    }
    float _168 = _166;
    if (_3586)
    {
        _29 _4405 = _32(_42._m6[13u])._m0[1u];
        float _4410 = _163 * uintBitsToFloat(_4405._m0[1].z);
        _168 = _4410;
    }
    float _4414 = _2740.x + (-1.0);
    bool _4416 = ((_763 > (-_1222)) && (!_3608)) || ((_762 < (-_1222)) && _3608);
    _29 _4419 = _32(_42._m6[13u])._m0[13u];
    float _4424 = spvNMax(spvNMax(_2629.x, _3953), spvNMax(spvNMax(_2584.x, _2584.y), uintBitsToFloat(_3963._m0[3].y))) + uintBitsToFloat(_4419._m0[3].w);
    float _4427 = spvNClamp(_4424, 0.0, 1.0);
    float _4434 = _4093 * _4358;
    float _4438 = _4143 * _4358;
    float _4442 = _4128 * _4358;
    float _169 = _161;
    if (_3586)
    {
        _169 = exp2(_161);
    }
    float _4451 = spvNMax(sqrt(fma(_4074, _4074, fma(_4062, _4062, _4066))), 9.9999997473787516355514526367188e-06);
    float _4457 = spvNMax(sqrt(fma(_4200, _4200, fma(_4204, _4204, _4208))), 9.9999997473787516355514526367188e-06);
    _29 _4461 = _32(_42._m6[13u])._m0[15u];
    _29 _4469 = _32(_42._m6[13u])._m0[15u];
    float _4474 = uintBitsToFloat(_4469._m0[2].y) + (-uintBitsToFloat(_4461._m0[2].x));
    float _4479 = _4457 * 0.1628679931163787841796875;
    float _4482 = 1.0 / spvNMax(_4042, 9.9999997473787516355514526367188e-06);
    float _170 = _167;
    if (_3586)
    {
        _29 _4487 = _32(_42._m6[13u])._m0[1u];
        float _4492 = _169 * uintBitsToFloat(_4487._m0[1].y);
        _170 = _4492;
    }
    float _4496 = _4451 * 0.1628679931163787841796875;
    _29 _4500 = _32(_42._m6[12u])._m0[12u];
    _29 _4506 = _32(_42._m6[12u])._m0[12u];
    float _4513 = 1.0 / spvNMax(_4058, 9.9999997473787516355514526367188e-06);
    float _4516 = spvNMax(sqrt(fma(_4105, _4105, fma(_4085, _4085, _4089))), 9.9999997473787516355514526367188e-06);
    float _4519 = 1.0 / spvNMax(_4355, 9.9999997473787516355514526367188e-06);
    float _4523 = _4496 * _4482;
    float _4529 = _4516 * 0.1628679931163787841796875;
    float _4532 = 1.0 / _4474;
    float _4536 = _4529 * _4513;
    float _4548 = _4479 * _4519;
    _29 _4560 = _32(_42._m6[13u])._m0[15u];
    float _4568 = (-_1222) + (-uintBitsToFloat(_4560._m0[2].x));
    _29 _4574 = _32(_42._m6[12u])._m0[2u];
    float _4579 = spvNMin(_2629.y, uintBitsToFloat(_4574._m0[0].w));
    float _4591 = _4568 * _4532;
    float _4599 = _3427.w * 1.7999999523162841796875;
    float _4606 = (-_3429) + _3458.y;
    float _4611 = fma(_4599, float((_137 >= 0.064999997615814208984375) || isnan(_137)), _137);
    float _4622 = _3458.w * 1.7999999523162841796875;
    float _4635 = (-_3492) + _3521.y;
    float _4640 = fma(_4622, float((_138 >= 0.064999997615814208984375) || isnan(_138)), _138);
    float _4645 = _4611 + 0.300000011920928955078125;
    _29 _4649 = _32(_42._m6[13u])._m0[15u];
    _29 _4657 = _32(_42._m6[13u])._m0[15u];
    float _4662 = uintBitsToFloat(_4657._m0[2].w) + (-uintBitsToFloat(_4649._m0[2].z));
    float _4665 = _4640 + 0.300000011920928955078125;
    float _4669 = spvNMax(_4611, _4640);
    float _4672 = 1.0 / _4662;
    _29 _4686 = _32(_42._m6[13u])._m0[15u];
    float _4694 = (-_1222) + (-uintBitsToFloat(_4686._m0[2].z));
    float _4701 = (-_4611) + spvNMin(_4645, _4669);
    float _4708 = (-_3491) + _3521.x;
    float _4715 = (-_4640) + spvNMin(_4669, _4665);
    float _4719 = _4694 * _4672;
    float _4744 = fma(_4701, 1.66666662693023681640625, fma(_4715, -1.66666662693023681640625, 0.5));
    float _4749 = fma(_4744, _4635, _3492);
    float _4754 = fma(_4744, _4708, _3491);
    float _4780 = (-spvNClamp(fma(-spvNClamp(_4719, 0.0, 1.0), _4379, fma(-_4336, spvNClamp(_4591, 0.0, 1.0), _4336)), 0.0, 1.0)) + 1.0;
    float _4789 = (-_2715) + 1.0;
    float _4797 = fma(_4744, _4606, _3429);
    float _4816 = spvNMin(spvNMax(fma(_3552.y, 0.540000021457672119140625, -0.2700000107288360595703125), -1.0), 1.0) + spvNMin(spvNMax(fma(_3582.y, 0.800000011920928955078125, -0.4000000059604644775390625), -1.0), 1.0);
    float _4841 = (-spvNMax(0.0, _4388)) + 1.0;
    float _4848 = spvNMin(spvNMax(fma(_3552.x, 0.540000021457672119140625, -0.2700000107288360595703125), -1.0), 1.0) + spvNMin(spvNMax(fma(_3582.x, 0.800000011920928955078125, -0.4000000059604644775390625), -1.0), 1.0);
    float _4869 = spvNMin(spvNMax(_4816, -1.0), 1.0) + spvNMin(spvNMax(fma(_4749, 2.599999904632568359375, -1.2999999523162841796875), -1.0), 1.0);
    float _4885 = (-spvNClamp(fma(_4051, _4139, _4119), 0.0, 1.0)) + 1.0;
    float _4892 = spvNMin(spvNMax(_4848, -1.0), 1.0) + spvNMin(spvNMax(fma(_4754, 2.599999904632568359375, -1.2999999523162841796875), -1.0), 1.0);
    _29 _4902 = _32(_42._m6[13u])._m0[15u];
    _29 _4910 = _32(_42._m6[13u])._m0[15u];
    float _4915 = uintBitsToFloat(_4910._m0[0].w) + (-uintBitsToFloat(_4902._m0[0].z));
    _29 _4918 = _32(_42._m6[14u])._m0[0u];
    float _4936 = 1.0 / _4915;
    float _4943 = fma(spvNMin(spvNMax(_4869, -1.0), 1.0), 1.0039370059967041015625, -0.0039370059967041015625);
    float _4947 = _3829 * _4283;
    float _4950 = fma(spvNMin(spvNMax(_4892, -1.0), 1.0), 1.0039370059967041015625, -0.0039370059967041015625);
    _29 _4955 = _32(_42._m6[10u])._m0[37u];
    float _4963 = _4943 * _4943;
    _29 _4967 = _32(_42._m6[13u])._m0[17u];
    float _4976 = _3759 * _4301;
    float _4980 = _1986 * _4943;
    float _4993 = fma(_3759, _4292, -_4947);
    float _5001 = fma(_3838, _4283, -_4976);
    float _5005 = _509 * float(int(_4955._m0[1].y));
    float _5011 = (-fma(_4950, _4950, _4963)) + 1.0;
    _29 _5020 = _32(_42._m6[13u])._m0[15u];
    float _5028 = (-_1222) + (-uintBitsToFloat(_5020._m0[0].z));
    float _5032 = _4993 * _4980;
    _29 _5036 = _32(_42._m6[10u])._m0[37u];
    float _5041 = _1222 * uintBitsToFloat(_5036._m0[3].x);
    float _5045 = _5028 * _4936;
    float _5051 = sqrt(spvNClamp(_5011, 0.0, 1.0));
    float _5055 = _3838 * _4292;
    float _5073 = fma(_3829, _4301, -_5055);
    float _5077 = _5001 * _4980;
    float _5081 = fma(_4414, uintBitsToFloat(_4967._m0[0].y), 1.0) * fma(spvNClamp(_5045, 0.0, 1.0), _4789, _2715);
    float _5085 = _5073 * _4980;
    float _5094 = _2714 * _5081;
    float _5098 = fma(_2714, 0.800000011920928955078125, 0.20000000298023223876953125) * _5081;
    float _5125 = (-_3428) + _3458.x;
    float _5129 = _2020 * fma(_3829, _5051, fma(_4292, _4950, _5077));
    float _5134 = fma(_4744, _5125, _3428);
    float _5144 = fma(_2031, fma(_3838, _5051, fma(_4301, _4950, _5032)), fma(_2024, fma(_3759, _5051, fma(_4283, _4950, _5085)), _5129));
    float _5151 = (-_3430) + _3458.z;
    float _5164 = spvNClamp(fma(abs(_5144), 1.63934421539306640625, 0.1803278625011444091796875), 0.0, 1.0);
    float _5169 = fma(_4744, _5151, _3430);
    float _5172 = _5134 * 2.0;
    float _5175 = _4797 * 2.0;
    float _5195 = (-_5172) + 2.0;
    float _5209 = fma(_5164, -0.4316836297512054443359375, 0.698039233684539794921875) * _5172;
    float _5232 = (-_5175) + 2.0;
    float _5238 = _5169 * 2.0;
    float _5242 = fma(_5164, -0.509636402130126953125, 0.784313738346099853515625) * _5175;
    float _5272 = (-_5238) + 2.0;
    float _5285 = fma(_5164, -0.315588891506195068359375, 0.3803921639919281005859375) * _5238;
    float _5292 = (-_5209) + fma(-fma(_5164, 0.4316836297512054443359375, 0.301960766315460205078125), spvNClamp(_5195, 0.0, 1.0), 1.0);
    float _5312 = (-_5242) + fma(-fma(_5164, 0.509636402130126953125, 0.215686261653900146484375), spvNClamp(_5232, 0.0, 1.0), 1.0);
    float _5324 = (-_5285) + fma(-fma(_5164, 0.315588891506195068359375, 0.61960780620574951171875), spvNClamp(_5272, 0.0, 1.0), 1.0);
    float _5333 = trunc(_5005);
    _29 _5349 = _32(_42._m6[10u])._m0[37u];
    float _5363 = log2(spvNMax(_5041, 1.0)) * 0.693147182464599609375;
    float _5370 = (-_5134) + fma(float((_5134 >= 0.5) || isnan(_5134)), _5292, _5209);
    float _5382 = (-_5169) + fma(float((_5169 >= 0.5) || isnan(_5169)), _5324, _5285);
    float _5386 = _530 * float(int(_5349._m0[0].x));
    _29 _5390 = _32(_42._m6[10u])._m0[37u];
    float _5395 = _5363 * uintBitsToFloat(_5390._m0[2].w);
    float _5398 = (!_4416) ? 0.0 : 1.0;
    float _5402 = fma(_5382, _3923, _5169);
    float _5405 = trunc(_5386);
    float _5424 = (-_4797) + fma(float((_4797 >= 0.5) || isnan(_4797)), _5312, _5242);
    float _5429 = fma(_5370, _3923, _5134);
    float _5435 = (-_5398) + 1.0;
    float _5443 = fma(_4579, -_5402, _5402);
    float _5448 = fma(_5424, _3923, _4797);
    float _5456 = fma(_4579, -_5429, _5429);
    float _5460 = _4427 * _5435;
    float _5463 = trunc(_5395);
    float _5483 = fma(_4579, -_5448, _5448);
    float _171 = _5456;
    float _172 = _5483;
    float _173 = _5443;
    if ((0.0 != uintBitsToFloat(_4500._m0[2].y)) || isnan(uintBitsToFloat(_4506._m0[2].y)))
    {
        float _5488 = 0.0 + _5483;
        float _5494 = _5443 * 0.800000011920928955078125;
        _29 _5505 = _32(_42._m6[12u])._m0[12u];
        float _5510 = fma(-0.800000011920928955078125, uintBitsToFloat(_5505._m0[2].y), 1.0);
        float _5515 = _5456 * 1.2000000476837158203125;
        _29 _5545 = _32(_42._m6[12u])._m0[12u];
        float _5551 = fma(fma(spvNClamp(_5488, 0.0, 1.0), _5510, -_5483), uintBitsToFloat(_5545._m0[2].y), _5483);
        _29 _5554 = _32(_42._m6[12u])._m0[12u];
        float _5560 = fma(fma(spvNClamp(_5515, 0.0, 1.0), _5510, -_5456), uintBitsToFloat(_5554._m0[2].y), _5456);
        _29 _5563 = _32(_42._m6[12u])._m0[12u];
        float _5569 = fma(fma(spvNClamp(_5494, 0.0, 1.0), _5510, -_5443), uintBitsToFloat(_5563._m0[2].y), _5443);
        float _5574 = _5551 * 0.586600005626678466796875;
        float _5579 = _5560 + 0.014999999664723873138427734375;
        float _5582 = _5551 + 0.014999999664723873138427734375;
        float _5585 = _5569 + 0.014999999664723873138427734375;
        float _5601 = fma(_5569, 0.1143999993801116943359375, fma(_5560, 0.29890000820159912109375, _5574));
        float _5614 = _5601 * 77.0238037109375;
        float _5624 = (-_5560) + spvNMin(_5456, _5579);
        float _5631 = (-_5551) + spvNMin(_5483, _5582);
        float _5637 = (-spvNClamp(_5614, 0.0, 1.0)) + 1.0;
        float _5644 = (-_5569) + spvNMin(_5443, _5585);
        float _5649 = fma(_5637, _5624, _5560);
        float _5654 = fma(_5637, _5631, _5551);
        float _5659 = fma(_5637, _5644, _5569);
        float _5669 = spvNClamp(fma(_5601, 7.77405452728271484375, -6.77405452728271484375), 0.0, 1.0);
        float _5674 = _5649 + (-0.100000001490116119384765625);
        float _5677 = _5654 + (-0.100000001490116119384765625);
        float _5680 = _5659 + (-0.100000001490116119384765625);
        float _5699 = (-_5649) + spvNMax(_5456, _5674);
        float _5706 = (-_5654) + spvNMax(_5483, _5677);
        float _5713 = (-_5659) + spvNMax(_5443, _5680);
        float _5733 = spvNClamp(fma(spvNMax(_5398, _4427), 1.8181817531585693359375, -0.8181817531585693359375), 0.0, 1.0);
        float _5745 = (-_5456) + fma(_5669, _5699, _5649);
        float _5752 = (-_5483) + fma(_5669, _5706, _5654);
        float _5759 = (-_5443) + fma(_5669, _5713, _5659);
        _171 = fma(_5733, _5745, _5456);
        _172 = fma(_5733, _5752, _5483);
        _173 = fma(_5733, _5759, _5443);
    }
    _29 _5786 = _32(_42._m6[10u])._m0[37u];
    _29 _5796 = _32(_42._m6[10u])._m0[37u];
    _29 _5803 = _32(_42._m6[10u])._m0[37u];
    _29 _5821 = _32(_42._m6[10u])._m0[37u];
    _29 _5829 = _32(_42._m6[10u])._m0[37u];
    _29 _5837 = _32(_42._m6[10u])._m0[37u];
    _29 _5844 = _32(_42._m6[10u])._m0[37u];
    int _5849 = ((((min(max(0, (isnan(_5463) ? 0 : ((_5463 >= 2147483648.0) ? 2147483647 : ((_5463 < (-2147483648.0)) ? int(0x80000000) : int(_5463))))), (int(_5803._m0[1].z) + (-1))) * int(_5829._m0[0].y)) + ((min(max(0, (isnan(_5405) ? 0 : ((_5405 >= 2147483648.0) ? 2147483647 : ((_5405 < (-2147483648.0)) ? int(0x80000000) : int(_5405))))), (int(_5796._m0[0].x) + (-1))) * int(_5821._m0[1].y)) + min(max(0, (isnan(_5333) ? 0 : ((_5333 >= 2147483648.0) ? 2147483647 : ((_5333 < (-2147483648.0)) ? int(0x80000000) : int(_5333))))), (int(_5786._m0[1].y) + (-1))))) * int(_5837._m0[0].w)) + int(_5844._m0[0].z)) << 2;
    _29 _5852 = _32(_42._m6[8u])._m0[20u];
    int _5856 = _5849 + int(_5852._m0[1].x);
    _29 _5865 = _32(_42._m6[8u])._m0[20u];
    uint _5870 = uint(_5856);
    uint _5883 = _35(_42._m0)._m0[108u].x;
    uint _5889 = _35(_42._m0)._m0[108u].y;
    uint64_t _5900 = _10(((uint64_t(_5889) << 32u) | uint64_t(_5883)) + (uint64_t(((uint(int(_5865._m0[1].y) + (int((uint(_5856) < uint(_5849)) ? 4294967295u : 0u) & 1)) << 2u) | (_5870 >> 30u)) & 1023u) * 16ul))._m0;
    uint _5906 = uintPointer(_5900 + uint64_t(_5870 & 1073741823u)).value;
    int _5908 = _5849 + 4;
    float _5914 = fma(_4749, 2.007874011993408203125, -1.007874011993408203125);
    float _5917 = fma(_4754, 2.007874011993408203125, -1.007874011993408203125);
    float _5920 = 1.0 / _4451;
    float _5923 = 1.0 / _4516;
    float _5927 = _5914 * _5914;
    float _5930 = 1.0 / _4457;
    float _5945 = _94.x * gl_FragCoord.w;
    float _5955 = _93.w * gl_FragCoord.w;
    float _5962 = (-_3493) + _3521.z;
    float _5968 = (-fma(_5917, _5917, _5927)) + 1.0;
    _29 _5974 = _32(_42._m6[8u])._m0[20u];
    int _5978 = _5908 + int(_5974._m0[1].x);
    _29 _5986 = _32(_42._m6[8u])._m0[20u];
    uint _5991 = uint(_5978);
    uint _6001 = _35(_42._m0)._m0[108u].x;
    uint _6006 = _35(_42._m0)._m0[108u].y;
    uint64_t _6016 = _10(((uint64_t(_6006) << 32u) | uint64_t(_6001)) + (uint64_t(((uint(int(_5986._m0[1].y) + (int((uint(_5978) < uint(_5908)) ? 4294967295u : 0u) & 1)) << 2u) | (_5991 >> 30u)) & 1023u) * 16ul))._m0;
    uint _6021 = uintPointer(_6016 + uint64_t(_5991 & 1073741823u)).value;
    float _6022 = uintBitsToFloat(_6021);
    float _6025 = _1986 * _5914;
    float _6035 = _94.z * gl_FragCoord.w;
    float _6038 = sqrt(spvNClamp(_5968, 0.0, 1.0));
    float _6043 = fma(_4744, _5962, _3493);
    float _6047 = _5001 * _6025;
    float _6051 = _5073 * _6025;
    float _6055 = _4993 * _6025;
    float _6075 = fma(_3829, _6038, fma(_4292, _5917, _6047));
    float _6080 = fma(_3759, _6038, fma(_4283, _5917, _6051));
    float _6085 = fma(_3838, _6038, fma(_4301, _5917, _6055));
    float _6089 = _6075 * _6075;
    float _6098 = _1307 * _5945;
    float _6102 = _1307 * _5955;
    float _6111 = _1307 * _6035;
    float _6114 = inversesqrt(fma(_6085, _6085, fma(_6080, _6080, _6089)));
    float _6118 = _6075 * _6114;
    float _6122 = _6080 * _6114;
    float _6126 = _6085 * _6114;
    _29 _6129 = _32(_42._m6[10u])._m0[3u];
    float _6134 = _6118 * uintBitsToFloat(_6129._m0[0].y);
    _29 _6137 = _32(_42._m6[10u])._m0[2u];
    float _6142 = _6118 * uintBitsToFloat(_6137._m0[3].y);
    _29 _6145 = _32(_42._m6[10u])._m0[3u];
    float _6150 = _6118 * uintBitsToFloat(_6145._m0[1].y);
    float _6157 = _3829 + (-_6118);
    _29 _6160 = _32(_42._m6[10u])._m0[3u];
    _29 _6169 = _32(_42._m6[10u])._m0[2u];
    _29 _6178 = _32(_42._m6[10u])._m0[3u];
    float _6191 = _3759 + (-_6122);
    _29 _6194 = _32(_42._m6[10u])._m0[3u];
    float _6200 = fma(_6126, uintBitsToFloat(_6194._m0[0].z), fma(_6122, uintBitsToFloat(_6160._m0[0].x), _6134));
    _29 _6203 = _32(_42._m6[10u])._m0[2u];
    float _6209 = fma(_6126, uintBitsToFloat(_6203._m0[3].z), fma(_6122, uintBitsToFloat(_6169._m0[3].x), _6142));
    _29 _6212 = _32(_42._m6[10u])._m0[3u];
    float _6218 = fma(_6126, uintBitsToFloat(_6212._m0[1].z), fma(_6122, uintBitsToFloat(_6178._m0[1].x), _6150));
    float _6222 = _6200 * _4027;
    float _6226 = _6200 * _4019;
    float _6246 = _4042 + _4496;
    float _6249 = spvNClamp(fma(_5460, 1.8181817531585693359375, -0.8181817531585693359375), 0.0, 1.0) * 0.5;
    float _6263 = _6200 * _4163;
    float _6268 = fma(_6249, _6157, _6118);
    float _6272 = fma(_6218, _4074, fma(_6209, _4062, _6222)) * _5920;
    float _6276 = fma(_6218, _4105, fma(_6209, _4085, _6226)) * _5923;
    float _6291 = _94.y * gl_FragCoord.w;
    float _6296 = fma(_6249, _6191, _6122);
    float _6320 = _3838 + (-_6126);
    float _6323 = 1.0 / _6246;
    float _6327 = fma(_6218, _4200, fma(_6209, _4204, _6263)) * _5930;
    float _6331 = _4355 + _4479;
    float _6336 = fma(_6249, _6320, _6126);
    _29 _6339 = _32(_42._m6[10u])._m0[0u];
    float _6347 = _6296 * (-uintBitsToFloat(_6339._m0[1].y));
    _29 _6356 = _32(_42._m6[10u])._m0[0u];
    float _6364 = _6268 * (-uintBitsToFloat(_6356._m0[2].y));
    _29 _6367 = _32(_42._m6[10u])._m0[0u];
    float _6375 = _6336 * (-uintBitsToFloat(_6367._m0[0].y));
    _29 _6384 = _32(_42._m6[10u])._m0[0u];
    float _6396 = fma(_6268, -uintBitsToFloat(_6384._m0[0].y), -_6347);
    _29 _6399 = _32(_42._m6[10u])._m0[0u];
    float _6411 = fma(_6336, -uintBitsToFloat(_6399._m0[1].y), -_6364);
    _29 _6414 = _32(_42._m6[10u])._m0[0u];
    float _6426 = fma(_6296, -uintBitsToFloat(_6414._m0[2].y), -_6375);
    float _6433 = _4042 + (-_4496);
    float _6437 = _6296 * _6396;
    float _6446 = _4058 + _4529;
    float _6469 = _6268 * _6411;
    float _6473 = _6433 * _6323;
    float _6476 = spvNClamp(_6473, 0.0, 1.0);
    float _6494 = fma(spvNClamp(_4523, 0.0, 1.0), 2.0, 1.0) * log2(abs(spvNClamp(fma(_6272, 0.5, 0.5), 0.0, 1.0)));
    float _6498 = _6336 * _6426;
    float _6502 = _1307 * _6291;
    float _6509 = _4058 + (-_4529);
    float _6516 = _4355 + (-_4479);
    float _6521 = fma(fma(_6296, _6426, -_6469), _4181, fma(_6396, _4055, _6336));
    float _6524 = 1.0 / _6331;
    float _6528 = fma(spvNClamp(_4536, 0.0, 1.0), 2.0, 1.0) * log2(abs(spvNClamp(fma(_6276, 0.5, 0.5), 0.0, 1.0)));
    float _6553 = fma(fma(_6336, _6411, -_6437), _4181, fma(_6426, _4055, _6268));
    float _6558 = fma(fma(_6268, _6396, -_6498), _4181, fma(_6411, _4055, _6296));
    float _6562 = fma(spvNClamp(_4548, 0.0, 1.0), 2.0, 1.0) * log2(abs(spvNClamp(fma(_6327, 0.5, 0.5), 0.0, 1.0)));
    float _6569 = _6553 * _6553;
    float _6573 = _6043 + fma(_5164, -0.449999988079071044921875, 0.449999988079071044921875);
    float _6587 = 0.0 + _5460;
    float _6599 = _6516 * _6524;
    float _6611 = (-_6573) + 0.800000011920928955078125;
    float _6631 = (-_6043) + fma(spvNClamp(fma(abs(_5144), -4.3478260040283203125, 1.0), 0.0, 1.0), _6611, _6573);
    float _6634 = _6446 * 2.0;
    float _6638 = _6634 * exp2(_6528);
    float _6643 = fma(_6631, _3923, _6043);
    float _6650 = _4058 + (-_6638);
    float _6654 = _2155 * _6209;
    float _6657 = 1.0 / _6446;
    float _6660 = _6331 * 2.0;
    float _6664 = _6660 * exp2(_6562);
    float _6676 = _4355 + (-_6664);
    float _6694 = (-_6643) + fma(_6643, 0.300000011920928955078125, 0.100000001490116119384765625);
    float _6697 = inversesqrt(fma(_6521, _6521, fma(_6558, _6558, _6569)));
    float _6700 = _6246 * 2.0;
    float _6704 = _6700 * exp2(_6494);
    float _6712 = fma(-_2165, _6218, fma(-_2110, _6200, -_6654));
    float _6717 = fma(spvNClamp(_6587, 0.0, 1.0), _6694, _6643);
    float _6722 = fma(spvNClamp(_6599, 0.0, 1.0), _6676, _6664);
    float _6729 = _4042 + (-_6704);
    float _6732 = 0.0 + _6712;
    float _6735 = spvNClamp(_6732, 0.0, 1.0);
    float _6739 = _6509 * _6657;
    float _6747 = fma(_6476, _6729, _6704);
    float _6751 = _6717 * _6717;
    float _6756 = fma(spvNClamp(_6739, 0.0, 1.0), _6650, _6638);
    float _6760 = _6558 * _6697;
    float _6764 = _6553 * _6697;
    float _6768 = _6521 * _6697;
    _29 _6771 = _32(_42._m6[14u])._m0[0u];
    float _6776 = spvNClamp(fma(spvNMin(spvNMin(_4780, _4841), 1.0), _4885, uintBitsToFloat(_4918._m0[0].z)), 0.0, 1.0) * uintBitsToFloat(_6771._m0[0].y);
    float _6780 = _2024 * _6760;
    float _6784 = _2020 * _6764;
    float _6788 = _2031 * _6768;
    _29 _6792 = _32(_42._m6[13u])._m0[28u];
    int _6799 = min(int(_5906), int(_6792._m0[1].x)) + 1;
    float _174;
    float _175;
    float _176;
    float _177;
    float _178;
    float _179;
    float _180;
    float _181;
    if (!(_6799 > 0))
    {
        _174 = 1.0;
        _175 = 0.0;
        _176 = 0.0;
        _177 = 0.0;
        _178 = 0.0;
        _179 = 0.0;
        _180 = 0.0;
        _181 = _6476;
    }
    else
    {
        int _182 = 0;
        float _183 = 0.0;
        float _184 = 0.0;
        float _185 = 0.0;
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
        float _203 = 1.0;
        float _204 = 0.0;
        float _205 = 0.0;
        float _206 = 0.0;
        float _207 = 0.0;
        float _208 = 0.0;
        float _209 = 0.0;
        float _210 = 0.0;
        float _211 = 0.0;
        float _212 = 0.0;
        float _213 = 0.0;
        int _214;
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
        float _228;
        float _229;
        int _230;
        float _231;
        float _232;
        float _233;
        float _234;
        float _235;
        float _236;
        float _237;
        float _238;
        float _239;
        float _260;
        float _262;
        float _264;
        float _266;
        float _267;
        float _268;
        float _269;
        bool _270;
        float _271;
        int _272;
        float _279;
        float _280;
        float _281;
        float _282;
        float _283;
        float _284;
        // The sun: the first iteration of the light loop.
        {
            bool _6843 = false;
            if (!_6843)
            {
                _29 _6852 = _32(_42._m6[13u])._m0[5u];
                float _6860 = (-_2110) + (-uintBitsToFloat(_6852._m0[3].y));
                _29 _6867 = _32(_42._m6[13u])._m0[5u];
                float _6875 = (-_2155) + (-uintBitsToFloat(_6867._m0[3].x));
                _29 _6882 = _32(_42._m6[13u])._m0[5u];
                float _6890 = (-_2165) + (-uintBitsToFloat(_6882._m0[3].z));
                float _6894 = _6860 * _6860;
                float _6907 = inversesqrt(fma(_6890, _6890, fma(_6875, _6875, _6894)));
                float _6911 = _6860 * _6907;
                float _6915 = _6875 * _6907;
                float _6919 = _6890 * _6907;
                _29 _6922 = _32(_42._m6[13u])._m0[5u];
                float _6930 = _6200 * (-uintBitsToFloat(_6922._m0[3].y));
                float _6934 = _6200 * _6911;
                _29 _6937 = _32(_42._m6[13u])._m0[5u];
                float _6945 = _6911 * (-uintBitsToFloat(_6937._m0[3].y));
                _29 _6953 = _32(_42._m6[13u])._m0[5u];
                _29 _6973 = _32(_42._m6[13u])._m0[5u];
                _29 _6988 = _32(_42._m6[13u])._m0[5u];
                _29 _7000 = _32(_42._m6[13u])._m0[5u];
                float _7009 = fma(_6218, -uintBitsToFloat(_7000._m0[3].z), fma(_6209, -uintBitsToFloat(_6988._m0[3].x), _6930));
                float _7012 = 0.0 + _7009;
                _214 = 1;
                _215 = spvNClamp(fma(_6218, _6919, fma(_6209, _6915, _6934)), 0.0, 1.0);
                _216 = spvNClamp(_7012, 0.0, 1.0);
                _217 = _6735;
                _218 = spvNClamp(fma(_6919, -uintBitsToFloat(_6973._m0[3].z), fma(_6915, -uintBitsToFloat(_6953._m0[3].x), _6945)), 0.0, 1.0);
                _219 = _7009;
                _220 = 0.0;
                _221 = 1.0;
                _222 = 1.0;
                _223 = _165;
                _224 = _170;
                _225 = _168;
                _226 = _6776;
                _227 = _183;
                _228 = _184;
                _229 = _185;
                _230 = floatBitsToInt(_203);
                _231 = _199;
                _232 = _198;
                _233 = _197;
                _234 = _196;
                _235 = _195;
                _236 = _194;
                _237 = _193;
                _238 = _192;
                _239 = _191;
            }
            else
            {
                _29 _7024 = _32(_42._m6[10u])._m0[37u];
                int _7029 = (((floatBitsToInt(_6022) + 1073741823) + _182) + int(_7024._m0[1].x)) << 2;
                _29 _7031 = _32(_42._m6[8u])._m0[20u];
                int _7035 = _7029 + int(_7031._m0[1].x);
                _29 _7043 = _32(_42._m6[8u])._m0[20u];
                uint _7048 = uint(_7035);
                uint _7058 = _35(_42._m0)._m0[108u].x;
                uint _7063 = _35(_42._m0)._m0[108u].y;
                uint64_t _7073 = _10(((uint64_t(_7063) << 32u) | uint64_t(_7058)) + (uint64_t(((uint(int(_7043._m0[1].y) + (int((uint(_7035) < uint(_7029)) ? 4294967295u : 0u) & 1)) << 2u) | (_7048 >> 30u)) & 1023u) * 16ul))._m0;
                uint _7078 = uintPointer(_7073 + uint64_t(_7048 & 1073741823u)).value;
                float _7079 = uintBitsToFloat(_7078);
                int _7084 = (floatBitsToInt(_7079) * 96) + 16;
                _29 _7087 = _32(_42._m6[8u])._m0[20u];
                int _7091 = _7084 + int(_7087._m0[2].x);
                _29 _7100 = _32(_42._m6[8u])._m0[20u];
                uint _7105 = uint(_7091);
                uint _7115 = _35(_42._m0)._m0[108u].x;
                uint _7120 = _35(_42._m0)._m0[108u].y;
                uint64_t _7130 = _10(((uint64_t(_7120) << 32u) | uint64_t(_7115)) + (uint64_t(((uint(int(_7100._m0[2].y) + (int((uint(_7091) < uint(_7084)) ? 4294967295u : 0u) & 1)) << 2u) | (_7105 >> 30u)) & 1023u) * 16ul))._m0;
                uint _7135 = uintPointer(_7130 + uint64_t(_7105 & 1073741823u)).value;
                if (!(_7135 != 5u))
                {
                    _214 = 0;
                    _215 = _213;
                    _216 = _212;
                    _217 = _211;
                    _218 = _210;
                    _219 = _209;
                    _220 = _208;
                    _221 = _207;
                    _222 = _206;
                    _223 = _187;
                    _224 = _186;
                    _225 = _205;
                    _226 = _204;
                    _227 = _183;
                    _228 = _184;
                    _229 = _185;
                    _230 = floatBitsToInt(_203);
                    _231 = _199;
                    _232 = _198;
                    _233 = _197;
                    _234 = _196;
                    _235 = _195;
                    _236 = _194;
                    _237 = _193;
                    _238 = _192;
                    _239 = _191;
                }
                else
                {
                    int _7147 = (floatBitsToInt(_7079) * 96) + 32;
                    int _7150 = _7147 + 64;
                    int _7151 = _7147 + 16;
                    int _7152 = _7147 + 32;
                    int _7154 = _7147 + 48;
                    _29 _7156 = _32(_42._m6[8u])._m0[20u];
                    int _7160 = _7150 + int(_7156._m0[2].x);
                    _29 _7168 = _32(_42._m6[8u])._m0[20u];
                    int _7173 = _7160 + 4;
                    uint _7181 = uint(_7173);
                    uint _7191 = _35(_42._m0)._m0[108u].x;
                    uint _7196 = _35(_42._m0)._m0[108u].y;
                    uint64_t _7206 = _10(((uint64_t(_7196) << 32u) | uint64_t(_7191)) + (uint64_t(((uint((int(_7168._m0[2].y) + (int((uint(_7160) < uint(_7150)) ? 4294967295u : 0u) & 1)) + (int((uint(_7173) < uint(_7160)) ? 4294967295u : 0u) & 1)) << 2u) | (_7181 >> 30u)) & 1023u) * 16ul))._m0;
                    uint _7211 = uintPointer(_7206 + uint64_t(_7181 & 1073741823u)).value;
                    _29 _7214 = _32(_42._m6[8u])._m0[20u];
                    int _7218 = _7147 + int(_7214._m0[2].x);
                    _29 _7226 = _32(_42._m6[8u])._m0[20u];
                    uint _7231 = uint(_7218);
                    uint _7241 = _35(_42._m0)._m0[108u].x;
                    uint _7246 = _35(_42._m0)._m0[108u].y;
                    uint64_t _7256 = _10(((uint64_t(_7246) << 32u) | uint64_t(_7241)) + (uint64_t(((uint(int(_7226._m0[2].y) + (int((uint(_7218) < uint(_7147)) ? 4294967295u : 0u) & 1)) << 2u) | (_7231 >> 30u)) & 1023u) * 16ul))._m0;
                    uvec4 _7261 = uvec4Pointer(_7256 + uint64_t(_7231 & 1073741823u)).value;
                    float _7266 = uintBitsToFloat(_7261.x);
                    float _7267 = uintBitsToFloat(_7261.y);
                    float _7268 = uintBitsToFloat(_7261.z);
                    _29 _7271 = _32(_42._m6[8u])._m0[20u];
                    int _7275 = _7151 + int(_7271._m0[2].x);
                    _29 _7283 = _32(_42._m6[8u])._m0[20u];
                    uint _7288 = uint(_7275);
                    uint _7298 = _35(_42._m0)._m0[108u].x;
                    uint _7303 = _35(_42._m0)._m0[108u].y;
                    uint64_t _7313 = _10(((uint64_t(_7303) << 32u) | uint64_t(_7298)) + (uint64_t(((uint(int(_7283._m0[2].y) + (int((uint(_7275) < uint(_7151)) ? 4294967295u : 0u) & 1)) << 2u) | (_7288 >> 30u)) & 1023u) * 16ul))._m0;
                    uvec4 _7318 = uvec4Pointer(_7313 + uint64_t(_7288 & 1073741823u)).value;
                    float _7326 = uintBitsToFloat(_7318.w);
                    _29 _7328 = _32(_42._m6[8u])._m0[20u];
                    int _7332 = _7152 + int(_7328._m0[2].x);
                    _29 _7340 = _32(_42._m6[8u])._m0[20u];
                    uint _7345 = uint(_7332);
                    uint _7355 = _35(_42._m0)._m0[108u].x;
                    uint _7360 = _35(_42._m0)._m0[108u].y;
                    uint64_t _7370 = _10(((uint64_t(_7360) << 32u) | uint64_t(_7355)) + (uint64_t(((uint(int(_7340._m0[2].y) + (int((uint(_7332) < uint(_7152)) ? 4294967295u : 0u) & 1)) << 2u) | (_7345 >> 30u)) & 1023u) * 16ul))._m0;
                    uvec4 _7375 = uvec4Pointer(_7370 + uint64_t(_7345 & 1073741823u)).value;
                    _29 _7385 = _32(_42._m6[8u])._m0[20u];
                    int _7389 = _7154 + int(_7385._m0[2].x);
                    _29 _7397 = _32(_42._m6[8u])._m0[20u];
                    uint _7402 = uint(_7389);
                    uint _7412 = _35(_42._m0)._m0[108u].x;
                    uint _7417 = _35(_42._m0)._m0[108u].y;
                    uint64_t _7427 = _10(((uint64_t(_7417) << 32u) | uint64_t(_7412)) + (uint64_t(((uint(int(_7397._m0[2].y) + (int((uint(_7389) < uint(_7154)) ? 4294967295u : 0u) & 1)) << 2u) | (_7402 >> 30u)) & 1023u) * 16ul))._m0;
                    uvec4 _7432 = uvec4Pointer(_7427 + uint64_t(_7402 & 1073741823u)).value;
                    if (!(_7135 != 0u))
                    {
                        float _7450 = _1067 + (-uintBitsToFloat(_7318.y));
                        float _7457 = _546 + (-uintBitsToFloat(_7318.x));
                        float _7464 = _550 + (-uintBitsToFloat(_7318.z));
                        float _7468 = _7450 * _7450;
                        float _7478 = fma(_7464, _7464, fma(_7457, _7457, _7468));
                        float _7481 = inversesqrt(_7478);
                        float _7485 = _7450 * _7481;
                        float _7489 = _7457 * _7481;
                        float _7493 = _7464 * _7481;
                        float _7503 = (-_2110) + (-_7485);
                        float _7506 = sqrt(_7478);
                        float _7516 = (-_2155) + (-_7489);
                        float _7526 = (-_2165) + (-_7493);
                        float _7530 = _7503 * _7503;
                        float _7543 = inversesqrt(fma(_7526, _7526, fma(_7516, _7516, _7530)));
                        float _7552 = uintBitsToFloat(_7261.w) * _7506;
                        float _7561 = _7552 * _7552;
                        float _7571 = spvNClamp(fma(-_7561, _7561, 1.0), 0.0, 1.0);
                        float _7574 = 1.0 / fma(uintBitsToFloat(_7375.z), _7478, fma(uintBitsToFloat(_7375.y), _7506, uintBitsToFloat(_7375.x)));
                        float _7581 = _6200 * (-_7485);
                        float _7585 = _7571 * _7571;
                        float _7589 = _7503 * _7543;
                        float _7593 = _7516 * _7543;
                        float _7605 = _7526 * _7543;
                        float _7612 = _7485 * (-_7589);
                        float _7616 = _6200 * _7589;
                        float _7637 = fma(_6218, -_7493, fma(_6209, -_7489, _7581));
                        float _7641 = _7585 * _7574;
                        float _7652 = spvNClamp(fma(-_7493, _7605, fma(-_7489, _7593, _7612)), 0.0, 1.0);
                        float _7660 = spvNClamp(fma(_6218, _7605, fma(_6209, _7593, _7616)), 0.0, 1.0);
                        float _7663 = 0.0 + _7637;
                        float _7666 = spvNClamp(_7663, 0.0, 1.0);
                        _214 = 1;
                        _215 = _7660;
                        _216 = _7666;
                        _217 = _6735;
                        _218 = _7652;
                        _219 = _7637;
                        _220 = 0.0;
                        _221 = _7641;
                        _222 = _7641;
                        _223 = _7266;
                        _224 = _7267;
                        _225 = _7268;
                        _226 = 1.0;
                        _227 = _7266;
                        _228 = _7267;
                        _229 = _7268;
                        _230 = floatBitsToInt(_203);
                        _231 = _7641;
                        _232 = _7652;
                        _233 = _7660;
                        _234 = _7666;
                        _235 = _6735;
                        _236 = _7641;
                        _237 = _7637;
                        _238 = 0.0;
                        _239 = 1.0;
                    }
                    else
                    {
                        if (!(_7135 != 1u))
                        {
                            float _7679 = _1067 + (-uintBitsToFloat(_7318.y));
                            float _7686 = _546 + (-uintBitsToFloat(_7318.x));
                            float _7693 = _550 + (-uintBitsToFloat(_7318.z));
                            float _7696 = 1.0 / uintBitsToFloat(_7211);
                            float _7700 = _7679 * _7679;
                            float _7715 = fma(_7693, _7693, fma(_7686, _7686, _7700));
                            float _7718 = inversesqrt(_7715);
                            float _7722 = _7679 * _7718;
                            float _7726 = _7686 * _7718;
                            float _7730 = _7693 * _7718;
                            float _7733 = sqrt(_7715);
                            float _7743 = (-_2110) + (-_7722);
                            float _7753 = (-_2155) + (-_7726);
                            float _7763 = (-_2165) + (-_7730);
                            float _7767 = uintBitsToFloat(_7432.y) * _7722;
                            float _7771 = _7743 * _7743;
                            float _7786 = fma(uintBitsToFloat(_7432.z), _7730, fma(uintBitsToFloat(_7432.x), _7726, _7767));
                            float _7795 = _7733 * _7696;
                            float _7798 = spvNClamp(_7795, 0.0, 1.0);
                            bool _7808 = ((_7786 >= uintBitsToFloat(_7375.w)) || isnan(_7786)) || isnan(uintBitsToFloat(_7375.w));
                            float _7810 = inversesqrt(fma(_7763, _7763, fma(_7753, _7753, _7771)));
                            float _7814 = _7798 * _7798;
                            float _7818 = _7814 * _7814;
                            float _7829 = _7814 * _7818;
                            float _7833 = _7743 * _7810;
                            float _7837 = _7753 * _7810;
                            float _7841 = _7763 * _7810;
                            float _7848 = _6200 * (-_7722);
                            float _7855 = _7722 * (-_7833);
                            float _240 = _7722;
                            if (!_7808)
                            {
                                _240 = 0.0;
                            }
                            float _241 = _240;
                            float _242 = _7786;
                            if (_7808)
                            {
                                bool _7871 = ((uintBitsToFloat(_7318.w) >= _7786) || isnan(uintBitsToFloat(_7318.w))) || isnan(_7786);
                                float _243 = _7326;
                                if (_7871)
                                {
                                    float _7879 = uintBitsToFloat(_7318.w) + (-uintBitsToFloat(_7375.w));
                                    _243 = _7879;
                                }
                                float _244 = uintBitsToFloat(_7375.w);
                                if (_7871)
                                {
                                    float _7889 = (-uintBitsToFloat(_7375.w)) + _7786;
                                    _244 = _7889;
                                }
                                float _245 = _240;
                                if (_7871)
                                {
                                    float _7895 = 1.0 / _243;
                                    _245 = _7895;
                                }
                                float _246 = _244;
                                if (_7871)
                                {
                                    float _7902 = _244 * _245;
                                    _246 = spvNClamp(_7902, 0.0, 1.0);
                                }
                                float _247 = _245;
                                if (!_7871)
                                {
                                    _247 = 1.0;
                                }
                                float _248 = _7786;
                                if (_7871)
                                {
                                    _248 = log2(abs(_246));
                                }
                                float _249 = uintBitsToFloat(_7432.w);
                                if (_7871)
                                {
                                    float _7925 = uintBitsToFloat(_7432.w) * _248;
                                    _249 = _7925;
                                }
                                float _250 = _247;
                                if (_7871)
                                {
                                    _250 = exp2(_249);
                                }
                                _241 = _250;
                                _242 = _248;
                            }
                            bool _7937 = _241 > 0.0;
                            float _7940 = _6200 * _7833;
                            float _7960 = _7829 * fma(_7798, -6.0, 7.0);
                            float _7973 = fma(_6218, -_7730, fma(_6209, -_7726, _7848));
                            float _7984 = spvNClamp(fma(-_7730, _7841, fma(-_7726, _7837, _7855)), 0.0, 1.0);
                            float _7992 = spvNClamp(fma(_6218, _7841, fma(_6209, _7837, _7940)), 0.0, 1.0);
                            float _251 = _242;
                            if (!_7937)
                            {
                                _251 = 0.0;
                            }
                            float _252 = _251;
                            if (_7937)
                            {
                                float _8008 = uintBitsToFloat(_7261.w) * _7733;
                                float _8017 = _8008 * _8008;
                                float _8020 = 1.0 / fma(uintBitsToFloat(_7375.z), _7715, fma(uintBitsToFloat(_7375.y), _7733, uintBitsToFloat(_7375.x)));
                                float _8030 = spvNClamp(fma(-_8017, _8017, 1.0), 0.0, 1.0);
                                float _8034 = _8030 * _8030;
                                float _8038 = _8034 * _8020;
                                float _8042 = _8038 * _241;
                                _252 = _8042;
                            }
                            float _8047 = (((uintBitsToFloat(_7211) != 0.0) || isnan(uintBitsToFloat(_7211))) ? _7960 : 1.0) * _252;
                            float _8050 = 0.0 + _7973;
                            float _8053 = spvNClamp(_8050, 0.0, 1.0);
                            _214 = 1;
                            _215 = _7992;
                            _216 = _8053;
                            _217 = _6735;
                            _218 = _7984;
                            _219 = _7973;
                            _220 = 0.0;
                            _221 = _8047;
                            _222 = _8047;
                            _223 = _7266;
                            _224 = _7267;
                            _225 = _7268;
                            _226 = 1.0;
                            _227 = _7266;
                            _228 = _7267;
                            _229 = _7268;
                            _230 = floatBitsToInt(_203);
                            _231 = _8047;
                            _232 = _7984;
                            _233 = _7992;
                            _234 = _8053;
                            _235 = _6735;
                            _236 = _8047;
                            _237 = _7973;
                            _238 = 0.0;
                            _239 = 1.0;
                        }
                        else
                        {
                            if (!(_7135 != 2u))
                            {
                                float _8066 = _1067 + (-uintBitsToFloat(_7318.y));
                                float _8073 = _546 + (-uintBitsToFloat(_7318.x));
                                float _8080 = _550 + (-uintBitsToFloat(_7318.z));
                                float _8084 = _8066 * _8066;
                                float _8094 = fma(_8080, _8080, fma(_8073, _8073, _8084));
                                float _8097 = _6712 * 2.0;
                                float _8100 = inversesqrt(_8094);
                                float _8105 = fma(_6209, _8097, _2155);
                                float _8108 = sqrt(_8094);
                                float _8112 = _8073 * _8100;
                                float _8116 = _8066 * _8100;
                                float _8120 = _8080 * _8100;
                                float _8125 = fma(_6200, _8097, _2110);
                                float _8130 = fma(_6218, _8097, _2165);
                                float _8134 = _8108 * _8112;
                                float _8138 = _8108 * _8116;
                                float _8142 = _8108 * _8120;
                                float _8146 = uintBitsToFloat(_7261.w) * _8108;
                                float _8150 = _8134 * _8105;
                                float _8154 = _8146 * _8146;
                                float _8175 = spvNClamp(fma(-_8154, _8154, 1.0), 0.0, 1.0);
                                float _8183 = fma(-_8142, _8130, fma(-_8138, _8125, -_8150));
                                float _8188 = fma(_8125, _8183, _8138);
                                float _8193 = fma(_8105, _8183, _8134);
                                float _8198 = fma(_8130, _8183, _8142);
                                float _8205 = _6200 * (-_8116);
                                float _8209 = _8188 * _8188;
                                float _8235 = fma(_6218, -_8120, fma(_6209, -_8112, _8205));
                                float _8247 = (-abs(_8235)) + 1.0;
                                float _8252 = spvNMax(_8247, 9.9999999747524270787835121154785e-07);
                                float _8255 = 1.0 / _8252;
                                float _8259 = uintBitsToFloat(_7318.w) * sqrt(fma(_8198, _8198, fma(_8193, _8193, _8209)));
                                float _8263 = uintBitsToFloat(_7318.w) * _8108;
                                float _8266 = 1.0 / _8263;
                                float _8269 = spvNMax(_8263, 1.0);
                                float _8274 = _8255 * (-3.1415927410125732421875);
                                float _8278 = _8269 * _8269;
                                float _8281 = 1.0 / _8259;
                                float _8299 = 0.0 + _8281;
                                float _8302 = spvNClamp(_8299, 0.0, 1.0);
                                float _8305 = 1.0 / spvNClamp(fma(_8266, 0.3333333432674407958984375, _6751), 0.0, 1.0);
                                float _8313 = fma(_8188, _8302, -_8138);
                                float _8321 = fma(_8198, _8302, -_8142);
                                float _8325 = _8274 * log2(abs(_8269));
                                float _8333 = fma(_8193, _8302, -_8134);
                                float _8337 = _8313 * _8313;
                                float _8340 = 1.0 / _8278;
                                float _8349 = _6751 * _8305;
                                float _8361 = _8349 * _8349;
                                float _8364 = inversesqrt(fma(_8321, _8321, fma(_8333, _8333, _8337)));
                                float _8370 = (-exp2(_8325)) + 1.0;
                                float _8377 = _8313 * _8364;
                                float _8381 = _8333 * _8364;
                                float _8385 = _8321 * _8364;
                                float _8392 = (-_2110) + _8377;
                                float _8399 = (-_2155) + _8381;
                                float _8406 = (-_2165) + _8385;
                                float _8410 = _8392 * _8392;
                                float _8421 = (-sqrt(_8370)) + 1.0;
                                float _8429 = _8252 * 0.5;
                                float _8433 = _8429 * _8421;
                                float _8437 = _8175 * _8175;
                                float _8441 = _6200 * _8377;
                                float _8444 = inversesqrt(fma(_8406, _8406, fma(_8399, _8399, _8410)));
                                float _8448 = _8437 * _8340;
                                float _8457 = _8278 * _8433;
                                float _8461 = _8361 * _8448;
                                float _8469 = spvNClamp(fma(_6218, _8385, fma(_6209, _8381, _8441)), 0.0, 1.0);
                                float _8473 = _8392 * _8444;
                                float _8477 = _8399 * _8444;
                                float _8481 = _8406 * _8444;
                                float _8485 = _8377 * _8473;
                                float _8489 = _6200 * _8473;
                                float _8507 = spvNClamp(fma(_8385, _8481, fma(_8381, _8477, _8485)), 0.0, 1.0);
                                float _8515 = spvNClamp(fma(_6218, _8481, fma(_6209, _8477, _8489)), 0.0, 1.0);
                                _214 = 1;
                                _215 = _8515;
                                _216 = _8469;
                                _217 = _6735;
                                _218 = _8507;
                                _219 = _8235;
                                _220 = _8457;
                                _221 = _8448;
                                _222 = _8461;
                                _223 = _7266;
                                _224 = _7267;
                                _225 = _7268;
                                _226 = 1.0;
                                _227 = _7266;
                                _228 = _7267;
                                _229 = _7268;
                                _230 = floatBitsToInt(_203);
                                _231 = _8461;
                                _232 = _8507;
                                _233 = _8515;
                                _234 = _8469;
                                _235 = _6735;
                                _236 = _8448;
                                _237 = _8235;
                                _238 = _8457;
                                _239 = 1.0;
                            }
                            else
                            {
                                uint _8527 = uint(int(min(uint(floatBitsToInt(uintBitsToFloat(_7135)) + (-100)), 4u)) << 2) >> 2u;
                                uint _8531 = _26(_42._m6[9u])._m0[_8527 >> 2u][_8527 & 3u];
                                if (!(_8531 == 20576u))
                                {
                                    _253 = _8531 == 23792u;
                                    if (!_253)
                                    {
                                        _254 = _8531 == 22208u;
                                        if (!_254)
                                        {
                                            uint _8554 = _35(_42._m0)._m0[100u].x;
                                            float _8555 = uintBitsToFloat(_8554);
                                            int _255 = _182;
                                            int _256 = floatBitsToInt(_188);
                                            int _257 = floatBitsToInt(_189);
                                            int _258 = floatBitsToInt(_190);
                                            if (_8554 != 0u)
                                            {
                                                int _8563 = floatBitsToInt(_8555) & 255;
                                                int _259 = _182;
                                                if (uint(_8563) != 0u)
                                                {
                                                    int _8571 = (123 - _8563) << 23;
                                                    float _8579 = spvNClamp(uintBitsToFloat(uint(_182)), 0.0, 1.0) * uintBitsToFloat(uint((_8563 + 131) << 23));
                                                    float _8582 = floor(_8579);
                                                    if (uint(_8563) > 10u)
                                                    {
                                                        float _8590 = _8582 * 0.0625;
                                                        float _8593 = floor(_8590);
                                                        float _8600 = _8590 + (-_8593);
                                                        float _8605 = _8582 * uintBitsToFloat(uint(_8571));
                                                        float _8612 = _8600 + (-_8605);
                                                        float _8615 = _8612 + (-0.5);
                                                        float _8622 = _8593 + ceil(_8615);
                                                        _260 = _8622;
                                                    }
                                                    else
                                                    {
                                                        float _8625 = _8582 * 0.0625;
                                                        float _8628 = _8625 + (-0.5);
                                                        float _8633 = _8582 * uintBitsToFloat(uint(_8571));
                                                        float _8640 = _8628 + (-_8633);
                                                        _260 = ceil(_8640);
                                                    }
                                                    float _8653 = _260 / float(uint((1 << _8563) - 1));
                                                    _259 = floatBitsToInt(_8653);
                                                }
                                                int _8658 = floatBitsToInt(_8555) & 255;
                                                int _261 = floatBitsToInt(_188);
                                                if (uint(_8658) != 0u)
                                                {
                                                    int _8667 = (123 - _8658) << 23;
                                                    float _8674 = spvNClamp(_188, 0.0, 1.0) * uintBitsToFloat(uint((_8658 + 131) << 23));
                                                    float _8677 = floor(_8674);
                                                    if (uint(_8658) > 10u)
                                                    {
                                                        float _8685 = _8677 * 0.0625;
                                                        float _8688 = floor(_8685);
                                                        float _8695 = _8685 + (-_8688);
                                                        float _8700 = _8677 * uintBitsToFloat(uint(_8667));
                                                        float _8707 = _8695 + (-_8700);
                                                        float _8710 = _8707 + (-0.5);
                                                        float _8717 = _8688 + ceil(_8710);
                                                        _262 = _8717;
                                                    }
                                                    else
                                                    {
                                                        float _8720 = _8677 * 0.0625;
                                                        float _8723 = _8720 + (-0.5);
                                                        float _8728 = _8677 * uintBitsToFloat(uint(_8667));
                                                        float _8735 = _8723 + (-_8728);
                                                        _262 = ceil(_8735);
                                                    }
                                                    float _8748 = _262 / float(uint((1 << _8658) - 1));
                                                    _261 = floatBitsToInt(_8748);
                                                }
                                                int _8753 = floatBitsToInt(_8555) & 255;
                                                int _263 = floatBitsToInt(_189);
                                                if (uint(_8753) != 0u)
                                                {
                                                    int _8762 = (123 - _8753) << 23;
                                                    float _8769 = spvNClamp(_189, 0.0, 1.0) * uintBitsToFloat(uint((_8753 + 131) << 23));
                                                    float _8772 = floor(_8769);
                                                    if (uint(_8753) > 10u)
                                                    {
                                                        float _8780 = _8772 * 0.0625;
                                                        float _8783 = floor(_8780);
                                                        float _8790 = _8780 + (-_8783);
                                                        float _8795 = _8772 * uintBitsToFloat(uint(_8762));
                                                        float _8802 = _8790 + (-_8795);
                                                        float _8805 = _8802 + (-0.5);
                                                        float _8812 = _8783 + ceil(_8805);
                                                        _264 = _8812;
                                                    }
                                                    else
                                                    {
                                                        float _8815 = _8772 * 0.0625;
                                                        float _8818 = _8815 + (-0.5);
                                                        float _8823 = _8772 * uintBitsToFloat(uint(_8762));
                                                        float _8830 = _8818 + (-_8823);
                                                        _264 = ceil(_8830);
                                                    }
                                                    float _8843 = _264 / float(uint((1 << _8753) - 1));
                                                    _263 = floatBitsToInt(_8843);
                                                }
                                                int _8849 = int(_8554 >> 8u) & 255;
                                                int _265 = floatBitsToInt(_190);
                                                if (uint(_8849) != 0u)
                                                {
                                                    if (uint(_8849) == 2u)
                                                    {
                                                        float _8864 = spvNClamp(_190, 0.0, 1.0) * 16384.0;
                                                        float _8867 = floor(_8864);
                                                        float _8870 = _8867 * 0.0625;
                                                        float _8873 = _8870 + (-0.5);
                                                        float _8876 = _8867 * 6.103515625e-05;
                                                        float _8883 = _8873 + (-_8876);
                                                        float _8886 = ceil(_8883);
                                                        float _8892 = 0.0 + ((_8886 < 192.0) ? 0.0 : 1.0);
                                                        float _8899 = _8892 + ((_8886 < 512.0) ? 0.0 : 1.0);
                                                        float _8906 = _8899 + ((_8886 < 832.0) ? 0.0 : 1.0);
                                                        float _8909 = _8906 / 3.0;
                                                        _265 = floatBitsToInt(_8909);
                                                    }
                                                    else
                                                    {
                                                        int _8915 = (123 - _8849) << 23;
                                                        float _8922 = spvNClamp(_190, 0.0, 1.0) * uintBitsToFloat(uint((_8849 + 131) << 23));
                                                        float _8925 = floor(_8922);
                                                        if (uint(_8849) > 10u)
                                                        {
                                                            float _8933 = _8925 * 0.0625;
                                                            float _8936 = floor(_8933);
                                                            float _8943 = _8933 + (-_8936);
                                                            float _8948 = _8925 * uintBitsToFloat(uint(_8915));
                                                            float _8955 = _8943 + (-_8948);
                                                            float _8958 = _8955 + (-0.5);
                                                            float _8965 = _8936 + ceil(_8958);
                                                            _266 = _8965;
                                                        }
                                                        else
                                                        {
                                                            float _8968 = _8925 * 0.0625;
                                                            float _8971 = _8968 + (-0.5);
                                                            float _8976 = _8925 * uintBitsToFloat(uint(_8915));
                                                            float _8983 = _8971 + (-_8976);
                                                            _266 = ceil(_8983);
                                                        }
                                                        float _8996 = _266 / float(uint((1 << _8849) - 1));
                                                        _265 = floatBitsToInt(_8996);
                                                    }
                                                }
                                                _255 = _259;
                                                _256 = _261;
                                                _257 = _263;
                                                _258 = _265;
                                            }
                                            _88.x = uintBitsToFloat(uint(_255));
                                            _88.y = uintBitsToFloat(uint(_256));
                                            _88.z = uintBitsToFloat(uint(_257));
                                            _88.w = uintBitsToFloat(uint(_258));
                                            return;
                                        }
                                    }
                                }
                                if (!_253)
                                {
                                    if (!_254)
                                    {
                                        float _9029 = _1067 + (-uintBitsToFloat(_7318.y));
                                        float _9036 = _546 + (-uintBitsToFloat(_7318.x));
                                        float _9043 = _550 + (-uintBitsToFloat(_7318.z));
                                        float _9046 = _6712 * 2.0;
                                        float _9050 = _9029 * _9029;
                                        float _9055 = fma(_6209, _9046, _2155);
                                        float _9065 = fma(_6200, _9046, _2110);
                                        float _9070 = fma(_6218, _9046, _2165);
                                        float _9075 = fma(_9043, _9043, fma(_9036, _9036, _9050));
                                        float _9078 = inversesqrt(_9075);
                                        float _9081 = sqrt(_9075);
                                        float _9085 = _9036 * _9078;
                                        float _9089 = _9029 * _9078;
                                        float _9093 = _9043 * _9078;
                                        float _9097 = _9081 * _9085;
                                        float _9101 = _9081 * _9089;
                                        float _9105 = _9081 * _9093;
                                        float _9112 = (-uintBitsToFloat(_7211)) + _9081;
                                        float _9116 = _9097 * _9055;
                                        float _9120 = uintBitsToFloat(_7261.w) * _9081;
                                        float _9136 = spvNMax(_9112, 0.001000000047497451305389404296875);
                                        float _9140 = _9120 * _9120;
                                        float _9148 = fma(-_9105, _9070, fma(-_9101, _9065, -_9116));
                                        float _9157 = fma(_9065, _9148, _9101);
                                        float _9162 = fma(_9055, _9148, _9097);
                                        float _9167 = fma(_9070, _9148, _9105);
                                        float _9171 = _9157 * _9157;
                                        float _9174 = 1.0 / fma(_9136, _9136, 1.0);
                                        float _9191 = uintBitsToFloat(_7318.w) * sqrt(fma(_9167, _9167, fma(_9162, _9162, _9171)));
                                        float _9194 = 1.0 / _9191;
                                        float _9197 = 0.0 + _9194;
                                        float _9200 = spvNClamp(_9197, 0.0, 1.0);
                                        float _9208 = fma(_9157, _9200, -_9101);
                                        float _9216 = fma(_9162, _9200, -_9097);
                                        float _9224 = fma(_9167, _9200, -_9105);
                                        float _9228 = uintBitsToFloat(_7318.w) * _9081;
                                        float _9232 = _9208 * _9208;
                                        float _9235 = 1.0 / _9228;
                                        float _9248 = inversesqrt(fma(_9224, _9224, fma(_9216, _9216, _9232)));
                                        float _9258 = 1.0 / spvNClamp(fma(_9235, 0.3333333432674407958984375, _6751), 0.0, 1.0);
                                        float _9262 = _9208 * _9248;
                                        float _9266 = _9216 * _9248;
                                        float _9270 = _9224 * _9248;
                                        float _9277 = (-_2110) + _9262;
                                        float _9284 = (-_2155) + _9266;
                                        float _9291 = (-_2165) + _9270;
                                        float _9295 = _9277 * _9277;
                                        float _9299 = _6751 * _9258;
                                        float _9318 = _9299 * _9299;
                                        float _9337 = _6200 * (-_9089);
                                        float _9341 = fma(spvNClamp(fma(_6717, 2.1276595592498779296875, -0.063829787075519561767578125), 0.0, 1.0), 0.670000016689300537109375, 0.02999999932944774627685546875) * _9174;
                                        float _9344 = inversesqrt(fma(_9291, _9291, fma(_9284, _9284, _9295)));
                                        float _9362 = spvNClamp(fma(-_9140, _9140, 1.0), 0.0, 1.0);
                                        float _9366 = _9318 * _9341;
                                        float _9370 = _6200 * _9262;
                                        float _9378 = fma(_6218, -_9093, fma(_6209, -_9085, _9337));
                                        float _9382 = _9362 * _9362;
                                        float _9391 = _9382 * _9174;
                                        float _9395 = _9382 * _9366;
                                        float _9403 = spvNClamp(fma(_6218, _9270, fma(_6209, _9266, _9370)), 0.0, 1.0);
                                        float _9407 = _9277 * _9344;
                                        float _9411 = _9284 * _9344;
                                        float _9415 = _9291 * _9344;
                                        float _9419 = _9262 * _9407;
                                        float _9423 = _6200 * _9407;
                                        float _9441 = spvNClamp(fma(_9270, _9415, fma(_9266, _9411, _9419)), 0.0, 1.0);
                                        float _9449 = spvNClamp(fma(_6218, _9415, fma(_6209, _9411, _9423)), 0.0, 1.0);
                                        _214 = 1;
                                        _215 = _9449;
                                        _216 = _9403;
                                        _217 = _6735;
                                        _218 = _9441;
                                        _219 = _9378;
                                        _220 = 0.0;
                                        _221 = _9391;
                                        _222 = _9395;
                                        _223 = _7266;
                                        _224 = _7267;
                                        _225 = _7268;
                                        _226 = 1.0;
                                        _227 = _7266;
                                        _228 = _7267;
                                        _229 = _7268;
                                        _230 = floatBitsToInt(_203);
                                        _231 = _9395;
                                        _232 = _9441;
                                        _233 = _9449;
                                        _234 = _9403;
                                        _235 = _6735;
                                        _236 = _9391;
                                        _237 = _9378;
                                        _238 = 0.0;
                                        _239 = 1.0;
                                    }
                                }
                                if ((false || _254) || _253)
                                {
                                    if (!_253)
                                    {
                                        _254 = false;
                                        float _9468 = (-0.0) + unpackHalf2x16(_7261.z).y;
                                        float _9474 = (-0.0) + unpackHalf2x16(_7318.x).y;
                                        float _9480 = (-0.0) + unpackHalf2x16(_7261.x).y;
                                        float _9484 = _1067 * _9468;
                                        float _9490 = (-0.0) + unpackHalf2x16(_7261.z).x;
                                        float _9494 = _1067 * _9474;
                                        float _9500 = (-0.0) + unpackHalf2x16(_7318.x).x;
                                        float _9504 = _1067 * _9480;
                                        float _9510 = (-0.0) + unpackHalf2x16(_7261.x).x;
                                        float _9521 = (-0.0) + unpackHalf2x16(_7261.w).x;
                                        float _9532 = (-0.0) + unpackHalf2x16(_7318.y).x;
                                        float _9543 = (-0.0) + unpackHalf2x16(_7261.y).x;
                                        float _9554 = (-0.0) + unpackHalf2x16(_7261.w).y;
                                        float _9565 = (-0.0) + unpackHalf2x16(_7318.y).y;
                                        float _9576 = (-0.0) + unpackHalf2x16(_7261.y).y;
                                        float _9580 = _9554 + fma(_550, _9521, fma(_546, _9490, _9484));
                                        float _9584 = _9565 + fma(_550, _9532, fma(_546, _9500, _9494));
                                        float _9588 = _9576 + fma(_550, _9543, fma(_546, _9510, _9504));
                                        float _9594 = abs(_9580) * 2.0;
                                        _267 = _9594;
                                        float _9600 = abs(_9584) * 2.0;
                                        _268 = _9600;
                                        float _9606 = abs(_9588) * 2.0;
                                        _269 = _9606;
                                        _270 = ((_269 <= 1.0) && (!((_267 > 1.0) || isnan(_267)))) && (_268 <= 1.0);
                                    }
                                    if ((!_270) && (!_253))
                                    {
                                        _214 = 0;
                                        _215 = 0.0;
                                        _216 = 0.0;
                                        _217 = 0.0;
                                        _218 = 0.0;
                                        _219 = 0.0;
                                        _220 = 0.0;
                                        _221 = 0.0;
                                        _222 = 0.0;
                                        _223 = 0.0;
                                        _224 = 0.0;
                                        _225 = 0.0;
                                        _226 = 0.0;
                                        _227 = 0.0;
                                        _228 = 0.0;
                                        _229 = 0.0;
                                        _230 = floatBitsToInt(_203);
                                        _231 = 0.0;
                                        _232 = 0.0;
                                        _233 = 0.0;
                                        _234 = 0.0;
                                        _235 = 0.0;
                                        _236 = 0.0;
                                        _237 = 0.0;
                                        _238 = 0.0;
                                        _239 = 0.0;
                                    }
                                    else
                                    {
                                        if (!_253)
                                        {
                                            float _9653 = float(int(_7318.z >> 8u) & 255);
                                            float _9662 = (-uintBitsToFloat(_7375.x)) + 1.0;
                                            float _9665 = float(floatBitsToInt(uintBitsToFloat(_7318.z)) & 255);
                                            float _9674 = (-_9653) + float(int(_7318.w >> 8u) & 255);
                                            float _9683 = (-_9665) + float(floatBitsToInt(_7326) & 255);
                                            float _9686 = float(int(_7318.z >> 16u) & 255);
                                            float _9691 = _9674 * 0.0039215688593685626983642578125;
                                            float _9697 = _9683 * 0.0039215688593685626983642578125;
                                            float _9716 = (-_9686) + float(int(_7318.w >> 16u) & 255);
                                            float _9719 = 1.0 / _9691;
                                            float _9727 = _9716 * 0.0039215688593685626983642578125;
                                            float _9730 = 1.0 / _9697;
                                            float _9733 = 1.0 / _9727;
                                            float _9737 = fma(_9653, -0.0039215688593685626983642578125, _267) * _9719;
                                            float _9740 = spvNClamp(_9737, 0.0, 1.0);
                                            float _9744 = _9740 * _9740;
                                            float _9748 = fma(_9665, -0.0039215688593685626983642578125, _269) * _9730;
                                            float _9751 = spvNClamp(_9748, 0.0, 1.0);
                                            float _9760 = fma(_9686, -0.0039215688593685626983642578125, _268) * _9733;
                                            float _9763 = spvNClamp(_9760, 0.0, 1.0);
                                            float _9774 = 0.0 + sqrt(fma(_9763, _9763, fma(_9751, _9751, _9744)));
                                            _214 = 0;
                                            _215 = 0.0;
                                            _216 = 0.0;
                                            _217 = 0.0;
                                            _218 = 0.0;
                                            _219 = 0.0;
                                            _220 = 0.0;
                                            _221 = 0.0;
                                            _222 = 0.0;
                                            _223 = 0.0;
                                            _224 = 0.0;
                                            _225 = 0.0;
                                            _226 = 0.0;
                                            _227 = 0.0;
                                            _228 = 0.0;
                                            _229 = 0.0;
                                            _230 = floatBitsToInt(fma(spvNClamp(_9774, 0.0, 1.0), _9662, uintBitsToFloat(_7375.x)));
                                            _231 = 0.0;
                                            _232 = 0.0;
                                            _233 = 0.0;
                                            _234 = 0.0;
                                            _235 = 0.0;
                                            _236 = 0.0;
                                            _237 = 0.0;
                                            _238 = 0.0;
                                            _239 = 0.0;
                                        }
                                        if (false || _253)
                                        {
                                            _253 = false;
                                            if (_7135 != 103u)
                                            {
                                                _214 = 0;
                                                _215 = _197;
                                                _216 = _196;
                                                _217 = _195;
                                                _218 = _198;
                                                _219 = _193;
                                                _220 = _192;
                                                _221 = _194;
                                                _222 = _199;
                                                _223 = _183;
                                                _224 = _184;
                                                _225 = _185;
                                                _226 = _191;
                                                _227 = _183;
                                                _228 = _184;
                                                _229 = _185;
                                                _230 = floatBitsToInt(_203);
                                                _231 = _199;
                                                _232 = _198;
                                                _233 = _197;
                                                _234 = _196;
                                                _235 = _195;
                                                _236 = _194;
                                                _237 = _193;
                                                _238 = _192;
                                                _239 = _191;
                                            }
                                            else
                                            {
                                                float _9800 = _1067 + (-uintBitsToFloat(_7318.y));
                                                float _9807 = _546 + (-uintBitsToFloat(_7318.x));
                                                float _9810 = 1.0 / uintBitsToFloat(_7375.w);
                                                float _9817 = _550 + (-uintBitsToFloat(_7318.z));
                                                float _9821 = _9800 * _9800;
                                                float _9830 = uintBitsToFloat(_7375.y) * _9800;
                                                float _9843 = inversesqrt(fma(_9817, _9817, fma(_9807, _9807, _9821)));
                                                float _9852 = fma(uintBitsToFloat(_7375.z), _9817, fma(uintBitsToFloat(_7375.x), _9807, _9830)) * _9810;
                                                float _9855 = spvNClamp(_9852, 0.0, 1.0);
                                                float _9877 = (-_1067) + fma(uintBitsToFloat(_7375.y), _9855, uintBitsToFloat(_7318.y));
                                                float _9884 = (-_546) + fma(uintBitsToFloat(_7375.x), _9855, uintBitsToFloat(_7318.x));
                                                float _9891 = (-_550) + fma(uintBitsToFloat(_7375.z), _9855, uintBitsToFloat(_7318.z));
                                                float _9895 = _9800 * _9843;
                                                float _9899 = _9807 * _9843;
                                                float _9903 = _9877 * _9877;
                                                float _9907 = _9817 * _9843;
                                                float _9917 = (-_2110) + (-_9895);
                                                float _9927 = (-_2155) + (-_9899);
                                                float _9942 = (-_2165) + (-_9907);
                                                float _9946 = _9917 * _9917;
                                                float _9961 = spvNMax(fma(_9891, _9891, fma(_9884, _9884, _9903)), 9.9999997473787516355514526367188e-05);
                                                float _9972 = inversesqrt(fma(_9942, _9942, fma(_9927, _9927, _9946)));
                                                float _9975 = inversesqrt(_9961);
                                                float _9979 = uintBitsToFloat(_7261.w) * sqrt(_9961);
                                                float _9983 = _9979 * _9979;
                                                float _9987 = _9917 * _9972;
                                                float _9991 = _9927 * _9972;
                                                float _9995 = _9942 * _9972;
                                                float _10002 = _6200 * (-_9895);
                                                float _10009 = _9895 * (-_9987);
                                                float _10013 = _6200 * _9987;
                                                float _10023 = spvNClamp(fma(-_9983, _9983, 1.0), 0.0, 1.0);
                                                float _10035 = _9877 * _9975;
                                                float _10039 = _9884 * _9975;
                                                float _10056 = _6200 * _10035;
                                                float _10060 = _9891 * _9975;
                                                float _10064 = _9975 * _9975;
                                                float _10068 = _10023 * _10023;
                                                float _10084 = spvNClamp(fma(_6218, -_9907, fma(_6209, -_9899, _10002)), 0.0, 1.0);
                                                float _10095 = spvNClamp(fma(-_9907, _9995, fma(-_9899, _9991, _10009)), 0.0, 1.0);
                                                float _10103 = spvNClamp(fma(_6218, _9995, fma(_6209, _9991, _10013)), 0.0, 1.0);
                                                float _10108 = fma(_6218, _10060, fma(_6209, _10039, _10056));
                                                float _10112 = _10064 * _10068;
                                                _214 = 1;
                                                _215 = _10103;
                                                _216 = _10084;
                                                _217 = _6735;
                                                _218 = _10095;
                                                _219 = _10108;
                                                _220 = 0.0;
                                                _221 = _10112;
                                                _222 = 0.0;
                                                _223 = _7266;
                                                _224 = _7267;
                                                _225 = _7268;
                                                _226 = 1.0;
                                                _227 = _7266;
                                                _228 = _7267;
                                                _229 = _7268;
                                                _230 = floatBitsToInt(_203);
                                                _231 = 0.0;
                                                _232 = _10095;
                                                _233 = _10103;
                                                _234 = _10084;
                                                _235 = _6735;
                                                _236 = _10112;
                                                _237 = _10108;
                                                _238 = 0.0;
                                                _239 = 1.0;
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
            _271 = _221;
            _272 = _230;
            float _273 = _190;
            float _274 = _189;
            float _275 = _188;
            float _276 = _201;
            float _277 = _202;
            float _278 = _200;
            if (uint(_214 & 1) != 0u)
            {
                float _10148 = _6751 * _6751;
                float _10151 = fma(_6717, 0.5, 0.5);
                float _10162 = _10151 * 0.5;
                float _10166 = _10162 * _10151;
                float _10176 = (-_10166) + 1.0;
                float _10192 = 1.0 / spvNMax(fma(fma(_10148, _215, -_215), _215, 1.0), 9.9999999747524270787835121154785e-07);
                float _10203 = fma(_218, -5.554729938507080078125, -6.9831600189208984375) * _218;
                float _10206 = 1.0 / fma(_10176, _216, _10166);
                float _10209 = 1.0 / fma(_10176, _217, _10166);
                float _10213 = _6751 * _10192;
                float _10217 = _10213 * _10213;
                float _10225 = _10217 * 0.3183098733425140380859375;
                float _10230 = _10206 * 0.25;
                float _10234 = _10230 * _10209;
                float _10248 = _10225 * spvNMax(0.0, _10234);
                float _10250 = _6843 ? _5098 : 1.0;
                float _10253 = _10248 * _216;
                float _10256 = 0.0 + _219;
                float _10263 = fma(exp2(_10203), 0.959999978542327880859375, 0.039999999105930328369140625) * _10253;
                float _10267 = spvNClamp(_10256, 0.0, 1.0) + _220;
                float _10272 = _10250 * _271;
                float _10276 = _10250 * _222;
                float _10280 = _10267 * _171;
                float _10284 = _223 * _10272;
                float _10288 = _224 * _10272;
                float _10292 = _225 * _10272;
                float _10296 = _10263 * _10276;
                float _10300 = _10280 * _10284;
                float _10304 = _10267 * _172;
                float _10308 = _10267 * _173;
                float _10311 = _226 * 0.3183098733425140380859375;
                float _10315 = _10304 * _10288;
                float _10319 = _10308 * _10292;
                float _10323 = _226 * _10296;
                _273 = fma(_10300, _10311, _190);
                _274 = fma(_10315, _10311, _189);
                _275 = fma(_10319, _10311, _188);
                _276 = fma(_224, _10323, _201);
                _277 = fma(_225, _10323, _202);
                _278 = fma(_223, _10323, _200);
            }
            _279 = _273;
            _280 = _274;
            _281 = _275;
            _282 = _276;
            _283 = _277;
            _284 = _278;
        }
        int _10361 = _182 + 1;
        _285 = _10361 >= _6799;
        if (!_285)
        {
            _182 = _10361;
            _183 = _227;
            _184 = _228;
            _185 = _229;
            _186 = _224;
            _187 = _223;
            _188 = _281;
            _189 = _280;
            _190 = _279;
            _191 = _239;
            _192 = _238;
            _193 = _237;
            _194 = _236;
            _195 = _235;
            _196 = _234;
            _197 = _233;
            _198 = _232;
            _199 = _231;
            _200 = _284;
            _201 = _282;
            _202 = _283;
            _203 = intBitsToFloat(_272);
            _204 = _226;
            _205 = _225;
            _206 = _222;
            _207 = _271;
            _208 = _220;
            _209 = _219;
            _210 = _218;
            _211 = _217;
            _212 = _216;
            _213 = _215;
            do
            {
                bool _6843 = true;
                if (!_6843)
                {
                    _29 _6852 = _32(_42._m6[13u])._m0[5u];
                    float _6860 = (-_2110) + (-uintBitsToFloat(_6852._m0[3].y));
                    _29 _6867 = _32(_42._m6[13u])._m0[5u];
                    float _6875 = (-_2155) + (-uintBitsToFloat(_6867._m0[3].x));
                    _29 _6882 = _32(_42._m6[13u])._m0[5u];
                    float _6890 = (-_2165) + (-uintBitsToFloat(_6882._m0[3].z));
                    float _6894 = _6860 * _6860;
                    float _6907 = inversesqrt(fma(_6890, _6890, fma(_6875, _6875, _6894)));
                    float _6911 = _6860 * _6907;
                    float _6915 = _6875 * _6907;
                    float _6919 = _6890 * _6907;
                    _29 _6922 = _32(_42._m6[13u])._m0[5u];
                    float _6930 = _6200 * (-uintBitsToFloat(_6922._m0[3].y));
                    float _6934 = _6200 * _6911;
                    _29 _6937 = _32(_42._m6[13u])._m0[5u];
                    float _6945 = _6911 * (-uintBitsToFloat(_6937._m0[3].y));
                    _29 _6953 = _32(_42._m6[13u])._m0[5u];
                    _29 _6973 = _32(_42._m6[13u])._m0[5u];
                    _29 _6988 = _32(_42._m6[13u])._m0[5u];
                    _29 _7000 = _32(_42._m6[13u])._m0[5u];
                    float _7009 = fma(_6218, -uintBitsToFloat(_7000._m0[3].z), fma(_6209, -uintBitsToFloat(_6988._m0[3].x), _6930));
                    float _7012 = 0.0 + _7009;
                    _214 = 1;
                    _215 = spvNClamp(fma(_6218, _6919, fma(_6209, _6915, _6934)), 0.0, 1.0);
                    _216 = spvNClamp(_7012, 0.0, 1.0);
                    _217 = _6735;
                    _218 = spvNClamp(fma(_6919, -uintBitsToFloat(_6973._m0[3].z), fma(_6915, -uintBitsToFloat(_6953._m0[3].x), _6945)), 0.0, 1.0);
                    _219 = _7009;
                    _220 = 0.0;
                    _221 = 1.0;
                    _222 = 1.0;
                    _223 = _165;
                    _224 = _170;
                    _225 = _168;
                    _226 = _6776;
                    _227 = _183;
                    _228 = _184;
                    _229 = _185;
                    _230 = floatBitsToInt(_203);
                    _231 = _199;
                    _232 = _198;
                    _233 = _197;
                    _234 = _196;
                    _235 = _195;
                    _236 = _194;
                    _237 = _193;
                    _238 = _192;
                    _239 = _191;
                }
                else
                {
                    _29 _7024 = _32(_42._m6[10u])._m0[37u];
                    int _7029 = (((floatBitsToInt(_6022) + 1073741823) + _182) + int(_7024._m0[1].x)) << 2;
                    _29 _7031 = _32(_42._m6[8u])._m0[20u];
                    int _7035 = _7029 + int(_7031._m0[1].x);
                    _29 _7043 = _32(_42._m6[8u])._m0[20u];
                    uint _7048 = uint(_7035);
                    uint _7058 = _35(_42._m0)._m0[108u].x;
                    uint _7063 = _35(_42._m0)._m0[108u].y;
                    uint64_t _7073 = _10(((uint64_t(_7063) << 32u) | uint64_t(_7058)) + (uint64_t(((uint(int(_7043._m0[1].y) + (int((uint(_7035) < uint(_7029)) ? 4294967295u : 0u) & 1)) << 2u) | (_7048 >> 30u)) & 1023u) * 16ul))._m0;
                    uint _7078 = uintPointer(_7073 + uint64_t(_7048 & 1073741823u)).value;
                    float _7079 = uintBitsToFloat(_7078);
                    int _7084 = (floatBitsToInt(_7079) * 96) + 16;
                    _29 _7087 = _32(_42._m6[8u])._m0[20u];
                    int _7091 = _7084 + int(_7087._m0[2].x);
                    _29 _7100 = _32(_42._m6[8u])._m0[20u];
                    uint _7105 = uint(_7091);
                    uint _7115 = _35(_42._m0)._m0[108u].x;
                    uint _7120 = _35(_42._m0)._m0[108u].y;
                    uint64_t _7130 = _10(((uint64_t(_7120) << 32u) | uint64_t(_7115)) + (uint64_t(((uint(int(_7100._m0[2].y) + (int((uint(_7091) < uint(_7084)) ? 4294967295u : 0u) & 1)) << 2u) | (_7105 >> 30u)) & 1023u) * 16ul))._m0;
                    uint _7135 = uintPointer(_7130 + uint64_t(_7105 & 1073741823u)).value;
                    if (!(_7135 != 5u))
                    {
                        _214 = 0;
                        _215 = _213;
                        _216 = _212;
                        _217 = _211;
                        _218 = _210;
                        _219 = _209;
                        _220 = _208;
                        _221 = _207;
                        _222 = _206;
                        _223 = _187;
                        _224 = _186;
                        _225 = _205;
                        _226 = _204;
                        _227 = _183;
                        _228 = _184;
                        _229 = _185;
                        _230 = floatBitsToInt(_203);
                        _231 = _199;
                        _232 = _198;
                        _233 = _197;
                        _234 = _196;
                        _235 = _195;
                        _236 = _194;
                        _237 = _193;
                        _238 = _192;
                        _239 = _191;
                    }
                    else
                    {
                        int _7147 = (floatBitsToInt(_7079) * 96) + 32;
                        int _7150 = _7147 + 64;
                        int _7151 = _7147 + 16;
                        int _7152 = _7147 + 32;
                        int _7154 = _7147 + 48;
                        _29 _7156 = _32(_42._m6[8u])._m0[20u];
                        int _7160 = _7150 + int(_7156._m0[2].x);
                        _29 _7168 = _32(_42._m6[8u])._m0[20u];
                        int _7173 = _7160 + 4;
                        uint _7181 = uint(_7173);
                        uint _7191 = _35(_42._m0)._m0[108u].x;
                        uint _7196 = _35(_42._m0)._m0[108u].y;
                        uint64_t _7206 = _10(((uint64_t(_7196) << 32u) | uint64_t(_7191)) + (uint64_t(((uint((int(_7168._m0[2].y) + (int((uint(_7160) < uint(_7150)) ? 4294967295u : 0u) & 1)) + (int((uint(_7173) < uint(_7160)) ? 4294967295u : 0u) & 1)) << 2u) | (_7181 >> 30u)) & 1023u) * 16ul))._m0;
                        uint _7211 = uintPointer(_7206 + uint64_t(_7181 & 1073741823u)).value;
                        _29 _7214 = _32(_42._m6[8u])._m0[20u];
                        int _7218 = _7147 + int(_7214._m0[2].x);
                        _29 _7226 = _32(_42._m6[8u])._m0[20u];
                        uint _7231 = uint(_7218);
                        uint _7241 = _35(_42._m0)._m0[108u].x;
                        uint _7246 = _35(_42._m0)._m0[108u].y;
                        uint64_t _7256 = _10(((uint64_t(_7246) << 32u) | uint64_t(_7241)) + (uint64_t(((uint(int(_7226._m0[2].y) + (int((uint(_7218) < uint(_7147)) ? 4294967295u : 0u) & 1)) << 2u) | (_7231 >> 30u)) & 1023u) * 16ul))._m0;
                        uvec4 _7261 = uvec4Pointer(_7256 + uint64_t(_7231 & 1073741823u)).value;
                        float _7266 = uintBitsToFloat(_7261.x);
                        float _7267 = uintBitsToFloat(_7261.y);
                        float _7268 = uintBitsToFloat(_7261.z);
                        _29 _7271 = _32(_42._m6[8u])._m0[20u];
                        int _7275 = _7151 + int(_7271._m0[2].x);
                        _29 _7283 = _32(_42._m6[8u])._m0[20u];
                        uint _7288 = uint(_7275);
                        uint _7298 = _35(_42._m0)._m0[108u].x;
                        uint _7303 = _35(_42._m0)._m0[108u].y;
                        uint64_t _7313 = _10(((uint64_t(_7303) << 32u) | uint64_t(_7298)) + (uint64_t(((uint(int(_7283._m0[2].y) + (int((uint(_7275) < uint(_7151)) ? 4294967295u : 0u) & 1)) << 2u) | (_7288 >> 30u)) & 1023u) * 16ul))._m0;
                        uvec4 _7318 = uvec4Pointer(_7313 + uint64_t(_7288 & 1073741823u)).value;
                        float _7326 = uintBitsToFloat(_7318.w);
                        _29 _7328 = _32(_42._m6[8u])._m0[20u];
                        int _7332 = _7152 + int(_7328._m0[2].x);
                        _29 _7340 = _32(_42._m6[8u])._m0[20u];
                        uint _7345 = uint(_7332);
                        uint _7355 = _35(_42._m0)._m0[108u].x;
                        uint _7360 = _35(_42._m0)._m0[108u].y;
                        uint64_t _7370 = _10(((uint64_t(_7360) << 32u) | uint64_t(_7355)) + (uint64_t(((uint(int(_7340._m0[2].y) + (int((uint(_7332) < uint(_7152)) ? 4294967295u : 0u) & 1)) << 2u) | (_7345 >> 30u)) & 1023u) * 16ul))._m0;
                        uvec4 _7375 = uvec4Pointer(_7370 + uint64_t(_7345 & 1073741823u)).value;
                        _29 _7385 = _32(_42._m6[8u])._m0[20u];
                        int _7389 = _7154 + int(_7385._m0[2].x);
                        _29 _7397 = _32(_42._m6[8u])._m0[20u];
                        uint _7402 = uint(_7389);
                        uint _7412 = _35(_42._m0)._m0[108u].x;
                        uint _7417 = _35(_42._m0)._m0[108u].y;
                        uint64_t _7427 = _10(((uint64_t(_7417) << 32u) | uint64_t(_7412)) + (uint64_t(((uint(int(_7397._m0[2].y) + (int((uint(_7389) < uint(_7154)) ? 4294967295u : 0u) & 1)) << 2u) | (_7402 >> 30u)) & 1023u) * 16ul))._m0;
                        uvec4 _7432 = uvec4Pointer(_7427 + uint64_t(_7402 & 1073741823u)).value;
                        if (!(_7135 != 0u))
                        {
                            float _7450 = _1067 + (-uintBitsToFloat(_7318.y));
                            float _7457 = _546 + (-uintBitsToFloat(_7318.x));
                            float _7464 = _550 + (-uintBitsToFloat(_7318.z));
                            float _7468 = _7450 * _7450;
                            float _7478 = fma(_7464, _7464, fma(_7457, _7457, _7468));
                            float _7481 = inversesqrt(_7478);
                            float _7485 = _7450 * _7481;
                            float _7489 = _7457 * _7481;
                            float _7493 = _7464 * _7481;
                            float _7503 = (-_2110) + (-_7485);
                            float _7506 = sqrt(_7478);
                            float _7516 = (-_2155) + (-_7489);
                            float _7526 = (-_2165) + (-_7493);
                            float _7530 = _7503 * _7503;
                            float _7543 = inversesqrt(fma(_7526, _7526, fma(_7516, _7516, _7530)));
                            float _7552 = uintBitsToFloat(_7261.w) * _7506;
                            float _7561 = _7552 * _7552;
                            float _7571 = spvNClamp(fma(-_7561, _7561, 1.0), 0.0, 1.0);
                            float _7574 = 1.0 / fma(uintBitsToFloat(_7375.z), _7478, fma(uintBitsToFloat(_7375.y), _7506, uintBitsToFloat(_7375.x)));
                            float _7581 = _6200 * (-_7485);
                            float _7585 = _7571 * _7571;
                            float _7589 = _7503 * _7543;
                            float _7593 = _7516 * _7543;
                            float _7605 = _7526 * _7543;
                            float _7612 = _7485 * (-_7589);
                            float _7616 = _6200 * _7589;
                            float _7637 = fma(_6218, -_7493, fma(_6209, -_7489, _7581));
                            float _7641 = _7585 * _7574;
                            float _7652 = spvNClamp(fma(-_7493, _7605, fma(-_7489, _7593, _7612)), 0.0, 1.0);
                            float _7660 = spvNClamp(fma(_6218, _7605, fma(_6209, _7593, _7616)), 0.0, 1.0);
                            float _7663 = 0.0 + _7637;
                            float _7666 = spvNClamp(_7663, 0.0, 1.0);
                            _214 = 1;
                            _215 = _7660;
                            _216 = _7666;
                            _217 = _6735;
                            _218 = _7652;
                            _219 = _7637;
                            _220 = 0.0;
                            _221 = _7641;
                            _222 = _7641;
                            _223 = _7266;
                            _224 = _7267;
                            _225 = _7268;
                            _226 = 1.0;
                            _227 = _7266;
                            _228 = _7267;
                            _229 = _7268;
                            _230 = floatBitsToInt(_203);
                            _231 = _7641;
                            _232 = _7652;
                            _233 = _7660;
                            _234 = _7666;
                            _235 = _6735;
                            _236 = _7641;
                            _237 = _7637;
                            _238 = 0.0;
                            _239 = 1.0;
                        }
                        else
                        {
                            if (!(_7135 != 1u))
                            {
                                float _7679 = _1067 + (-uintBitsToFloat(_7318.y));
                                float _7686 = _546 + (-uintBitsToFloat(_7318.x));
                                float _7693 = _550 + (-uintBitsToFloat(_7318.z));
                                float _7696 = 1.0 / uintBitsToFloat(_7211);
                                float _7700 = _7679 * _7679;
                                float _7715 = fma(_7693, _7693, fma(_7686, _7686, _7700));
                                float _7718 = inversesqrt(_7715);
                                float _7722 = _7679 * _7718;
                                float _7726 = _7686 * _7718;
                                float _7730 = _7693 * _7718;
                                float _7733 = sqrt(_7715);
                                float _7743 = (-_2110) + (-_7722);
                                float _7753 = (-_2155) + (-_7726);
                                float _7763 = (-_2165) + (-_7730);
                                float _7767 = uintBitsToFloat(_7432.y) * _7722;
                                float _7771 = _7743 * _7743;
                                float _7786 = fma(uintBitsToFloat(_7432.z), _7730, fma(uintBitsToFloat(_7432.x), _7726, _7767));
                                float _7795 = _7733 * _7696;
                                float _7798 = spvNClamp(_7795, 0.0, 1.0);
                                bool _7808 = ((_7786 >= uintBitsToFloat(_7375.w)) || isnan(_7786)) || isnan(uintBitsToFloat(_7375.w));
                                float _7810 = inversesqrt(fma(_7763, _7763, fma(_7753, _7753, _7771)));
                                float _7814 = _7798 * _7798;
                                float _7818 = _7814 * _7814;
                                float _7829 = _7814 * _7818;
                                float _7833 = _7743 * _7810;
                                float _7837 = _7753 * _7810;
                                float _7841 = _7763 * _7810;
                                float _7848 = _6200 * (-_7722);
                                float _7855 = _7722 * (-_7833);
                                float _240 = _7722;
                                if (!_7808)
                                {
                                    _240 = 0.0;
                                }
                                float _241 = _240;
                                float _242 = _7786;
                                if (_7808)
                                {
                                    bool _7871 = ((uintBitsToFloat(_7318.w) >= _7786) || isnan(uintBitsToFloat(_7318.w))) || isnan(_7786);
                                    float _243 = _7326;
                                    if (_7871)
                                    {
                                        float _7879 = uintBitsToFloat(_7318.w) + (-uintBitsToFloat(_7375.w));
                                        _243 = _7879;
                                    }
                                    float _244 = uintBitsToFloat(_7375.w);
                                    if (_7871)
                                    {
                                        float _7889 = (-uintBitsToFloat(_7375.w)) + _7786;
                                        _244 = _7889;
                                    }
                                    float _245 = _240;
                                    if (_7871)
                                    {
                                        float _7895 = 1.0 / _243;
                                        _245 = _7895;
                                    }
                                    float _246 = _244;
                                    if (_7871)
                                    {
                                        float _7902 = _244 * _245;
                                        _246 = spvNClamp(_7902, 0.0, 1.0);
                                    }
                                    float _247 = _245;
                                    if (!_7871)
                                    {
                                        _247 = 1.0;
                                    }
                                    float _248 = _7786;
                                    if (_7871)
                                    {
                                        _248 = log2(abs(_246));
                                    }
                                    float _249 = uintBitsToFloat(_7432.w);
                                    if (_7871)
                                    {
                                        float _7925 = uintBitsToFloat(_7432.w) * _248;
                                        _249 = _7925;
                                    }
                                    float _250 = _247;
                                    if (_7871)
                                    {
                                        _250 = exp2(_249);
                                    }
                                    _241 = _250;
                                    _242 = _248;
                                }
                                bool _7937 = _241 > 0.0;
                                float _7940 = _6200 * _7833;
                                float _7960 = _7829 * fma(_7798, -6.0, 7.0);
                                float _7973 = fma(_6218, -_7730, fma(_6209, -_7726, _7848));
                                float _7984 = spvNClamp(fma(-_7730, _7841, fma(-_7726, _7837, _7855)), 0.0, 1.0);
                                float _7992 = spvNClamp(fma(_6218, _7841, fma(_6209, _7837, _7940)), 0.0, 1.0);
                                float _251 = _242;
                                if (!_7937)
                                {
                                    _251 = 0.0;
                                }
                                float _252 = _251;
                                if (_7937)
                                {
                                    float _8008 = uintBitsToFloat(_7261.w) * _7733;
                                    float _8017 = _8008 * _8008;
                                    float _8020 = 1.0 / fma(uintBitsToFloat(_7375.z), _7715, fma(uintBitsToFloat(_7375.y), _7733, uintBitsToFloat(_7375.x)));
                                    float _8030 = spvNClamp(fma(-_8017, _8017, 1.0), 0.0, 1.0);
                                    float _8034 = _8030 * _8030;
                                    float _8038 = _8034 * _8020;
                                    float _8042 = _8038 * _241;
                                    _252 = _8042;
                                }
                                float _8047 = (((uintBitsToFloat(_7211) != 0.0) || isnan(uintBitsToFloat(_7211))) ? _7960 : 1.0) * _252;
                                float _8050 = 0.0 + _7973;
                                float _8053 = spvNClamp(_8050, 0.0, 1.0);
                                _214 = 1;
                                _215 = _7992;
                                _216 = _8053;
                                _217 = _6735;
                                _218 = _7984;
                                _219 = _7973;
                                _220 = 0.0;
                                _221 = _8047;
                                _222 = _8047;
                                _223 = _7266;
                                _224 = _7267;
                                _225 = _7268;
                                _226 = 1.0;
                                _227 = _7266;
                                _228 = _7267;
                                _229 = _7268;
                                _230 = floatBitsToInt(_203);
                                _231 = _8047;
                                _232 = _7984;
                                _233 = _7992;
                                _234 = _8053;
                                _235 = _6735;
                                _236 = _8047;
                                _237 = _7973;
                                _238 = 0.0;
                                _239 = 1.0;
                            }
                            else
                            {
                                if (!(_7135 != 2u))
                                {
                                    float _8066 = _1067 + (-uintBitsToFloat(_7318.y));
                                    float _8073 = _546 + (-uintBitsToFloat(_7318.x));
                                    float _8080 = _550 + (-uintBitsToFloat(_7318.z));
                                    float _8084 = _8066 * _8066;
                                    float _8094 = fma(_8080, _8080, fma(_8073, _8073, _8084));
                                    float _8097 = _6712 * 2.0;
                                    float _8100 = inversesqrt(_8094);
                                    float _8105 = fma(_6209, _8097, _2155);
                                    float _8108 = sqrt(_8094);
                                    float _8112 = _8073 * _8100;
                                    float _8116 = _8066 * _8100;
                                    float _8120 = _8080 * _8100;
                                    float _8125 = fma(_6200, _8097, _2110);
                                    float _8130 = fma(_6218, _8097, _2165);
                                    float _8134 = _8108 * _8112;
                                    float _8138 = _8108 * _8116;
                                    float _8142 = _8108 * _8120;
                                    float _8146 = uintBitsToFloat(_7261.w) * _8108;
                                    float _8150 = _8134 * _8105;
                                    float _8154 = _8146 * _8146;
                                    float _8175 = spvNClamp(fma(-_8154, _8154, 1.0), 0.0, 1.0);
                                    float _8183 = fma(-_8142, _8130, fma(-_8138, _8125, -_8150));
                                    float _8188 = fma(_8125, _8183, _8138);
                                    float _8193 = fma(_8105, _8183, _8134);
                                    float _8198 = fma(_8130, _8183, _8142);
                                    float _8205 = _6200 * (-_8116);
                                    float _8209 = _8188 * _8188;
                                    float _8235 = fma(_6218, -_8120, fma(_6209, -_8112, _8205));
                                    float _8247 = (-abs(_8235)) + 1.0;
                                    float _8252 = spvNMax(_8247, 9.9999999747524270787835121154785e-07);
                                    float _8255 = 1.0 / _8252;
                                    float _8259 = uintBitsToFloat(_7318.w) * sqrt(fma(_8198, _8198, fma(_8193, _8193, _8209)));
                                    float _8263 = uintBitsToFloat(_7318.w) * _8108;
                                    float _8266 = 1.0 / _8263;
                                    float _8269 = spvNMax(_8263, 1.0);
                                    float _8274 = _8255 * (-3.1415927410125732421875);
                                    float _8278 = _8269 * _8269;
                                    float _8281 = 1.0 / _8259;
                                    float _8299 = 0.0 + _8281;
                                    float _8302 = spvNClamp(_8299, 0.0, 1.0);
                                    float _8305 = 1.0 / spvNClamp(fma(_8266, 0.3333333432674407958984375, _6751), 0.0, 1.0);
                                    float _8313 = fma(_8188, _8302, -_8138);
                                    float _8321 = fma(_8198, _8302, -_8142);
                                    float _8325 = _8274 * log2(abs(_8269));
                                    float _8333 = fma(_8193, _8302, -_8134);
                                    float _8337 = _8313 * _8313;
                                    float _8340 = 1.0 / _8278;
                                    float _8349 = _6751 * _8305;
                                    float _8361 = _8349 * _8349;
                                    float _8364 = inversesqrt(fma(_8321, _8321, fma(_8333, _8333, _8337)));
                                    float _8370 = (-exp2(_8325)) + 1.0;
                                    float _8377 = _8313 * _8364;
                                    float _8381 = _8333 * _8364;
                                    float _8385 = _8321 * _8364;
                                    float _8392 = (-_2110) + _8377;
                                    float _8399 = (-_2155) + _8381;
                                    float _8406 = (-_2165) + _8385;
                                    float _8410 = _8392 * _8392;
                                    float _8421 = (-sqrt(_8370)) + 1.0;
                                    float _8429 = _8252 * 0.5;
                                    float _8433 = _8429 * _8421;
                                    float _8437 = _8175 * _8175;
                                    float _8441 = _6200 * _8377;
                                    float _8444 = inversesqrt(fma(_8406, _8406, fma(_8399, _8399, _8410)));
                                    float _8448 = _8437 * _8340;
                                    float _8457 = _8278 * _8433;
                                    float _8461 = _8361 * _8448;
                                    float _8469 = spvNClamp(fma(_6218, _8385, fma(_6209, _8381, _8441)), 0.0, 1.0);
                                    float _8473 = _8392 * _8444;
                                    float _8477 = _8399 * _8444;
                                    float _8481 = _8406 * _8444;
                                    float _8485 = _8377 * _8473;
                                    float _8489 = _6200 * _8473;
                                    float _8507 = spvNClamp(fma(_8385, _8481, fma(_8381, _8477, _8485)), 0.0, 1.0);
                                    float _8515 = spvNClamp(fma(_6218, _8481, fma(_6209, _8477, _8489)), 0.0, 1.0);
                                    _214 = 1;
                                    _215 = _8515;
                                    _216 = _8469;
                                    _217 = _6735;
                                    _218 = _8507;
                                    _219 = _8235;
                                    _220 = _8457;
                                    _221 = _8448;
                                    _222 = _8461;
                                    _223 = _7266;
                                    _224 = _7267;
                                    _225 = _7268;
                                    _226 = 1.0;
                                    _227 = _7266;
                                    _228 = _7267;
                                    _229 = _7268;
                                    _230 = floatBitsToInt(_203);
                                    _231 = _8461;
                                    _232 = _8507;
                                    _233 = _8515;
                                    _234 = _8469;
                                    _235 = _6735;
                                    _236 = _8448;
                                    _237 = _8235;
                                    _238 = _8457;
                                    _239 = 1.0;
                                }
                                else
                                {
                                    uint _8527 = uint(int(min(uint(floatBitsToInt(uintBitsToFloat(_7135)) + (-100)), 4u)) << 2) >> 2u;
                                    uint _8531 = _26(_42._m6[9u])._m0[_8527 >> 2u][_8527 & 3u];
                                    if (!(_8531 == 20576u))
                                    {
                                        _253 = _8531 == 23792u;
                                        if (!_253)
                                        {
                                            _254 = _8531 == 22208u;
                                            if (!_254)
                                            {
                                                uint _8554 = _35(_42._m0)._m0[100u].x;
                                                float _8555 = uintBitsToFloat(_8554);
                                                int _255 = _182;
                                                int _256 = floatBitsToInt(_188);
                                                int _257 = floatBitsToInt(_189);
                                                int _258 = floatBitsToInt(_190);
                                                if (_8554 != 0u)
                                                {
                                                    int _8563 = floatBitsToInt(_8555) & 255;
                                                    int _259 = _182;
                                                    if (uint(_8563) != 0u)
                                                    {
                                                        int _8571 = (123 - _8563) << 23;
                                                        float _8579 = spvNClamp(uintBitsToFloat(uint(_182)), 0.0, 1.0) * uintBitsToFloat(uint((_8563 + 131) << 23));
                                                        float _8582 = floor(_8579);
                                                        if (uint(_8563) > 10u)
                                                        {
                                                            float _8590 = _8582 * 0.0625;
                                                            float _8593 = floor(_8590);
                                                            float _8600 = _8590 + (-_8593);
                                                            float _8605 = _8582 * uintBitsToFloat(uint(_8571));
                                                            float _8612 = _8600 + (-_8605);
                                                            float _8615 = _8612 + (-0.5);
                                                            float _8622 = _8593 + ceil(_8615);
                                                            _260 = _8622;
                                                        }
                                                        else
                                                        {
                                                            float _8625 = _8582 * 0.0625;
                                                            float _8628 = _8625 + (-0.5);
                                                            float _8633 = _8582 * uintBitsToFloat(uint(_8571));
                                                            float _8640 = _8628 + (-_8633);
                                                            _260 = ceil(_8640);
                                                        }
                                                        float _8653 = _260 / float(uint((1 << _8563) - 1));
                                                        _259 = floatBitsToInt(_8653);
                                                    }
                                                    int _8658 = floatBitsToInt(_8555) & 255;
                                                    int _261 = floatBitsToInt(_188);
                                                    if (uint(_8658) != 0u)
                                                    {
                                                        int _8667 = (123 - _8658) << 23;
                                                        float _8674 = spvNClamp(_188, 0.0, 1.0) * uintBitsToFloat(uint((_8658 + 131) << 23));
                                                        float _8677 = floor(_8674);
                                                        if (uint(_8658) > 10u)
                                                        {
                                                            float _8685 = _8677 * 0.0625;
                                                            float _8688 = floor(_8685);
                                                            float _8695 = _8685 + (-_8688);
                                                            float _8700 = _8677 * uintBitsToFloat(uint(_8667));
                                                            float _8707 = _8695 + (-_8700);
                                                            float _8710 = _8707 + (-0.5);
                                                            float _8717 = _8688 + ceil(_8710);
                                                            _262 = _8717;
                                                        }
                                                        else
                                                        {
                                                            float _8720 = _8677 * 0.0625;
                                                            float _8723 = _8720 + (-0.5);
                                                            float _8728 = _8677 * uintBitsToFloat(uint(_8667));
                                                            float _8735 = _8723 + (-_8728);
                                                            _262 = ceil(_8735);
                                                        }
                                                        float _8748 = _262 / float(uint((1 << _8658) - 1));
                                                        _261 = floatBitsToInt(_8748);
                                                    }
                                                    int _8753 = floatBitsToInt(_8555) & 255;
                                                    int _263 = floatBitsToInt(_189);
                                                    if (uint(_8753) != 0u)
                                                    {
                                                        int _8762 = (123 - _8753) << 23;
                                                        float _8769 = spvNClamp(_189, 0.0, 1.0) * uintBitsToFloat(uint((_8753 + 131) << 23));
                                                        float _8772 = floor(_8769);
                                                        if (uint(_8753) > 10u)
                                                        {
                                                            float _8780 = _8772 * 0.0625;
                                                            float _8783 = floor(_8780);
                                                            float _8790 = _8780 + (-_8783);
                                                            float _8795 = _8772 * uintBitsToFloat(uint(_8762));
                                                            float _8802 = _8790 + (-_8795);
                                                            float _8805 = _8802 + (-0.5);
                                                            float _8812 = _8783 + ceil(_8805);
                                                            _264 = _8812;
                                                        }
                                                        else
                                                        {
                                                            float _8815 = _8772 * 0.0625;
                                                            float _8818 = _8815 + (-0.5);
                                                            float _8823 = _8772 * uintBitsToFloat(uint(_8762));
                                                            float _8830 = _8818 + (-_8823);
                                                            _264 = ceil(_8830);
                                                        }
                                                        float _8843 = _264 / float(uint((1 << _8753) - 1));
                                                        _263 = floatBitsToInt(_8843);
                                                    }
                                                    int _8849 = int(_8554 >> 8u) & 255;
                                                    int _265 = floatBitsToInt(_190);
                                                    if (uint(_8849) != 0u)
                                                    {
                                                        if (uint(_8849) == 2u)
                                                        {
                                                            float _8864 = spvNClamp(_190, 0.0, 1.0) * 16384.0;
                                                            float _8867 = floor(_8864);
                                                            float _8870 = _8867 * 0.0625;
                                                            float _8873 = _8870 + (-0.5);
                                                            float _8876 = _8867 * 6.103515625e-05;
                                                            float _8883 = _8873 + (-_8876);
                                                            float _8886 = ceil(_8883);
                                                            float _8892 = 0.0 + ((_8886 < 192.0) ? 0.0 : 1.0);
                                                            float _8899 = _8892 + ((_8886 < 512.0) ? 0.0 : 1.0);
                                                            float _8906 = _8899 + ((_8886 < 832.0) ? 0.0 : 1.0);
                                                            float _8909 = _8906 / 3.0;
                                                            _265 = floatBitsToInt(_8909);
                                                        }
                                                        else
                                                        {
                                                            int _8915 = (123 - _8849) << 23;
                                                            float _8922 = spvNClamp(_190, 0.0, 1.0) * uintBitsToFloat(uint((_8849 + 131) << 23));
                                                            float _8925 = floor(_8922);
                                                            if (uint(_8849) > 10u)
                                                            {
                                                                float _8933 = _8925 * 0.0625;
                                                                float _8936 = floor(_8933);
                                                                float _8943 = _8933 + (-_8936);
                                                                float _8948 = _8925 * uintBitsToFloat(uint(_8915));
                                                                float _8955 = _8943 + (-_8948);
                                                                float _8958 = _8955 + (-0.5);
                                                                float _8965 = _8936 + ceil(_8958);
                                                                _266 = _8965;
                                                            }
                                                            else
                                                            {
                                                                float _8968 = _8925 * 0.0625;
                                                                float _8971 = _8968 + (-0.5);
                                                                float _8976 = _8925 * uintBitsToFloat(uint(_8915));
                                                                float _8983 = _8971 + (-_8976);
                                                                _266 = ceil(_8983);
                                                            }
                                                            float _8996 = _266 / float(uint((1 << _8849) - 1));
                                                            _265 = floatBitsToInt(_8996);
                                                        }
                                                    }
                                                    _255 = _259;
                                                    _256 = _261;
                                                    _257 = _263;
                                                    _258 = _265;
                                                }
                                                _88.x = uintBitsToFloat(uint(_255));
                                                _88.y = uintBitsToFloat(uint(_256));
                                                _88.z = uintBitsToFloat(uint(_257));
                                                _88.w = uintBitsToFloat(uint(_258));
                                                return;
                                            }
                                        }
                                    }
                                    if (!_253)
                                    {
                                        if (!_254)
                                        {
                                            float _9029 = _1067 + (-uintBitsToFloat(_7318.y));
                                            float _9036 = _546 + (-uintBitsToFloat(_7318.x));
                                            float _9043 = _550 + (-uintBitsToFloat(_7318.z));
                                            float _9046 = _6712 * 2.0;
                                            float _9050 = _9029 * _9029;
                                            float _9055 = fma(_6209, _9046, _2155);
                                            float _9065 = fma(_6200, _9046, _2110);
                                            float _9070 = fma(_6218, _9046, _2165);
                                            float _9075 = fma(_9043, _9043, fma(_9036, _9036, _9050));
                                            float _9078 = inversesqrt(_9075);
                                            float _9081 = sqrt(_9075);
                                            float _9085 = _9036 * _9078;
                                            float _9089 = _9029 * _9078;
                                            float _9093 = _9043 * _9078;
                                            float _9097 = _9081 * _9085;
                                            float _9101 = _9081 * _9089;
                                            float _9105 = _9081 * _9093;
                                            float _9112 = (-uintBitsToFloat(_7211)) + _9081;
                                            float _9116 = _9097 * _9055;
                                            float _9120 = uintBitsToFloat(_7261.w) * _9081;
                                            float _9136 = spvNMax(_9112, 0.001000000047497451305389404296875);
                                            float _9140 = _9120 * _9120;
                                            float _9148 = fma(-_9105, _9070, fma(-_9101, _9065, -_9116));
                                            float _9157 = fma(_9065, _9148, _9101);
                                            float _9162 = fma(_9055, _9148, _9097);
                                            float _9167 = fma(_9070, _9148, _9105);
                                            float _9171 = _9157 * _9157;
                                            float _9174 = 1.0 / fma(_9136, _9136, 1.0);
                                            float _9191 = uintBitsToFloat(_7318.w) * sqrt(fma(_9167, _9167, fma(_9162, _9162, _9171)));
                                            float _9194 = 1.0 / _9191;
                                            float _9197 = 0.0 + _9194;
                                            float _9200 = spvNClamp(_9197, 0.0, 1.0);
                                            float _9208 = fma(_9157, _9200, -_9101);
                                            float _9216 = fma(_9162, _9200, -_9097);
                                            float _9224 = fma(_9167, _9200, -_9105);
                                            float _9228 = uintBitsToFloat(_7318.w) * _9081;
                                            float _9232 = _9208 * _9208;
                                            float _9235 = 1.0 / _9228;
                                            float _9248 = inversesqrt(fma(_9224, _9224, fma(_9216, _9216, _9232)));
                                            float _9258 = 1.0 / spvNClamp(fma(_9235, 0.3333333432674407958984375, _6751), 0.0, 1.0);
                                            float _9262 = _9208 * _9248;
                                            float _9266 = _9216 * _9248;
                                            float _9270 = _9224 * _9248;
                                            float _9277 = (-_2110) + _9262;
                                            float _9284 = (-_2155) + _9266;
                                            float _9291 = (-_2165) + _9270;
                                            float _9295 = _9277 * _9277;
                                            float _9299 = _6751 * _9258;
                                            float _9318 = _9299 * _9299;
                                            float _9337 = _6200 * (-_9089);
                                            float _9341 = fma(spvNClamp(fma(_6717, 2.1276595592498779296875, -0.063829787075519561767578125), 0.0, 1.0), 0.670000016689300537109375, 0.02999999932944774627685546875) * _9174;
                                            float _9344 = inversesqrt(fma(_9291, _9291, fma(_9284, _9284, _9295)));
                                            float _9362 = spvNClamp(fma(-_9140, _9140, 1.0), 0.0, 1.0);
                                            float _9366 = _9318 * _9341;
                                            float _9370 = _6200 * _9262;
                                            float _9378 = fma(_6218, -_9093, fma(_6209, -_9085, _9337));
                                            float _9382 = _9362 * _9362;
                                            float _9391 = _9382 * _9174;
                                            float _9395 = _9382 * _9366;
                                            float _9403 = spvNClamp(fma(_6218, _9270, fma(_6209, _9266, _9370)), 0.0, 1.0);
                                            float _9407 = _9277 * _9344;
                                            float _9411 = _9284 * _9344;
                                            float _9415 = _9291 * _9344;
                                            float _9419 = _9262 * _9407;
                                            float _9423 = _6200 * _9407;
                                            float _9441 = spvNClamp(fma(_9270, _9415, fma(_9266, _9411, _9419)), 0.0, 1.0);
                                            float _9449 = spvNClamp(fma(_6218, _9415, fma(_6209, _9411, _9423)), 0.0, 1.0);
                                            _214 = 1;
                                            _215 = _9449;
                                            _216 = _9403;
                                            _217 = _6735;
                                            _218 = _9441;
                                            _219 = _9378;
                                            _220 = 0.0;
                                            _221 = _9391;
                                            _222 = _9395;
                                            _223 = _7266;
                                            _224 = _7267;
                                            _225 = _7268;
                                            _226 = 1.0;
                                            _227 = _7266;
                                            _228 = _7267;
                                            _229 = _7268;
                                            _230 = floatBitsToInt(_203);
                                            _231 = _9395;
                                            _232 = _9441;
                                            _233 = _9449;
                                            _234 = _9403;
                                            _235 = _6735;
                                            _236 = _9391;
                                            _237 = _9378;
                                            _238 = 0.0;
                                            _239 = 1.0;
                                        }
                                    }
                                    if ((false || _254) || _253)
                                    {
                                        if (!_253)
                                        {
                                            _254 = false;
                                            float _9468 = (-0.0) + unpackHalf2x16(_7261.z).y;
                                            float _9474 = (-0.0) + unpackHalf2x16(_7318.x).y;
                                            float _9480 = (-0.0) + unpackHalf2x16(_7261.x).y;
                                            float _9484 = _1067 * _9468;
                                            float _9490 = (-0.0) + unpackHalf2x16(_7261.z).x;
                                            float _9494 = _1067 * _9474;
                                            float _9500 = (-0.0) + unpackHalf2x16(_7318.x).x;
                                            float _9504 = _1067 * _9480;
                                            float _9510 = (-0.0) + unpackHalf2x16(_7261.x).x;
                                            float _9521 = (-0.0) + unpackHalf2x16(_7261.w).x;
                                            float _9532 = (-0.0) + unpackHalf2x16(_7318.y).x;
                                            float _9543 = (-0.0) + unpackHalf2x16(_7261.y).x;
                                            float _9554 = (-0.0) + unpackHalf2x16(_7261.w).y;
                                            float _9565 = (-0.0) + unpackHalf2x16(_7318.y).y;
                                            float _9576 = (-0.0) + unpackHalf2x16(_7261.y).y;
                                            float _9580 = _9554 + fma(_550, _9521, fma(_546, _9490, _9484));
                                            float _9584 = _9565 + fma(_550, _9532, fma(_546, _9500, _9494));
                                            float _9588 = _9576 + fma(_550, _9543, fma(_546, _9510, _9504));
                                            float _9594 = abs(_9580) * 2.0;
                                            _267 = _9594;
                                            float _9600 = abs(_9584) * 2.0;
                                            _268 = _9600;
                                            float _9606 = abs(_9588) * 2.0;
                                            _269 = _9606;
                                            _270 = ((_269 <= 1.0) && (!((_267 > 1.0) || isnan(_267)))) && (_268 <= 1.0);
                                        }
                                        if ((!_270) && (!_253))
                                        {
                                            _214 = 0;
                                            _215 = 0.0;
                                            _216 = 0.0;
                                            _217 = 0.0;
                                            _218 = 0.0;
                                            _219 = 0.0;
                                            _220 = 0.0;
                                            _221 = 0.0;
                                            _222 = 0.0;
                                            _223 = 0.0;
                                            _224 = 0.0;
                                            _225 = 0.0;
                                            _226 = 0.0;
                                            _227 = 0.0;
                                            _228 = 0.0;
                                            _229 = 0.0;
                                            _230 = floatBitsToInt(_203);
                                            _231 = 0.0;
                                            _232 = 0.0;
                                            _233 = 0.0;
                                            _234 = 0.0;
                                            _235 = 0.0;
                                            _236 = 0.0;
                                            _237 = 0.0;
                                            _238 = 0.0;
                                            _239 = 0.0;
                                        }
                                        else
                                        {
                                            if (!_253)
                                            {
                                                float _9653 = float(int(_7318.z >> 8u) & 255);
                                                float _9662 = (-uintBitsToFloat(_7375.x)) + 1.0;
                                                float _9665 = float(floatBitsToInt(uintBitsToFloat(_7318.z)) & 255);
                                                float _9674 = (-_9653) + float(int(_7318.w >> 8u) & 255);
                                                float _9683 = (-_9665) + float(floatBitsToInt(_7326) & 255);
                                                float _9686 = float(int(_7318.z >> 16u) & 255);
                                                float _9691 = _9674 * 0.0039215688593685626983642578125;
                                                float _9697 = _9683 * 0.0039215688593685626983642578125;
                                                float _9716 = (-_9686) + float(int(_7318.w >> 16u) & 255);
                                                float _9719 = 1.0 / _9691;
                                                float _9727 = _9716 * 0.0039215688593685626983642578125;
                                                float _9730 = 1.0 / _9697;
                                                float _9733 = 1.0 / _9727;
                                                float _9737 = fma(_9653, -0.0039215688593685626983642578125, _267) * _9719;
                                                float _9740 = spvNClamp(_9737, 0.0, 1.0);
                                                float _9744 = _9740 * _9740;
                                                float _9748 = fma(_9665, -0.0039215688593685626983642578125, _269) * _9730;
                                                float _9751 = spvNClamp(_9748, 0.0, 1.0);
                                                float _9760 = fma(_9686, -0.0039215688593685626983642578125, _268) * _9733;
                                                float _9763 = spvNClamp(_9760, 0.0, 1.0);
                                                float _9774 = 0.0 + sqrt(fma(_9763, _9763, fma(_9751, _9751, _9744)));
                                                _214 = 0;
                                                _215 = 0.0;
                                                _216 = 0.0;
                                                _217 = 0.0;
                                                _218 = 0.0;
                                                _219 = 0.0;
                                                _220 = 0.0;
                                                _221 = 0.0;
                                                _222 = 0.0;
                                                _223 = 0.0;
                                                _224 = 0.0;
                                                _225 = 0.0;
                                                _226 = 0.0;
                                                _227 = 0.0;
                                                _228 = 0.0;
                                                _229 = 0.0;
                                                _230 = floatBitsToInt(fma(spvNClamp(_9774, 0.0, 1.0), _9662, uintBitsToFloat(_7375.x)));
                                                _231 = 0.0;
                                                _232 = 0.0;
                                                _233 = 0.0;
                                                _234 = 0.0;
                                                _235 = 0.0;
                                                _236 = 0.0;
                                                _237 = 0.0;
                                                _238 = 0.0;
                                                _239 = 0.0;
                                            }
                                            if (false || _253)
                                            {
                                                _253 = false;
                                                if (_7135 != 103u)
                                                {
                                                    _214 = 0;
                                                    _215 = _197;
                                                    _216 = _196;
                                                    _217 = _195;
                                                    _218 = _198;
                                                    _219 = _193;
                                                    _220 = _192;
                                                    _221 = _194;
                                                    _222 = _199;
                                                    _223 = _183;
                                                    _224 = _184;
                                                    _225 = _185;
                                                    _226 = _191;
                                                    _227 = _183;
                                                    _228 = _184;
                                                    _229 = _185;
                                                    _230 = floatBitsToInt(_203);
                                                    _231 = _199;
                                                    _232 = _198;
                                                    _233 = _197;
                                                    _234 = _196;
                                                    _235 = _195;
                                                    _236 = _194;
                                                    _237 = _193;
                                                    _238 = _192;
                                                    _239 = _191;
                                                }
                                                else
                                                {
                                                    float _9800 = _1067 + (-uintBitsToFloat(_7318.y));
                                                    float _9807 = _546 + (-uintBitsToFloat(_7318.x));
                                                    float _9810 = 1.0 / uintBitsToFloat(_7375.w);
                                                    float _9817 = _550 + (-uintBitsToFloat(_7318.z));
                                                    float _9821 = _9800 * _9800;
                                                    float _9830 = uintBitsToFloat(_7375.y) * _9800;
                                                    float _9843 = inversesqrt(fma(_9817, _9817, fma(_9807, _9807, _9821)));
                                                    float _9852 = fma(uintBitsToFloat(_7375.z), _9817, fma(uintBitsToFloat(_7375.x), _9807, _9830)) * _9810;
                                                    float _9855 = spvNClamp(_9852, 0.0, 1.0);
                                                    float _9877 = (-_1067) + fma(uintBitsToFloat(_7375.y), _9855, uintBitsToFloat(_7318.y));
                                                    float _9884 = (-_546) + fma(uintBitsToFloat(_7375.x), _9855, uintBitsToFloat(_7318.x));
                                                    float _9891 = (-_550) + fma(uintBitsToFloat(_7375.z), _9855, uintBitsToFloat(_7318.z));
                                                    float _9895 = _9800 * _9843;
                                                    float _9899 = _9807 * _9843;
                                                    float _9903 = _9877 * _9877;
                                                    float _9907 = _9817 * _9843;
                                                    float _9917 = (-_2110) + (-_9895);
                                                    float _9927 = (-_2155) + (-_9899);
                                                    float _9942 = (-_2165) + (-_9907);
                                                    float _9946 = _9917 * _9917;
                                                    float _9961 = spvNMax(fma(_9891, _9891, fma(_9884, _9884, _9903)), 9.9999997473787516355514526367188e-05);
                                                    float _9972 = inversesqrt(fma(_9942, _9942, fma(_9927, _9927, _9946)));
                                                    float _9975 = inversesqrt(_9961);
                                                    float _9979 = uintBitsToFloat(_7261.w) * sqrt(_9961);
                                                    float _9983 = _9979 * _9979;
                                                    float _9987 = _9917 * _9972;
                                                    float _9991 = _9927 * _9972;
                                                    float _9995 = _9942 * _9972;
                                                    float _10002 = _6200 * (-_9895);
                                                    float _10009 = _9895 * (-_9987);
                                                    float _10013 = _6200 * _9987;
                                                    float _10023 = spvNClamp(fma(-_9983, _9983, 1.0), 0.0, 1.0);
                                                    float _10035 = _9877 * _9975;
                                                    float _10039 = _9884 * _9975;
                                                    float _10056 = _6200 * _10035;
                                                    float _10060 = _9891 * _9975;
                                                    float _10064 = _9975 * _9975;
                                                    float _10068 = _10023 * _10023;
                                                    float _10084 = spvNClamp(fma(_6218, -_9907, fma(_6209, -_9899, _10002)), 0.0, 1.0);
                                                    float _10095 = spvNClamp(fma(-_9907, _9995, fma(-_9899, _9991, _10009)), 0.0, 1.0);
                                                    float _10103 = spvNClamp(fma(_6218, _9995, fma(_6209, _9991, _10013)), 0.0, 1.0);
                                                    float _10108 = fma(_6218, _10060, fma(_6209, _10039, _10056));
                                                    float _10112 = _10064 * _10068;
                                                    _214 = 1;
                                                    _215 = _10103;
                                                    _216 = _10084;
                                                    _217 = _6735;
                                                    _218 = _10095;
                                                    _219 = _10108;
                                                    _220 = 0.0;
                                                    _221 = _10112;
                                                    _222 = 0.0;
                                                    _223 = _7266;
                                                    _224 = _7267;
                                                    _225 = _7268;
                                                    _226 = 1.0;
                                                    _227 = _7266;
                                                    _228 = _7267;
                                                    _229 = _7268;
                                                    _230 = floatBitsToInt(_203);
                                                    _231 = 0.0;
                                                    _232 = _10095;
                                                    _233 = _10103;
                                                    _234 = _10084;
                                                    _235 = _6735;
                                                    _236 = _10112;
                                                    _237 = _10108;
                                                    _238 = 0.0;
                                                    _239 = 1.0;
                                                }
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
                _271 = _221;
                _272 = _230;
                float _273 = _190;
                float _274 = _189;
                float _275 = _188;
                float _276 = _201;
                float _277 = _202;
                float _278 = _200;
                if (uint(_214 & 1) != 0u)
                {
                    float _10148 = _6751 * _6751;
                    float _10151 = fma(_6717, 0.5, 0.5);
                    float _10162 = _10151 * 0.5;
                    float _10166 = _10162 * _10151;
                    float _10176 = (-_10166) + 1.0;
                    float _10192 = 1.0 / spvNMax(fma(fma(_10148, _215, -_215), _215, 1.0), 9.9999999747524270787835121154785e-07);
                    float _10203 = fma(_218, -5.554729938507080078125, -6.9831600189208984375) * _218;
                    float _10206 = 1.0 / fma(_10176, _216, _10166);
                    float _10209 = 1.0 / fma(_10176, _217, _10166);
                    float _10213 = _6751 * _10192;
                    float _10217 = _10213 * _10213;
                    float _10225 = _10217 * 0.3183098733425140380859375;
                    float _10230 = _10206 * 0.25;
                    float _10234 = _10230 * _10209;
                    float _10248 = _10225 * spvNMax(0.0, _10234);
                    float _10250 = _6843 ? _5098 : 1.0;
                    float _10253 = _10248 * _216;
                    float _10256 = 0.0 + _219;
                    float _10263 = fma(exp2(_10203), 0.959999978542327880859375, 0.039999999105930328369140625) * _10253;
                    float _10267 = spvNClamp(_10256, 0.0, 1.0) + _220;
                    float _10272 = _10250 * _271;
                    float _10276 = _10250 * _222;
                    float _10280 = _10267 * _171;
                    float _10284 = _223 * _10272;
                    float _10288 = _224 * _10272;
                    float _10292 = _225 * _10272;
                    float _10296 = _10263 * _10276;
                    float _10300 = _10280 * _10284;
                    float _10304 = _10267 * _172;
                    float _10308 = _10267 * _173;
                    float _10311 = _226 * 0.3183098733425140380859375;
                    float _10315 = _10304 * _10288;
                    float _10319 = _10308 * _10292;
                    float _10323 = _226 * _10296;
                    _273 = fma(_10300, _10311, _190);
                    _274 = fma(_10315, _10311, _189);
                    _275 = fma(_10319, _10311, _188);
                    _276 = fma(_224, _10323, _201);
                    _277 = fma(_225, _10323, _202);
                    _278 = fma(_223, _10323, _200);
                }
                _279 = _273;
                _280 = _274;
                _281 = _275;
                _282 = _276;
                _283 = _277;
                _284 = _278;
                int _10361 = _182 + 1;
                _285 = _10361 >= _6799;
                if (_285)
                {
                    break;
                }
                _182 = _10361;
                _183 = _227;
                _184 = _228;
                _185 = _229;
                _186 = _224;
                _187 = _223;
                _188 = _281;
                _189 = _280;
                _190 = _279;
                _191 = _239;
                _192 = _238;
                _193 = _237;
                _194 = _236;
                _195 = _235;
                _196 = _234;
                _197 = _233;
                _198 = _232;
                _199 = _231;
                _200 = _284;
                _201 = _282;
                _202 = _283;
                _203 = intBitsToFloat(_272);
                _204 = _226;
                _205 = _225;
                _206 = _222;
                _207 = _271;
                _208 = _220;
                _209 = _219;
                _210 = _218;
                _211 = _217;
                _212 = _216;
                _213 = _215;
            } while (true);
        }
        _285 = false;
        _174 = intBitsToFloat(_272);
        _175 = _284;
        _176 = _282;
        _177 = _283;
        _178 = _279;
        _179 = _281;
        _180 = _280;
        _181 = _271;
    }
    float _10396 = _6780 + _6784;
    float _10400 = _6788 + _10396;
    float _10404 = _10400 + _10400;
    float _10412 = fma(_6764, -_10404, _2020);
    float _10420 = fma(_6760, -_10404, _2024);
    float _10428 = fma(_6768, -_10404, _2031);
    _29 _10431 = _32(_42._m6[10u])._m0[2u];
    float _10436 = _10412 * uintBitsToFloat(_10431._m0[3].y);
    _29 _10439 = _32(_42._m6[10u])._m0[3u];
    float _10444 = _10412 * uintBitsToFloat(_10439._m0[0].y);
    _29 _10447 = _32(_42._m6[10u])._m0[3u];
    float _10452 = _10412 * uintBitsToFloat(_10447._m0[1].y);
    _29 _10455 = _32(_42._m6[10u])._m0[2u];
    _29 _10464 = _32(_42._m6[10u])._m0[3u];
    _29 _10473 = _32(_42._m6[10u])._m0[3u];
    _29 _10482 = _32(_42._m6[10u])._m0[2u];
    float _10488 = fma(_10428, uintBitsToFloat(_10482._m0[3].z), fma(_10420, uintBitsToFloat(_10455._m0[3].x), _10436));
    _29 _10491 = _32(_42._m6[10u])._m0[3u];
    float _10497 = fma(_10428, uintBitsToFloat(_10491._m0[0].z), fma(_10420, uintBitsToFloat(_10464._m0[0].x), _10444));
    _29 _10500 = _32(_42._m6[10u])._m0[3u];
    float _10506 = fma(_10428, uintBitsToFloat(_10500._m0[1].z), fma(_10420, uintBitsToFloat(_10473._m0[1].x), _10452));
    float _10543 = 1.0 / spvNMax(abs(_6218), spvNMax(abs(_6209), abs(_6200)));
    float _10546 = 1.0 / spvNMax(abs(_10506), spvNMax(abs(_10488), abs(_10497)));
    float _10550 = _6209 * _10543;
    float _10557 = _6218 * (-_10543);
    float _10561 = _6200 * _10543;
    float _10565 = _10488 * _10546;
    float _10569 = _10497 * _10546;
    float _10576 = _10506 * (-_10546);
    _29 _10580 = _32(_42._m6[13u])._m0[24u];
    float _10585 = _6717 * uintBitsToFloat(_10580._m0[1].x);
    uint _10589 = _410 >> 20u;
    _29 _10591 = _32(_42._m6[13u])._m0[24u];
    uint _10594 = uint(int(_410) & 1048575);
    vec4 _10617 = textureLod(nonuniformEXT(samplerCube(_70[(_10594 <= 1048575u) ? _10594 : 1048575u], _60[(_10589 <= 4095u) ? _10589 : 4095u])), vec3(isnan(_10550) ? 0.0 : _10550, isnan(_10561) ? 0.0 : _10561, isnan(_10557) ? 0.0 : _10557), uintBitsToFloat(_10591._m0[1].x));
    uint _10624 = _410 >> 20u;
    uint _10625 = uint(int(_410) & 1048575);
    vec4 _10647 = textureLod(nonuniformEXT(samplerCube(_70[(_10625 <= 1048575u) ? _10625 : 1048575u], _60[(_10624 <= 4095u) ? _10624 : 4095u])), vec3(isnan(_10565) ? 0.0 : _10565, isnan(_10569) ? 0.0 : _10569, isnan(_10576) ? 0.0 : _10576), _10585);
    float _10660 = spvNClamp(fma(sqrt(_1837), 0.0199999995529651641845703125, -2.0), 0.0, 1.0);
    bool _10666 = (-_10660) > (-1.0);
    float _286 = _10546;
    float _287 = 0.0199999995529651641845703125;
    if (!_10666)
    {
        _286 = 0.0;
        _287 = 0.0;
    }
    float _288 = _181;
    if (!_10666)
    {
        _288 = 0.0;
    }
    float _289 = _288;
    float _290 = _287;
    float _291 = _286;
    if (_10666)
    {
        _29 _10679 = _32(_42._m6[10u])._m0[0u];
        float _10684 = _4438 * uintBitsToFloat(_10679._m0[1].y);
        _29 _10687 = _32(_42._m6[10u])._m0[0u];
        float _10692 = _4438 * uintBitsToFloat(_10687._m0[0].y);
        _29 _10695 = _32(_42._m6[10u])._m0[0u];
        float _10700 = _4438 * uintBitsToFloat(_10695._m0[2].y);
        _29 _10706 = _32(_42._m6[10u])._m0[0u];
        _29 _10715 = _32(_42._m6[10u])._m0[0u];
        _29 _10724 = _32(_42._m6[10u])._m0[0u];
        float _10733 = spvNMin(spvNMax(_6102, 9.9999999747524270787835121154785e-07), 1.0);
        _29 _10736 = _32(_42._m6[10u])._m0[0u];
        float _10742 = fma(_4442, uintBitsToFloat(_10736._m0[1].z), fma(_4434, uintBitsToFloat(_10706._m0[1].x), _10684));
        _29 _10745 = _32(_42._m6[10u])._m0[0u];
        float _10751 = fma(_4442, uintBitsToFloat(_10745._m0[0].z), fma(_4434, uintBitsToFloat(_10715._m0[0].x), _10692));
        _29 _10754 = _32(_42._m6[10u])._m0[0u];
        float _10760 = fma(_4442, uintBitsToFloat(_10754._m0[2].z), fma(_4434, uintBitsToFloat(_10724._m0[2].x), _10700));
        float _10767 = (-_2020) + _10742;
        float _10774 = (-_2024) + _10751;
        float _10781 = (-_2031) + _10760;
        float _10785 = _10733 * _10733;
        float _10789 = _10767 * _10767;
        float _10792 = fma(_6717, 0.5, 0.5);
        float _10802 = (-_6780) + (-_6784);
        float _10805 = 1.0 / _10785;
        float _10813 = _10792 * 0.5;
        float _10817 = _10813 * _10792;
        float _10824 = (-_6788) + _10802;
        float _10833 = (-_10660) + 1.0;
        float _10844 = (-_10817) + 1.0;
        float _10852 = inversesqrt(fma(_10781, _10781, fma(_10774, _10774, _10789)));
        float _10856 = _6751 * _10805;
        float _10864 = spvNMax(spvNClamp(_10856, 0.0, 1.0), 0.004999999888241291046142578125);
        float _10868 = _10767 * _10852;
        float _10872 = _10774 * _10852;
        float _10876 = _10781 * _10852;
        float _10880 = _10864 * _10864;
        float _10884 = _6764 * _10868;
        float _10888 = _6764 * _10742;
        float _10892 = _10742 * _10868;
        float _10915 = spvNClamp(fma(_6768, _10876, fma(_6760, _10872, _10884)), 0.0, 1.0);
        float _10923 = spvNClamp(fma(_6768, _10760, fma(_6760, _10751, _10888)), 0.0, 1.0);
        float _10926 = 1.0 / fma(_10844, spvNClamp(_10824, 0.0, 1.0), _10817);
        float _10934 = spvNClamp(fma(_10760, _10876, fma(_10751, _10872, _10892)), 0.0, 1.0);
        float _10958 = _10934 * fma(_10934, -5.554729938507080078125, -6.9831600189208984375);
        float _10964 = 1.0 / fma(_10844, _10923, _10817);
        float _10967 = 1.0 / spvNMax(fma(_10915, fma(_10915, _10880, -_10915), 1.0), 9.9999999747524270787835121154785e-07);
        float _10973 = _10964 * 0.25;
        float _10977 = _10973 * _10926;
        float _10984 = _10864 * _10967;
        float _10988 = _10984 * _10984;
        float _10991 = _10988 * 0.3183098733425140380859375;
        float _10998 = _10991 * spvNMax(0.0, _10977);
        float _11002 = _10923 * _10998;
        float _11006 = fma(exp2(_10958), 0.959999978542327880859375, 0.039999999105930328369140625) * _11002;
        float _11011 = _11006 * 3.1415927410125732421875;
        float _11015 = _10833 * _11011;
        float _11019 = _6111 * _11011;
        float _11023 = _6098 * _11015;
        float _11027 = _6502 * _11015;
        float _11031 = _10833 * _11019;
        _289 = _11031;
        _290 = _11027;
        _291 = _11023;
    }
    _29 _11038 = _32(_42._m6[8u])._m0[20u];
    _29 _11047 = _32(_42._m6[8u])._m0[20u];
    _29 _11053 = _32(_42._m6[8u])._m0[20u];
    int _11058 = int(_11053._m0[3].x) + 140;
    _29 _11060 = _32(_42._m6[8u])._m0[20u];
    uint _11069 = uint(_11058);
    uint _11079 = _35(_42._m0)._m0[108u].x;
    uint _11084 = _35(_42._m0)._m0[108u].y;
    uint64_t _11094 = _10(((uint64_t(_11084) << 32u) | uint64_t(_11079)) + (uint64_t(((uint((int(_11047._m0[3].y) + (int((_11038._m0[3].x < 0u) ? 4294967295u : 0u) & 1)) + (int((uint(_11058) < _11060._m0[3].x) ? 4294967295u : 0u) & 1)) << 2u) | (_11069 >> 30u)) & 1023u) * 16ul))._m0;
    uint _11099 = uintPointer(_11094 + uint64_t(_11069 & 1073741823u)).value;
    float _11105 = (-_6717) + 1.0;
    float _11115 = _11105 * _11105;
    float _11126 = _11115 * _11115;
    float _11162 = _11126 * fma(_11126, 1.894999980926513671875, -0.16879999637603759765625);
    float _11165 = fma(_6200, 0.5, 0.5);
    float _11175 = _5098 * _174;
    float _11196 = _5094 * _174;
    _29 _11200 = _32(_42._m6[13u])._m0[18u];
    _29 _11208 = _32(_42._m6[13u])._m0[18u];
    float _11213 = (-uintBitsToFloat(_11200._m0[2].x)) + uintBitsToFloat(_11208._m0[1].x);
    float _11222 = 0.0 + spvNMin(_11162, fma(_6735, fma(_6735, fma(_6735, -5.068999767303466796875, 8.40400028228759765625), -4.853000164031982421875), 0.990299999713897705078125));
    float _11225 = spvNClamp(_11222, 0.0, 1.0);
    _29 _11229 = _32(_42._m6[13u])._m0[18u];
    _29 _11237 = _32(_42._m6[13u])._m0[18u];
    float _11242 = (-uintBitsToFloat(_11229._m0[2].y)) + uintBitsToFloat(_11237._m0[1].y);
    _29 _11246 = _32(_42._m6[13u])._m0[17u];
    float _11251 = _11196 * uintBitsToFloat(_11246._m0[0].x);
    _29 _11262 = _32(_42._m6[13u])._m0[18u];
    _29 _11271 = _32(_42._m6[13u])._m0[17u];
    float _11276 = _11175 * uintBitsToFloat(_11271._m0[0].x);
    _29 _11279 = _32(_42._m6[13u])._m0[18u];
    float _11292 = (-_11225) + spvNClamp(fma(_6735, fma(_6735, 0.19390000402927398681640625, fma(_11126, 1.4040000438690185546875, -0.522800028324127197265625)), fma(_11126, fma(_11126, fma(_11126, 2.6610000133514404296875, -3.6029999256134033203125), 1.69900000095367431640625), 0.604499995708465576171875)), 0.0, 1.0);
    float _11296 = _289 * _11251;
    _29 _11305 = _32(_42._m6[10u])._m0[16u];
    float _11310 = log2(abs(_10647.w)) * uintBitsToFloat(_11305._m0[0].y);
    _29 _11317 = _32(_42._m6[10u])._m0[16u];
    float _11322 = log2(abs(_10617.w)) * uintBitsToFloat(_11317._m0[0].y);
    float _11326 = _290 * _11251;
    _29 _11337 = _32(_42._m6[13u])._m0[17u];
    float _11344 = (-uintBitsToFloat(_11337._m0[0].x)) + 1.0;
    float _11348 = fma(_6747, _11276, fma(_11165, _11213, uintBitsToFloat(_11262._m0[2].x))) * _171;
    _29 _11352 = _32(_42._m6[13u])._m0[18u];
    _29 _11360 = _32(_42._m6[13u])._m0[18u];
    float _11365 = (-uintBitsToFloat(_11352._m0[2].z)) + uintBitsToFloat(_11360._m0[1].z);
    float _11369 = _291 * _11251;
    _29 _11372 = _32(_42._m6[14u])._m0[0u];
    float _11377 = _11344 * uintBitsToFloat(_11372._m0[2].x);
    _29 _11383 = _32(_42._m6[13u])._m0[18u];
    float _11393 = _5094 * _11377;
    _29 _11396 = _32(_42._m6[14u])._m0[0u];
    float _11401 = _5094 * uintBitsToFloat(_11396._m0[2].y);
    float _11405 = fma(_6756, _11276, fma(_11165, _11242, uintBitsToFloat(_11279._m0[2].y))) * _172;
    _29 _11414 = _32(_42._m6[10u])._m0[16u];
    float _11419 = exp2(_11310) * uintBitsToFloat(_11414._m0[0].x);
    float _11423 = fma(_6722, _11276, fma(_11165, _11365, uintBitsToFloat(_11383._m0[2].z))) * _173;
    float _11427 = fma(_11292, 0.039999999105930328369140625, _11225) * _11419;
    _29 _11430 = _32(_42._m6[10u])._m0[16u];
    float _11435 = exp2(_11322) * uintBitsToFloat(_11430._m0[0].x);
    float _11439 = _10647.z * _11427;
    float _11443 = _10647.x * _11427;
    float _11447 = _10647.y * _11427;
    float _11451 = _10617.x * _11435;
    float _11455 = _10617.y * _11435;
    float _11459 = _11439 * _11401;
    float _11463 = _10617.z * _11435;
    float _11467 = _11451 * _171;
    float _11471 = _11455 * _172;
    float _11476 = fma(_11467, _11393, _11348);
    float _11481 = fma(_11471, _11393, _11405);
    float _11485 = _11463 * _173;
    float _11490 = fma(_11485, _11393, _11423);
    float _11493 = 1.0 / uintBitsToFloat(_11099);
    float _11497 = fma(_4321, 0.032271645963191986083984375, fma(_4015, 0.084318138659000396728515625, _4124)) * _11493;
    float _11503 = spvNMin(_11497, 1.0) + (-1.0);
    _29 _11506 = _32(_42._m6[13u])._m0[17u];
    float _11511 = fma(_11503, uintBitsToFloat(_11506._m0[0].x), 1.0);
    float _11515 = _11511 * _11401;
    float _11520 = fma(_11459, _11511, _11296);
    float _11525 = fma(_11443, _11515, _11369);
    float _11530 = fma(_11447, _11515, _11326);
    float _292 = _11459;
    if (!_4416)
    {
        _292 = _11520;
    }
    float _293 = _11443;
    if (!_4416)
    {
        _293 = _11525;
    }
    float _294 = _11447;
    if (!_4416)
    {
        _294 = _11530;
    }
    float _295 = _11476;
    float _296 = _11490;
    float _297 = _11481;
    float _298 = _175;
    float _299 = _177;
    float _300 = _176;
    float _301 = _293;
    float _302 = _292;
    float _303 = _294;
    if (_4416)
    {
        _29 _11548 = _32(_42._m6[13u])._m0[18u];
        _29 _11553 = _32(_42._m6[13u])._m0[18u];
        float _11559 = fma(_550, uintBitsToFloat(_11548._m0[3].w), uintBitsToFloat(_11553._m0[3].z));
        _29 _11562 = _32(_42._m6[13u])._m0[18u];
        _29 _11567 = _32(_42._m6[13u])._m0[18u];
        float _11573 = fma(_546, uintBitsToFloat(_11562._m0[3].w), uintBitsToFloat(_11567._m0[3].x));
        _29 _11576 = _32(_42._m6[13u])._m0[18u];
        _29 _11581 = _32(_42._m6[13u])._m0[18u];
        float _11587 = fma(_1067, uintBitsToFloat(_11576._m0[3].w), uintBitsToFloat(_11581._m0[3].y));
        uint _11592 = _394 >> 20u;
        uint _11593 = uint(int(_394) & 1048575);
        float _11609 = isnan(_11573) ? 0.0 : _11573;
        float _11611 = isnan(_11587) ? 0.0 : _11587;
        float _11613 = isnan(_11559) ? 0.0 : _11559;
        vec3 _11614 = vec3(_11609, _11611, _11613);
        vec3 _11619 = texture(nonuniformEXT(sampler3D(_75[(_11593 <= 1048575u) ? _11593 : 1048575u], _60[(_11592 <= 4095u) ? _11592 : 4095u])), vec3(_11609, _11611, _11613)).xyz;
        int _11623 = _1954 << 5;
        float _11625 = _1894 + 9.9999997473787516355514526367188e-05;
        _29 _11632 = _32(_42._m6[13u])._m0[19u];
        float _11637 = (-_1067) + uintBitsToFloat(_11632._m0[3].x);
        uint _11643 = uint(_11623 + 740) >> 2u;
        uint _11647 = _26(_42._m6[13u])._m0[_11643 >> 2u][_11643 & 3u];
        _29 _11654 = _32(_42._m6[13u])._m0[14u];
        float _11659 = _6756 * uintBitsToFloat(_11654._m0[0].y);
        _29 _11662 = _32(_42._m6[13u])._m0[14u];
        float _11667 = _6747 * uintBitsToFloat(_11662._m0[0].y);
        float _11675 = _6776 + (-1.0);
        float _11680 = _11659 * 0.586610972881317138671875;
        _29 _11683 = _32(_42._m6[13u])._m0[14u];
        float _11688 = _6722 * uintBitsToFloat(_11683._m0[0].y);
        uint _11692 = uint(_11623 + 720) >> 2u;
        uint _11696 = _26(_42._m6[13u])._m0[_11692 >> 2u][_11692 & 3u];
        uint _11700 = uint(int(_11692) + 1);
        uint _11704 = _26(_42._m6[13u])._m0[_11700 >> 2u][_11700 & 3u];
        float _11707 = _1324 + 1.0;
        _29 _11720 = _32(_42._m6[13u])._m0[19u];
        float _11725 = _171 * uintBitsToFloat(_11720._m0[0].x);
        _29 _11729 = _32(_42._m6[13u])._m0[19u];
        float _11734 = _172 * uintBitsToFloat(_11729._m0[0].y);
        uint _11744 = uint(_11623 + 728) >> 2u;
        uint _11748 = _26(_42._m6[13u])._m0[_11744 >> 2u][_11744 & 3u];
        float _11755 = _11625 + (-floor(_11625));
        float _11763 = (!(_11755 >= 0.5)) ? _2167 : _11637;
        _29 _11766 = _32(_42._m6[13u])._m0[19u];
        float _11774 = _11763 * 2.0;
        float _11786 = fma(floor(fma(_1894, 2.0, 0.00019999999494757503271102905273438)), -0.5, _11625) * 10.0;
        float _11790 = _2167 * uintBitsToFloat(_11647);
        float _11797 = _11790 * (-uintBitsToFloat(_11696));
        float _11803 = 0.0 + (-_11763);
        float _11811 = _11763 * 0.0476190485060214996337890625;
        float _11817 = exp2(_11797);
        float _11827 = (-spvNClamp(_11811, 0.0, 1.0)) + 1.0;
        float _11834 = _11790 * (-uintBitsToFloat(_11704));
        float _11841 = _11790 * (-uintBitsToFloat(_11748));
        float _11844 = fma(_11688, 0.114477999508380889892578125, fma(_11667, 0.298911988735198974609375, _11680)) + (-1.0);
        float _11848 = spvNMax(spvNClamp(_11803, 0.0, 1.0), spvNClamp(_11774, 0.0, 1.0)) * _11827;
        float _11851 = exp2(_11834);
        _29 _11855 = _32(_42._m6[13u])._m0[19u];
        float _11860 = _173 * uintBitsToFloat(_11855._m0[0].z);
        _29 _11863 = _32(_42._m6[13u])._m0[17u];
        float _11872 = _11848 * fma(_11675, uintBitsToFloat(_11766._m0[0].w), 1.0);
        float _11876 = spvNClamp(_11707, 0.0, 1.0) * _11872;
        float _11879 = exp2(_11841);
        float _11883 = _11476 * _11817;
        float _11887 = _11525 * _11817;
        float _11891 = fma(_11844, uintBitsToFloat(_11863._m0[0].x), 1.0) * _11876;
        float _11895 = _11786 * _11891;
        float _11899 = _11481 * _11851;
        float _11903 = _11530 * _11851;
        float _11907 = _11490 * _11879;
        float _11911 = _11619.x * _11725;
        float _11915 = _11619.y * _11734;
        float _11919 = _11619.z * _11860;
        float _11923 = _11520 * _11879;
        _295 = _11883;
        _296 = _11907;
        _297 = _11899;
        _298 = fma(_11911, _11895, _175);
        _299 = fma(_11919, _11895, _177);
        _300 = fma(_11915, _11895, _176);
        _301 = _11887;
        _302 = _11923;
        _303 = _11903;
    }
    float _11951 = _178 + _295;
    float _11955 = _179 + _296;
    float _11959 = _180 + _297;
    float _11963 = _11951 + _298;
    float _11967 = _11955 + _299;
    float _11971 = _11959 + _300;
    float _11975 = _11963 + _301;
    float _11979 = _11967 + _302;
    float _11983 = _11971 + _303;
    _29 _11987 = _32(_42._m6[12u])._m0[6u];
    _29 _11991 = _32(_42._m6[11u])._m0[1u];
    float _11996 = uintBitsToFloat(_11987._m0[2].w) * uintBitsToFloat(_11991._m0[2].x);
    uint _12002 = _35(_42._m0)._m0[100u].x;
    float _12003 = uintBitsToFloat(_12002);
    int _304 = floatBitsToInt(_11975);
    int _305 = floatBitsToInt(_11983);
    int _306 = floatBitsToInt(_11979);
    int _307 = floatBitsToInt(_11996);
    if (_12002 != 0u)
    {
        int _12012 = floatBitsToInt(_12003) & 255;
        int _308 = floatBitsToInt(_11975);
        if (uint(_12012) != 0u)
        {
            int _12021 = (123 - _12012) << 23;
            float _12028 = spvNClamp(_11975, 0.0, 1.0) * uintBitsToFloat(uint((_12012 + 131) << 23));
            float _12031 = floor(_12028);
            float _309;
            if (uint(_12012) > 10u)
            {
                float _12039 = _12031 * 0.0625;
                float _12042 = floor(_12039);
                float _12049 = _12039 + (-_12042);
                float _12054 = _12031 * uintBitsToFloat(uint(_12021));
                float _12061 = _12049 + (-_12054);
                float _12064 = _12061 + (-0.5);
                float _12071 = _12042 + ceil(_12064);
                _309 = _12071;
            }
            else
            {
                float _12074 = _12031 * 0.0625;
                float _12077 = _12074 + (-0.5);
                float _12082 = _12031 * uintBitsToFloat(uint(_12021));
                float _12089 = _12077 + (-_12082);
                _309 = ceil(_12089);
            }
            float _12102 = _309 / float(uint((1 << _12012) - 1));
            _308 = floatBitsToInt(_12102);
        }
        int _12107 = floatBitsToInt(_12003) & 255;
        int _310 = floatBitsToInt(_11983);
        if (uint(_12107) != 0u)
        {
            int _12116 = (123 - _12107) << 23;
            float _12123 = spvNClamp(_11983, 0.0, 1.0) * uintBitsToFloat(uint((_12107 + 131) << 23));
            float _12126 = floor(_12123);
            float _311;
            if (uint(_12107) > 10u)
            {
                float _12134 = _12126 * 0.0625;
                float _12137 = floor(_12134);
                float _12144 = _12134 + (-_12137);
                float _12149 = _12126 * uintBitsToFloat(uint(_12116));
                float _12156 = _12144 + (-_12149);
                float _12159 = _12156 + (-0.5);
                float _12166 = _12137 + ceil(_12159);
                _311 = _12166;
            }
            else
            {
                float _12169 = _12126 * 0.0625;
                float _12172 = _12169 + (-0.5);
                float _12177 = _12126 * uintBitsToFloat(uint(_12116));
                float _12184 = _12172 + (-_12177);
                _311 = ceil(_12184);
            }
            float _12197 = _311 / float(uint((1 << _12107) - 1));
            _310 = floatBitsToInt(_12197);
        }
        int _12202 = floatBitsToInt(_12003) & 255;
        int _312 = floatBitsToInt(_11979);
        if (uint(_12202) != 0u)
        {
            int _12211 = (123 - _12202) << 23;
            float _12218 = spvNClamp(_11979, 0.0, 1.0) * uintBitsToFloat(uint((_12202 + 131) << 23));
            float _12221 = floor(_12218);
            float _313;
            if (uint(_12202) > 10u)
            {
                float _12229 = _12221 * 0.0625;
                float _12232 = floor(_12229);
                float _12239 = _12229 + (-_12232);
                float _12244 = _12221 * uintBitsToFloat(uint(_12211));
                float _12251 = _12239 + (-_12244);
                float _12254 = _12251 + (-0.5);
                float _12261 = _12232 + ceil(_12254);
                _313 = _12261;
            }
            else
            {
                float _12264 = _12221 * 0.0625;
                float _12267 = _12264 + (-0.5);
                float _12272 = _12221 * uintBitsToFloat(uint(_12211));
                float _12279 = _12267 + (-_12272);
                _313 = ceil(_12279);
            }
            float _12292 = _313 / float(uint((1 << _12202) - 1));
            _312 = floatBitsToInt(_12292);
        }
        int _12298 = int(_12002 >> 8u) & 255;
        int _314 = floatBitsToInt(_11996);
        if (uint(_12298) != 0u)
        {
            if (uint(_12298) == 2u)
            {
                float _12313 = spvNClamp(_11996, 0.0, 1.0) * 16384.0;
                float _12316 = floor(_12313);
                float _12319 = _12316 * 0.0625;
                float _12322 = _12319 + (-0.5);
                float _12325 = _12316 * 6.103515625e-05;
                float _12332 = _12322 + (-_12325);
                float _12335 = ceil(_12332);
                float _12341 = 0.0 + ((_12335 < 192.0) ? 0.0 : 1.0);
                float _12348 = _12341 + ((_12335 < 512.0) ? 0.0 : 1.0);
                float _12355 = _12348 + ((_12335 < 832.0) ? 0.0 : 1.0);
                float _12358 = _12355 / 3.0;
                _314 = floatBitsToInt(_12358);
            }
            else
            {
                int _12364 = (123 - _12298) << 23;
                float _12371 = spvNClamp(_11996, 0.0, 1.0) * uintBitsToFloat(uint((_12298 + 131) << 23));
                float _12374 = floor(_12371);
                float _315;
                if (uint(_12298) > 10u)
                {
                    float _12382 = _12374 * 0.0625;
                    float _12385 = floor(_12382);
                    float _12392 = _12382 + (-_12385);
                    float _12397 = _12374 * uintBitsToFloat(uint(_12364));
                    float _12404 = _12392 + (-_12397);
                    float _12407 = _12404 + (-0.5);
                    float _12414 = _12385 + ceil(_12407);
                    _315 = _12414;
                }
                else
                {
                    float _12417 = _12374 * 0.0625;
                    float _12420 = _12417 + (-0.5);
                    float _12425 = _12374 * uintBitsToFloat(uint(_12364));
                    float _12432 = _12420 + (-_12425);
                    _315 = ceil(_12432);
                }
                float _12445 = _315 / float(uint((1 << _12298) - 1));
                _314 = floatBitsToInt(_12445);
            }
        }
        _304 = _308;
        _305 = _310;
        _306 = _312;
        _307 = _314;
    }
    _88.x = uintBitsToFloat(uint(_304));
    _88.y = uintBitsToFloat(uint(_305));
    _88.z = uintBitsToFloat(uint(_306));
    _88.w = uintBitsToFloat(uint(_307));
}

