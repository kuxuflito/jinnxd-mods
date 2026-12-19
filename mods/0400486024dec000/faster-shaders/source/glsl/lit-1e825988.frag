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
layout(set = 4, binding = 0) uniform texture2DArray _55[1048576];
layout(set = 5, binding = 0) uniform textureCube _60[1048576];
layout(set = 6, binding = 0) uniform texture3D _65[1048576];

layout(location = 8) in vec4 _70;
layout(location = 5) in vec4 _71;
layout(location = 4) in vec4 _72;
layout(location = 11) in vec4 _73;
layout(location = 12) in vec4 _74;
layout(location = 0) flat in vec4 _75;
layout(location = 7) in vec4 _76;
layout(location = 6) in vec4 _77;
layout(location = 2) noperspective in vec4 _80;
layout(location = 1) in vec4 _81;
layout(location = 0, index = 0) out vec4 _83;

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
    uint64_t _218 = _11(_30._m1[1u])._m0[8u];
    uint _219 = uint(_218);
    uint64_t _221 = _11(_30._m1[1u])._m0[9u];
    uint _222 = uint(_221);
    uint64_t _224 = _11(_30._m1[1u])._m0[10u];
    uint _225 = uint(_224);
    uint64_t _227 = _11(_30._m1[1u])._m0[11u];
    uint _228 = uint(_227);
    uint64_t _230 = _11(_30._m1[1u])._m0[12u];
    uint _231 = uint(_230);
    uint64_t _233 = _11(_30._m1[1u])._m0[13u];
    uint _234 = uint(_233);
    uint64_t _236 = _11(_30._m1[1u])._m0[14u];
    uint _237 = uint(_236);
    uint64_t _239 = _11(_30._m1[1u])._m0[15u];
    uint _240 = uint(_239);
    uint64_t _243 = _11(_30._m1[1u])._m0[16u];
    uint _244 = uint(_243);
    uint _259 = _23(_30._m0)._m0[12u].x;
    float _263 = gl_FragCoord.x / uintBitsToFloat(_259);
    uint _270 = _23(_30._m0)._m0[10u].x;
    float _277 = _263 + (-uintBitsToFloat(_270));
    uint _286 = _23(_30._m0)._m0[12u].x;
    float _290 = gl_FragCoord.y / uintBitsToFloat(_286);
    uint _297 = _23(_30._m0)._m0[10u].y;
    float _304 = _290 + (-uintBitsToFloat(_297));
    float _315 = _70.z * gl_FragCoord.w;
    float _325 = _70.y * gl_FragCoord.w;
    float _335 = _70.x * gl_FragCoord.w;
    float _340 = 1.0 / gl_FragCoord.w;
    _17 _344 = _20(_30._m6[8u])._m0[4u];
    float _349 = _277 * uintBitsToFloat(_344._m0[2].z);
    float _352 = dFdxCoarse(_349);
    float _355 = dFdyCoarse(_349);
    float _358 = dFdxCoarse(_349);
    float _361 = dFdyCoarse(_349);
    _17 _365 = _20(_30._m6[8u])._m0[4u];
    float _370 = _304 * uintBitsToFloat(_365._m0[2].w);
    float _373 = dFdxCoarse(_370);
    float _376 = dFdyCoarse(_370);
    float _379 = dFdxCoarse(_370);
    float _382 = dFdyCoarse(_370);
    uint _390 = _225 >> 20u;
    uint _391 = uint(int(_225) & 1048575);
    float _409 = isnan(_349) ? 0.0 : _349;
    float _411 = isnan(_370) ? 0.0 : _370;
    vec2 _412 = vec2(_409, _411);
    vec2 _413 = dFdxCoarse(_412);
    vec2 _414 = dFdyCoarse(_412);
    vec4 _416 = texture(nonuniformEXT(sampler2D(_45[(_391 <= 1048575u) ? _391 : 1048575u], _50[(_390 <= 4095u) ? _390 : 4095u])), vec2(_409, _411));
    float _417 = _416.x;
    float _418 = _416.y;
    float _423 = _70.z;
    float _427 = _70.y;
    float _431 = _70.x;
    float _434 = roundEven(_423);
    float _452 = isnan(_434) ? 0.0 : intBitsToFloat((_434 >= 65536.0) ? 65535 : ((_434 < 0.0) ? 0 : int(uint(_434))));
    uint _455 = _219 >> 20u;
    uint _456 = uint(int(_219) & 1048575);
    float _473 = float(int(floatBitsToUint(_452)));
    float _475 = isnan(_431) ? 0.0 : _431;
    float _477 = isnan(_427) ? 0.0 : _427;
    vec2 _480 = vec2(_475, _477);
    vec2 _481 = dFdxCoarse(_480);
    vec2 _482 = dFdyCoarse(_480);
    vec4 _484 = texture(nonuniformEXT(sampler2DArray(_55[(_456 <= 1048575u) ? _456 : 1048575u], _50[(_455 <= 4095u) ? _455 : 4095u])), vec3(_475, _477, isnan(_473) ? 0.0 : _473));
    float _485 = _484.x;
    float _486 = _484.y;
    float _487 = _484.z;
    uint _491 = _222 >> 20u;
    uint _492 = uint(int(_222) & 1048575);
    float _507 = float(int(floatBitsToUint(_452)));
    float _509 = isnan(_431) ? 0.0 : _431;
    float _511 = isnan(_427) ? 0.0 : _427;
    vec2 _514 = vec2(_509, _511);
    vec2 _515 = dFdxCoarse(_514);
    vec2 _516 = dFdyCoarse(_514);
    vec2 _519 = texture(nonuniformEXT(sampler2DArray(_55[(_492 <= 1048575u) ? _492 : 1048575u], _50[(_491 <= 4095u) ? _491 : 4095u])), vec3(_509, _511, isnan(_507) ? 0.0 : _507)).xy;
    float _530 = _71.y * gl_FragCoord.w;
    float _540 = _71.x * gl_FragCoord.w;
    float _550 = _71.z * gl_FragCoord.w;
    float _560 = _72.y * gl_FragCoord.w;
    _17 _564 = _20(_30._m6[9u])._m0[1u];
    _17 _568 = _20(_30._m6[8u])._m0[0u];
    float _573 = uintBitsToFloat(_564._m0[0].y) * uintBitsToFloat(_568._m0[2].y);
    _17 _576 = _20(_30._m6[9u])._m0[1u];
    _17 _580 = _20(_30._m6[8u])._m0[0u];
    float _585 = uintBitsToFloat(_576._m0[0].y) * uintBitsToFloat(_580._m0[0].y);
    _17 _588 = _20(_30._m6[9u])._m0[1u];
    _17 _592 = _20(_30._m6[8u])._m0[0u];
    float _597 = uintBitsToFloat(_588._m0[0].y) * uintBitsToFloat(_592._m0[1].y);
    float _607 = _72.x * gl_FragCoord.w;
    float _617 = _72.z * gl_FragCoord.w;
    _17 _620 = _20(_30._m6[9u])._m0[1u];
    _17 _624 = _20(_30._m6[8u])._m0[0u];
    _17 _633 = _20(_30._m6[9u])._m0[1u];
    _17 _637 = _20(_30._m6[8u])._m0[0u];
    _17 _646 = _20(_30._m6[9u])._m0[1u];
    _17 _650 = _20(_30._m6[8u])._m0[0u];
    float _666 = _73.z * gl_FragCoord.w;
    _17 _670 = _20(_30._m6[9u])._m0[1u];
    _17 _674 = _20(_30._m6[8u])._m0[0u];
    _17 _683 = _20(_30._m6[9u])._m0[1u];
    _17 _687 = _20(_30._m6[8u])._m0[0u];
    float _703 = _74.x * gl_FragCoord.w;
    float _713 = _74.z * gl_FragCoord.w;
    _17 _716 = _20(_30._m6[9u])._m0[1u];
    _17 _720 = _20(_30._m6[8u])._m0[0u];
    _17 _730 = _20(_30._m6[8u])._m0[0u];
    float _735 = fma(uintBitsToFloat(_683._m0[0].z), uintBitsToFloat(_687._m0[1].z), fma(uintBitsToFloat(_633._m0[0].x), uintBitsToFloat(_637._m0[1].x), _597)) + uintBitsToFloat(_730._m0[1].w);
    float _748 = _76.x * gl_FragCoord.w;
    float _758 = _73.x * gl_FragCoord.w;
    float _768 = _73.y * gl_FragCoord.w;
    _17 _771 = _20(_30._m6[8u])._m0[0u];
    float _776 = fma(uintBitsToFloat(_716._m0[0].z), uintBitsToFloat(_720._m0[0].z), fma(uintBitsToFloat(_646._m0[0].x), uintBitsToFloat(_650._m0[0].x), _585)) + uintBitsToFloat(_771._m0[0].w);
    _17 _779 = _20(_30._m6[8u])._m0[0u];
    float _784 = fma(uintBitsToFloat(_670._m0[0].z), uintBitsToFloat(_674._m0[2].z), fma(uintBitsToFloat(_620._m0[0].x), uintBitsToFloat(_624._m0[2].x), _573)) + uintBitsToFloat(_779._m0[2].w);
    float _794 = _76.y * gl_FragCoord.w;
    float _804 = _76.z * gl_FragCoord.w;
    float _814 = _77.x * gl_FragCoord.w;
    float _824 = _74.y * gl_FragCoord.w;
    float _828 = _71.y;
    float _832 = _71.x;
    float _836 = _71.z;
    _17 _839 = _20(_30._m6[8u])._m0[0u];
    float _844 = _828 * uintBitsToFloat(_839._m0[1].y);
    _17 _847 = _20(_30._m6[8u])._m0[0u];
    float _852 = _828 * uintBitsToFloat(_847._m0[0].y);
    _17 _855 = _20(_30._m6[8u])._m0[0u];
    float _860 = _828 * uintBitsToFloat(_855._m0[2].y);
    float _864 = _72.y;
    _17 _867 = _20(_30._m6[8u])._m0[0u];
    _17 _876 = _20(_30._m6[8u])._m0[0u];
    _17 _885 = _20(_30._m6[8u])._m0[0u];
    float _895 = _72.x;
    _17 _898 = _20(_30._m6[8u])._m0[0u];
    _17 _907 = _20(_30._m6[8u])._m0[0u];
    _17 _916 = _20(_30._m6[8u])._m0[0u];
    _17 _926 = _20(_30._m6[8u])._m0[3u];
    float _931 = _864 * uintBitsToFloat(_926._m0[0].y);
    float _935 = _735 + fma(_836, uintBitsToFloat(_898._m0[1].z), fma(_832, uintBitsToFloat(_867._m0[1].x), _844));
    float _939 = _776 + fma(_836, uintBitsToFloat(_907._m0[0].z), fma(_832, uintBitsToFloat(_876._m0[0].x), _852));
    float _943 = _74.x;
    float _947 = _784 + fma(_836, uintBitsToFloat(_916._m0[2].z), fma(_832, uintBitsToFloat(_885._m0[2].x), _860));
    float _951 = _935 * _935;
    float _955 = _72.z;
    _17 _958 = _20(_30._m6[8u])._m0[3u];
    _17 _968 = _20(_30._m6[8u])._m0[9u];
    float _973 = _935 * uintBitsToFloat(_968._m0[1].y);
    float _982 = _74.z;
    _17 _986 = _20(_30._m6[8u])._m0[3u];
    _17 _996 = _20(_30._m6[8u])._m0[9u];
    float _1001 = _935 * uintBitsToFloat(_996._m0[0].y);
    float _1010 = _73.z;
    _17 _1014 = _20(_30._m6[8u])._m0[8u];
    float _1019 = _935 * uintBitsToFloat(_1014._m0[3].y);
    _17 _1023 = _20(_30._m6[8u])._m0[9u];
    _17 _1033 = _20(_30._m6[8u])._m0[9u];
    bool _1046 = uint(floatBitsToInt(_75.x) & 32768) != 0u;
    float _1048 = inversesqrt(fma(_947, _947, fma(_939, _939, _951)));
    _17 _1052 = _20(_30._m6[8u])._m0[9u];
    float _1062 = _76.x;
    float _1066 = _73.y;
    _17 _1070 = _20(_30._m6[8u])._m0[8u];
    _17 _1080 = _20(_30._m6[8u])._m0[9u];
    float _1085 = _935 * uintBitsToFloat(_1080._m0[2].y);
    _17 _1089 = _20(_30._m6[8u])._m0[10u];
    float _1094 = _935 * uintBitsToFloat(_1089._m0[0].y);
    _17 _1098 = _20(_30._m6[8u])._m0[9u];
    _17 _1108 = _20(_30._m6[8u])._m0[8u];
    _17 _1117 = _20(_30._m6[9u])._m0[1u];
    float _1122 = _828 + uintBitsToFloat(_1117._m0[0].y);
    _17 _1126 = _20(_30._m6[8u])._m0[9u];
    _17 _1136 = _20(_30._m6[8u])._m0[10u];
    float _1146 = _76.y;
    float _1150 = _76.z;
    _17 _1154 = _20(_30._m6[8u])._m0[9u];
    float _1164 = _77.x;
    float _1168 = _947 * _1048;
    float _1172 = _74.y;
    _17 _1175 = _20(_30._m6[9u])._m0[1u];
    float _1180 = _832 + uintBitsToFloat(_1175._m0[0].x);
    _17 _1183 = _20(_30._m6[9u])._m0[1u];
    float _1188 = _836 + uintBitsToFloat(_1183._m0[0].z);
    _17 _1192 = _20(_30._m6[8u])._m0[10u];
    _17 _1205 = _20(_30._m6[8u])._m0[3u];
    float _1210 = _416.z + uintBitsToFloat(_1205._m0[0].w);
    _17 _1214 = _20(_30._m6[8u])._m0[3u];
    float _1233 = (-_1122) + _1210;
    float _1238 = spvNMin(spvNMax(0.0, _416.w), 4.599999904632568359375);
    float _1245 = _73.x;
    _17 _1249 = _20(_30._m6[8u])._m0[9u];
    float _1254 = _935 * uintBitsToFloat(_1249._m0[3].y);
    float _1258 = _935 * _1048;
    float _1261 = trunc(_1238);
    int _1280 = isnan(_1261) ? 0 : ((_1261 >= 2147483648.0) ? 2147483647 : ((_1261 < (-2147483648.0)) ? int(0x80000000) : int(_1261)));
    float _1281 = (spvNMin(-_947, _418) > spvNMax(_417, uintBitsToFloat(_1214._m0[2].x))) ? _1233 : 0.0;
    _17 _1284 = _20(_30._m6[8u])._m0[9u];
    float _1290 = fma(_939, uintBitsToFloat(_1284._m0[3].x), _1254);
    float _1294 = _939 * _1048;
    _17 _1298 = _20(_30._m6[8u])._m0[3u];
    float _1303 = _1258 * uintBitsToFloat(_1298._m0[1].y);
    _17 _1307 = _20(_30._m6[8u])._m0[9u];
    _17 _1317 = _20(_30._m6[8u])._m0[3u];
    _17 _1327 = _20(_30._m6[8u])._m0[3u];
    float _1333 = fma(_1168, uintBitsToFloat(_1327._m0[1].z), fma(_1294, uintBitsToFloat(_1317._m0[1].x), _1303));
    float _88 = _1290;
    if (!_1046)
    {
        _88 = _485;
    }
    float _89 = 0.0;
    if (!_1046)
    {
        _89 = _486;
    }
    float _90 = _89;
    float _91 = _487;
    float _92 = _88;
    if (_1046)
    {
        int _1349 = (floatBitsToInt(_75.x) & 4095) * 144;
        uint _1354 = uint(_1349 + 200) >> 2u;
        uint _1358 = _14(_30._m6[14u])._m0[_1354 >> 2u][_1354 & 3u];
        int _1362 = _1349 + 128;
        uint _1364 = uint(_1362) >> 2u;
        uint _1368 = _14(_30._m6[14u])._m0[_1364 >> 2u][_1364 & 3u];
        uint _1374 = bitfieldExtract(_1368, int(uint((_1362 & 3) << 3)), int(8u));
        uint _1379 = uint(_1349 + 172) >> 2u;
        uint _1383 = _14(_30._m6[14u])._m0[_1379 >> 2u][_1379 & 3u];
        bool _1395 = ((uintBitsToFloat(_1383) > 0.0) || (uintBitsToFloat(_1358) > 0.0)) && (uint(int(_1374) & 16) != 0u);
        float _93 = _88;
        if (!_1395)
        {
            _93 = _485;
        }
        float _94 = _89;
        if (!_1395)
        {
            _94 = _486;
        }
        _90 = _94;
        _91 = _487;
        _92 = _93;
        if (_1395)
        {
            int _1408 = _1349 + 133;
            uint _1410 = uint(_1408) >> 2u;
            uint _1414 = _14(_30._m6[14u])._m0[_1410 >> 2u][_1410 & 3u];
            bool _1428 = (uintBitsToFloat(_1383) > 0.0) || isnan(uintBitsToFloat(_1383));
            float _1431 = _486 * _486;
            bool _1437 = (uintBitsToFloat(_1358) > 0.0) || isnan(uintBitsToFloat(_1358));
            float _1451 = float(bitfieldExtract(floatBitsToUint(_75.x), int(16u), int(8u))) * 0.0039215688593685626983642578125;
            int _1455 = int(bitfieldExtract(_1414, int(uint((_1408 & 3) << 3)), int(8u))) << 7;
            uint _1457 = uint(_1455) >> 2u;
            uint _1461 = _14(_30._m6[15u])._m0[_1457 >> 2u][_1457 & 3u];
            uint _1466 = uint(int(_1457) + 1);
            uint _1470 = _14(_30._m6[15u])._m0[_1466 >> 2u][_1466 & 3u];
            uint _1475 = uint(_1455 + 8) >> 2u;
            uint _1479 = _14(_30._m6[15u])._m0[_1475 >> 2u][_1475 & 3u];
            float _95 = intBitsToFloat(_1455);
            if (!_1428)
            {
                _95 = 0.0;
            }
            float _1488 = uintBitsToFloat(_1470) * uintBitsToFloat(_1470);
            float _96 = _1488;
            if (!_1428)
            {
                _96 = 0.0;
            }
            float _1502 = fma(uintBitsToFloat(_1479), uintBitsToFloat(_1479), fma(uintBitsToFloat(_1461), uintBitsToFloat(_1461), _1488));
            float _97 = _96;
            float _98 = _95;
            float _99 = uintBitsToFloat(_1383);
            float _100 = 0.0;
            if (_1428)
            {
                uint _1510 = uint(_1349 + 180) >> 2u;
                uint _1514 = _14(_30._m6[14u])._m0[_1510 >> 2u][_1510 & 3u];
                float _1519 = uintBitsToFloat(_1383) * 10.0;
                uint _1525 = uint(_1349 + 184) >> 2u;
                uint _1529 = _14(_30._m6[14u])._m0[_1525 >> 2u][_1525 & 3u];
                uint _1535 = uint(_1349 + 176) >> 2u;
                uint _1539 = _14(_30._m6[14u])._m0[_1535 >> 2u][_1535 & 3u];
                bool _1547 = (uintBitsToFloat(_1514) > 0.5) || isnan(uintBitsToFloat(_1514));
                float _1552 = (!_1547) ? (-uintBitsToFloat(_1529)) : uintBitsToFloat(_1529);
                float _101 = uintBitsToFloat(_1514);
                if (_1547)
                {
                    float _1558 = uintBitsToFloat(_1514) + (-0.5);
                    _101 = _1558;
                }
                bool _1569 = uint(int(_1374) & 4) != 0u;
                float _1573 = _101 * 2.0;
                float _1584 = spvNClamp(fma(_1552, -_1573, fma(_1451, _1552, 1.0)), 0.0, 1.0);
                float _1592 = (_1569 ? (-1000.0) : 1000.0) * uintBitsToFloat(_1539);
                float _1602 = (_1569 ? 0.0 : 1000.0) + (-_1592);
                float _1608 = (-_1584) + 1.0;
                float _1617 = _1519 * sqrt(_1584);
                _97 = _1617;
                _98 = fma(_1608, _1602, _1592);
                _99 = _1519;
                _100 = _1584;
            }
            float _1625 = fma(_487, _487, fma(_485, _485, _1431)) * _1502;
            float _102 = _100;
            if (!_1437)
            {
                _102 = 0.0;
            }
            float _103 = _1502;
            if (!_1437)
            {
                _103 = 0.0;
            }
            float _104 = _102;
            float _105 = _103;
            float _106 = _99;
            float _107 = 0.0;
            float _108 = uintBitsToFloat(_1358);
            float _109 = _1451;
            if (_1437)
            {
                uint _1641 = uint(_1349 + 208) >> 2u;
                uint _1645 = _14(_30._m6[14u])._m0[_1641 >> 2u][_1641 & 3u];
                uint _1649 = uint(int(_1641) + 1);
                uint _1653 = _14(_30._m6[14u])._m0[_1649 >> 2u][_1649 & 3u];
                float _1657 = float(bitfieldExtract(floatBitsToUint(_75.x), int(24u), int(8u)));
                float _1660 = uintBitsToFloat(_1358) * 10.0;
                float _1664 = float(bitfieldExtract(floatBitsToUint(_75.x), int(16u), int(8u)));
                float _1667 = _1657 * 0.0039215688593685626983642578125;
                float _1673 = (-uintBitsToFloat(_1645)) + 0.5;
                float _1686 = fma(_1667, _1673, uintBitsToFloat(_1645));
                uint _1692 = uint(_1349 + 204) >> 2u;
                uint _1696 = _14(_30._m6[14u])._m0[_1692 >> 2u][_1692 & 3u];
                bool _1702 = (_1686 > 0.5) || isnan(_1686);
                float _1707 = (!_1702) ? (-uintBitsToFloat(_1653)) : uintBitsToFloat(_1653);
                float _1709 = fma(-_1451, _1657, _1664) * 0.0039215688593685626983642578125;
                float _110 = _1686;
                if (_1702)
                {
                    float _1718 = _1686 + (-0.5);
                    _110 = _1718;
                }
                bool _1724 = uint(int(_1374) & 8) != 0u;
                float _1726 = _110 * 2.0;
                float _1738 = spvNClamp(fma(_1707, -_1726, fma(_1709, _1707, 1.0)), 0.0, 1.0);
                float _1743 = (_1724 ? (-1000.0) : 1000.0) * uintBitsToFloat(_1696);
                float _1753 = (_1724 ? 0.0 : 1000.0) + (-_1743);
                float _1759 = (-_1738) + 1.0;
                float _1764 = fma(_1759, _1753, _1743);
                float _1773 = (-_1764) + ((!_1724) ? 0.0 : 1000.0);
                float _1777 = _1660 * sqrt(_1738);
                _104 = _1777;
                _105 = fma(_1667, _1773, _1764);
                _106 = _1743;
                _107 = _1664;
                _108 = _1660;
                _109 = _1773;
            }
            bool _1797 = (_97 > 0.0) || isnan(_97);
            float _1800 = _486 * uintBitsToFloat(_1470);
            float _111 = _109;
            if (!_1797)
            {
                _111 = 0.0;
            }
            float _112 = _108;
            if (!_1797)
            {
                _112 = 0.0;
            }
            float _1822 = fma(_487, uintBitsToFloat(_1479), fma(_485, uintBitsToFloat(_1461), _1800)) * inversesqrt(_1625);
            float _113 = _107;
            if (!_1797)
            {
                _113 = 0.0;
            }
            float _114 = _111;
            float _115 = _112;
            float _116 = _113;
            float _117 = _97;
            float _118 = _106;
            if (_1797)
            {
                uint _1839 = uint(_1349 + 160) >> 2u;
                uint _1843 = _14(_30._m6[14u])._m0[_1839 >> 2u][_1839 & 3u];
                uint _1847 = uint(int(_1839) + 1);
                uint _1851 = _14(_30._m6[14u])._m0[_1847 >> 2u][_1847 & 3u];
                uint _1862 = uint(_1349 + 168) >> 2u;
                uint _1866 = _14(_30._m6[14u])._m0[_1862 >> 2u][_1862 & 3u];
                float _1873 = log2(abs(_1822)) * abs(_98);
                float _1876 = exp2(_1873);
                float _1883 = (-uintBitsToFloat(_1461)) + uintBitsToFloat(_1843);
                float _1890 = (-uintBitsToFloat(_1470)) + uintBitsToFloat(_1851);
                float _1897 = (-uintBitsToFloat(_1479)) + uintBitsToFloat(_1866);
                float _119 = _1876;
                if (!((_98 >= 0.0) || isnan(_98)))
                {
                    float _1906 = (-_1876) + 1.0;
                    _119 = _1906;
                }
                float _1911 = _97 * _119;
                float _1915 = _1883 * _1911;
                float _1919 = _1890 * _1911;
                float _1923 = _1897 * _1911;
                _114 = _1915;
                _115 = _1919;
                _116 = _1923;
                _117 = _1911;
                _118 = _1883;
            }
            float _120 = _115;
            float _121 = _114;
            float _122 = _116;
            float _123 = _117;
            float _124 = _98;
            float _125 = _118;
            if ((_104 > 0.0) || isnan(_104))
            {
                uint _1947 = uint(_1349 + 188) >> 2u;
                uint _1951 = _14(_30._m6[14u])._m0[_1947 >> 2u][_1947 & 3u];
                float _1960 = _114 + uintBitsToFloat(_1461);
                float _1964 = _115 + uintBitsToFloat(_1470);
                uint _1970 = uint(_1349 + 192) >> 2u;
                uint _1974 = _14(_30._m6[14u])._m0[_1970 >> 2u][_1970 & 3u];
                uint _1978 = uint(int(_1970) + 1);
                uint _1982 = _14(_30._m6[14u])._m0[_1978 >> 2u][_1978 & 3u];
                float _1989 = log2(abs(_1822)) * abs(_105);
                float _1993 = _116 + uintBitsToFloat(_1479);
                float _1996 = exp2(_1989);
                float _2003 = (-_1960) + uintBitsToFloat(_1951);
                float _2010 = (-_1964) + uintBitsToFloat(_1974);
                float _2017 = (-_1993) + uintBitsToFloat(_1982);
                float _126 = _1996;
                if (!((_105 >= 0.0) || isnan(_105)))
                {
                    float _2026 = (-_1996) + 1.0;
                    _126 = _2026;
                }
                float _2031 = _104 * _126;
                _120 = fma(_2010, _2031, _115);
                _121 = fma(_2003, _2031, _114);
                _122 = fma(_2017, _2031, _116);
                _123 = _1989;
                _124 = _2031;
                _125 = uintBitsToFloat(_1974);
            }
            float _2056 = _486 + _120;
            float _2059 = spvNClamp(_2056, 0.0, 1.0);
            float _2063 = _485 + _121;
            float _2066 = spvNClamp(_2063, 0.0, 1.0);
            float _2070 = _487 + _122;
            float _2073 = spvNClamp(_2070, 0.0, 1.0);
            float _2078 = _2059 * 0.586610972881317138671875;
            float _2084 = fma(_2066, 0.298911988735198974609375, _2078);
            float _2090 = fma(_2073, 0.114477999508380889892578125, _2084);
            bool _2098 = (_2090 > 0.00999999977648258209228515625) || isnan(_2090);
            float _127 = _123;
            if (!_2098)
            {
                _127 = 0.023411743342876434326171875;
            }
            float _128 = _124;
            if (!_2098)
            {
                _128 = 0.023411743342876434326171875;
            }
            float _129 = _487;
            if (!_2098)
            {
                _129 = 0.023411743342876434326171875;
            }
            _90 = _128;
            _91 = _129;
            _92 = _127;
            if (_2098)
            {
                bool _2120 = (_2090 >= 0.013411744497716426849365234375) || isnan(_2090);
                bool _2124 = _2090 > 0.87099683284759521484375;
                float _130 = _2084;
                if (!_2120)
                {
                    float _2129 = 1.0 / _2090;
                    _130 = _2129;
                }
                float _131 = _128;
                if (_2120)
                {
                    _131 = _2059;
                }
                float _132 = _127;
                if (_2120)
                {
                    _132 = _2066;
                }
                float _133 = _129;
                if (_2120)
                {
                    _133 = _2073;
                }
                float _134 = _125;
                if (_2124)
                {
                    float _2144 = 1.0 / _2090;
                    _134 = _2144;
                }
                float _135 = _130;
                if (!_2120)
                {
                    float _2152 = _130 * 0.023411743342876434326171875;
                    _135 = _2152;
                }
                float _136 = _131;
                if (!_2120)
                {
                    float _2160 = _2059 * _135;
                    _136 = _2160;
                }
                float _137 = _132;
                if (!_2120)
                {
                    float _2168 = _2066 * _135;
                    _137 = _2168;
                }
                float _138 = _133;
                if (!_2120)
                {
                    float _2176 = _2073 * _135;
                    _138 = _2176;
                }
                float _139 = _2059;
                if (_2124)
                {
                    float _2184 = _134 * 0.86099684238433837890625;
                    _139 = _2184;
                }
                float _140 = _137;
                if (_2124)
                {
                    float _2191 = _139 * _137;
                    _140 = _2191;
                }
                float _141 = _136;
                if (_2124)
                {
                    float _2198 = _139 * _136;
                    _141 = _2198;
                }
                float _142 = _138;
                if (_2124)
                {
                    float _2205 = _139 * _138;
                    _142 = _2205;
                }
                _90 = _141;
                _91 = _142;
                _92 = _140;
            }
        }
    }
    uint _2214 = _231 >> 20u;
    uint _2215 = uint(int(_231) & 1048575);
    vec3 _2236 = textureGrad(nonuniformEXT(sampler2D(_45[(_2215 <= 1048575u) ? _2215 : 1048575u], _50[(_2214 <= 4095u) ? _2214 : 4095u])), vec2(_349, _370), vec2(_352, _373), vec2(_355, _376)).yzw;
    float _2246 = _955 * _1146;
    _17 _2250 = _20(_30._m6[8u])._m0[9u];
    float _2255 = fma(_947, uintBitsToFloat(_1052._m0[0].z), fma(_939, uintBitsToFloat(_1023._m0[0].x), _1001)) + uintBitsToFloat(_2250._m0[0].w);
    float _2262 = fma(_519.y, 2.007874011993408203125, -1.007874011993408203125);
    float _2265 = fma(_519.x, 2.007874011993408203125, -1.007874011993408203125);
    float _2269 = _895 * _1150;
    float _2281 = _2262 * _2262;
    float _2285 = _1164 * _2262;
    float _2297 = _864 * _1062;
    _17 _2306 = _20(_30._m6[8u])._m0[9u];
    float _2311 = fma(_947, uintBitsToFloat(_1154._m0[2].z), fma(_939, uintBitsToFloat(_1126._m0[2].x), _1085)) + uintBitsToFloat(_2306._m0[2].w);
    float _2315 = _2285 * fma(_955, _1062, -_2269);
    float _2329 = (-fma(_2265, _2265, _2281)) + 1.0;
    float _2336 = _2285 * fma(_864, _1150, -_2246);
    float _2345 = _2285 * fma(_895, _1146, -_2297);
    _17 _2349 = _20(_30._m6[8u])._m0[9u];
    float _2354 = fma(_947, uintBitsToFloat(_1307._m0[3].z), _1290) + uintBitsToFloat(_2349._m0[3].w);
    float _2362 = sqrt(spvNClamp(_2329, 0.0, 1.0));
    float _2375 = (!(uint(floatBitsToInt(uintBitsToFloat(gl_FrontFacing ? 4294967295u : 0u)) & 1) != 0u)) ? (-1.0) : 1.0;
    float _2393 = fma(_864, _2362, fma(_1146, _2265, _2315)) * _2375;
    float _2397 = fma(_895, _2362, fma(_1062, _2265, _2336)) * _2375;
    float _2401 = fma(_955, _2362, fma(_1150, _2265, _2345)) * _2375;
    float _2405 = _2393 * _2393;
    _17 _2419 = _20(_30._m6[8u])._m0[9u];
    float _2424 = fma(_947, uintBitsToFloat(_1098._m0[1].z), fma(_939, uintBitsToFloat(_1033._m0[1].x), _973)) + uintBitsToFloat(_2419._m0[1].w);
    float _2427 = inversesqrt(fma(_2401, _2401, fma(_2397, _2397, _2405)));
    float _2430 = 1.0 / _2424;
    _17 _2434 = _20(_30._m6[8u])._m0[10u];
    float _2439 = fma(_947, uintBitsToFloat(_1192._m0[0].z), fma(_939, uintBitsToFloat(_1136._m0[0].x), _1094)) + uintBitsToFloat(_2434._m0[0].w);
    float _2443 = _2393 * _2427;
    float _2447 = _2397 * _2427;
    float _2451 = _2401 * _2427;
    float _2454 = 1.0 / _2439;
    _17 _2457 = _20(_30._m6[8u])._m0[3u];
    float _2462 = _2443 * uintBitsToFloat(_2457._m0[0].y);
    _17 _2466 = _20(_30._m6[8u])._m0[2u];
    float _2471 = _2443 * uintBitsToFloat(_2466._m0[3].y);
    _17 _2474 = _20(_30._m6[8u])._m0[3u];
    float _2479 = _2443 * uintBitsToFloat(_2474._m0[1].y);
    _17 _2483 = _20(_30._m6[8u])._m0[8u];
    float _2488 = fma(_947, uintBitsToFloat(_1108._m0[3].z), fma(_939, uintBitsToFloat(_1070._m0[3].x), _1019)) + uintBitsToFloat(_2483._m0[3].w);
    _17 _2491 = _20(_30._m6[8u])._m0[3u];
    _17 _2501 = _20(_30._m6[8u])._m0[2u];
    _17 _2510 = _20(_30._m6[8u])._m0[3u];
    float _2520 = _2488 * _2430;
    _17 _2523 = _20(_30._m6[8u])._m0[3u];
    float _2529 = fma(_2451, uintBitsToFloat(_2523._m0[0].z), fma(_2447, uintBitsToFloat(_2491._m0[0].x), _2462));
    _17 _2533 = _20(_30._m6[8u])._m0[2u];
    float _2539 = fma(_2451, uintBitsToFloat(_2533._m0[3].z), fma(_2447, uintBitsToFloat(_2501._m0[3].x), _2471));
    _17 _2542 = _20(_30._m6[8u])._m0[3u];
    float _2548 = fma(_2451, uintBitsToFloat(_2542._m0[1].z), fma(_2447, uintBitsToFloat(_2510._m0[1].x), _2479));
    float _2552 = _2255 * _2430;
    float _2566 = _2311 * _2454;
    float _2570 = _2354 * _2454;
    float _2580 = 1.0 / spvNMax(abs(_2548), spvNMax(abs(_2539), abs(_2529)));
    uint _2585 = _234 >> 20u;
    uint _2586 = uint(int(_234) & 1048575);
    float _2600 = isnan(_2520) ? 0.0 : _2520;
    float _2602 = isnan(_2552) ? 0.0 : _2552;
    vec2 _2603 = vec2(_2600, _2602);
    vec2 _2604 = dFdxCoarse(_2603);
    vec2 _2605 = dFdyCoarse(_2603);
    uint _2612 = _237 >> 20u;
    uint _2613 = uint(int(_237) & 1048575);
    float _2627 = isnan(_2566) ? 0.0 : _2566;
    float _2629 = isnan(_2570) ? 0.0 : _2570;
    vec2 _2630 = vec2(_2627, _2629);
    vec2 _2631 = dFdxCoarse(_2630);
    vec2 _2632 = dFdyCoarse(_2630);
    float _2639 = _2539 * _2580;
    float _2643 = _2529 * _2580;
    float _2650 = _2548 * (-_2580);
    uint _2654 = _244 >> 20u;
    uint _2655 = uint(int(_244) & 1048575);
    vec4 _2675 = textureGrad(nonuniformEXT(sampler2D(_45[(_2655 <= 1048575u) ? _2655 : 1048575u], _50[(_2654 <= 4095u) ? _2654 : 4095u])), vec2(_349, _370), vec2(_358, _379), vec2(_361, _382));
    float _2678 = _2675.z;
    float _2679 = _2675.w;
    uint _2682 = _240 >> 20u;
    _17 _2685 = _20(_30._m6[11u])._m0[24u];
    uint _2688 = uint(int(_240) & 1048575);
    vec4 _2711 = textureLod(nonuniformEXT(samplerCube(_60[(_2688 <= 1048575u) ? _2688 : 1048575u], _50[(_2682 <= 4095u) ? _2682 : 4095u])), vec3(isnan(_2639) ? 0.0 : _2639, isnan(_2643) ? 0.0 : _2643, isnan(_2650) ? 0.0 : _2650), uintBitsToFloat(_2685._m0[1].x));
    bool _2720 = (_417 != 0.0) || isnan(_417);
    bool _2760 = ((_418 > (-_947)) && (!_2720)) || ((_417 < (-_947)) && _2720);
    float _2762 = (!_2760) ? 0.0 : 1.0;
    _17 _2768 = _20(_30._m6[10u])._m0[12u];
    float _2773 = _2236.z * uintBitsToFloat(_2768._m0[2].z);
    float _2778 = _2236.y * 6.283185482025146484375;
    _17 _2782 = _20(_30._m6[11u])._m0[13u];
    float _2800 = (-_2762) + 1.0;
    float _2805 = _2778 * 0.15915493667125701904296875;
    _17 _2809 = _20(_30._m6[11u])._m0[13u];
    float _2814 = spvNMax(spvNMax(0.0, _2773), spvNMax(spvNMax(0.0, _2236.x), uintBitsToFloat(_2782._m0[3].y))) + uintBitsToFloat(_2809._m0[3].w);
    float _2817 = spvNClamp(_2814, 0.0, 1.0);
    float _2821 = _2817 * _2800;
    float _2834 = _2805 * 6.283185482025146484375;
    float _2840 = 0.0 + _2821;
    float _2846 = spvNClamp(fma(_2821, 1.8181817531585693359375, -0.8181817531585693359375), 0.0, 1.0) * 0.5;
    float _2851 = fma(_2846, fma(_895, _2375, -_2447), _2447);
    float _2854 = _2805 * 6.283185482025146484375;
    float _2862 = fma(_2846, fma(_955, _2375, -_2451), _2451);
    float _2867 = fma(_2846, fma(_864, _2375, -_2443), _2443);
    _17 _2870 = _20(_30._m6[8u])._m0[0u];
    float _2878 = _2851 * (-uintBitsToFloat(_2870._m0[1].y));
    _17 _2882 = _20(_30._m6[11u])._m0[13u];
    float _2887 = _2773 * uintBitsToFloat(_2882._m0[3].z);
    _17 _2890 = _20(_30._m6[8u])._m0[0u];
    float _2898 = _2862 * (-uintBitsToFloat(_2890._m0[0].y));
    _17 _2901 = _20(_30._m6[8u])._m0[0u];
    float _2909 = _2867 * (-uintBitsToFloat(_2901._m0[2].y));
    _17 _2912 = _20(_30._m6[8u])._m0[0u];
    float _2924 = fma(_2867, -uintBitsToFloat(_2912._m0[0].y), -_2878);
    float _2928 = _2887 * cos(_2834);
    _17 _2931 = _20(_30._m6[8u])._m0[0u];
    float _2943 = fma(_2851, -uintBitsToFloat(_2931._m0[2].y), -_2898);
    _17 _2946 = _20(_30._m6[8u])._m0[0u];
    float _2958 = fma(_2862, -uintBitsToFloat(_2946._m0[1].y), -_2909);
    float _2962 = _2851 * _2924;
    float _2966 = _2862 * _2943;
    float _2983 = _2887 * sin(_2854);
    float _2995 = _2867 * _2958;
    float _3005 = fma(fma(_2862, _2958, -_2962), _2983, fma(_2943, _2928, _2867));
    float _3023 = fma(fma(_2867, _2924, -_2966), _2983, fma(_2958, _2928, _2851));
    float _3027 = _3005 * _3005;
    float _3035 = fma(fma(_2851, _2943, -_2995), _2983, fma(_2924, _2928, _2862));
    float _3048 = inversesqrt(fma(_3035, _3035, fma(_3023, _3023, _3027)));
    float _3052 = _3005 * _3048;
    float _3056 = _3023 * _3048;
    float _3060 = _3035 * _3048;
    float _3064 = _1258 * _3052;
    float _3074 = fma(_1168, _3060, fma(_1294, _3056, _3064));
    float _3078 = _3074 + _3074;
    float _3086 = fma(_3052, -_3078, _1258);
    float _3094 = fma(_3056, -_3078, _1294);
    float _3102 = fma(_3060, -_3078, _1168);
    _17 _3105 = _20(_30._m6[8u])._m0[2u];
    float _3110 = _3086 * uintBitsToFloat(_3105._m0[3].y);
    _17 _3113 = _20(_30._m6[8u])._m0[3u];
    float _3118 = _3086 * uintBitsToFloat(_3113._m0[0].y);
    _17 _3121 = _20(_30._m6[8u])._m0[3u];
    float _3126 = _3086 * uintBitsToFloat(_3121._m0[1].y);
    _17 _3129 = _20(_30._m6[8u])._m0[2u];
    _17 _3138 = _20(_30._m6[8u])._m0[3u];
    _17 _3147 = _20(_30._m6[8u])._m0[3u];
    _17 _3156 = _20(_30._m6[8u])._m0[2u];
    float _3162 = fma(_3102, uintBitsToFloat(_3156._m0[3].z), fma(_3094, uintBitsToFloat(_3129._m0[3].x), _3110));
    _17 _3165 = _20(_30._m6[8u])._m0[3u];
    float _3171 = fma(_3102, uintBitsToFloat(_3165._m0[0].z), fma(_3094, uintBitsToFloat(_3138._m0[0].x), _3118));
    _17 _3174 = _20(_30._m6[8u])._m0[3u];
    float _3180 = fma(_3102, uintBitsToFloat(_3174._m0[1].z), fma(_3094, uintBitsToFloat(_3147._m0[1].x), _3126));
    float _3200 = 1.0 / spvNMax(abs(_3180), spvNMax(abs(_3162), abs(_3171)));
    float _3214 = (-_80.x) + fma(_80.x, 0.300000011920928955078125, 0.100000001490116119384765625);
    float _3219 = fma(spvNClamp(_2840, 0.0, 1.0), _3214, _80.x);
    _17 _3222 = _20(_30._m6[11u])._m0[24u];
    float _3227 = _3219 * uintBitsToFloat(_3222._m0[1].x);
    float _3231 = _3162 * _3200;
    float _3235 = _3171 * _3200;
    float _3242 = _3180 * (-_3200);
    uint _3246 = _240 >> 20u;
    uint _3247 = uint(int(_240) & 1048575);
    vec4 _3269 = textureLod(nonuniformEXT(samplerCube(_60[(_3247 <= 1048575u) ? _3247 : 1048575u], _50[(_3246 <= 4095u) ? _3246 : 4095u])), vec3(isnan(_3231) ? 0.0 : _3231, isnan(_3235) ? 0.0 : _3235, isnan(_3242) ? 0.0 : _3242), _3227);
    _17 _3275 = _20(_30._m6[11u])._m0[1u];
    float _3280 = _1294 * uintBitsToFloat(_3275._m0[0].x);
    float _3283 = 0.0 + _90;
    float _3291 = _91 * 0.800000011920928955078125;
    _17 _3297 = _20(_30._m6[8u])._m0[3u];
    float _3302 = _1258 * uintBitsToFloat(_3297._m0[0].y);
    _17 _3311 = _20(_30._m6[11u])._m0[1u];
    float _3322 = _92 * 1.2000000476837158203125;
    _17 _3347 = _20(_30._m6[11u])._m0[1u];
    float _3366 = fma(fma(spvNClamp(_3283, 0.0, 1.0), 0.37999999523162841796875, -_90), 0.77499997615814208984375, _90);
    _17 _3370 = _20(_30._m6[10u])._m0[5u];
    float _3374 = 1.0 / uintBitsToFloat(_3370._m0[1].y);
    float _3378 = fma(fma(spvNClamp(_3291, 0.0, 1.0), 0.37999999523162841796875, -_91), 0.77499997615814208984375, _91);
    float _3387 = fma(fma(spvNClamp(_3322, 0.0, 1.0), 0.37999999523162841796875, -_92), 0.77499997615814208984375, _92);
    float _3392 = _3366 * 0.586600005626678466796875;
    _17 _3395 = _20(_30._m6[8u])._m0[2u];
    float _3400 = _1258 * uintBitsToFloat(_3395._m0[3].y);
    float _3408 = _3387 + 0.014999999664723873138427734375;
    float _3417 = _3366 + 0.014999999664723873138427734375;
    _17 _3420 = _20(_30._m6[8u])._m0[2u];
    float _3442 = fma(_3378, 0.1143999993801116943359375, fma(_3387, 0.29890000820159912109375, _3392));
    _17 _3449 = _20(_30._m6[8u])._m0[3u];
    float _3458 = _3378 + 0.014999999664723873138427734375;
    float _3465 = (-_3387) + spvNMin(_3408, _92);
    float _3472 = (-_3366) + spvNMin(_3417, _90);
    float _3477 = _3442 * 77.0238037109375;
    float _3496 = (-spvNClamp(_3477, 0.0, 1.0)) + 1.0;
    float _3503 = (-_3378) + spvNMin(_3458, _91);
    float _3507 = log2(abs(spvNMin(spvNMax(fma(-_1168, uintBitsToFloat(_3347._m0[0].z), fma(-_1258, uintBitsToFloat(_3311._m0[0].y), -_3280)), 0.001000000047497451305389404296875), 1.0))) * _3374;
    _17 _3510 = _20(_30._m6[10u])._m0[5u];
    float _3515 = uintBitsToFloat(_3510._m0[1].y) + (-1.0);
    float _3520 = fma(_3496, _3465, _3387);
    _17 _3523 = _20(_30._m6[10u])._m0[5u];
    float _3527 = uintBitsToFloat(_3523._m0[1].y) + 1.0;
    float _3531 = _3515 * _3515;
    float _3539 = fma(_3496, _3503, _3378);
    _17 _3549 = _20(_30._m6[8u])._m0[2u];
    float _3555 = fma(_1168, uintBitsToFloat(_3549._m0[3].z), fma(_1294, uintBitsToFloat(_3420._m0[3].x), _3400));
    float _3560 = fma(_3496, _3472, _3366);
    float _3571 = _3527 * fma(_3531, -0.4000000059604644775390625, 0.4000000059604644775390625);
    _17 _3574 = _20(_30._m6[8u])._m0[3u];
    float _3580 = fma(_1168, uintBitsToFloat(_3574._m0[0].z), fma(_1294, uintBitsToFloat(_3449._m0[0].x), _3302));
    float _3590 = spvNClamp(fma(_3442, 7.77405452728271484375, -6.77405452728271484375), 0.0, 1.0);
    float _3595 = _3520 + (-0.100000001490116119384765625);
    _17 _3598 = _20(_30._m6[10u])._m0[5u];
    float _3607 = _3560 + (-0.100000001490116119384765625);
    _17 _3614 = _20(_30._m6[11u])._m0[5u];
    float _3622 = (-_3555) + (-uintBitsToFloat(_3614._m0[3].x));
    float _3626 = _3555 * _2539;
    _17 _3638 = _20(_30._m6[11u])._m0[5u];
    float _3646 = (-_3580) + (-uintBitsToFloat(_3638._m0[3].y));
    float _3669 = _3646 * _3646;
    float _3680 = (-_3520) + spvNMax(_3595, _92);
    bool _3683 = _1281 > 0.0;
    float _3694 = (-_3560) + spvNMax(_3607, _90);
    _17 _3701 = _20(_30._m6[11u])._m0[5u];
    float _3709 = (-_1333) + (-uintBitsToFloat(_3701._m0[3].z));
    float _3727 = _3539 + (-0.100000001490116119384765625);
    float _3738 = spvNClamp(fma(-_1333, _2548, fma(-_3580, _2529, -_3626)), 0.0, 1.0);
    float _3744 = spvNClamp(fma(spvNMax(_2762, _2817), 1.8181817531585693359375, -0.8181817531585693359375), 0.0, 1.0);
    float _3751 = fma(_3590, _3680, _3520) + (-_92);
    float _3758 = fma(_3590, _3694, _3560) + (-_90);
    float _3765 = inversesqrt(fma(_3709, _3709, fma(_3622, _3622, _3669)));
    float _3775 = _81.x * gl_FragCoord.w;
    float _3782 = (-_3539) + spvNMax(_3727, _91);
    float _3790 = fma(_3531, uintBitsToFloat(_3598._m0[1].y), _3571) * 6.283185482025146484375;
    float _3793 = 1.0 / _3790;
    float _3797 = _3646 * _3765;
    float _3801 = _3622 * _3765;
    float _3805 = _3709 * _3765;
    _17 _3808 = _20(_30._m6[11u])._m0[5u];
    float _3816 = _3797 * (-uintBitsToFloat(_3808._m0[3].y));
    _17 _3819 = _20(_30._m6[11u])._m0[5u];
    _17 _3831 = _20(_30._m6[11u])._m0[5u];
    float _3843 = spvNClamp(fma(_3805, -uintBitsToFloat(_3831._m0[3].z), fma(_3801, -uintBitsToFloat(_3819._m0[3].x), _3816)), 0.0, 1.0);
    float _3847 = _3527 * _3793;
    float _3858 = _81.x;
    float _3865 = _1245 + (-_943);
    float _3869 = fma(_3531, exp2(_3507), fma(_3531, -0.20000000298023223876953125, 0.20000000298023223876953125)) * _3847;
    _17 _3873 = _20(_30._m6[11u])._m0[15u];
    _17 _3881 = _20(_30._m6[11u])._m0[15u];
    float _3886 = uintBitsToFloat(_3881._m0[0].w) + (-uintBitsToFloat(_3873._m0[0].z));
    float _3889 = fma(_2529, 0.5, 0.5);
    float _3892 = 0.0 + _2529;
    float _3895 = spvNClamp(_3892, 0.0, 1.0);
    float _3899 = _3843 * fma(_3843, -5.554729938507080078125, -6.9831600189208984375);
    float _3906 = _1066 + (-_1172);
    _17 _3909 = _20(_30._m6[11u])._m0[5u];
    float _3917 = _2529 * (-uintBitsToFloat(_3909._m0[3].y));
    float _3921 = _3895 * _3895;
    float _3924 = 1.0 / _3886;
    float _3936 = _1010 + (-_982);
    _17 _3939 = _20(_30._m6[11u])._m0[5u];
    float _3951 = _3921 * 0.20000000298023223876953125;
    _17 _3964 = _20(_30._m6[11u])._m0[5u];
    float _3973 = fma(_2548, -uintBitsToFloat(_3964._m0[3].z), fma(_2539, -uintBitsToFloat(_3939._m0[3].x), _3917));
    float _3978 = fma(_1066, _3951, fma(_3889, _3906, _1172));
    float _3983 = fma(_1245, _3951, fma(_3889, _3865, _943));
    _17 _3987 = _20(_30._m6[10u])._m0[5u];
    float _3992 = _3973 + uintBitsToFloat(_3987._m0[2].w);
    float _3995 = spvNClamp(_3992, 0.0, 1.0);
    float _4000 = fma(_1010, _3951, fma(_3889, _3936, _982));
    _17 _4006 = _20(_30._m6[11u])._m0[15u];
    float _4014 = (-_947) + (-uintBitsToFloat(_4006._m0[0].z));
    _17 _4017 = _20(_30._m6[10u])._m0[5u];
    float _4021 = uintBitsToFloat(_4017._m0[2].w) + 1.0;
    float _4027 = (-_3995) + 1.0;
    float _4034 = _4014 * _3924;
    float _4041 = _2529 * _3797;
    _17 _4044 = _20(_30._m6[10u])._m0[5u];
    float _4053 = fma(_3219, 0.5, 0.5);
    float _4062 = _3995 * fma(_4027, uintBitsToFloat(_4044._m0[3].x), _3995);
    float _4065 = 1.0 / _4021;
    float _4069 = _3219 * _3219;
    float _4077 = spvNClamp(fma(_2548, _3805, fma(_2539, _3801, _4041)), 0.0, 1.0);
    float _4080 = _4053 * 0.5;
    float _4084 = _4080 * _4053;
    float _4091 = _4069 * _4069;
    float _4097 = (-_3219) + 1.0;
    float _4103 = (-_4084) + 1.0;
    float _4122 = _4097 * _4097;
    float _4135 = _4122 * _4122;
    float _4139 = spvNMin(_4062, 1.0) * _4065;
    float _4142 = 0.0 + _3973;
    float _4145 = spvNClamp(_4142, 0.0, 1.0);
    float _4155 = 1.0 / fma(_3738, _4103, _4084);
    float _4176 = 1.0 / fma(_4145, _4103, _4084);
    float _4211 = _4135 * fma(_4135, 1.894999980926513671875, -0.16879999637603759765625);
    float _4214 = 1.0 / spvNMax(fma(_4077, fma(_4077, _4091, -_4077), 1.0), 9.9999999747524270787835121154785e-07);
    float _4230 = _4145 + _92;
    float _4237 = _4145 + _90;
    float _4252 = _4145 + _91;
    float _4264 = _4176 * 0.25;
    float _4268 = _4264 * _4155;
    float _4275 = fma(_3590, _3782, _3539) + (-_91);
    float _4279 = _4139 * spvNClamp(_4230, 0.0, 1.0);
    float _4283 = _4139 * spvNClamp(_4237, 0.0, 1.0);
    float _4286 = 0.0 + spvNMin(_4211, fma(_3738, fma(_3738, fma(_3738, -5.068999767303466796875, 8.40400028228759765625), -4.853000164031982421875), 0.990299999713897705078125));
    float _4289 = spvNClamp(_4286, 0.0, 1.0);
    float _4294 = fma(_3744, _4275, _91);
    float _4297 = spvNMax(0.0, _4268);
    float _4301 = _4069 * _4214;
    float _4306 = fma(_3744, _3751, _92);
    float _4311 = fma(_3744, _3758, _90);
    float _4318 = (-_4289) + spvNClamp(fma(_3738, fma(_3738, 0.19390000402927398681640625, fma(_4135, 1.4040000438690185546875, -0.522800028324127197265625)), fma(_4135, fma(_4135, fma(_4135, 2.6610000133514404296875, -3.6029999256134033203125), 1.69900000095367431640625), 0.604499995708465576171875)), 0.0, 1.0);
    float _4322 = _4301 * _4301;
    _17 _4327 = _20(_30._m6[13u])._m0[8u];
    _17 _4333 = _20(_30._m6[13u])._m0[8u];
    float _4337 = (!(uint(floatBitsToInt(_75.x) & 16384) != 0u)) ? uintBitsToFloat(_4327._m0[1].z) : uintBitsToFloat(_4333._m0[1].w);
    float _4340 = _4139 * spvNClamp(_4252, 0.0, 1.0);
    float _4349 = _4322 * 0.3183098733425140380859375;
    float _4353 = _4337 * _3869;
    float _4359 = (-_4337) + 1.0;
    float _4362 = spvNClamp(_4359, 0.0, 1.0);
    float _4366 = _4349 * _4297;
    float _143 = _4349;
    if (!_3683)
    {
        _17 _4372 = _20(_30._m6[11u])._m0[1u];
        _143 = uintBitsToFloat(_4372._m0[1].x);
    }
    float _144 = _4297;
    if (!_3683)
    {
        _17 _4382 = _20(_30._m6[11u])._m0[1u];
        _144 = uintBitsToFloat(_4382._m0[1].y);
    }
    float _145 = _4337;
    if (!_3683)
    {
        _17 _4392 = _20(_30._m6[11u])._m0[1u];
        _145 = uintBitsToFloat(_4392._m0[1].z);
    }
    float _146 = _144;
    float _147 = _143;
    float _148 = _145;
    if (_3683)
    {
        int _4400 = _1280 << 5;
        _17 _4402 = _20(_30._m6[11u])._m0[5u];
        float _4409 = 1.0 / (-uintBitsToFloat(_4402._m0[3].y));
        uint _4415 = uint(_4400 + 736) >> 2u;
        uint _4419 = _14(_30._m6[11u])._m0[_4415 >> 2u][_4415 & 3u];
        uint _4425 = uint(_4400 + 720) >> 2u;
        uint _4429 = _14(_30._m6[11u])._m0[_4425 >> 2u][_4425 & 3u];
        uint _4433 = uint(int(_4425) + 1);
        uint _4437 = _14(_30._m6[11u])._m0[_4433 >> 2u][_4433 & 3u];
        float _4441 = _1281 * _4409;
        uint _4447 = uint(_4400 + 728) >> 2u;
        uint _4451 = _14(_30._m6[11u])._m0[_4447 >> 2u][_4447 & 3u];
        float _4455 = _4441 * uintBitsToFloat(_4419);
        float _4462 = _4455 * (-uintBitsToFloat(_4429));
        float _4469 = _4455 * (-uintBitsToFloat(_4437));
        float _4479 = _4455 * (-uintBitsToFloat(_4451));
        _17 _4488 = _20(_30._m6[11u])._m0[1u];
        float _4493 = exp2(_4462) * uintBitsToFloat(_4488._m0[1].x);
        _17 _4496 = _20(_30._m6[11u])._m0[1u];
        float _4501 = exp2(_4469) * uintBitsToFloat(_4496._m0[1].y);
        _17 _4504 = _20(_30._m6[11u])._m0[1u];
        float _4509 = exp2(_4479) * uintBitsToFloat(_4504._m0[1].z);
        _146 = _4501;
        _147 = _4493;
        _148 = _4509;
    }
    float _4516 = _4145 * _4366;
    float _4520 = _4362 * _146;
    float _4524 = _4311 * _4283;
    float _4528 = _4362 * _147;
    float _4532 = _4306 * _4279;
    float _4536 = _4294 * _4340;
    float _4540 = _4524 * _4520;
    float _4544 = _4532 * _4528;
    float _4548 = _4362 * _148;
    _17 _4558 = _20(_30._m6[11u])._m0[18u];
    _17 _4566 = _20(_30._m6[11u])._m0[18u];
    float _4571 = (-uintBitsToFloat(_4558._m0[2].y)) + uintBitsToFloat(_4566._m0[1].y);
    float _4577 = (-_2675.x) + 1.0;
    float _4583 = (-_2675.y) + 1.0;
    float _4587 = fma(exp2(_3899), 0.959999978542327880859375, 0.039999999105930328369140625) * _4516;
    _17 _4591 = _20(_30._m6[11u])._m0[18u];
    _17 _4599 = _20(_30._m6[11u])._m0[18u];
    float _4604 = (-uintBitsToFloat(_4591._m0[2].x)) + uintBitsToFloat(_4599._m0[1].x);
    _17 _4611 = _20(_30._m6[11u])._m0[15u];
    float _4619 = (-_947) + (-uintBitsToFloat(_4611._m0[1].x));
    _17 _4622 = _20(_30._m6[11u])._m0[18u];
    float _4640 = (-_2679) + 1.0;
    _17 _4648 = _20(_30._m6[11u])._m0[18u];
    _17 _4656 = _20(_30._m6[11u])._m0[18u];
    float _4661 = (-uintBitsToFloat(_4648._m0[2].z)) + uintBitsToFloat(_4656._m0[1].z);
    _17 _4665 = _20(_30._m6[11u])._m0[15u];
    float _4670 = _4619 * uintBitsToFloat(_4665._m0[1].y);
    float _4679 = (-texture(nonuniformEXT(sampler2D(_45[(_2613 <= 1048575u) ? _2613 : 1048575u], _50[(_2612 <= 4095u) ? _2612 : 4095u])), vec2(_2627, _2629)).x) + 1.0;
    float _4690 = (-spvNMax(_4577, _4583)) + 1.0;
    _17 _4693 = _20(_30._m6[11u])._m0[18u];
    _17 _4702 = _20(_30._m6[11u])._m0[18u];
    _17 _4712 = _20(_30._m6[8u])._m0[10u];
    float _4717 = spvNClamp(_4670, 0.0, 1.0) * uintBitsToFloat(_4712._m0[1].x);
    float _4723 = (-texture(nonuniformEXT(sampler2D(_45[(_2586 <= 1048575u) ? _2586 : 1048575u], _50[(_2585 <= 4095u) ? _2585 : 4095u])), vec2(_2600, _2602)).x) + 1.0;
    _17 _4727 = _20(_30._m6[8u])._m0[10u];
    float _4732 = _4679 * uintBitsToFloat(_4727._m0[1].y);
    _17 _4736 = _20(_30._m6[8u])._m0[16u];
    float _4741 = log2(abs(_3269.w)) * uintBitsToFloat(_4736._m0[0].y);
    float _4749 = fma(fma(spvNClamp(_4034, 0.0, 1.0), _4640, _2679), 0.75, 0.25);
    float _4767 = _3858 * _4749;
    float _4771 = _2678 * _4749;
    float _4777 = (-spvNClamp(fma(_4717, _4723, _4732), 0.0, 1.0)) + 1.0;
    _17 _4783 = _20(_30._m6[8u])._m0[16u];
    float _4788 = log2(abs(_2711.w)) * uintBitsToFloat(_4783._m0[0].y);
    float _4792 = fma(_2678, 0.800000011920928955078125, 0.20000000298023223876953125) * _4767;
    _17 _4795 = _20(_30._m6[12u])._m0[0u];
    float _4808 = _3858 * _4771;
    float _4812 = _92 * _147;
    _17 _4816 = _20(_30._m6[11u])._m0[17u];
    float _4821 = _4792 * uintBitsToFloat(_4816._m0[0].x);
    _17 _4824 = _20(_30._m6[12u])._m0[0u];
    float _4829 = spvNClamp(fma(spvNMin(spvNMin(_4690, 1.0), 1.0), _4777, uintBitsToFloat(_4795._m0[0].z)), 0.0, 1.0) * uintBitsToFloat(_4824._m0[0].y);
    float _4836 = _90 * _146;
    float _4844 = _4829 * 0.3183098733425140380859375;
    float _4858 = _4829 * _4587;
    float _4862 = _4544 * _4844;
    _17 _4866 = _20(_30._m6[8u])._m0[16u];
    float _4871 = exp2(_4741) * uintBitsToFloat(_4866._m0[0].x);
    float _4875 = _4540 * _4844;
    float _4879 = _147 * _4858;
    float _4883 = fma(_4318, 0.039999999105930328369140625, _4289) * _4871;
    float _4887 = _91 * _148;
    _17 _4890 = _20(_30._m6[11u])._m0[17u];
    float _4897 = (-uintBitsToFloat(_4890._m0[0].x)) + 1.0;
    float _4901 = _146 * _4858;
    _17 _4904 = _20(_30._m6[8u])._m0[16u];
    float _4909 = exp2(_4788) * uintBitsToFloat(_4904._m0[0].x);
    float _4913 = _148 * _4858;
    float _4917 = _4808 * _4883;
    _17 _4920 = _20(_30._m6[12u])._m0[0u];
    float _4925 = _4897 * uintBitsToFloat(_4920._m0[2].x);
    float _4929 = _2711.x * _4909;
    float _4933 = _2711.y * _4909;
    float _4937 = _2711.z * _4909;
    float _4941 = _3269.x * _4917;
    float _4945 = _3269.y * _4917;
    float _4949 = _3269.z * _4883;
    float _4953 = _4808 * _4925;
    float _4957 = _4306 * _4929;
    float _4961 = _4306 * fma(_3983, _4821, fma(_3889, _4604, uintBitsToFloat(_4693._m0[2].x)));
    float _4965 = _4311 * fma(_3978, _4821, fma(_3889, _4571, uintBitsToFloat(_4622._m0[2].y)));
    float _4969 = _4294 * fma(_4000, _4821, fma(_3889, _4661, uintBitsToFloat(_4702._m0[2].z)));
    float _4973 = _4311 * _4933;
    float _4977 = _4294 * _4937;
    float _4982 = fma(_4957, _4953, _4961);
    float _4986 = _4536 * _4548;
    float _4991 = fma(_4973, _4953, _4965);
    float _4996 = fma(_4977, _4953, _4969);
    _17 _4999 = _20(_30._m6[10u])._m0[12u];
    float _5006 = (-uintBitsToFloat(_4999._m0[2].x)) + 1.0;
    float _5010 = _4949 * _4808;
    float _5014 = _4986 * _4844;
    float _5018 = _4829 + _5006;
    float _5021 = spvNClamp(_5018, 0.0, 1.0);
    _17 _5024 = _20(_30._m6[12u])._m0[0u];
    float _5029 = _4941 * uintBitsToFloat(_5024._m0[2].y);
    _17 _5032 = _20(_30._m6[12u])._m0[0u];
    float _5037 = _4945 * uintBitsToFloat(_5032._m0[2].y);
    _17 _5040 = _20(_30._m6[12u])._m0[0u];
    float _5045 = _5010 * uintBitsToFloat(_5040._m0[2].y);
    float _149 = _4982;
    float _150 = _4991;
    float _151 = _4996;
    float _152 = _4879;
    float _153 = _4901;
    float _154 = _4913;
    float _155 = _5029;
    float _156 = _5037;
    float _157 = _5045;
    if (_2760)
    {
        _17 _5051 = _20(_30._m6[11u])._m0[18u];
        _17 _5056 = _20(_30._m6[11u])._m0[18u];
        float _5062 = fma(_1188, uintBitsToFloat(_5051._m0[3].w), uintBitsToFloat(_5056._m0[3].z));
        _17 _5065 = _20(_30._m6[11u])._m0[18u];
        _17 _5070 = _20(_30._m6[11u])._m0[18u];
        float _5076 = fma(_1180, uintBitsToFloat(_5065._m0[3].w), uintBitsToFloat(_5070._m0[3].x));
        _17 _5079 = _20(_30._m6[11u])._m0[18u];
        _17 _5084 = _20(_30._m6[11u])._m0[18u];
        float _5090 = fma(_1122, uintBitsToFloat(_5079._m0[3].w), uintBitsToFloat(_5084._m0[3].y));
        uint _5095 = _228 >> 20u;
        uint _5096 = uint(int(_228) & 1048575);
        float _5112 = isnan(_5076) ? 0.0 : _5076;
        float _5114 = isnan(_5090) ? 0.0 : _5090;
        float _5116 = isnan(_5062) ? 0.0 : _5062;
        vec3 _5117 = vec3(_5112, _5114, _5116);
        vec3 _5122 = texture(nonuniformEXT(sampler3D(_65[(_5096 <= 1048575u) ? _5096 : 1048575u], _50[(_5095 <= 4095u) ? _5095 : 4095u])), vec3(_5112, _5114, _5116)).xyz;
        int _5126 = _1280 << 5;
        float _5130 = _1238 + 9.9999997473787516355514526367188e-05;
        _17 _5138 = _20(_30._m6[11u])._m0[19u];
        float _5143 = (-_1122) + uintBitsToFloat(_5138._m0[3].x);
        uint _5149 = uint(_5126 + 740) >> 2u;
        uint _5153 = _14(_30._m6[11u])._m0[_5149 >> 2u][_5149 & 3u];
        float _5159 = _4829 + (-1.0);
        _17 _5168 = _20(_30._m6[11u])._m0[14u];
        float _5173 = _3978 * uintBitsToFloat(_5168._m0[0].y);
        _17 _5176 = _20(_30._m6[11u])._m0[14u];
        float _5181 = _3983 * uintBitsToFloat(_5176._m0[0].y);
        _17 _5184 = _20(_30._m6[11u])._m0[14u];
        float _5189 = _4000 * uintBitsToFloat(_5184._m0[0].y);
        float _5192 = fma(_955, uintBitsToFloat(_986._m0[0].z), fma(_895, uintBitsToFloat(_958._m0[0].x), _931)) + 1.0;
        uint _5199 = uint(_5126 + 720) >> 2u;
        uint _5203 = _14(_30._m6[11u])._m0[_5199 >> 2u][_5199 & 3u];
        uint _5207 = uint(int(_5199) + 1);
        uint _5211 = _14(_30._m6[11u])._m0[_5207 >> 2u][_5207 & 3u];
        float _5214 = _5173 * 0.586610972881317138671875;
        _17 _5218 = _20(_30._m6[11u])._m0[19u];
        float _5223 = _4306 * uintBitsToFloat(_5218._m0[0].x);
        _17 _5227 = _20(_30._m6[11u])._m0[19u];
        float _5232 = _4311 * uintBitsToFloat(_5227._m0[0].y);
        uint _5240 = uint(_5126 + 728) >> 2u;
        uint _5244 = _14(_30._m6[11u])._m0[_5240 >> 2u][_5240 & 3u];
        float _5251 = _5130 + (-floor(_5130));
        float _5263 = (!(_5251 >= 0.5)) ? _1281 : _5143;
        float _5265 = _5263 * 2.0;
        float _5275 = fma(floor(fma(_1238, 2.0, 0.00019999999494757503271102905273438)), -0.5, _5130) * 10.0;
        float _5279 = _1281 * uintBitsToFloat(_5153);
        float _5286 = _5279 * (-uintBitsToFloat(_5203));
        float _5292 = 0.0 + (-_5263);
        float _5300 = _5263 * 0.0476190485060214996337890625;
        float _5310 = _5279 * (-uintBitsToFloat(_5211));
        float _5320 = (-spvNClamp(_5300, 0.0, 1.0)) + 1.0;
        float _5327 = _5279 * (-uintBitsToFloat(_5244));
        float _5330 = exp2(_5286);
        float _5334 = spvNMax(spvNClamp(_5292, 0.0, 1.0), spvNClamp(_5265, 0.0, 1.0)) * _5320;
        float _5337 = fma(_5189, 0.114477999508380889892578125, fma(_5181, 0.298911988735198974609375, _5214)) + (-1.0);
        _17 _5341 = _20(_30._m6[11u])._m0[19u];
        _17 _5349 = _20(_30._m6[11u])._m0[17u];
        float _5358 = _5334 * fma(_5159, uintBitsToFloat(_5341._m0[0].w), 1.0);
        float _5361 = exp2(_5310);
        float _5365 = spvNClamp(_5192, 0.0, 1.0) * _5358;
        float _5369 = fma(_5337, uintBitsToFloat(_5349._m0[0].x), 1.0) * _5365;
        float _5372 = exp2(_5327);
        _17 _5376 = _20(_30._m6[11u])._m0[19u];
        float _5381 = _4294 * uintBitsToFloat(_5376._m0[0].z);
        float _5385 = _4982 * _5330;
        float _5389 = _5275 * _5369;
        float _5393 = _5029 * _5330;
        float _5397 = _4991 * _5361;
        float _5401 = _5037 * _5361;
        float _5405 = _4996 * _5372;
        float _5409 = _5045 * _5372;
        float _5413 = _5122.x * _5223;
        float _5417 = _5122.y * _5232;
        float _5421 = _5122.z * _5381;
        _149 = _5385;
        _150 = _5397;
        _151 = _5405;
        _152 = fma(_5413, _5389, _4879);
        _153 = fma(_5417, _5389, _4901);
        _154 = fma(_5421, _5389, _4913);
        _155 = _5393;
        _156 = _5401;
        _157 = _5409;
    }
    float _5449 = _4862 + _149;
    float _5453 = _4875 + _150;
    float _5457 = _5014 + _151;
    float _5461 = _4887 * _4353;
    float _5465 = _5021 * _4353;
    float _5469 = _5449 + _152;
    float _5473 = _5453 + _153;
    float _5477 = _5457 + _154;
    float _5481 = _5461 * _5021;
    float _5485 = _4812 * _5465;
    float _5489 = _5469 + _155;
    float _5493 = _4836 * _5465;
    float _5497 = _5473 + _156;
    float _5501 = _5477 + _157;
    float _5505 = _5485 + _5489;
    _17 _5509 = _20(_30._m6[10u])._m0[6u];
    float _5514 = _484.w * uintBitsToFloat(_5509._m0[2].w);
    float _5518 = _5493 + _5497;
    float _5522 = _5481 + _5501;
    uint _5530 = _23(_30._m0)._m0[100u].x;
    float _5531 = uintBitsToFloat(_5530);
    int _159 = floatBitsToInt(_5505);
    int _160 = floatBitsToInt(_5518);
    int _161 = floatBitsToInt(_5522);
    int _162 = floatBitsToInt(_5514);
    if (_5530 != 0u)
    {
        int _5542 = floatBitsToInt(_5531) & 255;
        int _163 = floatBitsToInt(_5505);
        if (uint(_5542) != 0u)
        {
            int _5557 = (123 - _5542) << 23;
            float _5564 = spvNClamp(_5505, 0.0, 1.0) * uintBitsToFloat(uint((_5542 + 131) << 23));
            float _5567 = floor(_5564);
            float _164;
            if (uint(_5542) > 10u)
            {
                float _5577 = _5567 * 0.0625;
                float _5580 = floor(_5577);
                float _5587 = _5577 + (-_5580);
                float _5592 = _5567 * uintBitsToFloat(uint(_5557));
                float _5599 = _5587 + (-_5592);
                float _5602 = _5599 + (-0.5);
                float _5609 = _5580 + ceil(_5602);
                _164 = _5609;
            }
            else
            {
                float _5612 = _5567 * 0.0625;
                float _5615 = _5612 + (-0.5);
                float _5620 = _5567 * uintBitsToFloat(uint(_5557));
                float _5627 = _5615 + (-_5620);
                _164 = ceil(_5627);
            }
            float _5640 = _164 / float(uint((1 << _5542) - 1));
            _163 = floatBitsToInt(_5640);
        }
        int _5645 = floatBitsToInt(_5531) & 255;
        int _165 = floatBitsToInt(_5518);
        if (uint(_5645) != 0u)
        {
            int _5654 = (123 - _5645) << 23;
            float _5661 = spvNClamp(_5518, 0.0, 1.0) * uintBitsToFloat(uint((_5645 + 131) << 23));
            float _5664 = floor(_5661);
            float _166;
            if (uint(_5645) > 10u)
            {
                float _5672 = _5664 * 0.0625;
                float _5675 = floor(_5672);
                float _5682 = _5672 + (-_5675);
                float _5687 = _5664 * uintBitsToFloat(uint(_5654));
                float _5694 = _5682 + (-_5687);
                float _5697 = _5694 + (-0.5);
                float _5704 = _5675 + ceil(_5697);
                _166 = _5704;
            }
            else
            {
                float _5707 = _5664 * 0.0625;
                float _5710 = _5707 + (-0.5);
                float _5715 = _5664 * uintBitsToFloat(uint(_5654));
                float _5722 = _5710 + (-_5715);
                _166 = ceil(_5722);
            }
            float _5735 = _166 / float(uint((1 << _5645) - 1));
            _165 = floatBitsToInt(_5735);
        }
        int _5740 = floatBitsToInt(_5531) & 255;
        int _167 = floatBitsToInt(_5522);
        if (uint(_5740) != 0u)
        {
            int _5749 = (123 - _5740) << 23;
            float _5756 = spvNClamp(_5522, 0.0, 1.0) * uintBitsToFloat(uint((_5740 + 131) << 23));
            float _5759 = floor(_5756);
            float _168;
            if (uint(_5740) > 10u)
            {
                float _5767 = _5759 * 0.0625;
                float _5770 = floor(_5767);
                float _5777 = _5767 + (-_5770);
                float _5782 = _5759 * uintBitsToFloat(uint(_5749));
                float _5789 = _5777 + (-_5782);
                float _5792 = _5789 + (-0.5);
                float _5799 = _5770 + ceil(_5792);
                _168 = _5799;
            }
            else
            {
                float _5802 = _5759 * 0.0625;
                float _5805 = _5802 + (-0.5);
                float _5810 = _5759 * uintBitsToFloat(uint(_5749));
                float _5817 = _5805 + (-_5810);
                _168 = ceil(_5817);
            }
            float _5830 = _168 / float(uint((1 << _5740) - 1));
            _167 = floatBitsToInt(_5830);
        }
        int _5836 = int(_5530 >> 8u) & 255;
        int _169 = floatBitsToInt(_5514);
        if (uint(_5836) != 0u)
        {
            if (uint(_5836) == 2u)
            {
                float _5853 = spvNClamp(_5514, 0.0, 1.0) * 16384.0;
                float _5856 = floor(_5853);
                float _5859 = _5856 * 0.0625;
                float _5862 = _5859 + (-0.5);
                float _5867 = _5856 * 6.103515625e-05;
                float _5874 = _5862 + (-_5867);
                float _5877 = ceil(_5874);
                float _5885 = 0.0 + ((_5877 < 192.0) ? 0.0 : 1.0);
                float _5894 = _5885 + ((_5877 < 512.0) ? 0.0 : 1.0);
                float _5903 = _5894 + ((_5877 < 832.0) ? 0.0 : 1.0);
                float _5908 = _5903 / 3.0;
                _169 = floatBitsToInt(_5908);
            }
            else
            {
                int _5914 = (123 - _5836) << 23;
                float _5921 = spvNClamp(_5514, 0.0, 1.0) * uintBitsToFloat(uint((_5836 + 131) << 23));
                float _5924 = floor(_5921);
                float _170;
                if (uint(_5836) > 10u)
                {
                    float _5932 = _5924 * 0.0625;
                    float _5935 = floor(_5932);
                    float _5942 = _5932 + (-_5935);
                    float _5947 = _5924 * uintBitsToFloat(uint(_5914));
                    float _5954 = _5942 + (-_5947);
                    float _5957 = _5954 + (-0.5);
                    float _5964 = _5935 + ceil(_5957);
                    _170 = _5964;
                }
                else
                {
                    float _5967 = _5924 * 0.0625;
                    float _5970 = _5967 + (-0.5);
                    float _5975 = _5924 * uintBitsToFloat(uint(_5914));
                    float _5982 = _5970 + (-_5975);
                    _170 = ceil(_5982);
                }
                float _5995 = _170 / float(uint((1 << _5836) - 1));
                _169 = floatBitsToInt(_5995);
            }
        }
        _159 = _163;
        _160 = _165;
        _161 = _167;
        _162 = _169;
    }
    _83.x = uintBitsToFloat(uint(_159));
    _83.y = uintBitsToFloat(uint(_160));
    _83.z = uintBitsToFloat(uint(_161));
    _83.w = uintBitsToFloat(uint(_162));
}

