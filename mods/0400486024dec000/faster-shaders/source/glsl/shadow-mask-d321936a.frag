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

layout(buffer_reference) buffer _11;
layout(buffer_reference) buffer _14;
layout(buffer_reference) buffer _20;
layout(buffer_reference) buffer _23;

struct _17
{
    uvec4 _m0[4];
};

layout(buffer_reference, std430) readonly buffer _11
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
layout(set = 5, binding = 0) uniform samplerShadow _56[4096];

layout(location = 1) noperspective in vec4 _59;
layout(location = 0, index = 0) out vec4 _62;
layout(location = 0) noperspective in vec4 _64;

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
    uint _149 = uint(_30._m6[11u]);
    uint _153 = uint(_30._m6[12u]);
    uint _157 = uint(_30._m6[13u]);
    uint _161 = uint(_30._m6[14u]);
    uint _165 = uint(_30._m6[15u]);
    float _173 = dFdxCoarse(_59.x);
    float _176 = dFdyCoarse(_59.x);
    float _183 = dFdxCoarse(_59.y);
    float _186 = dFdyCoarse(_59.y);
    uint _193 = _149 >> 20u;
    uint _194 = uint(int(_149) & 1048575);
    float _212 = isnan(_59.x) ? 0.0 : _59.x;
    float _214 = isnan(_59.y) ? 0.0 : _59.y;
    vec2 _215 = vec2(_212, _214);
    vec2 _216 = dFdxCoarse(_215);
    vec2 _217 = dFdyCoarse(_215);
    vec4 _219 = texture(nonuniformEXT(sampler2D(_45[(_194 <= 1048575u) ? _194 : 1048575u], _50[(_193 <= 4095u) ? _193 : 4095u])), vec2(_212, _214));
    float _220 = _219.x;
    _17 _225 = _20(_30._m6[8u])._m0[4u];
    _17 _235 = _20(_30._m6[8u])._m0[4u];
    bool _245 = _220 >= 1.0;
    if (_245)
    {
        discard;
    }
    uint _250 = _149 >> 20u;
    uint _251 = uint(int(_149) & 1048575);
    vec3 _267 = textureGather(nonuniformEXT(sampler2D(_45[(_251 <= 1048575u) ? _251 : 1048575u], _50[(_250 <= 4095u) ? _250 : 4095u])), vec2(fma(0.25, uintBitsToFloat(_225._m0[2].z), _59.x), fma(0.25, uintBitsToFloat(_235._m0[2].w), _59.y))).xzw;
    float _274 = _59.x + (-0.5);
    if (_245)
    {
        uint _284 = _23(_30._m0)._m0[100u].x;
        float _285 = uintBitsToFloat(_284);
        int _69 = 0;
        int _70 = 0;
        int _71 = 0;
        int _72 = 0;
        if (_284 != 0u)
        {
            int _293 = floatBitsToInt(_285) & 255;
            int _73 = 0;
            if (uint(_293) != 0u)
            {
                int _307 = (123 - _293) << 23;
                float _308 = spvNClamp(0.0, 0.0, 1.0);
                float _313 = _308 * uintBitsToFloat(uint((_293 + 131) << 23));
                float _316 = floor(_313);
                float _75;
                if (uint(_293) > 10u)
                {
                    float _326 = _316 * 0.0625;
                    float _329 = floor(_326);
                    float _336 = _326 + (-_329);
                    float _341 = _316 * uintBitsToFloat(uint(_307));
                    float _348 = _336 + (-_341);
                    float _351 = _348 + (-0.5);
                    float _358 = _329 + ceil(_351);
                    _75 = _358;
                }
                else
                {
                    float _361 = _316 * 0.0625;
                    float _364 = _361 + (-0.5);
                    float _369 = _316 * uintBitsToFloat(uint(_307));
                    float _376 = _364 + (-_369);
                    _75 = ceil(_376);
                }
                float _390 = _75 / float(uint((1 << _293) - 1));
                _73 = floatBitsToInt(_390);
            }
            int _395 = floatBitsToInt(_285) & 255;
            int _76 = 0;
            if (uint(_395) != 0u)
            {
                int _403 = (123 - _395) << 23;
                float _404 = spvNClamp(0.0, 0.0, 1.0);
                float _409 = _404 * uintBitsToFloat(uint((_395 + 131) << 23));
                float _412 = floor(_409);
                float _77;
                if (uint(_395) > 10u)
                {
                    float _420 = _412 * 0.0625;
                    float _423 = floor(_420);
                    float _430 = _420 + (-_423);
                    float _435 = _412 * uintBitsToFloat(uint(_403));
                    float _442 = _430 + (-_435);
                    float _445 = _442 + (-0.5);
                    float _452 = _423 + ceil(_445);
                    _77 = _452;
                }
                else
                {
                    float _455 = _412 * 0.0625;
                    float _458 = _455 + (-0.5);
                    float _463 = _412 * uintBitsToFloat(uint(_403));
                    float _470 = _458 + (-_463);
                    _77 = ceil(_470);
                }
                float _483 = _77 / float(uint((1 << _395) - 1));
                _76 = floatBitsToInt(_483);
            }
            int _488 = floatBitsToInt(_285) & 255;
            int _78 = 0;
            if (uint(_488) != 0u)
            {
                int _496 = (123 - _488) << 23;
                float _497 = spvNClamp(0.0, 0.0, 1.0);
                float _502 = _497 * uintBitsToFloat(uint((_488 + 131) << 23));
                float _505 = floor(_502);
                float _79;
                if (uint(_488) > 10u)
                {
                    float _513 = _505 * 0.0625;
                    float _516 = floor(_513);
                    float _523 = _513 + (-_516);
                    float _528 = _505 * uintBitsToFloat(uint(_496));
                    float _535 = _523 + (-_528);
                    float _538 = _535 + (-0.5);
                    float _545 = _516 + ceil(_538);
                    _79 = _545;
                }
                else
                {
                    float _548 = _505 * 0.0625;
                    float _551 = _548 + (-0.5);
                    float _556 = _505 * uintBitsToFloat(uint(_496));
                    float _563 = _551 + (-_556);
                    _79 = ceil(_563);
                }
                float _576 = _79 / float(uint((1 << _488) - 1));
                _78 = floatBitsToInt(_576);
            }
            int _582 = int(_284 >> 8u) & 255;
            int _80 = 0;
            if (uint(_582) != 0u)
            {
                if (uint(_582) == 2u)
                {
                    float _593 = spvNClamp(0.0, 0.0, 1.0);
                    float _598 = _593 * 16384.0;
                    float _601 = floor(_598);
                    float _604 = _601 * 0.0625;
                    float _607 = _604 + (-0.5);
                    float _612 = _601 * 6.103515625e-05;
                    float _619 = _607 + (-_612);
                    float _622 = ceil(_619);
                    float _630 = 0.0 + ((_622 < 192.0) ? 0.0 : 1.0);
                    float _639 = _630 + ((_622 < 512.0) ? 0.0 : 1.0);
                    float _648 = _639 + ((_622 < 832.0) ? 0.0 : 1.0);
                    float _653 = _648 / 3.0;
                    _80 = floatBitsToInt(_653);
                }
                else
                {
                    int _659 = (123 - _582) << 23;
                    float _660 = spvNClamp(0.0, 0.0, 1.0);
                    float _665 = _660 * uintBitsToFloat(uint((_582 + 131) << 23));
                    float _668 = floor(_665);
                    float _81;
                    if (uint(_582) > 10u)
                    {
                        float _676 = _668 * 0.0625;
                        float _679 = floor(_676);
                        float _686 = _676 + (-_679);
                        float _691 = _668 * uintBitsToFloat(uint(_659));
                        float _698 = _686 + (-_691);
                        float _701 = _698 + (-0.5);
                        float _708 = _679 + ceil(_701);
                        _81 = _708;
                    }
                    else
                    {
                        float _711 = _668 * 0.0625;
                        float _714 = _711 + (-0.5);
                        float _719 = _668 * uintBitsToFloat(uint(_659));
                        float _726 = _714 + (-_719);
                        _81 = ceil(_726);
                    }
                    float _739 = _81 / float(uint((1 << _582) - 1));
                    _80 = floatBitsToInt(_739);
                }
            }
            _69 = _73;
            _70 = _76;
            _71 = _78;
            _72 = _80;
        }
        _62.x = uintBitsToFloat(uint(_69));
        _62.y = uintBitsToFloat(uint(_70));
        _62.z = uintBitsToFloat(uint(_71));
        _62.w = uintBitsToFloat(uint(_72));
        return;
    }
    float _761 = _59.y + (-0.5);
    _17 _765 = _20(_30._m6[8u])._m0[1u];
    float _772 = fma(uintBitsToFloat(_765._m0[3].z), 0.5, _274);
    _17 _776 = _20(_30._m6[8u])._m0[2u];
    float _781 = fma(uintBitsToFloat(_776._m0[0].z), -0.5, _761);
    _17 _784 = _20(_30._m6[8u])._m0[4u];
    float _789 = _772 + uintBitsToFloat(_784._m0[2].z);
    _17 _793 = _20(_30._m6[8u])._m0[4u];
    float _799 = uintBitsToFloat(_793._m0[1].x) * (-2.0);
    _17 _802 = _20(_30._m6[8u])._m0[4u];
    float _810 = _772 + (-uintBitsToFloat(_802._m0[2].z));
    _17 _814 = _20(_30._m6[8u])._m0[4u];
    float _820 = uintBitsToFloat(_814._m0[1].y) * 2.0;
    _17 _823 = _20(_30._m6[8u])._m0[4u];
    float _831 = _781 + (-uintBitsToFloat(_823._m0[2].w));
    float _835 = _799 * _789;
    float _839 = _799 * _772;
    float _843 = _799 * _810;
    _17 _846 = _20(_30._m6[8u])._m0[4u];
    float _851 = _781 + uintBitsToFloat(_846._m0[2].w);
    _17 _855 = _20(_30._m6[8u])._m0[4u];
    _17 _860 = _20(_30._m6[8u])._m0[3u];
    float _866 = fma(_267.z, uintBitsToFloat(_855._m0[0].x), uintBitsToFloat(_860._m0[2].x));
    float _870 = _820 * _781;
    float _874 = _820 * _831;
    float _878 = _820 * _851;
    _17 _881 = _20(_30._m6[8u])._m0[4u];
    _17 _885 = _20(_30._m6[8u])._m0[3u];
    float _891 = fma(_267.y, uintBitsToFloat(_881._m0[0].x), uintBitsToFloat(_885._m0[2].x));
    float _898 = _839 * (-_866);
    _17 _901 = _20(_30._m6[8u])._m0[4u];
    _17 _905 = _20(_30._m6[8u])._m0[3u];
    float _911 = fma(_267.x, uintBitsToFloat(_901._m0[0].x), uintBitsToFloat(_905._m0[2].x));
    float _918 = _870 * (-_866);
    float _929 = fma(_835, -_891, -_898);
    float _940 = fma(_843, -_911, -_898);
    float _951 = fma(_839, -_911, -_898);
    float _962 = fma(_839, -_891, -_898);
    float _969 = _866 + (-_891);
    float _980 = fma(_874, -_891, -_918);
    float _991 = fma(_878, -_911, -_918);
    float _1002 = fma(_870, -_911, -_918);
    float _1013 = fma(_870, -_891, -_918);
    float _1017 = _969 * _980;
    float _1021 = _929 * _991;
    float _1028 = _866 + (-_911);
    float _1032 = _929 * _969;
    float _1040 = fma(_1013, _969, -_1017);
    float _1048 = fma(_1013, _951, -_1021);
    float _1052 = _951 * _1002;
    float _1056 = _1013 * _1028;
    float _1060 = _1013 * _962;
    float _1068 = fma(_969, _962, -_1032);
    float _1076 = fma(_991, _940, -_1052);
    float _1084 = fma(_969, _991, -_1056);
    float _1088 = _991 * _1028;
    float _1092 = _969 * _951;
    float _1096 = _1028 * _940;
    float _1104 = fma(_929, _980, -_1060);
    float _1112 = fma(_1028, _1002, -_1088);
    uint _1116 = _153 >> 20u;
    uint _1117 = uint(int(_153) & 1048575);
    vec4 _1131 = textureGather(nonuniformEXT(sampler2D(_45[(_1117 <= 1048575u) ? _1117 : 1048575u], _50[(_1116 <= 4095u) ? _1116 : 4095u])), vec2(_59.x, _59.y));
    float _1142 = fma(_951, _1028, -_1096);
    float _1150 = fma(_929, _1028, -_1092);
    float _1154 = _1068 * _1068;
    float _1163 = _1142 * _1142;
    float _1181 = inversesqrt(fma(_1104, _1104, fma(_1040, _1040, _1154)));
    float _1184 = inversesqrt(fma(_1076, _1076, fma(_1112, _1112, _1163)));
    float _1188 = _1068 * _1181;
    float _1192 = _1150 * _1150;
    float _1196 = _1104 * _1181;
    float _1210 = _1040 * _1181;
    float _1224 = _1076 * _1184;
    float _1227 = inversesqrt(fma(_1048, _1048, fma(_1084, _1084, _1192)));
    _17 _1231 = _20(_30._m6[8u])._m0[3u];
    float _1236 = _220 + uintBitsToFloat(_1231._m0[3].y);
    float _1245 = _1048 * _1227;
    float _1255 = fma(_1150, _1227, fma(_1142, _1184, _1188)) * 0.3333333432674407958984375;
    float _1262 = fma(_1084, _1227, fma(_1112, _1184, _1210)) * 0.3333333432674407958984375;
    float _1266 = _1255 * _1255;
    float _1270 = spvNMax(_1224, spvNMax(_1196, _1245));
    float _1283 = inversesqrt(fma(_1270, _1270, fma(_1262, _1262, _1266)));
    float _1287 = _1255 * _1283;
    float _1291 = _1262 * _1283;
    float _1295 = _1270 * _1283;
    float _1298 = 1.0 / _1236;
    _17 _1302 = _20(_30._m6[8u])._m0[2u];
    float _1307 = _1287 * uintBitsToFloat(_1302._m0[3].y);
    _17 _1311 = _20(_30._m6[8u])._m0[3u];
    float _1316 = _1287 * uintBitsToFloat(_1311._m0[0].y);
    _17 _1320 = _20(_30._m6[8u])._m0[2u];
    _17 _1330 = _20(_30._m6[8u])._m0[3u];
    float _1335 = _1287 * uintBitsToFloat(_1330._m0[1].y);
    _17 _1339 = _20(_30._m6[8u])._m0[3u];
    _17 _1349 = _20(_30._m6[8u])._m0[2u];
    _17 _1359 = _20(_30._m6[8u])._m0[3u];
    _17 _1369 = _20(_30._m6[8u])._m0[3u];
    _17 _1379 = _20(_30._m6[9u])._m0[5u];
    float _1384 = fma(_1295, uintBitsToFloat(_1349._m0[3].z), fma(_1291, uintBitsToFloat(_1320._m0[3].x), _1307)) * uintBitsToFloat(_1379._m0[3].x);
    _17 _1388 = _20(_30._m6[8u])._m0[3u];
    _17 _1404 = _20(_30._m6[9u])._m0[5u];
    _17 _1417 = _20(_30._m6[9u])._m0[5u];
    _17 _1429 = _20(_30._m6[8u])._m0[4u];
    _17 _1433 = _20(_30._m6[8u])._m0[3u];
    float _1439 = fma(_220, uintBitsToFloat(_1429._m0[0].x), uintBitsToFloat(_1433._m0[2].x));
    _17 _1456 = _20(_30._m6[8u])._m0[197u];
    bool _1461 = _1439 > uintBitsToFloat(_1456._m0[1].y);
    _17 _1464 = _20(_30._m6[8u])._m0[197u];
    _17 _1472 = _20(_30._m6[8u])._m0[197u];
    int _82 = 2;
    if (!_1461)
    {
        _82 = 1;
    }
    _17 _1488 = _20(_30._m6[9u])._m0[28u];
    float _1493 = log2(abs(spvNClamp(fma(-fma(_1295, uintBitsToFloat(_1388._m0[1].z), fma(_1291, uintBitsToFloat(_1359._m0[1].x), _1335)), uintBitsToFloat(_1417._m0[3].z), fma(-fma(_1295, uintBitsToFloat(_1369._m0[0].z), fma(_1291, uintBitsToFloat(_1339._m0[0].x), _1316)), uintBitsToFloat(_1404._m0[3].y), -_1384)), 0.0, 1.0))) * uintBitsToFloat(_1488._m0[0].z);
    int _83 = _82;
    if (!(_1439 > uintBitsToFloat(_1464._m0[1].x)))
    {
        _83 = (!_1461) ? 0 : 1;
    }
    int _84 = _83 + 1;
    if (!(_1439 > uintBitsToFloat(_1472._m0[1].z)))
    {
        _84 = _83;
    }
    _17 _1509 = _20(_30._m6[9u])._m0[28u];
    _17 _1517 = _20(_30._m6[9u])._m0[28u];
    float _1522 = (-uintBitsToFloat(_1509._m0[0].x)) + uintBitsToFloat(_1517._m0[0].y);
    _17 _1527 = _20(_30._m6[9u])._m0[16u];
    _17 _1536 = _20(_30._m6[8u])._m0[30u];
    _17 _1541 = _20(_30._m6[8u])._m0[4u];
    float _1546 = uintBitsToFloat(_1536._m0[0].y) * uintBitsToFloat(_1541._m0[1].w);
    _17 _1549 = _20(_30._m6[9u])._m0[28u];
    float _1562 = fma(_1439, uintBitsToFloat(_1527._m0[2].z), 1.0) * fma(exp2(_1493), _1522, uintBitsToFloat(_1549._m0[0].x));
    float _1566 = _1546 * _1298;
    int _1569 = min(_84, 2) << 4;
    float _1572 = _1287 * _1562;
    float _1576 = _1291 * _1562;
    bool _1579 = uint(_1569) == 0u;
    float _1586 = fma(-_1439, _64.y, _1572);
    float _1594 = fma(_1295, _1562, -_1439);
    float _1602 = fma(-_1439, _64.x, _1576);
    bool _1605 = uint(_1569) == 16u;
    _17 _1609 = _20(_30._m6[8u])._m0[193u];
    float _1614 = _1586 * uintBitsToFloat(_1609._m0[0].y);
    _17 _1618 = _20(_30._m6[8u])._m0[193u];
    float _1623 = _1586 * uintBitsToFloat(_1618._m0[1].y);
    _17 _1627 = _20(_30._m6[8u])._m0[193u];
    float _1632 = _1586 * uintBitsToFloat(_1627._m0[2].y);
    _17 _1636 = _20(_30._m6[8u])._m0[193u];
    float _1641 = _1586 * uintBitsToFloat(_1636._m0[3].y);
    _17 _1646 = _20(_30._m6[8u])._m0[194u];
    float _1651 = _1586 * uintBitsToFloat(_1646._m0[0].y);
    _17 _1655 = _20(_30._m6[8u])._m0[194u];
    float _1660 = _1586 * uintBitsToFloat(_1655._m0[1].y);
    _17 _1664 = _20(_30._m6[8u])._m0[194u];
    float _1669 = _1586 * uintBitsToFloat(_1664._m0[2].y);
    _17 _1673 = _20(_30._m6[8u])._m0[194u];
    float _1678 = _1586 * uintBitsToFloat(_1673._m0[3].y);
    _17 _1683 = _20(_30._m6[8u])._m0[195u];
    float _1688 = _1586 * uintBitsToFloat(_1683._m0[0].y);
    _17 _1692 = _20(_30._m6[8u])._m0[195u];
    float _1697 = _1586 * uintBitsToFloat(_1692._m0[1].y);
    _17 _1701 = _20(_30._m6[8u])._m0[195u];
    float _1706 = _1586 * uintBitsToFloat(_1701._m0[2].y);
    _17 _1710 = _20(_30._m6[8u])._m0[195u];
    float _1715 = _1586 * uintBitsToFloat(_1710._m0[3].y);
    bool _1719 = uint(_1569) == 32u;
    _17 _1722 = _20(_30._m6[8u])._m0[193u];
    _17 _1732 = _20(_30._m6[8u])._m0[193u];
    _17 _1742 = _20(_30._m6[8u])._m0[193u];
    _17 _1752 = _20(_30._m6[8u])._m0[193u];
    _17 _1762 = _20(_30._m6[8u])._m0[194u];
    _17 _1772 = _20(_30._m6[8u])._m0[194u];
    _17 _1782 = _20(_30._m6[8u])._m0[194u];
    _17 _1792 = _20(_30._m6[8u])._m0[194u];
    _17 _1802 = _20(_30._m6[8u])._m0[195u];
    _17 _1812 = _20(_30._m6[8u])._m0[195u];
    _17 _1822 = _20(_30._m6[8u])._m0[195u];
    _17 _1832 = _20(_30._m6[8u])._m0[195u];
    uint _1847 = _23(_30._m0)._m0[12u].x;
    float _1851 = gl_FragCoord.x / uintBitsToFloat(_1847);
    uint _1858 = _23(_30._m0)._m0[10u].x;
    float _1865 = _1851 + (-uintBitsToFloat(_1858));
    uint _1874 = _23(_30._m0)._m0[12u].x;
    float _1878 = gl_FragCoord.y / uintBitsToFloat(_1874);
    uint _1885 = _23(_30._m0)._m0[10u].y;
    float _1892 = _1878 + (-uintBitsToFloat(_1885));
    _17 _1896 = _20(_30._m6[8u])._m0[193u];
    _17 _1906 = _20(_30._m6[8u])._m0[194u];
    _17 _1916 = _20(_30._m6[8u])._m0[195u];
    _17 _1926 = _20(_30._m6[8u])._m0[195u];
    _17 _1936 = _20(_30._m6[8u])._m0[195u];
    _17 _1946 = _20(_30._m6[8u])._m0[193u];
    float _1951 = fma(_1594, uintBitsToFloat(_1896._m0[3].z), fma(_1602, uintBitsToFloat(_1752._m0[3].x), _1641)) + uintBitsToFloat(_1946._m0[3].w);
    _17 _1955 = _20(_30._m6[8u])._m0[193u];
    _17 _1965 = _20(_30._m6[8u])._m0[195u];
    _17 _1975 = _20(_30._m6[8u])._m0[194u];
    float _1980 = fma(_1594, uintBitsToFloat(_1906._m0[3].z), fma(_1602, uintBitsToFloat(_1792._m0[3].x), _1678)) + uintBitsToFloat(_1975._m0[3].w);
    _17 _1984 = _20(_30._m6[8u])._m0[195u];
    float _1989 = fma(_1594, uintBitsToFloat(_1926._m0[3].z), fma(_1602, uintBitsToFloat(_1832._m0[3].x), _1715)) + uintBitsToFloat(_1984._m0[3].w);
    float _85 = _1715;
    if (_1579)
    {
        _85 = _1951;
    }
    _17 _1996 = _20(_30._m6[8u])._m0[193u];
    _17 _2006 = _20(_30._m6[8u])._m0[194u];
    float _86 = _85;
    if (_1605)
    {
        _86 = _1980;
    }
    _17 _2019 = _20(_30._m6[8u])._m0[194u];
    float _87 = _86;
    if (_1719)
    {
        _87 = _1989;
    }
    _17 _2032 = _20(_30._m6[8u])._m0[193u];
    _17 _2042 = _20(_30._m6[8u])._m0[194u];
    _17 _2052 = _20(_30._m6[8u])._m0[193u];
    float _2057 = fma(_1594, uintBitsToFloat(_1996._m0[0].z), fma(_1602, uintBitsToFloat(_1722._m0[0].x), _1614)) + uintBitsToFloat(_2052._m0[0].w);
    float _2060 = 1.0 / _87;
    _17 _2064 = _20(_30._m6[8u])._m0[193u];
    float _2069 = fma(_1594, uintBitsToFloat(_1955._m0[2].z), fma(_1602, uintBitsToFloat(_1742._m0[2].x), _1632)) + uintBitsToFloat(_2064._m0[2].w);
    _17 _2073 = _20(_30._m6[8u])._m0[194u];
    float _2078 = fma(_1594, uintBitsToFloat(_2006._m0[0].z), fma(_1602, uintBitsToFloat(_1762._m0[0].x), _1651)) + uintBitsToFloat(_2073._m0[0].w);
    _17 _2082 = _20(_30._m6[8u])._m0[194u];
    float _2087 = fma(_1594, uintBitsToFloat(_2019._m0[2].z), fma(_1602, uintBitsToFloat(_1782._m0[2].x), _1669)) + uintBitsToFloat(_2082._m0[2].w);
    _17 _2091 = _20(_30._m6[8u])._m0[193u];
    float _2096 = fma(_1594, uintBitsToFloat(_2032._m0[1].z), fma(_1602, uintBitsToFloat(_1732._m0[1].x), _1623)) + uintBitsToFloat(_2091._m0[1].w);
    _17 _2100 = _20(_30._m6[8u])._m0[195u];
    float _2105 = fma(_1594, uintBitsToFloat(_1916._m0[0].z), fma(_1602, uintBitsToFloat(_1802._m0[0].x), _1688)) + uintBitsToFloat(_2100._m0[0].w);
    _17 _2109 = _20(_30._m6[8u])._m0[195u];
    float _2114 = fma(_1594, uintBitsToFloat(_1965._m0[2].z), fma(_1602, uintBitsToFloat(_1822._m0[2].x), _1706)) + uintBitsToFloat(_2109._m0[2].w);
    _17 _2118 = _20(_30._m6[8u])._m0[194u];
    float _2123 = fma(_1594, uintBitsToFloat(_2042._m0[1].z), fma(_1602, uintBitsToFloat(_1772._m0[1].x), _1660)) + uintBitsToFloat(_2118._m0[1].w);
    _17 _2127 = _20(_30._m6[8u])._m0[195u];
    float _2132 = fma(_1594, uintBitsToFloat(_1936._m0[1].z), fma(_1602, uintBitsToFloat(_1812._m0[1].x), _1697)) + uintBitsToFloat(_2127._m0[1].w);
    float _88 = _1594;
    if (_1579)
    {
        _88 = _2069;
    }
    float _2138 = _1865 + 0.5;
    float _2141 = _1892 + 0.5;
    float _89 = _1614;
    if (_1579)
    {
        _89 = _2057;
    }
    _17 _2148 = _20(_30._m6[8u])._m0[197u];
    float _2152 = 0.5 * uintBitsToFloat(_2148._m0[2].x);
    float _90 = _88;
    if (_1605)
    {
        _90 = _2087;
    }
    _17 _2161 = _20(_30._m6[8u])._m0[197u];
    float _2168 = 0.5 * (-uintBitsToFloat(_2161._m0[2].x));
    float _91 = _89;
    if (_1605)
    {
        _91 = _2078;
    }
    _17 _2175 = _20(_30._m6[8u])._m0[197u];
    float _2179 = 0.5 * uintBitsToFloat(_2175._m0[2].y);
    float _92 = _1706;
    if (_1579)
    {
        _92 = _2096;
    }
    _17 _2185 = _20(_30._m6[8u])._m0[197u];
    float _2192 = 0.5 * (-uintBitsToFloat(_2185._m0[2].y));
    float _93 = _90;
    if (_1719)
    {
        _93 = _2114;
    }
    float _94 = _91;
    if (_1719)
    {
        _94 = _2105;
    }
    float _95 = _92;
    if (_1605)
    {
        _95 = _2123;
    }
    float _2208 = _2060 * _93;
    float _2211 = spvNClamp(_2208, 0.0, 1.0);
    float _96 = _95;
    if (_1719)
    {
        _96 = _2132;
    }
    float _2219 = fma(_2060, _94, _2152);
    float _2224 = fma(_2060, _94, _2168);
    float _2231 = _2138 + (-floor(_2138));
    float _2236 = fma(_2060, _96, _2179);
    float _2241 = fma(_2060, _96, _2192);
    float _2248 = _2141 + (-floor(_2141));
    float _2255 = (-_220) + _1131.w;
    float _2262 = (-_220) + _1131.x;
    float _2269 = (-_220) + _1131.y;
    float _2276 = (-_220) + _1131.z;
    float _2292 = (-abs(_2269)) + abs(_2255);
    float _2305 = abs(_2262) + (-abs(_2276));
    float _2308 = roundEven(float(_84));
    float _2325 = isnan(_2308) ? 0.0 : intBitsToFloat((_2308 >= 65536.0) ? 65535 : ((_2308 < 0.0) ? 0 : int(uint(_2308))));
    float _2328 = _2292 + _2305;
    float _2335 = _2292 + (-_2305);
    float _2358 = (-_2231) + spvNClamp(fma(_1566, _2328, _2231), 0.0, 1.0);
    float _2365 = (-_2248) + spvNClamp(fma(_1566, _2335, _2248), 0.0, 1.0);
    _17 _2368 = _20(_30._m6[8u])._m0[4u];
    float _2372 = 2.0 * uintBitsToFloat(_2368._m0[2].z);
    _17 _2375 = _20(_30._m6[8u])._m0[4u];
    float _2379 = 2.0 * uintBitsToFloat(_2375._m0[2].w);
    float _2384 = fma(_2372, _2358, _59.x);
    float _2389 = fma(_2379, _2365, _59.y);
    uint _2393 = _157 >> 20u;
    uint _2394 = uint(int(_157) & 1048575);
    float _2411 = float(int(floatBitsToUint(_2325)));
    float _2413 = isnan(_2224) ? 0.0 : _2224;
    float _2415 = isnan(_2236) ? 0.0 : _2236;
    vec2 _2418 = vec2(_2413, _2415);
    vec2 _2419 = dFdxCoarse(_2418);
    vec2 _2420 = dFdyCoarse(_2418);
    uint _2425 = _157 >> 20u;
    uint _2426 = uint(int(_157) & 1048575);
    float _2442 = float(int(floatBitsToUint(_2325)));
    float _2444 = isnan(_2219) ? 0.0 : _2219;
    float _2446 = isnan(_2236) ? 0.0 : _2236;
    vec2 _2449 = vec2(_2444, _2446);
    vec2 _2450 = dFdxCoarse(_2449);
    vec2 _2451 = dFdyCoarse(_2449);
    float _2453 = textureGrad(nonuniformEXT(sampler2DArrayShadow(_55[(_2426 <= 1048575u) ? _2426 : 1048575u], _56[(_2425 <= 4095u) ? _2425 : 4095u])), vec4(vec3(_2444, _2446, isnan(_2442) ? 0.0 : _2442), _2211), _2450, _2451);
    uint _2456 = _161 >> 20u;
    uint _2457 = uint(int(_161) & 1048575);
    uint _2482 = _157 >> 20u;
    uint _2483 = uint(int(_157) & 1048575);
    float _2499 = float(int(floatBitsToUint(_2325)));
    float _2501 = isnan(_2219) ? 0.0 : _2219;
    float _2503 = isnan(_2241) ? 0.0 : _2241;
    vec2 _2506 = vec2(_2501, _2503);
    vec2 _2507 = dFdxCoarse(_2506);
    vec2 _2508 = dFdyCoarse(_2506);
    uint _2513 = _157 >> 20u;
    uint _2514 = uint(int(_157) & 1048575);
    float _2530 = float(int(floatBitsToUint(_2325)));
    float _2532 = isnan(_2224) ? 0.0 : _2224;
    float _2534 = isnan(_2241) ? 0.0 : _2241;
    vec2 _2537 = vec2(_2532, _2534);
    vec2 _2538 = dFdxCoarse(_2537);
    vec2 _2539 = dFdyCoarse(_2537);
    uint _2544 = _165 >> 20u;
    uint _2545 = uint(int(_165) & 1048575);
    float _2559 = isnan(_2384) ? 0.0 : _2384;
    float _2561 = isnan(_2389) ? 0.0 : _2389;
    vec2 _2562 = vec2(_2559, _2561);
    vec2 _2563 = dFdxCoarse(_2562);
    vec2 _2564 = dFdyCoarse(_2562);
    vec4 _2566 = texture(nonuniformEXT(sampler2D(_45[(_2545 <= 1048575u) ? _2545 : 1048575u], _50[(_2544 <= 4095u) ? _2544 : 4095u])), vec2(_2559, _2561));
    float _2567 = _2566.x;
    bool _2570 = uint(_84) != 0u;
    int _97 = floatBitsToInt(_96);
    if (!_2570)
    {
        _97 = -1;
    }
    float _2579 = _2453 + textureGrad(nonuniformEXT(sampler2DArrayShadow(_55[(_2394 <= 1048575u) ? _2394 : 1048575u], _56[(_2393 <= 4095u) ? _2393 : 4095u])), vec4(vec3(_2413, _2415, isnan(_2411) ? 0.0 : _2411), _2211), _2419, _2420);
    float _98 = _2453;
    if (!_2570)
    {
        _98 = 0.0;
    }
    int _99 = _97;
    float _100 = _98;
    if (_2570)
    {
        int _2588 = _84 + (-1);
        int _2589 = _2588 << 2;
        bool _2591 = uint(_2589) == 0u;
        bool _2593 = uint(_2589) == 4u;
        bool _2595 = uint(_2589) == 8u;
        bool _2597 = uint(_2589) == 12u;
        float _101 = _2236;
        if (_2591)
        {
            _17 _2602 = _20(_30._m6[9u])._m0[16u];
            _101 = uintBitsToFloat(_2602._m0[1].x);
        }
        float _102 = _101;
        if (_2593)
        {
            _17 _2611 = _20(_30._m6[9u])._m0[16u];
            _102 = uintBitsToFloat(_2611._m0[1].y);
        }
        float _103 = _102;
        if (_2595)
        {
            _17 _2620 = _20(_30._m6[9u])._m0[16u];
            _103 = uintBitsToFloat(_2620._m0[1].z);
        }
        float _104 = _103;
        if (_2597)
        {
            _17 _2629 = _20(_30._m6[9u])._m0[16u];
            _104 = uintBitsToFloat(_2629._m0[1].w);
        }
        float _105 = intBitsToFloat(_2589);
        if (_2591)
        {
            _17 _2638 = _20(_30._m6[8u])._m0[197u];
            _105 = uintBitsToFloat(_2638._m0[1].x);
        }
        float _106 = _105;
        if (_2593)
        {
            _17 _2646 = _20(_30._m6[8u])._m0[197u];
            _106 = uintBitsToFloat(_2646._m0[1].y);
        }
        float _2652 = 1.0 / _104;
        float _107 = _106;
        if (_2595)
        {
            _17 _2657 = _20(_30._m6[8u])._m0[197u];
            _107 = uintBitsToFloat(_2657._m0[1].z);
        }
        float _108 = _107;
        if (_2597)
        {
            _17 _2666 = _20(_30._m6[8u])._m0[197u];
            _108 = uintBitsToFloat(_2666._m0[1].w);
        }
        float _2676 = _1439 + (-_108);
        float _2689 = _2676 * _2652;
        _99 = (!(((_2676 >= _104) || isnan(_2676)) || isnan(_104))) ? _2588 : (-1);
        _100 = spvNClamp(_2689, 0.0, 1.0);
    }
    float _2702 = _2579 + textureGrad(nonuniformEXT(sampler2DArrayShadow(_55[(_2483 <= 1048575u) ? _2483 : 1048575u], _56[(_2482 <= 4095u) ? _2482 : 4095u])), vec4(vec3(_2501, _2503, isnan(_2499) ? 0.0 : _2499), _2211), _2507, _2508);
    float _2706 = _2702 + textureGrad(nonuniformEXT(sampler2DArrayShadow(_55[(_2514 <= 1048575u) ? _2514 : 1048575u], _56[(_2513 <= 4095u) ? _2513 : 4095u])), vec4(vec3(_2532, _2534, isnan(_2530) ? 0.0 : _2530), _2211), _2538, _2539);
    _17 _2710 = _20(_30._m6[9u])._m0[16u];
    _17 _2718 = _20(_30._m6[9u])._m0[16u];
    float _2730 = _2706 * 0.25;
    _17 _2733 = _20(_30._m6[10u])._m0[0u];
    _17 _2740 = _20(_30._m6[10u])._m0[0u];
    float _109 = _2730;
    if (uint(_99) != 4294967295u)
    {
        int _2759 = min(_99, 2) << 4;
        bool _2761 = uint(_2759) == 16u;
        bool _2763 = uint(_2759) == 32u;
        float _110 = _1951;
        if (_2761)
        {
            _110 = _1980;
        }
        float _111 = _110;
        if (_2763)
        {
            _111 = _1989;
        }
        float _112 = _2069;
        if (_2761)
        {
            _112 = _2087;
        }
        float _2774 = 1.0 / _111;
        float _113 = _2057;
        if (_2761)
        {
            _113 = _2078;
        }
        float _114 = _112;
        if (_2763)
        {
            _114 = _2114;
        }
        float _115 = _2096;
        if (_2761)
        {
            _115 = _2123;
        }
        float _116 = _113;
        if (_2763)
        {
            _116 = _2105;
        }
        float _2789 = roundEven(float(_99));
        float _2803 = isnan(_2789) ? 0.0 : intBitsToFloat((_2789 >= 65536.0) ? 65535 : ((_2789 < 0.0) ? 0 : int(uint(_2789))));
        float _117 = _115;
        if (_2763)
        {
            _117 = _2132;
        }
        float _2809 = _2774 * _114;
        float _2812 = spvNClamp(_2809, 0.0, 1.0);
        float _2817 = fma(_2774, _116, _2152);
        float _2822 = fma(_2774, _116, _2168);
        float _2827 = fma(_2774, _117, _2179);
        float _2832 = fma(_2774, _117, _2192);
        uint _2836 = _157 >> 20u;
        uint _2837 = uint(int(_157) & 1048575);
        float _2853 = float(int(floatBitsToUint(_2803)));
        float _2855 = isnan(_2822) ? 0.0 : _2822;
        float _2857 = isnan(_2827) ? 0.0 : _2827;
        vec2 _2860 = vec2(_2855, _2857);
        uint _2867 = _157 >> 20u;
        uint _2868 = uint(int(_157) & 1048575);
        float _2884 = float(int(floatBitsToUint(_2803)));
        float _2886 = isnan(_2817) ? 0.0 : _2817;
        float _2888 = isnan(_2827) ? 0.0 : _2827;
        vec2 _2891 = vec2(_2886, _2888);
        uint _2898 = _157 >> 20u;
        uint _2899 = uint(int(_157) & 1048575);
        float _2915 = float(int(floatBitsToUint(_2803)));
        float _2917 = isnan(_2817) ? 0.0 : _2817;
        float _2919 = isnan(_2832) ? 0.0 : _2832;
        vec2 _2922 = vec2(_2917, _2919);
        uint _2929 = _157 >> 20u;
        uint _2930 = uint(int(_157) & 1048575);
        float _2946 = float(int(floatBitsToUint(_2803)));
        float _2948 = isnan(_2822) ? 0.0 : _2822;
        float _2950 = isnan(_2832) ? 0.0 : _2832;
        vec2 _2953 = vec2(_2948, _2950);
        float _2960 = textureGrad(nonuniformEXT(sampler2DArrayShadow(_55[(_2868 <= 1048575u) ? _2868 : 1048575u], _56[(_2867 <= 4095u) ? _2867 : 4095u])), vec4(vec3(_2886, _2888, isnan(_2884) ? 0.0 : _2884), _2812), dFdxCoarse(_2891), dFdyCoarse(_2891)) + textureGrad(nonuniformEXT(sampler2DArrayShadow(_55[(_2837 <= 1048575u) ? _2837 : 1048575u], _56[(_2836 <= 4095u) ? _2836 : 4095u])), vec4(vec3(_2855, _2857, isnan(_2853) ? 0.0 : _2853), _2812), dFdxCoarse(_2860), dFdyCoarse(_2860));
        float _2964 = _2960 + textureGrad(nonuniformEXT(sampler2DArrayShadow(_55[(_2899 <= 1048575u) ? _2899 : 1048575u], _56[(_2898 <= 4095u) ? _2898 : 4095u])), vec4(vec3(_2917, _2919, isnan(_2915) ? 0.0 : _2915), _2812), dFdxCoarse(_2922), dFdyCoarse(_2922));
        float _2968 = _2964 + textureGrad(nonuniformEXT(sampler2DArrayShadow(_55[(_2930 <= 1048575u) ? _2930 : 1048575u], _56[(_2929 <= 4095u) ? _2929 : 4095u])), vec4(vec3(_2948, _2950, isnan(_2946) ? 0.0 : _2946), _2812), dFdxCoarse(_2953), dFdyCoarse(_2953));
        _109 = fma(fma(_2968, 0.25, -_2730), _100, _2730);
    }
    float _2986 = textureGrad(nonuniformEXT(sampler2D(_45[(_2457 <= 1048575u) ? _2457 : 1048575u], _50[(_2456 <= 4095u) ? _2456 : 4095u])), vec2(_59.x, _59.y), vec2(_173, _183), vec2(_176, _186)).x + (-1.0);
    float _2992 = (-_109) + 1.0;
    float _3005 = spvNMin(fma(spvNClamp(fma(_1439, uintBitsToFloat(_2718._m0[2].x), -uintBitsToFloat(_2710._m0[2].y)), 0.0, 1.0), _2992, _109), fma(spvNClamp(fma(_1439, uintBitsToFloat(_2740._m0[1].x), -uintBitsToFloat(_2733._m0[1].y)), 0.0, 1.0), _2986, 1.0));
    uint _3011 = _23(_30._m0)._m0[100u].x;
    float _3012 = uintBitsToFloat(_3011);
    int _118 = floatBitsToInt(_2567);
    int _119 = floatBitsToInt(_3005);
    int _120 = 1065353216;
    int _121 = 1065353216;
    if (_3011 != 0u)
    {
        int _3020 = floatBitsToInt(_3012) & 255;
        int _122 = floatBitsToInt(_2567);
        if (uint(_3020) != 0u)
        {
            int _3029 = (123 - _3020) << 23;
            float _3036 = spvNClamp(_2567, 0.0, 1.0) * uintBitsToFloat(uint((_3020 + 131) << 23));
            float _3039 = floor(_3036);
            float _123;
            if (uint(_3020) > 10u)
            {
                float _3047 = _3039 * 0.0625;
                float _3050 = floor(_3047);
                float _3057 = _3047 + (-_3050);
                float _3062 = _3039 * uintBitsToFloat(uint(_3029));
                float _3069 = _3057 + (-_3062);
                float _3072 = _3069 + (-0.5);
                float _3079 = _3050 + ceil(_3072);
                _123 = _3079;
            }
            else
            {
                float _3082 = _3039 * 0.0625;
                float _3085 = _3082 + (-0.5);
                float _3090 = _3039 * uintBitsToFloat(uint(_3029));
                float _3097 = _3085 + (-_3090);
                _123 = ceil(_3097);
            }
            float _3110 = _123 / float(uint((1 << _3020) - 1));
            _122 = floatBitsToInt(_3110);
        }
        int _3115 = floatBitsToInt(_3012) & 255;
        int _124 = floatBitsToInt(_3005);
        if (uint(_3115) != 0u)
        {
            int _3124 = (123 - _3115) << 23;
            float _3131 = spvNClamp(_3005, 0.0, 1.0) * uintBitsToFloat(uint((_3115 + 131) << 23));
            float _3134 = floor(_3131);
            float _125;
            if (uint(_3115) > 10u)
            {
                float _3142 = _3134 * 0.0625;
                float _3145 = floor(_3142);
                float _3152 = _3142 + (-_3145);
                float _3157 = _3134 * uintBitsToFloat(uint(_3124));
                float _3164 = _3152 + (-_3157);
                float _3167 = _3164 + (-0.5);
                float _3174 = _3145 + ceil(_3167);
                _125 = _3174;
            }
            else
            {
                float _3177 = _3134 * 0.0625;
                float _3180 = _3177 + (-0.5);
                float _3185 = _3134 * uintBitsToFloat(uint(_3124));
                float _3192 = _3180 + (-_3185);
                _125 = ceil(_3192);
            }
            float _3205 = _125 / float(uint((1 << _3115) - 1));
            _124 = floatBitsToInt(_3205);
        }
        int _3210 = floatBitsToInt(_3012) & 255;
        int _126 = 1065353216;
        if (uint(_3210) != 0u)
        {
            int _3218 = (123 - _3210) << 23;
            float _3221 = 1.0 * uintBitsToFloat(uint((_3210 + 131) << 23));
            float _3224 = floor(_3221);
            float _127;
            if (uint(_3210) > 10u)
            {
                float _3232 = _3224 * 0.0625;
                float _3235 = floor(_3232);
                float _3242 = _3232 + (-_3235);
                float _3247 = _3224 * uintBitsToFloat(uint(_3218));
                float _3254 = _3242 + (-_3247);
                float _3257 = _3254 + (-0.5);
                float _3264 = _3235 + ceil(_3257);
                _127 = _3264;
            }
            else
            {
                float _3267 = _3224 * 0.0625;
                float _3270 = _3267 + (-0.5);
                float _3275 = _3224 * uintBitsToFloat(uint(_3218));
                float _3282 = _3270 + (-_3275);
                _127 = ceil(_3282);
            }
            float _3295 = _127 / float(uint((1 << _3210) - 1));
            _126 = floatBitsToInt(_3295);
        }
        int _3301 = int(_3011 >> 8u) & 255;
        int _128 = 1065353216;
        if (uint(_3301) != 0u)
        {
            if (uint(_3301) == 2u)
            {
                float _3311 = floor(16384.0);
                float _3314 = _3311 * 0.0625;
                float _3317 = _3314 + (-0.5);
                float _3320 = _3311 * 6.103515625e-05;
                float _3327 = _3317 + (-_3320);
                float _3330 = ceil(_3327);
                float _3336 = 0.0 + ((_3330 < 192.0) ? 0.0 : 1.0);
                float _3343 = _3336 + ((_3330 < 512.0) ? 0.0 : 1.0);
                float _3350 = _3343 + ((_3330 < 832.0) ? 0.0 : 1.0);
                float _3353 = _3350 / 3.0;
                _128 = floatBitsToInt(_3353);
            }
            else
            {
                int _3359 = (123 - _3301) << 23;
                float _3362 = 1.0 * uintBitsToFloat(uint((_3301 + 131) << 23));
                float _3365 = floor(_3362);
                float _129;
                if (uint(_3301) > 10u)
                {
                    float _3373 = _3365 * 0.0625;
                    float _3376 = floor(_3373);
                    float _3383 = _3373 + (-_3376);
                    float _3388 = _3365 * uintBitsToFloat(uint(_3359));
                    float _3395 = _3383 + (-_3388);
                    float _3398 = _3395 + (-0.5);
                    float _3405 = _3376 + ceil(_3398);
                    _129 = _3405;
                }
                else
                {
                    float _3408 = _3365 * 0.0625;
                    float _3411 = _3408 + (-0.5);
                    float _3416 = _3365 * uintBitsToFloat(uint(_3359));
                    float _3423 = _3411 + (-_3416);
                    _129 = ceil(_3423);
                }
                float _3436 = _129 / float(uint((1 << _3301) - 1));
                _128 = floatBitsToInt(_3436);
            }
        }
        _118 = _122;
        _119 = _124;
        _120 = _126;
        _121 = _128;
    }
    _62.x = uintBitsToFloat(uint(_118));
    _62.y = uintBitsToFloat(uint(_119));
    _62.z = uintBitsToFloat(uint(_120));
    _62.w = uintBitsToFloat(uint(_121));
}

