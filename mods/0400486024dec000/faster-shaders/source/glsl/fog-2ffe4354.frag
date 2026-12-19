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

layout(buffer_reference) buffer _11;
layout(buffer_reference) buffer _14;
layout(buffer_reference) buffer _20;
layout(buffer_reference) buffer _23;

struct _17
{
    uvec4 _m0[4];
};

layout(buffer_reference, buffer_reference_align = 8, std430) readonly buffer _11
{
    uint64_t _m0[];
};

layout(buffer_reference, buffer_reference_align = 4, std430) readonly buffer _14
{
    uvec4 _m0[4096];
};

layout(buffer_reference, buffer_reference_align = 64, std430) readonly buffer _20
{
    _17 _m0[1024];
};

layout(buffer_reference, buffer_reference_align = 4, std430) readonly buffer _23
{
    uvec4 _m0[108];
};

layout(push_constant, std430) uniform _28_30
{
    uint64_t _m0;
    uint64_t _m1[5];
    uint _m2;
    uint _m3;
    uint _m4;
    uint _m5;
    uint64_t _m6[24];
} _30;

layout(set = 0, binding = 0) uniform texture2D _45[1048576];
layout(set = 1, binding = 0) uniform sampler _50[4096];
layout(set = 4, binding = 0) uniform texture3D _55[1048576];

layout(location = 1) noperspective in vec4 _58;
layout(location = 0) noperspective in vec4 _60;
layout(location = 0, index = 0) out vec4 _62;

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
    uint _112 = uint(_30._m6[10u]);
    uint _116 = uint(_30._m6[11u]);
    uint _120 = uint(_30._m6[12u]);
    uint _124 = uint(_30._m6[13u]);
    uint _128 = uint(_30._m6[14u]);
    uint _132 = uint(_30._m6[15u]);
    uint64_t _139 = _11(_30._m1[1u])._m0[8u];
    uint _140 = uint(_139);
    uint64_t _142 = _11(_30._m1[1u])._m0[9u];
    uint _143 = uint(_142);
    uint64_t _145 = _11(_30._m1[1u])._m0[10u];
    uint _146 = uint(_145);
    uint64_t _148 = _11(_30._m1[1u])._m0[11u];
    uint _149 = uint(_148);
    uint64_t _151 = _11(_30._m1[1u])._m0[12u];
    uint _152 = uint(_151);
    float _159 = dFdxCoarse(_58.x);
    float _162 = dFdyCoarse(_58.x);
    float _165 = dFdxCoarse(_58.x);
    float _168 = dFdyCoarse(_58.x);
    float _174 = dFdxCoarse(_58.y);
    float _177 = dFdyCoarse(_58.y);
    float _180 = dFdxCoarse(_58.y);
    float _183 = dFdyCoarse(_58.y);
    uint _190 = _124 >> 20u;
    uint _191 = uint(int(_124) & 1048575);
    float _209 = isnan(_58.x) ? 0.0 : _58.x;
    float _211 = isnan(_58.y) ? 0.0 : _58.y;
    vec2 _212 = vec2(_209, _211);
    uint _221 = _140 >> 20u;
    uint _222 = uint(int(_140) & 1048575);
    float _236 = isnan(_58.x) ? 0.0 : _58.x;
    float _238 = isnan(_58.y) ? 0.0 : _58.y;
    vec2 _239 = vec2(_236, _238);
    vec2 _240 = dFdxCoarse(_239);
    vec2 _241 = dFdyCoarse(_239);
    vec4 _243 = texture(nonuniformEXT(sampler2D(_45[(_222 <= 1048575u) ? _222 : 1048575u], _50[(_221 <= 4095u) ? _221 : 4095u])), vec2(_236, _238));
    float _244 = _243.x;
    uint _249 = _143 >> 20u;
    uint _250 = uint(int(_143) & 1048575);
    vec4 _264 = textureGather(nonuniformEXT(sampler2D(_45[(_250 <= 1048575u) ? _250 : 1048575u], _50[(_249 <= 4095u) ? _249 : 4095u])), vec2(_58.x, _58.y));
    float _286 = _60.x + (-floor(_60.x));
    float _293 = _60.y + (-floor(_60.y));
    _17 _298 = _20(_30._m6[8u])._m0[47u];
    _17 _303 = _20(_30._m6[8u])._m0[47u];
    float _314 = 1.0 / fma(texture(nonuniformEXT(sampler2D(_45[(_191 <= 1048575u) ? _191 : 1048575u], _50[(_190 <= 4095u) ? _190 : 4095u])), vec2(_209, _211)).x, uintBitsToFloat(_298._m0[1].y), uintBitsToFloat(_303._m0[1].x));
    _17 _319 = _20(_30._m6[8u])._m0[39u];
    float _324 = _244 + uintBitsToFloat(_319._m0[2].w);
    _17 _328 = _20(_30._m6[8u])._m0[39u];
    _17 _333 = _20(_30._m6[8u])._m0[39u];
    float _339 = fma(_244, uintBitsToFloat(_328._m0[2].z), uintBitsToFloat(_333._m0[1].x));
    _17 _348 = _20(_30._m6[8u])._m0[40u];
    float _353 = _324 * uintBitsToFloat(_348._m0[0].y);
    float _356 = 1.0 / _353;
    _17 _360 = _20(_30._m6[8u])._m0[47u];
    float _368 = _314 * (-uintBitsToFloat(_360._m0[3].x));
    bool _380 = (_244 > 0.99989998340606689453125) || ((_339 <= (-_368)) && (!(_244 > 0.99989998340606689453125)));
    float _386 = (-_244) + _264.w;
    float _393 = (-_244) + _264.y;
    float _400 = (-_244) + _264.x;
    float _407 = (-_244) + _264.z;
    float _412 = _356 * 2.0;
    float _425 = (-abs(_393)) + abs(_386);
    float _438 = abs(_400) + (-abs(_407));
    float _442 = _425 + _438;
    float _67 = 0.0;
    if (!_380)
    {
        uint _450 = _128 >> 20u;
        uint _451 = uint(int(_128) & 1048575);
        _67 = textureGrad(nonuniformEXT(sampler2D(_45[(_451 <= 1048575u) ? _451 : 1048575u], _50[(_450 <= 4095u) ? _450 : 4095u])), vec2(_58.x, _58.y), vec2(_159, _174), vec2(_162, _177)).x;
    }
    float _480 = _425 + (-_438);
    float _503 = (-_286) + spvNClamp(fma(_412, _442, _286), 0.0, 1.0);
    float _510 = (-_293) + spvNClamp(fma(_412, _480, _293), 0.0, 1.0);
    _17 _514 = _20(_30._m6[8u])._m0[4u];
    float _520 = fma(_503, uintBitsToFloat(_514._m0[2].z), _58.x);
    _17 _524 = _20(_30._m6[8u])._m0[4u];
    float _530 = fma(_510, uintBitsToFloat(_524._m0[2].w), _58.y);
    uint _535 = _152 >> 20u;
    uint _536 = uint(int(_152) & 1048575);
    vec3 _558 = textureGrad(nonuniformEXT(sampler2D(_45[(_536 <= 1048575u) ? _536 : 1048575u], _50[(_535 <= 4095u) ? _535 : 4095u])), vec2(_58.x, _58.y), vec2(_165, _180), vec2(_168, _183)).xyz;
    float _559 = _558.x;
    float _560 = _558.y;
    float _561 = _558.z;
    uint _564 = _146 >> 20u;
    uint _565 = uint(int(_146) & 1048575);
    float _579 = isnan(_520) ? 0.0 : _520;
    float _581 = isnan(_530) ? 0.0 : _530;
    vec2 _582 = vec2(_579, _581);
    vec2 _583 = dFdxCoarse(_582);
    vec2 _584 = dFdyCoarse(_582);
    vec4 _586 = texture(nonuniformEXT(sampler2D(_45[(_565 <= 1048575u) ? _565 : 1048575u], _50[(_564 <= 4095u) ? _564 : 4095u])), vec2(_579, _581));
    uint _594 = _149 >> 20u;
    uint _595 = uint(int(_149) & 1048575);
    float _609 = isnan(_520) ? 0.0 : _520;
    float _611 = isnan(_530) ? 0.0 : _530;
    vec2 _612 = vec2(_609, _611);
    vec2 _613 = dFdxCoarse(_612);
    vec2 _614 = dFdyCoarse(_612);
    vec4 _616 = texture(nonuniformEXT(sampler2D(_45[(_595 <= 1048575u) ? _595 : 1048575u], _50[(_594 <= 4095u) ? _594 : 4095u])), vec2(_609, _611));
    float _620 = _616.w;
    bool _626 = !((_244 > 0.99989998340606689453125) || isnan(_244));
    bool _69 = _626;
    if (!_380)
    {
        _69 = ((_67 <= 0.0) || isnan(_67)) && _626;
    }
    float _70 = _559;
    float _71 = _560;
    float _72 = _561;
    if (_69)
    {
        _17 _642 = _20(_30._m6[9u])._m0[23u];
        float _646 = log2(uintBitsToFloat(_642._m0[3].x));
        _17 _650 = _20(_30._m6[9u])._m0[24u];
        float _655 = _58.x * uintBitsToFloat(_650._m0[0].x);
        _17 _659 = _20(_30._m6[9u])._m0[24u];
        float _664 = _58.y * uintBitsToFloat(_659._m0[0].y);
        _17 _676 = _20(_30._m6[8u])._m0[4u];
        float _681 = fma(_58.y, 2.0, -1.0) * uintBitsToFloat(_676._m0[1].y);
        _17 _685 = _20(_30._m6[8u])._m0[4u];
        float _690 = fma(_58.x, 2.0, -1.0) * uintBitsToFloat(_685._m0[1].x);
        _17 _694 = _20(_30._m6[9u])._m0[23u];
        float _702 = _339 * _681;
        float _706 = _339 * _690;
        float _710 = _681 * _681;
        float _714 = _702 * _702;
        float _727 = fma(_690, _690, _710) + 1.0;
        float _735 = inversesqrt(_727);
        float _742 = (-_646) + log2(uintBitsToFloat(_694._m0[3].y));
        float _747 = _742 * 0.693147182464599609375;
        float _750 = sqrt(fma(_339, _339, fma(_706, _706, _714)));
        float _753 = 1.0 / _747;
        float _760 = _750 * (-_735);
        _17 _766 = _20(_30._m6[9u])._m0[23u];
        _17 _774 = _20(_30._m6[9u])._m0[23u];
        float _789 = (-_646) + log2(spvNMin(spvNMax(-_760, uintBitsToFloat(_766._m0[3].x)), uintBitsToFloat(_774._m0[3].y)));
        _17 _793 = _20(_30._m6[9u])._m0[23u];
        float _797 = 1.0 / uintBitsToFloat(_793._m0[3].z);
        float _800 = _789 * 0.693147182464599609375;
        float _804 = _800 * _753;
        float _814 = log2(abs(_804)) * _797;
        _17 _821 = _20(_30._m6[9u])._m0[24u];
        float _826 = exp2(_814) * uintBitsToFloat(_821._m0[0].z);
        uint _830 = _120 >> 20u;
        uint _831 = uint(int(_120) & 1048575);
        float _847 = isnan(_655) ? 0.0 : _655;
        float _849 = isnan(_664) ? 0.0 : _664;
        float _851 = isnan(_826) ? 0.0 : _826;
        vec3 _852 = vec3(_847, _849, _851);
        float _863 = 1.0 / (-_760);
        _17 _869 = _20(_30._m6[9u])._m0[23u];
        float _877 = (-_760) + (-uintBitsToFloat(_869._m0[3].y));
        _17 _882 = _20(_30._m6[9u])._m0[25u];
        _17 _888 = _20(_30._m6[9u])._m0[25u];
        _17 _896 = _20(_30._m6[9u])._m0[23u];
        _17 _900 = _20(_30._m6[8u])._m0[0u];
        float _905 = uintBitsToFloat(_896._m0[2].y) * uintBitsToFloat(_900._m0[0].y);
        _17 _908 = _20(_30._m6[9u])._m0[23u];
        _17 _912 = _20(_30._m6[8u])._m0[0u];
        float _917 = uintBitsToFloat(_908._m0[2].y) * uintBitsToFloat(_912._m0[1].y);
        _17 _920 = _20(_30._m6[9u])._m0[23u];
        _17 _924 = _20(_30._m6[8u])._m0[0u];
        float _929 = uintBitsToFloat(_920._m0[2].y) * uintBitsToFloat(_924._m0[2].y);
        _17 _936 = _20(_30._m6[9u])._m0[23u];
        _17 _940 = _20(_30._m6[8u])._m0[0u];
        _17 _949 = _20(_30._m6[9u])._m0[23u];
        _17 _953 = _20(_30._m6[8u])._m0[0u];
        _17 _962 = _20(_30._m6[9u])._m0[23u];
        _17 _966 = _20(_30._m6[8u])._m0[0u];
        _17 _976 = _20(_30._m6[9u])._m0[23u];
        _17 _980 = _20(_30._m6[8u])._m0[0u];
        float _986 = fma(uintBitsToFloat(_976._m0[2].z), uintBitsToFloat(_980._m0[1].z), fma(uintBitsToFloat(_949._m0[2].x), uintBitsToFloat(_953._m0[1].x), _917));
        _17 _989 = _20(_30._m6[9u])._m0[23u];
        _17 _993 = _20(_30._m6[8u])._m0[0u];
        float _999 = fma(uintBitsToFloat(_989._m0[2].z), uintBitsToFloat(_993._m0[2].z), fma(uintBitsToFloat(_962._m0[2].x), uintBitsToFloat(_966._m0[2].x), _929));
        float _1003 = texture(nonuniformEXT(sampler3D(_55[(_831 <= 1048575u) ? _831 : 1048575u], _50[(_830 <= 4095u) ? _830 : 4095u])), vec3(_847, _849, _851)).x + spvNMax(0.0, _877);
        _17 _1006 = _20(_30._m6[9u])._m0[23u];
        _17 _1011 = _20(_30._m6[8u])._m0[0u];
        float _1017 = fma(uintBitsToFloat(_1006._m0[2].z), uintBitsToFloat(_1011._m0[0].z), fma(uintBitsToFloat(_936._m0[2].x), uintBitsToFloat(_940._m0[0].x), _905));
        float _1021 = _690 * _735;
        float _1025 = _681 * _735;
        float _1029 = _1003 * _863;
        float _1032 = spvNClamp(_1029, 0.0, 1.0);
        float _73;
        float _74;
        float _75;
        float _76;
        if (!((0.0 != uintBitsToFloat(_882._m0[1].z)) || isnan(uintBitsToFloat(_888._m0[1].z))))
        {
            float _1043 = _986 * (-_1025);
            _17 _1047 = _20(_30._m6[9u])._m0[25u];
            _17 _1055 = _20(_30._m6[9u])._m0[25u];
            float _1075 = (-spvNClamp(fma(_750, uintBitsToFloat(_1055._m0[0].x), -uintBitsToFloat(_1047._m0[0].y)), 0.0, 1.0)) + 1.0;
            float _1089 = log2(abs(_1075));
            float _1099 = spvNClamp(fma(fma(_999, -_735, fma(_1017, _1021, _1043)), -0.5, 0.5), 0.0, 1.0);
            float _1105 = (-_1099) + 1.0;
            _17 _1116 = _20(_30._m6[9u])._m0[25u];
            float _1123 = (-uintBitsToFloat(_1116._m0[2].w)) + 1.0;
            _17 _1142 = _20(_30._m6[9u])._m0[25u];
            float _1147 = _1089 * uintBitsToFloat(_1142._m0[2].y);
            float _1155 = sqrt(_1105) * 0.636619746685028076171875;
            float _1162 = fma(_1155, -fma(_1099, fma(_1099, fma(_1099, -0.0187292993068695068359375, 0.07426099479198455810546875), -0.212114393711090087890625), 1.570728778839111328125), 1.0);
            _17 _1165 = _20(_30._m6[9u])._m0[25u];
            float _1174 = fma(fma(exp2(_1147), _1123, uintBitsToFloat(_1165._m0[2].w)), 0.5, 0.5);
            uint _1179 = _132 >> 20u;
            uint _1180 = uint(int(_132) & 1048575);
            float _1194 = isnan(_1162) ? 0.0 : _1162;
            float _1196 = isnan(_1174) ? 0.0 : _1174;
            vec2 _1197 = vec2(_1194, _1196);
            vec3 _1202 = texture(nonuniformEXT(sampler2D(_45[(_1180 <= 1048575u) ? _1180 : 1048575u], _50[(_1179 <= 4095u) ? _1179 : 4095u])), vec2(_1194, _1196)).xyz;
            float _1207 = 0.0 + _1025;
            _17 _1214 = _20(_30._m6[9u])._m0[25u];
            float _1219 = _1089 * uintBitsToFloat(_1214._m0[2].x);
            _17 _1223 = _20(_30._m6[9u])._m0[25u];
            _17 _1231 = _20(_30._m6[9u])._m0[25u];
            float _1252 = (-spvNClamp(fma(_750, uintBitsToFloat(_1231._m0[1].x), -uintBitsToFloat(_1223._m0[1].y)), 0.0, 1.0)) + 1.0;
            _17 _1262 = _20(_30._m6[9u])._m0[25u];
            float _1267 = log2(abs(spvNClamp(_1207, 0.0, 1.0))) * uintBitsToFloat(_1262._m0[3].z);
            _17 _1274 = _20(_30._m6[9u])._m0[25u];
            float _1279 = log2(abs(_1252)) * uintBitsToFloat(_1274._m0[3].x);
            float _1291 = (-exp2(_1219)) + 1.0;
            _17 _1295 = _20(_30._m6[9u])._m0[25u];
            float _1300 = _1291 * uintBitsToFloat(_1295._m0[2].z);
            float _1303 = spvNClamp(_1300, 0.0, 1.0);
            _17 _1310 = _20(_30._m6[9u])._m0[25u];
            float _1321 = (-_1303) + 1.0;
            float _1327 = (-exp2(_1279)) + 1.0;
            float _1331 = _1327 * fma(-exp2(_1267), uintBitsToFloat(_1310._m0[3].w), 1.0);
            _17 _1335 = _20(_30._m6[9u])._m0[26u];
            float _1340 = _1331 * uintBitsToFloat(_1335._m0[0].w);
            float _1343 = spvNClamp(_1340, 0.0, 1.0);
            float _1349 = (-_1343) + 1.0;
            _17 _1353 = _20(_30._m6[9u])._m0[26u];
            float _1358 = _1343 * uintBitsToFloat(_1353._m0[0].y);
            float _1369 = _1303 * _1349;
            _17 _1373 = _20(_30._m6[9u])._m0[26u];
            float _1378 = _1343 * uintBitsToFloat(_1373._m0[0].x);
            _17 _1382 = _20(_30._m6[9u])._m0[26u];
            float _1387 = _1343 * uintBitsToFloat(_1382._m0[0].z);
            float _1391 = _1032 * fma(-_1321, _1349, 1.0);
            _73 = fma(_1202.x, _1369, _1378);
            _74 = fma(_1202.y, _1369, _1358);
            _75 = fma(_1202.z, _1369, _1387);
            _76 = _1391;
        }
        else
        {
            _17 _1412 = _20(_30._m6[8u])._m0[0u];
            float _1420 = (-_986) + (-uintBitsToFloat(_1412._m0[1].y));
            _17 _1426 = _20(_30._m6[8u])._m0[0u];
            float _1434 = (-_1017) + (-uintBitsToFloat(_1426._m0[0].y));
            _17 _1438 = _20(_30._m6[9u])._m0[25u];
            float _1444 = fma(_1420, uintBitsToFloat(_1438._m0[0].z), _986);
            _17 _1447 = _20(_30._m6[9u])._m0[25u];
            float _1453 = fma(_1434, uintBitsToFloat(_1447._m0[0].z), _1017);
            _17 _1459 = _20(_30._m6[8u])._m0[0u];
            float _1467 = (-_999) + (-uintBitsToFloat(_1459._m0[2].y));
            float _1471 = _1444 * _1444;
            _17 _1474 = _20(_30._m6[9u])._m0[25u];
            float _1480 = fma(_1467, uintBitsToFloat(_1474._m0[0].z), _999);
            _17 _1485 = _20(_30._m6[8u])._m0[3u];
            float _1493 = _1025 * (-uintBitsToFloat(_1485._m0[0].y));
            _17 _1502 = _20(_30._m6[8u])._m0[3u];
            _17 _1520 = _20(_30._m6[8u])._m0[3u];
            float _1532 = inversesqrt(fma(_1480, _1480, fma(_1453, _1453, _1471)));
            float _1545 = _1444 * _1532;
            float _1549 = _1453 * _1532;
            float _1553 = _1480 * _1532;
            float _1560 = _1025 * (-_1545);
            _17 _1568 = _20(_30._m6[9u])._m0[25u];
            float _1573 = log2(abs(fma(spvNClamp(fma(-_735, uintBitsToFloat(_1520._m0[0].z), fma(_1021, uintBitsToFloat(_1502._m0[0].x), _1493)), 0.0, 1.0), 0.5, 0.5))) * uintBitsToFloat(_1568._m0[2].y);
            float _1581 = fma(-_735, _1553, fma(_1021, _1549, _1560));
            float _1590 = spvNClamp(fma(_1581, -0.5, 0.5), 0.0, 1.0);
            float _1596 = (-_1590) + 1.0;
            float _1613 = fma(exp2(_1573), 0.5, 0.5);
            float _1616 = sqrt(_1596) * 0.636619746685028076171875;
            float _1623 = fma(_1616, -fma(_1590, fma(_1590, fma(_1590, -0.0187292993068695068359375, 0.07426099479198455810546875), -0.212114393711090087890625), 1.570728778839111328125), 1.0);
            uint _1627 = _132 >> 20u;
            uint _1628 = uint(int(_132) & 1048575);
            float _1642 = isnan(_1623) ? 0.0 : _1623;
            float _1644 = isnan(_1613) ? 0.0 : _1613;
            vec2 _1645 = vec2(_1642, _1644);
            vec3 _1650 = texture(nonuniformEXT(sampler2D(_45[(_1628 <= 1048575u) ? _1628 : 1048575u], _50[(_1627 <= 4095u) ? _1627 : 4095u])), vec2(_1642, _1644)).xyz;
            _17 _1655 = _20(_30._m6[9u])._m0[25u];
            float _1659 = 1.0 / uintBitsToFloat(_1655._m0[0].x);
            _17 _1665 = _20(_30._m6[9u])._m0[25u];
            _17 _1674 = _20(_30._m6[9u])._m0[25u];
            float _1678 = 1.0 + uintBitsToFloat(_1674._m0[0].y);
            _17 _1682 = _20(_30._m6[9u])._m0[25u];
            float _1686 = (-1.0) + uintBitsToFloat(_1682._m0[0].w);
            float _1689 = 1.0 / spvNMax(uintBitsToFloat(_1665._m0[2].x), 0.100000001490116119384765625);
            float _1696 = 0.0 + _1025;
            float _1703 = _1678 * _1659;
            _17 _1709 = _20(_30._m6[9u])._m0[25u];
            float _1729 = _1689 * 30.0;
            float _1732 = 1.0 / _1703;
            float _1742 = spvNMax(0.0, fma(-_1659, uintBitsToFloat(_1709._m0[0].y), _750)) * _1732;
            float _1751 = log2(abs(_1729)) * 0.5;
            float _1758 = exp2(_1751) * log2(abs(_1742));
            _17 _1761 = _20(_30._m6[9u])._m0[25u];
            float _1766 = log2(abs(spvNClamp(_1696, 0.0, 1.0))) * uintBitsToFloat(_1761._m0[3].z);
            float _1776 = _1703 * exp2(_1758);
            float _1780 = _1776 * fma(fma(_1581, 0.5, 0.5), _1686, 1.0);
            _17 _1783 = _20(_30._m6[9u])._m0[25u];
            _17 _1790 = _20(_30._m6[9u])._m0[25u];
            _17 _1802 = _20(_30._m6[9u])._m0[25u];
            float _1808 = uintBitsToFloat(_1802._m0[2].z) * 1.1764705181121826171875;
            _17 _1814 = _20(_30._m6[9u])._m0[25u];
            float _1825 = (-spvNClamp(fma(_750, uintBitsToFloat(_1790._m0[1].x), -uintBitsToFloat(_1783._m0[1].y)), 0.0, 1.0)) + 1.0;
            float _1829 = _1780 * _1808;
            float _1834 = _1829 * (-0.0002164042671211063861846923828125);
            float _1845 = _1829 * (-0.00015000000712461769580841064453125);
            float _1849 = _1032 * _1845;
            float _1852 = exp2(_1834);
            float _1857 = _1849 * 1.44269502162933349609375;
            _17 _1860 = _20(_30._m6[9u])._m0[25u];
            float _1865 = log2(abs(_1825)) * uintBitsToFloat(_1860._m0[3].x);
            float _1874 = (-_1852) + 1.0;
            float _1891 = (-exp2(_1857)) + 1.0;
            float _1896 = _1891 * 1.3333332538604736328125;
            float _1899 = 1.0 / spvNMin(spvNMax(_1874, 9.9999997473787516355514526367188e-05), 1.0);
            float _1905 = (-exp2(_1865)) + 1.0;
            float _1909 = _1905 * fma(-exp2(_1766), uintBitsToFloat(_1814._m0[3].w), 1.0);
            _17 _1912 = _20(_30._m6[9u])._m0[26u];
            float _1917 = _1909 * uintBitsToFloat(_1912._m0[0].w);
            float _1924 = _1032 * spvNClamp(_1917, 0.0, 1.0);
            float _1928 = _1899 * _1896;
            float _1932 = _1650.y * _1928;
            float _1936 = _1650.x * _1928;
            float _1940 = _1650.z * _1896;
            _17 _1946 = _20(_30._m6[9u])._m0[26u];
            float _1951 = (-_1932) + uintBitsToFloat(_1946._m0[0].y);
            _17 _1957 = _20(_30._m6[9u])._m0[26u];
            float _1962 = (-_1936) + uintBitsToFloat(_1957._m0[0].x);
            float _1966 = _1940 * _1899;
            float _1971 = fma(_1924, _1951, _1932);
            float _1976 = fma(_1924, _1962, _1936);
            _17 _1982 = _20(_30._m6[9u])._m0[26u];
            float _1987 = (-_1966) + uintBitsToFloat(_1982._m0[0].z);
            float _1993 = (-_1924) + 1.0;
            float _1998 = _1971 * 0.586610972881317138671875;
            float _2003 = fma(_1924, _1987, _1966);
            float _2010 = fma(-_1852, _1993, 1.0);
            float _2016 = fma(_1976, 0.298911988735198974609375, _1998);
            float _2022 = fma(_2003, 0.114477999508380889892578125, _2016);
            bool _2027 = _2022 > 5.0;
            float _77 = _2016;
            if (!_2027)
            {
                _77 = _1976;
            }
            _73 = _77;
            _74 = _1971;
            _75 = _2003;
            _76 = _2010;
            if (_2027)
            {
                float _2037 = _2022 + (-5.0);
                float _2040 = 1.0 / _2022;
                bool _2046 = abs(_2037) > 1.0;
                float _2048 = abs(_2037);
                float _78 = _77;
                if (!_2046)
                {
                    float _2066 = (-0.0) + abs(_2037);
                    _78 = _2066;
                }
                float _79 = _78;
                if (_2046)
                {
                    float _2075 = 1.0 / abs(_2037);
                    _79 = _2075;
                }
                float _2080 = _79 * _79;
                float _2085 = _2080 + 11.33538818359375;
                float _2113 = 1.0 / fma(_2080, fma(_2080, _2085, 28.84246826171875), 19.6966705322265625);
                float _2117 = _2080 * fma(_2080, fma(_2080, -0.82336294651031494140625, -5.674867153167724609375), -6.565555095672607421875);
                float _2121 = _2117 * _79;
                float _2126 = fma(_2121, _2113, _79);
                int _81 = floatBitsToInt(_2126);
                if (_2046)
                {
                    float _2140 = (-_2126) + 1.57079637050628662109375;
                    _81 = floatBitsToInt(_2140);
                }
                float _82 = intBitsToFloat(_81);
                if (!((_2048 > uintBitsToFloat(0x7f800000u /* inf */)) || isnan(_2048)))
                {
                    _82 = intBitsToFloat((floatBitsToInt(_2037) & int(0x80000000)) | _81);
                }
                float _2152 = _82 + 5.0;
                float _2156 = _2152 * _2040;
                float _2160 = _1976 * _2156;
                float _2164 = _1971 * _2156;
                float _2168 = _2003 * _2156;
                _73 = _2160;
                _74 = _2164;
                _75 = _2168;
                _76 = _2010;
            }
        }
        float _2179 = (-_559) + _73;
        float _2186 = (-_560) + _74;
        float _2193 = (-_561) + _75;
        _70 = fma(_2179, _76, _559);
        _71 = fma(_2186, _76, _560);
        _72 = fma(_2193, _76, _561);
    }
    float _83;
    float _84;
    float _85;
    if (_380)
    {
        _17 _2217 = _20(_30._m6[9u])._m0[23u];
        float _2221 = log2(uintBitsToFloat(_2217._m0[3].x));
        _17 _2224 = _20(_30._m6[9u])._m0[23u];
        float _2232 = 0.0 + _58.x;
        float _2238 = 0.0 + _58.y;
        _17 _2244 = _20(_30._m6[9u])._m0[23u];
        _17 _2252 = _20(_30._m6[9u])._m0[23u];
        float _2266 = (-_2221) + log2(uintBitsToFloat(_2252._m0[3].y));
        _17 _2269 = _20(_30._m6[9u])._m0[23u];
        float _2273 = 1.0 / uintBitsToFloat(_2269._m0[3].z);
        float _2276 = _2266 * 0.693147182464599609375;
        float _2283 = (-_2221) + log2(spvNMin(spvNMax(_339, uintBitsToFloat(_2224._m0[3].x)), uintBitsToFloat(_2244._m0[3].y)));
        float _2286 = 1.0 / _2276;
        float _2289 = _2283 * 0.693147182464599609375;
        _17 _2292 = _20(_30._m6[9u])._m0[24u];
        float _2297 = spvNClamp(_2238, 0.0, 1.0) * uintBitsToFloat(_2292._m0[0].y);
        float _2301 = _2289 * _2286;
        _17 _2304 = _20(_30._m6[9u])._m0[24u];
        float _2309 = spvNClamp(_2232, 0.0, 1.0) * uintBitsToFloat(_2304._m0[0].x);
        float _2319 = log2(abs(_2301)) * _2273;
        _17 _2325 = _20(_30._m6[9u])._m0[24u];
        float _2330 = exp2(_2319) * uintBitsToFloat(_2325._m0[0].z);
        uint _2334 = _116 >> 20u;
        uint _2335 = uint(int(_116) & 1048575);
        float _2350 = isnan(_2309) ? 0.0 : _2309;
        float _2352 = isnan(_2297) ? 0.0 : _2297;
        float _2354 = isnan(_2330) ? 0.0 : _2330;
        vec3 _2355 = vec3(_2350, _2352, _2354);
        vec3 _2360 = texture(nonuniformEXT(sampler3D(_55[(_2335 <= 1048575u) ? _2335 : 1048575u], _50[(_2334 <= 4095u) ? _2334 : 4095u])), vec3(_2350, _2352, _2354)).xyz;
        uint _2366 = _112 >> 20u;
        uint _2367 = uint(int(_112) & 1048575);
        float _2382 = isnan(_2309) ? 0.0 : _2309;
        float _2384 = isnan(_2297) ? 0.0 : _2297;
        float _2386 = isnan(_2330) ? 0.0 : _2330;
        vec3 _2387 = vec3(_2382, _2384, _2386);
        vec3 _2392 = texture(nonuniformEXT(sampler3D(_55[(_2367 <= 1048575u) ? _2367 : 1048575u], _50[(_2366 <= 4095u) ? _2366 : 4095u])), vec3(_2382, _2384, _2386)).xyz;
        _17 _2397 = _20(_30._m6[9u])._m0[23u];
        float _2401 = 1.0 / uintBitsToFloat(_2397._m0[3].x);
        float _2405 = _339 * _2401;
        float _2408 = spvNClamp(_2405, 0.0, 1.0);
        float _2412 = _2360.x * _2408;
        float _2416 = _2360.y * _2408;
        float _2420 = _2360.z * _2408;
        float _2442 = _2392.x * _2408;
        float _2446 = _2392.y * _2408;
        float _2450 = _2392.z * _2408;
        _83 = fma(exp2(-_2416), _71, _2446);
        _84 = fma(exp2(-_2412), _70, _2442);
        _85 = fma(exp2(-_2420), _72, _2450);
    }
    else
    {
        _17 _2468 = _20(_30._m6[9u])._m0[23u];
        float _2472 = log2(uintBitsToFloat(_2468._m0[3].x));
        _17 _2475 = _20(_30._m6[9u])._m0[23u];
        float _2483 = 0.0 + _58.x;
        _17 _2489 = _20(_30._m6[9u])._m0[23u];
        _17 _2497 = _20(_30._m6[9u])._m0[24u];
        float _2502 = spvNClamp(_2483, 0.0, 1.0) * uintBitsToFloat(_2497._m0[0].x);
        _17 _2505 = _20(_30._m6[9u])._m0[23u];
        float _2519 = (-_2472) + log2(uintBitsToFloat(_2505._m0[3].y));
        _17 _2522 = _20(_30._m6[9u])._m0[23u];
        float _2526 = 1.0 / uintBitsToFloat(_2522._m0[3].z);
        float _2529 = _2519 * 0.693147182464599609375;
        _17 _2535 = _20(_30._m6[9u])._m0[23u];
        float _2547 = (-_2472) + log2(spvNMin(spvNMax(_339, uintBitsToFloat(_2475._m0[3].x)), uintBitsToFloat(_2489._m0[3].y)));
        _17 _2550 = _20(_30._m6[9u])._m0[23u];
        float _2558 = 1.0 / _2529;
        float _2564 = _2558 * 0.693147182464599609375;
        _17 _2567 = _20(_30._m6[9u])._m0[24u];
        float _2571 = 1.0 / uintBitsToFloat(_2567._m0[0].y);
        float _2575 = _2547 * _2564;
        float _2582 = (-_2472) + log2(spvNMin(spvNMax(-_368, uintBitsToFloat(_2535._m0[3].x)), uintBitsToFloat(_2550._m0[3].y)));
        float _2592 = _2582 * _2564;
        _17 _2602 = _20(_30._m6[9u])._m0[8u];
        float _2608 = uintBitsToFloat(_2602._m0[2].w) * 0.013888888992369174957275390625;
        float _2620 = _2526 * log2(abs(_2575));
        _17 _2623 = _20(_30._m6[9u])._m0[24u];
        float _2628 = spvNClamp(fma(_2608, _2571, _58.y), 0.0, 1.0) * uintBitsToFloat(_2623._m0[0].y);
        float _2635 = log2(abs(_2592)) * _2526;
        _17 _2641 = _20(_30._m6[9u])._m0[24u];
        float _2646 = exp2(_2620) * uintBitsToFloat(_2641._m0[0].z);
        uint _2650 = _116 >> 20u;
        uint _2651 = uint(int(_116) & 1048575);
        float _2666 = isnan(_2502) ? 0.0 : _2502;
        float _2668 = isnan(_2628) ? 0.0 : _2628;
        float _2670 = isnan(_2646) ? 0.0 : _2646;
        vec3 _2671 = vec3(_2666, _2668, _2670);
        vec3 _2676 = texture(nonuniformEXT(sampler3D(_55[(_2651 <= 1048575u) ? _2651 : 1048575u], _50[(_2650 <= 4095u) ? _2650 : 4095u])), vec3(_2666, _2668, _2670)).xyz;
        _17 _2681 = _20(_30._m6[9u])._m0[24u];
        float _2686 = exp2(_2635) * uintBitsToFloat(_2681._m0[0].z);
        uint _2690 = _116 >> 20u;
        uint _2691 = uint(int(_116) & 1048575);
        float _2706 = isnan(_2502) ? 0.0 : _2502;
        float _2708 = isnan(_2628) ? 0.0 : _2628;
        float _2710 = isnan(_2686) ? 0.0 : _2686;
        vec3 _2711 = vec3(_2706, _2708, _2710);
        vec3 _2716 = texture(nonuniformEXT(sampler3D(_55[(_2691 <= 1048575u) ? _2691 : 1048575u], _50[(_2690 <= 4095u) ? _2690 : 4095u])), vec3(_2706, _2708, _2710)).xyz;
        uint _2722 = _112 >> 20u;
        uint _2723 = uint(int(_112) & 1048575);
        float _2738 = isnan(_2502) ? 0.0 : _2502;
        float _2740 = isnan(_2628) ? 0.0 : _2628;
        float _2742 = isnan(_2686) ? 0.0 : _2686;
        vec3 _2743 = vec3(_2738, _2740, _2742);
        vec3 _2748 = texture(nonuniformEXT(sampler3D(_55[(_2723 <= 1048575u) ? _2723 : 1048575u], _50[(_2722 <= 4095u) ? _2722 : 4095u])), vec3(_2738, _2740, _2742)).xyz;
        uint _2754 = _112 >> 20u;
        uint _2755 = uint(int(_112) & 1048575);
        float _2770 = isnan(_2502) ? 0.0 : _2502;
        float _2772 = isnan(_2628) ? 0.0 : _2628;
        float _2774 = isnan(_2646) ? 0.0 : _2646;
        vec3 _2775 = vec3(_2770, _2772, _2774);
        vec3 _2780 = texture(nonuniformEXT(sampler3D(_55[(_2755 <= 1048575u) ? _2755 : 1048575u], _50[(_2754 <= 4095u) ? _2754 : 4095u])), vec3(_2770, _2772, _2774)).xyz;
        _17 _2785 = _20(_30._m6[9u])._m0[23u];
        float _2789 = 1.0 / uintBitsToFloat(_2785._m0[3].x);
        float _2793 = _339 * _2789;
        float _2796 = spvNClamp(_2793, 0.0, 1.0);
        float _2803 = _368 * (-_2789);
        float _2806 = spvNClamp(_2803, 0.0, 1.0);
        float _2810 = _2796 * _2676.x;
        float _2814 = _2796 * _2676.y;
        float _2826 = _2796 * _2676.z;
        float _2852 = _2748.x * _2806;
        float _2856 = _2748.y * _2806;
        float _2860 = _2748.z * _2806;
        _83 = fma(exp2(fma(_2716.y, _2806, -_2814)), _71, fma(_2796, _2780.y, -_2856));
        _84 = fma(exp2(fma(_2716.x, _2806, -_2810)), _70, fma(_2796, _2780.x, -_2852));
        _85 = fma(exp2(fma(_2716.z, _2806, -_2826)), _72, fma(_2796, _2780.z, -_2860));
    }
    float _2918 = _380 ? _586.w : 1.0;
    float _2929 = fma(_2918, fma(_620, _84, _616.x), _380 ? _586.x : 0.0);
    float _2934 = fma(_2918, fma(_620, _83, _616.y), _380 ? _586.y : 0.0);
    float _2939 = fma(_2918, fma(_620, _85, _616.z), _380 ? _586.z : 0.0);
    uint _2946 = _23(_30._m0)._m0[100u].x;
    float _2947 = uintBitsToFloat(_2946);
    int _86 = floatBitsToInt(_2929);
    int _87 = floatBitsToInt(_2934);
    int _88 = floatBitsToInt(_2939);
    int _89 = 1065353216;
    if (_2946 != 0u)
    {
        int _2958 = floatBitsToInt(_2947) & 255;
        int _90 = floatBitsToInt(_2929);
        if (uint(_2958) != 0u)
        {
            int _2972 = (123 - _2958) << 23;
            float _2979 = spvNClamp(_2929, 0.0, 1.0) * uintBitsToFloat(uint((_2958 + 131) << 23));
            float _2982 = floor(_2979);
            float _91;
            if (uint(_2958) > 10u)
            {
                float _2992 = _2982 * 0.0625;
                float _2995 = floor(_2992);
                float _3002 = _2992 + (-_2995);
                float _3007 = _2982 * uintBitsToFloat(uint(_2972));
                float _3014 = _3002 + (-_3007);
                float _3017 = _3014 + (-0.5);
                float _3024 = _2995 + ceil(_3017);
                _91 = _3024;
            }
            else
            {
                float _3027 = _2982 * 0.0625;
                float _3030 = _3027 + (-0.5);
                float _3035 = _2982 * uintBitsToFloat(uint(_2972));
                float _3042 = _3030 + (-_3035);
                _91 = ceil(_3042);
            }
            float _3056 = _91 / float(uint((1 << _2958) - 1));
            _90 = floatBitsToInt(_3056);
        }
        int _3061 = floatBitsToInt(_2947) & 255;
        int _92 = floatBitsToInt(_2934);
        if (uint(_3061) != 0u)
        {
            int _3070 = (123 - _3061) << 23;
            float _3077 = spvNClamp(_2934, 0.0, 1.0) * uintBitsToFloat(uint((_3061 + 131) << 23));
            float _3080 = floor(_3077);
            float _93;
            if (uint(_3061) > 10u)
            {
                float _3088 = _3080 * 0.0625;
                float _3091 = floor(_3088);
                float _3098 = _3088 + (-_3091);
                float _3103 = _3080 * uintBitsToFloat(uint(_3070));
                float _3110 = _3098 + (-_3103);
                float _3113 = _3110 + (-0.5);
                float _3120 = _3091 + ceil(_3113);
                _93 = _3120;
            }
            else
            {
                float _3123 = _3080 * 0.0625;
                float _3126 = _3123 + (-0.5);
                float _3131 = _3080 * uintBitsToFloat(uint(_3070));
                float _3138 = _3126 + (-_3131);
                _93 = ceil(_3138);
            }
            float _3151 = _93 / float(uint((1 << _3061) - 1));
            _92 = floatBitsToInt(_3151);
        }
        int _3156 = floatBitsToInt(_2947) & 255;
        int _94 = floatBitsToInt(_2939);
        if (uint(_3156) != 0u)
        {
            int _3165 = (123 - _3156) << 23;
            float _3172 = spvNClamp(_2939, 0.0, 1.0) * uintBitsToFloat(uint((_3156 + 131) << 23));
            float _3175 = floor(_3172);
            float _95;
            if (uint(_3156) > 10u)
            {
                float _3183 = _3175 * 0.0625;
                float _3186 = floor(_3183);
                float _3193 = _3183 + (-_3186);
                float _3198 = _3175 * uintBitsToFloat(uint(_3165));
                float _3205 = _3193 + (-_3198);
                float _3208 = _3205 + (-0.5);
                float _3215 = _3186 + ceil(_3208);
                _95 = _3215;
            }
            else
            {
                float _3218 = _3175 * 0.0625;
                float _3221 = _3218 + (-0.5);
                float _3226 = _3175 * uintBitsToFloat(uint(_3165));
                float _3233 = _3221 + (-_3226);
                _95 = ceil(_3233);
            }
            float _3246 = _95 / float(uint((1 << _3156) - 1));
            _94 = floatBitsToInt(_3246);
        }
        int _3252 = int(_2946 >> 8u) & 255;
        int _96 = 1065353216;
        if (uint(_3252) != 0u)
        {
            if (uint(_3252) == 2u)
            {
                float _3264 = floor(16384.0);
                float _3267 = _3264 * 0.0625;
                float _3270 = _3267 + (-0.5);
                float _3275 = _3264 * 6.103515625e-05;
                float _3282 = _3270 + (-_3275);
                float _3285 = ceil(_3282);
                float _3293 = 0.0 + ((_3285 < 192.0) ? 0.0 : 1.0);
                float _3302 = _3293 + ((_3285 < 512.0) ? 0.0 : 1.0);
                float _3311 = _3302 + ((_3285 < 832.0) ? 0.0 : 1.0);
                float _3316 = _3311 / 3.0;
                _96 = floatBitsToInt(_3316);
            }
            else
            {
                int _3322 = (123 - _3252) << 23;
                float _3325 = 1.0 * uintBitsToFloat(uint((_3252 + 131) << 23));
                float _3328 = floor(_3325);
                float _97;
                if (uint(_3252) > 10u)
                {
                    float _3336 = _3328 * 0.0625;
                    float _3339 = floor(_3336);
                    float _3346 = _3336 + (-_3339);
                    float _3351 = _3328 * uintBitsToFloat(uint(_3322));
                    float _3358 = _3346 + (-_3351);
                    float _3361 = _3358 + (-0.5);
                    float _3368 = _3339 + ceil(_3361);
                    _97 = _3368;
                }
                else
                {
                    float _3371 = _3328 * 0.0625;
                    float _3374 = _3371 + (-0.5);
                    float _3379 = _3328 * uintBitsToFloat(uint(_3322));
                    float _3386 = _3374 + (-_3379);
                    _97 = ceil(_3386);
                }
                float _3399 = _97 / float(uint((1 << _3252) - 1));
                _96 = floatBitsToInt(_3399);
            }
        }
        _86 = _90;
        _87 = _92;
        _88 = _94;
        _89 = _96;
    }
    _62.x = uintBitsToFloat(uint(_86));
    _62.y = uintBitsToFloat(uint(_87));
    _62.z = uintBitsToFloat(uint(_88));
    _62.w = uintBitsToFloat(uint(_89));
}

