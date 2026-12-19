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
layout(set = 5, binding = 0) uniform samplerShadow _56[4096];
layout(set = 6, binding = 0) uniform texture2D _61[1048576];

layout(location = 1) noperspective in vec4 _64;
layout(location = 0, index = 0) out vec4 _67;
layout(location = 0) noperspective in vec4 _69;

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
    uint _163 = uint(_30._m6[11u]);
    uint _167 = uint(_30._m6[12u]);
    uint _171 = uint(_30._m6[13u]);
    uint _175 = uint(_30._m6[14u]);
    uint _179 = uint(_30._m6[15u]);
    uint64_t _186 = _11(_30._m1[1u])._m0[8u];
    uint _187 = uint(_186);
    uint _201 = _163 >> 20u;
    uint _202 = uint(int(_163) & 1048575);
    float _220 = isnan(_64.x) ? 0.0 : _64.x;
    float _222 = isnan(_64.y) ? 0.0 : _64.y;
    vec2 _223 = vec2(_220, _222);
    vec2 _224 = dFdxCoarse(_223);
    vec2 _225 = dFdyCoarse(_223);
    vec4 _227 = texture(nonuniformEXT(sampler2D(_45[(_202 <= 1048575u) ? _202 : 1048575u], _50[(_201 <= 4095u) ? _201 : 4095u])), vec2(_220, _222));
    float _228 = _227.x;
    _17 _233 = _20(_30._m6[8u])._m0[4u];
    _17 _243 = _20(_30._m6[8u])._m0[4u];
    bool _253 = _228 >= 1.0;
    if (_253)
    {
        discard;
    }
    uint _258 = _163 >> 20u;
    uint _259 = uint(int(_163) & 1048575);
    vec3 _275 = textureGather(nonuniformEXT(sampler2D(_45[(_259 <= 1048575u) ? _259 : 1048575u], _50[(_258 <= 4095u) ? _258 : 4095u])), vec2(fma(0.25, uintBitsToFloat(_233._m0[2].z), _64.x), fma(0.25, uintBitsToFloat(_243._m0[2].w), _64.y))).xzw;
    float _282 = _64.x + (-0.5);
    if (_253)
    {
        uint _292 = _23(_30._m0)._m0[100u].x;
        float _293 = uintBitsToFloat(_292);
        int _74 = 0;
        int _75 = 0;
        int _76 = 0;
        int _77 = 0;
        if (_292 != 0u)
        {
            int _301 = floatBitsToInt(_293) & 255;
            int _78 = 0;
            if (uint(_301) != 0u)
            {
                int _315 = (123 - _301) << 23;
                float _316 = spvNClamp(0.0, 0.0, 1.0);
                float _321 = _316 * uintBitsToFloat(uint((_301 + 131) << 23));
                float _324 = floor(_321);
                float _80;
                if (uint(_301) > 10u)
                {
                    float _334 = _324 * 0.0625;
                    float _337 = floor(_334);
                    float _344 = _334 + (-_337);
                    float _349 = _324 * uintBitsToFloat(uint(_315));
                    float _356 = _344 + (-_349);
                    float _359 = _356 + (-0.5);
                    float _366 = _337 + ceil(_359);
                    _80 = _366;
                }
                else
                {
                    float _369 = _324 * 0.0625;
                    float _372 = _369 + (-0.5);
                    float _377 = _324 * uintBitsToFloat(uint(_315));
                    float _384 = _372 + (-_377);
                    _80 = ceil(_384);
                }
                float _398 = _80 / float(uint((1 << _301) - 1));
                _78 = floatBitsToInt(_398);
            }
            int _403 = floatBitsToInt(_293) & 255;
            int _81 = 0;
            if (uint(_403) != 0u)
            {
                int _411 = (123 - _403) << 23;
                float _412 = spvNClamp(0.0, 0.0, 1.0);
                float _417 = _412 * uintBitsToFloat(uint((_403 + 131) << 23));
                float _420 = floor(_417);
                float _82;
                if (uint(_403) > 10u)
                {
                    float _428 = _420 * 0.0625;
                    float _431 = floor(_428);
                    float _438 = _428 + (-_431);
                    float _443 = _420 * uintBitsToFloat(uint(_411));
                    float _450 = _438 + (-_443);
                    float _453 = _450 + (-0.5);
                    float _460 = _431 + ceil(_453);
                    _82 = _460;
                }
                else
                {
                    float _463 = _420 * 0.0625;
                    float _466 = _463 + (-0.5);
                    float _471 = _420 * uintBitsToFloat(uint(_411));
                    float _478 = _466 + (-_471);
                    _82 = ceil(_478);
                }
                float _491 = _82 / float(uint((1 << _403) - 1));
                _81 = floatBitsToInt(_491);
            }
            int _496 = floatBitsToInt(_293) & 255;
            int _83 = 0;
            if (uint(_496) != 0u)
            {
                int _504 = (123 - _496) << 23;
                float _505 = spvNClamp(0.0, 0.0, 1.0);
                float _510 = _505 * uintBitsToFloat(uint((_496 + 131) << 23));
                float _513 = floor(_510);
                float _84;
                if (uint(_496) > 10u)
                {
                    float _521 = _513 * 0.0625;
                    float _524 = floor(_521);
                    float _531 = _521 + (-_524);
                    float _536 = _513 * uintBitsToFloat(uint(_504));
                    float _543 = _531 + (-_536);
                    float _546 = _543 + (-0.5);
                    float _553 = _524 + ceil(_546);
                    _84 = _553;
                }
                else
                {
                    float _556 = _513 * 0.0625;
                    float _559 = _556 + (-0.5);
                    float _564 = _513 * uintBitsToFloat(uint(_504));
                    float _571 = _559 + (-_564);
                    _84 = ceil(_571);
                }
                float _584 = _84 / float(uint((1 << _496) - 1));
                _83 = floatBitsToInt(_584);
            }
            int _590 = int(_292 >> 8u) & 255;
            int _85 = 0;
            if (uint(_590) != 0u)
            {
                if (uint(_590) == 2u)
                {
                    float _601 = spvNClamp(0.0, 0.0, 1.0);
                    float _606 = _601 * 16384.0;
                    float _609 = floor(_606);
                    float _612 = _609 * 0.0625;
                    float _615 = _612 + (-0.5);
                    float _620 = _609 * 6.103515625e-05;
                    float _627 = _615 + (-_620);
                    float _630 = ceil(_627);
                    float _638 = 0.0 + ((_630 < 192.0) ? 0.0 : 1.0);
                    float _647 = _638 + ((_630 < 512.0) ? 0.0 : 1.0);
                    float _656 = _647 + ((_630 < 832.0) ? 0.0 : 1.0);
                    float _661 = _656 / 3.0;
                    _85 = floatBitsToInt(_661);
                }
                else
                {
                    int _667 = (123 - _590) << 23;
                    float _668 = spvNClamp(0.0, 0.0, 1.0);
                    float _673 = _668 * uintBitsToFloat(uint((_590 + 131) << 23));
                    float _676 = floor(_673);
                    float _86;
                    if (uint(_590) > 10u)
                    {
                        float _684 = _676 * 0.0625;
                        float _687 = floor(_684);
                        float _694 = _684 + (-_687);
                        float _699 = _676 * uintBitsToFloat(uint(_667));
                        float _706 = _694 + (-_699);
                        float _709 = _706 + (-0.5);
                        float _716 = _687 + ceil(_709);
                        _86 = _716;
                    }
                    else
                    {
                        float _719 = _676 * 0.0625;
                        float _722 = _719 + (-0.5);
                        float _727 = _676 * uintBitsToFloat(uint(_667));
                        float _734 = _722 + (-_727);
                        _86 = ceil(_734);
                    }
                    float _747 = _86 / float(uint((1 << _590) - 1));
                    _85 = floatBitsToInt(_747);
                }
            }
            _74 = _78;
            _75 = _81;
            _76 = _83;
            _77 = _85;
        }
        _67.x = uintBitsToFloat(uint(_74));
        _67.y = uintBitsToFloat(uint(_75));
        _67.z = uintBitsToFloat(uint(_76));
        _67.w = uintBitsToFloat(uint(_77));
        return;
    }
    float _769 = _64.y + (-0.5);
    _17 _773 = _20(_30._m6[8u])._m0[1u];
    float _780 = fma(uintBitsToFloat(_773._m0[3].z), 0.5, _282);
    _17 _784 = _20(_30._m6[8u])._m0[2u];
    float _789 = fma(uintBitsToFloat(_784._m0[0].z), -0.5, _769);
    _17 _793 = _20(_30._m6[8u])._m0[4u];
    float _799 = uintBitsToFloat(_793._m0[1].x) * (-2.0);
    _17 _802 = _20(_30._m6[8u])._m0[4u];
    float _807 = _780 + uintBitsToFloat(_802._m0[2].z);
    _17 _810 = _20(_30._m6[8u])._m0[4u];
    float _818 = _780 + (-uintBitsToFloat(_810._m0[2].z));
    _17 _822 = _20(_30._m6[8u])._m0[4u];
    float _828 = uintBitsToFloat(_822._m0[1].y) * 2.0;
    float _832 = _799 * _780;
    _17 _836 = _20(_30._m6[8u])._m0[4u];
    _17 _841 = _20(_30._m6[8u])._m0[3u];
    float _847 = fma(_275.z, uintBitsToFloat(_836._m0[0].x), uintBitsToFloat(_841._m0[2].x));
    float _851 = _799 * _807;
    float _855 = _799 * _818;
    _17 _858 = _20(_30._m6[8u])._m0[4u];
    float _863 = _789 + uintBitsToFloat(_858._m0[2].w);
    _17 _866 = _20(_30._m6[8u])._m0[4u];
    float _874 = _789 + (-uintBitsToFloat(_866._m0[2].w));
    float _878 = _828 * _789;
    _17 _881 = _20(_30._m6[8u])._m0[4u];
    _17 _885 = _20(_30._m6[8u])._m0[3u];
    float _891 = fma(_275.y, uintBitsToFloat(_881._m0[0].x), uintBitsToFloat(_885._m0[2].x));
    float _898 = _832 * (-_847);
    _17 _901 = _20(_30._m6[8u])._m0[4u];
    _17 _905 = _20(_30._m6[8u])._m0[3u];
    float _911 = fma(_275.x, uintBitsToFloat(_901._m0[0].x), uintBitsToFloat(_905._m0[2].x));
    float _915 = _828 * _863;
    float _919 = _828 * _874;
    float _926 = _878 * (-_847);
    float _937 = fma(_851, -_891, -_898);
    float _948 = fma(_855, -_911, -_898);
    float _959 = fma(_832, -_911, -_898);
    float _966 = _847 + (-_891);
    float _977 = fma(_832, -_891, -_898);
    float _988 = fma(_878, -_891, -_926);
    float _999 = fma(_878, -_911, -_926);
    float _1003 = _937 * _966;
    float _1014 = fma(_919, -_891, -_926);
    float _1018 = _988 * _977;
    float _1025 = _847 + (-_911);
    float _1036 = fma(_915, -_911, -_926);
    float _1040 = _959 * _999;
    float _1048 = fma(_966, _977, -_1003);
    float _1056 = fma(_937, _1014, -_1018);
    float _1060 = _966 * _1014;
    float _1064 = _1025 * _948;
    float _1072 = fma(_1036, _948, -_1040);
    float _1076 = _1036 * _1025;
    float _1080 = _966 * _959;
    float _1088 = fma(_988, _966, -_1060);
    float _1092 = _1048 * _1048;
    float _1100 = fma(_959, _1025, -_1064);
    float _1108 = fma(_1025, _999, -_1076);
    float _1116 = fma(_937, _1025, -_1080);
    float _1120 = _988 * _1025;
    float _1129 = _1100 * _1100;
    float _1133 = _937 * _1036;
    float _1141 = fma(_966, _1036, -_1120);
    float _1155 = _1116 * _1116;
    float _1163 = fma(_988, _959, -_1133);
    float _1179 = inversesqrt(fma(_1056, _1056, fma(_1088, _1088, _1092)));
    float _1187 = inversesqrt(fma(_1072, _1072, fma(_1108, _1108, _1129)));
    float _1190 = inversesqrt(fma(_1163, _1163, fma(_1141, _1141, _1155)));
    float _1194 = _1048 * _1179;
    float _1198 = _1088 * _1179;
    float _1202 = _1056 * _1179;
    float _1216 = _1072 * _1187;
    float _1225 = _1163 * _1190;
    float _1235 = fma(_1116, _1190, fma(_1100, _1187, _1194)) * 0.3333333432674407958984375;
    _17 _1240 = _20(_30._m6[9u])._m0[28u];
    _17 _1248 = _20(_30._m6[9u])._m0[28u];
    float _1253 = (-uintBitsToFloat(_1240._m0[0].x)) + uintBitsToFloat(_1248._m0[0].y);
    float _1260 = fma(_1141, _1190, fma(_1108, _1187, _1198)) * 0.3333333432674407958984375;
    float _1264 = _1235 * _1235;
    float _1268 = spvNMax(_1216, spvNMax(_1202, _1225));
    float _1281 = inversesqrt(fma(_1268, _1268, fma(_1260, _1260, _1264)));
    float _1285 = _1235 * _1281;
    float _1289 = _1260 * _1281;
    float _1293 = _1268 * _1281;
    _17 _1300 = _20(_30._m6[8u])._m0[2u];
    float _1305 = _1285 * uintBitsToFloat(_1300._m0[3].y);
    _17 _1309 = _20(_30._m6[8u])._m0[3u];
    float _1314 = _1285 * uintBitsToFloat(_1309._m0[0].y);
    _17 _1318 = _20(_30._m6[8u])._m0[3u];
    float _1323 = _1285 * uintBitsToFloat(_1318._m0[1].y);
    _17 _1327 = _20(_30._m6[8u])._m0[2u];
    _17 _1337 = _20(_30._m6[8u])._m0[3u];
    _17 _1347 = _20(_30._m6[8u])._m0[3u];
    _17 _1357 = _20(_30._m6[8u])._m0[2u];
    float _1363 = fma(_1293, uintBitsToFloat(_1357._m0[3].z), fma(_1289, uintBitsToFloat(_1327._m0[3].x), _1305));
    _17 _1366 = _20(_30._m6[8u])._m0[4u];
    _17 _1370 = _20(_30._m6[8u])._m0[3u];
    float _1376 = fma(_228, uintBitsToFloat(_1366._m0[0].x), uintBitsToFloat(_1370._m0[2].x));
    _17 _1380 = _20(_30._m6[8u])._m0[3u];
    float _1386 = fma(_1293, uintBitsToFloat(_1380._m0[0].z), fma(_1289, uintBitsToFloat(_1337._m0[0].x), _1314));
    _17 _1390 = _20(_30._m6[8u])._m0[3u];
    float _1396 = fma(_1293, uintBitsToFloat(_1390._m0[1].z), fma(_1289, uintBitsToFloat(_1347._m0[1].x), _1323));
    _17 _1400 = _20(_30._m6[9u])._m0[5u];
    float _1405 = _1363 * uintBitsToFloat(_1400._m0[3].x);
    float _1412 = _1376 * (-_69.y);
    _17 _1417 = _20(_30._m6[8u])._m0[197u];
    bool _1422 = _1376 > uintBitsToFloat(_1417._m0[1].y);
    _17 _1431 = _20(_30._m6[9u])._m0[5u];
    _17 _1441 = _20(_30._m6[8u])._m0[197u];
    _17 _1448 = _20(_30._m6[8u])._m0[3u];
    float _1453 = _1412 * uintBitsToFloat(_1448._m0[1].y);
    _17 _1462 = _20(_30._m6[9u])._m0[5u];
    _17 _1475 = _20(_30._m6[8u])._m0[197u];
    int _87 = 2;
    if (!_1422)
    {
        _87 = 1;
    }
    int _88 = _87;
    if (!(_1376 > uintBitsToFloat(_1441._m0[1].x)))
    {
        _88 = (!_1422) ? 0 : 1;
    }
    int _89 = _88 + 1;
    if (!(_1376 > uintBitsToFloat(_1475._m0[1].z)))
    {
        _89 = _88;
    }
    _17 _1503 = _20(_30._m6[9u])._m0[28u];
    float _1508 = log2(abs(spvNClamp(fma(-_1396, uintBitsToFloat(_1462._m0[3].z), fma(-_1386, uintBitsToFloat(_1431._m0[3].y), -_1405)), 0.0, 1.0))) * uintBitsToFloat(_1503._m0[0].z);
    int _1514 = min(_89, 2) << 4;
    bool _1519 = uint(_1514) == 0u;
    bool _1522 = uint(_1514) == 16u;
    bool _1525 = uint(_1514) == 32u;
    float _1531 = _1376 * (-_69.x);
    _17 _1534 = _20(_30._m6[8u])._m0[2u];
    float _1539 = _1412 * uintBitsToFloat(_1534._m0[3].y);
    _17 _1542 = _20(_30._m6[8u])._m0[3u];
    _17 _1551 = _20(_30._m6[8u])._m0[2u];
    _17 _1560 = _20(_30._m6[9u])._m0[28u];
    _17 _1569 = _20(_30._m6[8u])._m0[3u];
    float _1574 = _1412 * uintBitsToFloat(_1569._m0[0].y);
    _17 _1578 = _20(_30._m6[9u])._m0[16u];
    _17 _1589 = _20(_30._m6[8u])._m0[2u];
    _17 _1601 = _20(_30._m6[8u])._m0[3u];
    _17 _1610 = _20(_30._m6[8u])._m0[3u];
    float _1620 = fma(_1376, uintBitsToFloat(_1578._m0[2].z), 1.0) * fma(exp2(_1508), _1253, uintBitsToFloat(_1560._m0[0].x));
    _17 _1624 = _20(_30._m6[8u])._m0[2u];
    float _1629 = fma(-_1376, uintBitsToFloat(_1589._m0[3].z), fma(_1531, uintBitsToFloat(_1551._m0[3].x), _1539)) + uintBitsToFloat(_1624._m0[3].w);
    _17 _1633 = _20(_30._m6[8u])._m0[3u];
    float _1638 = fma(-_1376, uintBitsToFloat(_1601._m0[1].z), fma(_1531, uintBitsToFloat(_1542._m0[1].x), _1453)) + uintBitsToFloat(_1633._m0[1].w);
    _17 _1644 = _20(_30._m6[8u])._m0[3u];
    float _1655 = fma(_1289, _1620, _1531);
    float _1660 = fma(_1363, _1620, _1629);
    float _1665 = fma(_1396, _1620, _1638);
    _17 _1669 = _20(_30._m6[8u])._m0[3u];
    float _1674 = fma(-_1376, uintBitsToFloat(_1644._m0[0].z), fma(_1531, uintBitsToFloat(_1610._m0[0].x), _1574)) + uintBitsToFloat(_1669._m0[0].w);
    float _1679 = fma(_1285, _1620, _1412);
    float _1687 = fma(_1293, _1620, -_1376);
    float _1692 = fma(_1386, _1620, _1674);
    _17 _1697 = _20(_30._m6[8u])._m0[193u];
    float _1702 = _1679 * uintBitsToFloat(_1697._m0[3].y);
    _17 _1707 = _20(_30._m6[8u])._m0[194u];
    float _1712 = _1679 * uintBitsToFloat(_1707._m0[3].y);
    _17 _1717 = _20(_30._m6[8u])._m0[195u];
    float _1722 = _1679 * uintBitsToFloat(_1717._m0[1].y);
    _17 _1726 = _20(_30._m6[8u])._m0[197u];
    float _1731 = _1692 * uintBitsToFloat(_1726._m0[3].y);
    _17 _1736 = _20(_30._m6[8u])._m0[198u];
    float _1741 = _1692 * uintBitsToFloat(_1736._m0[0].y);
    _17 _1745 = _20(_30._m6[8u])._m0[198u];
    float _1750 = _1692 * uintBitsToFloat(_1745._m0[1].y);
    _17 _1754 = _20(_30._m6[8u])._m0[198u];
    float _1759 = _1692 * uintBitsToFloat(_1754._m0[2].y);
    _17 _1763 = _20(_30._m6[8u])._m0[197u];
    float _1769 = fma(_1660, uintBitsToFloat(_1763._m0[3].x), _1731);
    _17 _1773 = _20(_30._m6[8u])._m0[198u];
    float _1779 = fma(_1660, uintBitsToFloat(_1773._m0[0].x), _1741);
    _17 _1783 = _20(_30._m6[8u])._m0[198u];
    _17 _1793 = _20(_30._m6[8u])._m0[198u];
    float _1799 = fma(_1660, uintBitsToFloat(_1793._m0[2].x), _1759);
    _17 _1803 = _20(_30._m6[8u])._m0[195u];
    float _1808 = _1679 * uintBitsToFloat(_1803._m0[3].y);
    _17 _1812 = _20(_30._m6[8u])._m0[193u];
    _17 _1822 = _20(_30._m6[8u])._m0[194u];
    _17 _1832 = _20(_30._m6[8u])._m0[193u];
    float _1837 = _1679 * uintBitsToFloat(_1832._m0[0].y);
    _17 _1841 = _20(_30._m6[8u])._m0[195u];
    _17 _1851 = _20(_30._m6[8u])._m0[193u];
    _17 _1861 = _20(_30._m6[8u])._m0[194u];
    _17 _1871 = _20(_30._m6[8u])._m0[193u];
    float _1876 = _1679 * uintBitsToFloat(_1871._m0[1].y);
    _17 _1880 = _20(_30._m6[8u])._m0[193u];
    float _1885 = _1679 * uintBitsToFloat(_1880._m0[2].y);
    _17 _1889 = _20(_30._m6[8u])._m0[194u];
    float _1894 = _1679 * uintBitsToFloat(_1889._m0[0].y);
    _17 _1898 = _20(_30._m6[8u])._m0[194u];
    float _1903 = _1679 * uintBitsToFloat(_1898._m0[1].y);
    _17 _1907 = _20(_30._m6[8u])._m0[194u];
    float _1912 = _1679 * uintBitsToFloat(_1907._m0[2].y);
    _17 _1916 = _20(_30._m6[8u])._m0[195u];
    float _1921 = _1679 * uintBitsToFloat(_1916._m0[0].y);
    _17 _1925 = _20(_30._m6[8u])._m0[195u];
    float _1930 = _1679 * uintBitsToFloat(_1925._m0[2].y);
    _17 _1934 = _20(_30._m6[8u])._m0[195u];
    _17 _1944 = _20(_30._m6[8u])._m0[193u];
    float _1949 = fma(_1687, uintBitsToFloat(_1851._m0[3].z), fma(_1655, uintBitsToFloat(_1812._m0[3].x), _1702)) + uintBitsToFloat(_1944._m0[3].w);
    _17 _1953 = _20(_30._m6[8u])._m0[195u];
    _17 _1963 = _20(_30._m6[8u])._m0[194u];
    float _1968 = fma(_1687, uintBitsToFloat(_1861._m0[3].z), fma(_1655, uintBitsToFloat(_1822._m0[3].x), _1712)) + uintBitsToFloat(_1963._m0[3].w);
    _17 _1972 = _20(_30._m6[8u])._m0[193u];
    _17 _1982 = _20(_30._m6[8u])._m0[193u];
    _17 _1992 = _20(_30._m6[8u])._m0[193u];
    _17 _2002 = _20(_30._m6[8u])._m0[194u];
    _17 _2012 = _20(_30._m6[8u])._m0[194u];
    _17 _2022 = _20(_30._m6[8u])._m0[194u];
    _17 _2032 = _20(_30._m6[8u])._m0[195u];
    _17 _2042 = _20(_30._m6[8u])._m0[195u];
    _17 _2052 = _20(_30._m6[8u])._m0[195u];
    float _2057 = fma(_1687, uintBitsToFloat(_1934._m0[3].z), fma(_1655, uintBitsToFloat(_1841._m0[3].x), _1808)) + uintBitsToFloat(_2052._m0[3].w);
    _17 _2061 = _20(_30._m6[8u])._m0[197u];
    _17 _2071 = _20(_30._m6[8u])._m0[198u];
    _17 _2081 = _20(_30._m6[8u])._m0[198u];
    _17 _2091 = _20(_30._m6[8u])._m0[198u];
    float _90 = _1665;
    if (_1519)
    {
        _90 = _1949;
    }
    _17 _2104 = _20(_30._m6[8u])._m0[193u];
    _17 _2114 = _20(_30._m6[8u])._m0[193u];
    _17 _2124 = _20(_30._m6[8u])._m0[193u];
    _17 _2134 = _20(_30._m6[8u])._m0[194u];
    _17 _2144 = _20(_30._m6[8u])._m0[194u];
    _17 _2154 = _20(_30._m6[8u])._m0[194u];
    _17 _2164 = _20(_30._m6[8u])._m0[195u];
    _17 _2174 = _20(_30._m6[8u])._m0[195u];
    _17 _2184 = _20(_30._m6[8u])._m0[195u];
    float _91 = _90;
    if (_1522)
    {
        _91 = _1968;
    }
    _17 _2197 = _20(_30._m6[8u])._m0[193u];
    float _2202 = fma(_1687, uintBitsToFloat(_2104._m0[0].z), fma(_1655, uintBitsToFloat(_1972._m0[0].x), _1837)) + uintBitsToFloat(_2197._m0[0].w);
    _17 _2209 = _20(_30._m6[8u])._m0[193u];
    float _2214 = fma(_1687, uintBitsToFloat(_2114._m0[1].z), fma(_1655, uintBitsToFloat(_1982._m0[1].x), _1876)) + uintBitsToFloat(_2209._m0[1].w);
    float _92 = _91;
    if (_1525)
    {
        _92 = _2057;
    }
    _17 _2221 = _20(_30._m6[8u])._m0[194u];
    float _2226 = fma(_1687, uintBitsToFloat(_2134._m0[0].z), fma(_1655, uintBitsToFloat(_2002._m0[0].x), _1894)) + uintBitsToFloat(_2221._m0[0].w);
    _17 _2230 = _20(_30._m6[8u])._m0[193u];
    float _2235 = fma(_1687, uintBitsToFloat(_2124._m0[2].z), fma(_1655, uintBitsToFloat(_1992._m0[2].x), _1885)) + uintBitsToFloat(_2230._m0[2].w);
    _17 _2239 = _20(_30._m6[8u])._m0[194u];
    float _2244 = fma(_1687, uintBitsToFloat(_2144._m0[1].z), fma(_1655, uintBitsToFloat(_2012._m0[1].x), _1903)) + uintBitsToFloat(_2239._m0[1].w);
    float _2247 = 1.0 / _92;
    _17 _2251 = _20(_30._m6[8u])._m0[195u];
    float _2256 = fma(_1687, uintBitsToFloat(_2164._m0[0].z), fma(_1655, uintBitsToFloat(_2032._m0[0].x), _1921)) + uintBitsToFloat(_2251._m0[0].w);
    _17 _2260 = _20(_30._m6[8u])._m0[194u];
    float _2265 = fma(_1687, uintBitsToFloat(_2154._m0[2].z), fma(_1655, uintBitsToFloat(_2022._m0[2].x), _1912)) + uintBitsToFloat(_2260._m0[2].w);
    _17 _2269 = _20(_30._m6[8u])._m0[195u];
    float _2274 = fma(_1687, uintBitsToFloat(_2174._m0[1].z), fma(_1655, uintBitsToFloat(_1953._m0[1].x), _1722)) + uintBitsToFloat(_2269._m0[1].w);
    _17 _2278 = _20(_30._m6[8u])._m0[195u];
    float _2283 = fma(_1687, uintBitsToFloat(_2184._m0[2].z), fma(_1655, uintBitsToFloat(_2042._m0[2].x), _1930)) + uintBitsToFloat(_2278._m0[2].w);
    float _93 = _1779;
    if (_1519)
    {
        _93 = _2202;
    }
    _17 _2290 = _20(_30._m6[8u])._m0[197u];
    float _2294 = 0.5 * uintBitsToFloat(_2290._m0[2].x);
    float _2297 = roundEven(float(_89));
    float _2314 = isnan(_2297) ? 0.0 : intBitsToFloat((_2297 >= 65536.0) ? 65535 : ((_2297 < 0.0) ? 0 : int(uint(_2297))));
    float _94 = _1769;
    if (_1519)
    {
        _94 = _2214;
    }
    _17 _2319 = _20(_30._m6[8u])._m0[197u];
    float _2326 = 0.5 * (-uintBitsToFloat(_2319._m0[2].x));
    float _95 = _93;
    if (_1522)
    {
        _95 = _2226;
    }
    _17 _2333 = _20(_30._m6[8u])._m0[197u];
    float _2337 = 0.5 * uintBitsToFloat(_2333._m0[2].y);
    float _96 = _1799;
    if (_1519)
    {
        _96 = _2235;
    }
    _17 _2343 = _20(_30._m6[8u])._m0[197u];
    float _2350 = 0.5 * (-uintBitsToFloat(_2343._m0[2].y));
    float _97 = _94;
    if (_1522)
    {
        _97 = _2244;
    }
    float _98 = _95;
    if (_1525)
    {
        _98 = _2256;
    }
    float _99 = _96;
    if (_1522)
    {
        _99 = _2265;
    }
    float _100 = _97;
    if (_1525)
    {
        _100 = _2274;
    }
    float _2367 = fma(_2247, _98, _2294);
    float _101 = _99;
    if (_1525)
    {
        _101 = _2283;
    }
    float _2375 = fma(_2247, _98, _2326);
    float _2380 = fma(_2247, _100, _2337);
    float _2385 = fma(_2247, _100, _2350);
    float _2389 = _2247 * _101;
    float _2392 = spvNClamp(_2389, 0.0, 1.0);
    uint _2396 = _171 >> 20u;
    uint _2397 = uint(int(_171) & 1048575);
    float _2414 = float(int(floatBitsToUint(_2314)));
    float _2416 = isnan(_2375) ? 0.0 : _2375;
    float _2418 = isnan(_2380) ? 0.0 : _2380;
    vec2 _2421 = vec2(_2416, _2418);
    vec2 _2422 = dFdxCoarse(_2421);
    vec2 _2423 = dFdyCoarse(_2421);
    float _2425 = textureGrad(nonuniformEXT(sampler2DArrayShadow(_55[(_2397 <= 1048575u) ? _2397 : 1048575u], _56[(_2396 <= 4095u) ? _2396 : 4095u])), vec4(vec3(_2416, _2418, isnan(_2414) ? 0.0 : _2414), _2392), _2422, _2423);
    uint _2428 = _171 >> 20u;
    uint _2429 = uint(int(_171) & 1048575);
    float _2445 = float(int(floatBitsToUint(_2314)));
    float _2447 = isnan(_2367) ? 0.0 : _2367;
    float _2449 = isnan(_2380) ? 0.0 : _2380;
    vec2 _2452 = vec2(_2447, _2449);
    vec2 _2453 = dFdxCoarse(_2452);
    vec2 _2454 = dFdyCoarse(_2452);
    uint _2459 = _171 >> 20u;
    uint _2460 = uint(int(_171) & 1048575);
    float _2476 = float(int(floatBitsToUint(_2314)));
    float _2478 = isnan(_2367) ? 0.0 : _2367;
    float _2480 = isnan(_2385) ? 0.0 : _2385;
    vec2 _2483 = vec2(_2478, _2480);
    vec2 _2484 = dFdxCoarse(_2483);
    vec2 _2485 = dFdyCoarse(_2483);
    uint _2490 = _171 >> 20u;
    uint _2491 = uint(int(_171) & 1048575);
    float _2507 = float(int(floatBitsToUint(_2314)));
    float _2509 = isnan(_2375) ? 0.0 : _2375;
    float _2511 = isnan(_2385) ? 0.0 : _2385;
    vec2 _2514 = vec2(_2509, _2511);
    vec2 _2515 = dFdxCoarse(_2514);
    vec2 _2516 = dFdyCoarse(_2514);
    float _2518 = textureGrad(nonuniformEXT(sampler2DArrayShadow(_55[(_2491 <= 1048575u) ? _2491 : 1048575u], _56[(_2490 <= 4095u) ? _2490 : 4095u])), vec4(vec3(_2509, _2511, isnan(_2507) ? 0.0 : _2507), _2392), _2515, _2516);
    bool _2520 = uint(_89) != 0u;
    int _102 = floatBitsToInt(_2375);
    if (!_2520)
    {
        _102 = -1;
    }
    float _2529 = textureGrad(nonuniformEXT(sampler2DArrayShadow(_55[(_2429 <= 1048575u) ? _2429 : 1048575u], _56[(_2428 <= 4095u) ? _2428 : 4095u])), vec4(vec3(_2447, _2449, isnan(_2445) ? 0.0 : _2445), _2392), _2453, _2454) + _2425;
    float _103 = _2425;
    if (!_2520)
    {
        _103 = 0.0;
    }
    int _104 = _102;
    float _105 = _103;
    if (_2520)
    {
        int _2538 = _89 + (-1);
        int _2539 = _2538 << 2;
        bool _2541 = uint(_2539) == 0u;
        bool _2543 = uint(_2539) == 4u;
        bool _2545 = uint(_2539) == 8u;
        bool _2547 = uint(_2539) == 12u;
        float _106 = intBitsToFloat(_2539);
        if (_2541)
        {
            _17 _2553 = _20(_30._m6[9u])._m0[16u];
            _106 = uintBitsToFloat(_2553._m0[1].x);
        }
        float _107 = _106;
        if (_2543)
        {
            _17 _2562 = _20(_30._m6[9u])._m0[16u];
            _107 = uintBitsToFloat(_2562._m0[1].y);
        }
        float _108 = _107;
        if (_2545)
        {
            _17 _2571 = _20(_30._m6[9u])._m0[16u];
            _108 = uintBitsToFloat(_2571._m0[1].z);
        }
        float _109 = _108;
        if (_2547)
        {
            _17 _2580 = _20(_30._m6[9u])._m0[16u];
            _109 = uintBitsToFloat(_2580._m0[1].w);
        }
        float _110 = _2367;
        if (_2541)
        {
            _17 _2588 = _20(_30._m6[8u])._m0[197u];
            _110 = uintBitsToFloat(_2588._m0[1].x);
        }
        float _111 = _110;
        if (_2543)
        {
            _17 _2596 = _20(_30._m6[8u])._m0[197u];
            _111 = uintBitsToFloat(_2596._m0[1].y);
        }
        float _2602 = 1.0 / _109;
        float _112 = _111;
        if (_2545)
        {
            _17 _2607 = _20(_30._m6[8u])._m0[197u];
            _112 = uintBitsToFloat(_2607._m0[1].z);
        }
        float _113 = _112;
        if (_2547)
        {
            _17 _2616 = _20(_30._m6[8u])._m0[197u];
            _113 = uintBitsToFloat(_2616._m0[1].w);
        }
        float _2626 = _1376 + (-_113);
        float _2639 = _2626 * _2602;
        _104 = (!(((_2626 >= _109) || isnan(_2626)) || isnan(_109))) ? _2538 : (-1);
        _105 = spvNClamp(_2639, 0.0, 1.0);
    }
    float _2652 = _2529 + textureGrad(nonuniformEXT(sampler2DArrayShadow(_55[(_2460 <= 1048575u) ? _2460 : 1048575u], _56[(_2459 <= 4095u) ? _2459 : 4095u])), vec4(vec3(_2478, _2480, isnan(_2476) ? 0.0 : _2476), _2392), _2484, _2485);
    _17 _2656 = _20(_30._m6[9u])._m0[16u];
    _17 _2666 = _20(_30._m6[9u])._m0[16u];
    bool _2671 = ((_1376 >= uintBitsToFloat(_2656._m0[0].y)) || isnan(_1376)) || isnan(uintBitsToFloat(_2666._m0[0].y));
    float _2674 = _2652 + _2518;
    float _2677 = _2674 * 0.25;
    float _114 = _2677;
    float _115 = _2518;
    if (uint(_104) != 4294967295u)
    {
        int _2684 = min(_104, 2) << 4;
        bool _2686 = uint(_2684) == 16u;
        bool _2688 = uint(_2684) == 32u;
        float _2693 = roundEven(float(_104));
        float _2707 = isnan(_2693) ? 0.0 : intBitsToFloat((_2693 >= 65536.0) ? 65535 : ((_2693 < 0.0) ? 0 : int(uint(_2693))));
        float _116 = _1949;
        if (_2686)
        {
            _116 = _1968;
        }
        float _117 = _116;
        if (_2688)
        {
            _117 = _2057;
        }
        float _118 = _2235;
        if (_2686)
        {
            _118 = _2265;
        }
        float _119 = _118;
        if (_2688)
        {
            _119 = _2283;
        }
        float _2721 = 1.0 / _117;
        float _120 = _2202;
        if (_2686)
        {
            _120 = _2226;
        }
        float _121 = _2214;
        if (_2686)
        {
            _121 = _2244;
        }
        float _122 = _120;
        if (_2688)
        {
            _122 = _2256;
        }
        float _123 = _121;
        if (_2688)
        {
            _123 = _2274;
        }
        float _2737 = _2721 * _119;
        float _2740 = spvNClamp(_2737, 0.0, 1.0);
        float _2745 = fma(_2721, _122, _2326);
        float _2750 = fma(_2721, _123, _2337);
        float _2755 = fma(_2721, _122, _2294);
        float _2760 = fma(_2721, _123, _2350);
        uint _2764 = _171 >> 20u;
        uint _2765 = uint(int(_171) & 1048575);
        float _2781 = float(int(floatBitsToUint(_2707)));
        float _2783 = isnan(_2745) ? 0.0 : _2745;
        float _2785 = isnan(_2750) ? 0.0 : _2750;
        vec2 _2788 = vec2(_2783, _2785);
        uint _2795 = _171 >> 20u;
        uint _2796 = uint(int(_171) & 1048575);
        float _2812 = float(int(floatBitsToUint(_2707)));
        float _2814 = isnan(_2755) ? 0.0 : _2755;
        float _2816 = isnan(_2750) ? 0.0 : _2750;
        vec2 _2819 = vec2(_2814, _2816);
        uint _2826 = _171 >> 20u;
        uint _2827 = uint(int(_171) & 1048575);
        float _2843 = float(int(floatBitsToUint(_2707)));
        float _2845 = isnan(_2755) ? 0.0 : _2755;
        float _2847 = isnan(_2760) ? 0.0 : _2760;
        vec2 _2850 = vec2(_2845, _2847);
        uint _2857 = _171 >> 20u;
        uint _2858 = uint(int(_171) & 1048575);
        float _2874 = float(int(floatBitsToUint(_2707)));
        float _2876 = isnan(_2745) ? 0.0 : _2745;
        float _2878 = isnan(_2760) ? 0.0 : _2760;
        vec2 _2881 = vec2(_2876, _2878);
        float _2888 = textureGrad(nonuniformEXT(sampler2DArrayShadow(_55[(_2796 <= 1048575u) ? _2796 : 1048575u], _56[(_2795 <= 4095u) ? _2795 : 4095u])), vec4(vec3(_2814, _2816, isnan(_2812) ? 0.0 : _2812), _2740), dFdxCoarse(_2819), dFdyCoarse(_2819)) + textureGrad(nonuniformEXT(sampler2DArrayShadow(_55[(_2765 <= 1048575u) ? _2765 : 1048575u], _56[(_2764 <= 4095u) ? _2764 : 4095u])), vec4(vec3(_2783, _2785, isnan(_2781) ? 0.0 : _2781), _2740), dFdxCoarse(_2788), dFdyCoarse(_2788));
        float _2892 = _2888 + textureGrad(nonuniformEXT(sampler2DArrayShadow(_55[(_2827 <= 1048575u) ? _2827 : 1048575u], _56[(_2826 <= 4095u) ? _2826 : 4095u])), vec4(vec3(_2845, _2847, isnan(_2843) ? 0.0 : _2843), _2740), dFdxCoarse(_2850), dFdyCoarse(_2850));
        float _2896 = _2892 + textureGrad(nonuniformEXT(sampler2DArrayShadow(_55[(_2858 <= 1048575u) ? _2858 : 1048575u], _56[(_2857 <= 4095u) ? _2857 : 4095u])), vec4(vec3(_2876, _2878, isnan(_2874) ? 0.0 : _2874), _2740), dFdxCoarse(_2881), dFdyCoarse(_2881));
        _114 = fma(fma(_2896, 0.25, -_2677), _105, _2677);
        _115 = _2707;
    }
    float _124 = _115;
    if (_2671)
    {
        _124 = 1.0;
    }
    _17 _2917 = _20(_30._m6[8u])._m0[197u];
    float _2922 = fma(_1665, uintBitsToFloat(_2061._m0[3].z), _1769) + uintBitsToFloat(_2917._m0[3].w);
    _17 _2926 = _20(_30._m6[8u])._m0[198u];
    float _2931 = fma(_1665, uintBitsToFloat(_2071._m0[0].z), _1779) + uintBitsToFloat(_2926._m0[0].w);
    _17 _2935 = _20(_30._m6[9u])._m0[16u];
    _17 _2943 = _20(_30._m6[9u])._m0[16u];
    float _2958 = (-_114) + 1.0;
    _17 _2962 = _20(_30._m6[8u])._m0[198u];
    float _2967 = fma(_1665, uintBitsToFloat(_2081._m0[1].z), fma(_1660, uintBitsToFloat(_1783._m0[1].x), _1750)) + uintBitsToFloat(_2962._m0[1].w);
    float _2972 = fma(spvNClamp(fma(_1376, uintBitsToFloat(_2943._m0[2].x), -uintBitsToFloat(_2935._m0[2].y)), 0.0, 1.0), _2958, _114);
    _17 _2976 = _20(_30._m6[8u])._m0[198u];
    float _2981 = fma(_1665, uintBitsToFloat(_2091._m0[2].z), _1799) + uintBitsToFloat(_2976._m0[2].w);
    float _125 = _124;
    if (!_2671)
    {
        uint _2993 = _23(_30._m0)._m0[12u].x;
        float _2997 = gl_FragCoord.y / uintBitsToFloat(_2993);
        uint _3004 = _23(_30._m0)._m0[10u].y;
        float _3011 = _2997 + (-uintBitsToFloat(_3004));
        uint _3020 = _23(_30._m0)._m0[12u].x;
        float _3024 = gl_FragCoord.x / uintBitsToFloat(_3020);
        uint _3031 = _23(_30._m0)._m0[10u].x;
        float _3038 = _3024 + (-uintBitsToFloat(_3031));
        float _3041 = 1.0 / _2981;
        float _3045 = _2931 * _3041;
        float _3050 = _3011 * 0.005837149918079376220703125;
        float _3056 = fma(_3038, 0.067110560834407806396484375, _3050);
        float _3066 = _3056 + (-floor(_3056));
        float _3071 = _3066 * 52.98291778564453125;
        float _3075 = _2922 * _3041;
        float _3079 = _2967 * _3041;
        _17 _3085 = _20(_30._m6[10u])._m0[0u];
        _17 _3094 = _20(_30._m6[10u])._m0[0u];
        float _3109 = _3071 + (-floor(_3071));
        float _3117 = _3109 * 6.283185482025146484375;
        float _3122 = _3117 * 0.15915493667125701904296875;
        float _3125 = floor(fma(_3075, uintBitsToFloat(_3085._m0[1].z), -0.5)) + 0.5;
        float _3128 = _3122 * 6.283185482025146484375;
        float _3131 = sin(_3128);
        _17 _3134 = _20(_30._m6[10u])._m0[0u];
        float _3139 = _3125 * uintBitsToFloat(_3134._m0[2].x);
        float _3142 = floor(fma(_3045, uintBitsToFloat(_3094._m0[1].w), -0.5)) + 0.5;
        float _3145 = _3122 * 6.283185482025146484375;
        float _3148 = cos(_3145);
        _17 _3151 = _20(_30._m6[10u])._m0[0u];
        float _3156 = _3142 * uintBitsToFloat(_3151._m0[2].y);
        _17 _3160 = _20(_30._m6[9u])._m0[15u];
        uint _3173 = _175 >> 20u;
        uint _3174 = uint(int(_175) & 1048575);
        vec2 _3189 = vec2(_3139, _3156);
        vec4 _3190 = textureGather(nonuniformEXT(sampler2DShadow(_61[(_3174 <= 1048575u) ? _3174 : 1048575u], _56[(_3173 <= 4095u) ? _3173 : 4095u])), _3189, _3079);
        _17 _3197 = _20(_30._m6[9u])._m0[15u];
        _17 _3206 = _20(_30._m6[9u])._m0[15u];
        _17 _3221 = _20(_30._m6[9u])._m0[15u];
        uint _3231 = _175 >> 20u;
        uint _3232 = uint(int(_175) & 1048575);
        vec2 _3246 = vec2(fma(_3131, -uintBitsToFloat(_3160._m0[3].y), _3139), fma(_3148, -uintBitsToFloat(_3206._m0[3].y), _3156));
        vec4 _3247 = textureGather(nonuniformEXT(sampler2DShadow(_61[(_3232 <= 1048575u) ? _3232 : 1048575u], _56[(_3231 <= 4095u) ? _3231 : 4095u])), _3246, _3079);
        uint _3254 = _175 >> 20u;
        uint _3255 = uint(int(_175) & 1048575);
        vec2 _3269 = vec2(fma(-_3148, uintBitsToFloat(_3221._m0[3].x), _3139), fma(_3131, uintBitsToFloat(_3197._m0[3].x), _3156));
        vec4 _3270 = textureGather(nonuniformEXT(sampler2DShadow(_61[(_3255 <= 1048575u) ? _3255 : 1048575u], _56[(_3254 <= 4095u) ? _3254 : 4095u])), _3269, _3079);
        _17 _3279 = _20(_30._m6[10u])._m0[0u];
        float _3285 = fma(_3075, uintBitsToFloat(_3279._m0[1].z), -_3125);
        _17 _3291 = _20(_30._m6[10u])._m0[0u];
        float _3297 = fma(_3045, uintBitsToFloat(_3291._m0[1].w), -_3142);
        float _3303 = (-_3285) + 1.0;
        float _3307 = _3285 * _3190.z;
        float _3316 = _3190.x * _3303;
        float _3320 = _3297 * _3316;
        float _3324 = _3285 * _3247.z;
        float _3328 = _3303 * _3247.x;
        float _3332 = _3285 * _3247.y;
        float _3343 = (-_3297) + 1.0;
        float _3347 = _3297 * _3328;
        float _3351 = _3285 * _3270.z;
        float _3355 = _3303 * _3270.x;
        float _3374 = _3285 * _3190.y;
        float _3378 = _3297 * _3355;
        float _3387 = _3285 * _3270.y;
        float _3400 = fma(_3297, _3332, fma(_3343, fma(_3303, _3247.w, _3324), _3347)) * 2.0;
        _17 _3403 = _20(_30._m6[9u])._m0[15u];
        float _3409 = uintBitsToFloat(_3403._m0[3].w) * 16.0;
        float _3420 = fma(fma(_3297, _3374, fma(_3343, fma(_3190.w, _3303, _3307), _3320)), 4.0, _3400);
        float _3424 = fma(fma(_3297, _3387, fma(_3343, fma(_3303, _3270.w, _3351), _3378)), 2.0, _3420);
        bool _3428 = _3424 >= _3409;
        float _126 = _3420;
        if (_3428)
        {
            _126 = 1.0;
        }
        _125 = _126;
        if (!_3428)
        {
            _17 _3436 = _20(_30._m6[9u])._m0[15u];
            _17 _3448 = _20(_30._m6[9u])._m0[15u];
            _17 _3457 = _20(_30._m6[9u])._m0[15u];
            _17 _3466 = _20(_30._m6[9u])._m0[15u];
            uint _3476 = _175 >> 20u;
            uint _3477 = uint(int(_175) & 1048575);
            vec2 _3491 = vec2(fma(_3148, uintBitsToFloat(_3436._m0[3].x), _3139), fma(-_3131, uintBitsToFloat(_3448._m0[3].x), _3156));
            vec4 _3492 = textureGather(nonuniformEXT(sampler2DShadow(_61[(_3477 <= 1048575u) ? _3477 : 1048575u], _56[(_3476 <= 4095u) ? _3476 : 4095u])), _3491, _3079);
            uint _3499 = _175 >> 20u;
            uint _3500 = uint(int(_175) & 1048575);
            vec2 _3514 = vec2(fma(_3131, uintBitsToFloat(_3457._m0[3].y), _3139), fma(_3148, uintBitsToFloat(_3466._m0[3].y), _3156));
            vec4 _3515 = textureGather(nonuniformEXT(sampler2DShadow(_61[(_3500 <= 1048575u) ? _3500 : 1048575u], _56[(_3499 <= 4095u) ? _3499 : 4095u])), _3514, _3079);
            float _3522 = _3285 * _3492.z;
            float _3526 = _3303 * _3492.x;
            float _3530 = _3285 * _3515.z;
            float _3534 = _3285 * _3492.y;
            float _3543 = _3303 * _3515.x;
            float _3547 = _3297 * _3526;
            float _3556 = _3297 * _3543;
            float _3565 = _3285 * _3515.y;
            float _3584 = fma(fma(_3297, _3534, fma(_3343, fma(_3303, _3492.w, _3522), _3547)), 2.0, _3424);
            float _3588 = fma(fma(_3297, _3565, fma(_3343, fma(_3303, _3515.w, _3530), _3556)), 2.0, _3584);
            bool _3592 = _3588 >= _3409;
            float _127 = _3584;
            if (_3592)
            {
                _127 = 1.0;
            }
            _125 = _127;
            if (!_3592)
            {
                _17 _3600 = _20(_30._m6[9u])._m0[15u];
                float _3608 = _3148 * (-uintBitsToFloat(_3600._m0[3].y));
                _17 _3611 = _20(_30._m6[9u])._m0[15u];
                float _3616 = _3148 * uintBitsToFloat(_3611._m0[3].x);
                _17 _3619 = _20(_30._m6[9u])._m0[15u];
                float _3624 = _3148 * uintBitsToFloat(_3619._m0[3].y);
                _17 _3627 = _20(_30._m6[9u])._m0[15u];
                _17 _3639 = _20(_30._m6[9u])._m0[15u];
                _17 _3648 = _20(_30._m6[9u])._m0[15u];
                _17 _3663 = _20(_30._m6[9u])._m0[15u];
                _17 _3678 = _20(_30._m6[9u])._m0[15u];
                _17 _3687 = _20(_30._m6[9u])._m0[15u];
                float _3697 = _3139 + fma(_3131, -uintBitsToFloat(_3648._m0[3].y), -_3616);
                float _3701 = _3156 + fma(_3131, uintBitsToFloat(_3627._m0[3].x), _3608);
                float _3705 = _3139 + fma(_3131, -uintBitsToFloat(_3663._m0[3].y), _3616);
                float _3709 = _3139 + fma(_3131, uintBitsToFloat(_3678._m0[3].y), -_3616);
                float _3713 = _3139 + fma(_3131, uintBitsToFloat(_3687._m0[3].y), _3616);
                float _3717 = _3156 + fma(-_3131, uintBitsToFloat(_3639._m0[3].x), _3608);
                _17 _3720 = _20(_30._m6[9u])._m0[15u];
                uint _3730 = _175 >> 20u;
                uint _3731 = uint(int(_175) & 1048575);
                vec2 _3745 = vec2(_3697, _3701);
                vec4 _3746 = textureGather(nonuniformEXT(sampler2DShadow(_61[(_3731 <= 1048575u) ? _3731 : 1048575u], _56[(_3730 <= 4095u) ? _3730 : 4095u])), _3745, _3079);
                _17 _3755 = _20(_30._m6[9u])._m0[15u];
                float _3765 = _3156 + fma(_3131, uintBitsToFloat(_3720._m0[3].x), _3624);
                uint _3769 = _175 >> 20u;
                uint _3770 = uint(int(_175) & 1048575);
                vec2 _3784 = vec2(_3705, _3717);
                vec4 _3785 = textureGather(nonuniformEXT(sampler2DShadow(_61[(_3770 <= 1048575u) ? _3770 : 1048575u], _56[(_3769 <= 4095u) ? _3769 : 4095u])), _3784, _3079);
                float _3792 = _3156 + fma(-_3131, uintBitsToFloat(_3755._m0[3].x), _3624);
                uint _3796 = _175 >> 20u;
                uint _3797 = uint(int(_175) & 1048575);
                vec2 _3811 = vec2(_3709, _3765);
                vec4 _3812 = textureGather(nonuniformEXT(sampler2DShadow(_61[(_3797 <= 1048575u) ? _3797 : 1048575u], _56[(_3796 <= 4095u) ? _3796 : 4095u])), _3811, _3079);
                uint _3819 = _175 >> 20u;
                uint _3820 = uint(int(_175) & 1048575);
                vec2 _3834 = vec2(_3713, _3792);
                vec4 _3835 = textureGather(nonuniformEXT(sampler2DShadow(_61[(_3820 <= 1048575u) ? _3820 : 1048575u], _56[(_3819 <= 4095u) ? _3819 : 4095u])), _3834, _3079);
                _17 _3842 = _20(_30._m6[9u])._m0[15u];
                _17 _3849 = _20(_30._m6[9u])._m0[15u];
                float _3854 = uintBitsToFloat(_3849._m0[3].w) + (-uintBitsToFloat(_3842._m0[3].z));
                float _3858 = _3285 * _3746.z;
                float _3862 = _3303 * _3746.x;
                float _3866 = _3285 * _3746.y;
                float _3875 = _3297 * _3862;
                float _3879 = _3285 * _3785.z;
                float _3883 = _3303 * _3785.x;
                float _3887 = _3285 * _3785.y;
                float _3901 = _3297 * _3883;
                float _3910 = _3285 * _3812.z;
                float _3919 = _3303 * _3812.x;
                float _3923 = _3588 + fma(_3297, _3866, fma(_3343, fma(_3303, _3746.w, _3858), _3875));
                float _3937 = _3297 * _3919;
                float _3941 = _3285 * _3835.z;
                float _3945 = _3303 * _3835.x;
                float _3949 = _3923 + fma(_3297, _3887, fma(_3343, fma(_3303, _3785.w, _3879), _3901));
                float _3958 = _3285 * _3812.y;
                float _3967 = _3297 * _3945;
                float _3971 = _3285 * _3835.y;
                float _3979 = 1.0 / _3854;
                float _3988 = _3949 + fma(_3297, _3958, fma(_3343, fma(_3303, _3812.w, _3910), _3937));
                float _3997 = _3988 + fma(_3297, _3971, fma(_3343, fma(_3303, _3835.w, _3941), _3967));
                _17 _4000 = _20(_30._m6[9u])._m0[15u];
                float _4012 = fma(_3997, 0.0625, -uintBitsToFloat(_4000._m0[3].z)) * _3979;
                _125 = spvNClamp(_4012, 0.0, 1.0);
            }
        }
    }
    uint _4020 = _167 >> 20u;
    uint _4021 = uint(int(_167) & 1048575);
    vec4 _4035 = textureGather(nonuniformEXT(sampler2D(_45[(_4021 <= 1048575u) ? _4021 : 1048575u], _50[(_4020 <= 4095u) ? _4020 : 4095u])), vec2(_64.x, _64.y));
    uint _4047 = _23(_30._m0)._m0[12u].x;
    float _4051 = gl_FragCoord.x / uintBitsToFloat(_4047);
    uint _4057 = _23(_30._m0)._m0[10u].x;
    float _4064 = _4051 + (-uintBitsToFloat(_4057));
    uint _4073 = _23(_30._m0)._m0[12u].x;
    float _4077 = gl_FragCoord.y / uintBitsToFloat(_4073);
    uint _4083 = _23(_30._m0)._m0[10u].y;
    float _4090 = _4077 + (-uintBitsToFloat(_4083));
    _17 _4094 = _20(_30._m6[8u])._m0[3u];
    float _4099 = _228 + uintBitsToFloat(_4094._m0[3].y);
    float _4102 = 1.0 / _4099;
    _17 _4106 = _20(_30._m6[8u])._m0[30u];
    _17 _4111 = _20(_30._m6[8u])._m0[4u];
    float _4116 = uintBitsToFloat(_4106._m0[0].y) * uintBitsToFloat(_4111._m0[1].w);
    float _4120 = _4116 * _4102;
    float _4123 = _4064 + 0.5;
    float _4126 = _4090 + 0.5;
    float _4139 = _4123 + (-floor(_4123));
    float _4146 = (-_228) + _4035.w;
    float _4153 = (-_228) + _4035.x;
    float _4160 = (-_228) + _4035.y;
    float _4167 = (-_228) + _4035.z;
    float _4174 = _4126 + (-floor(_4126));
    float _4187 = (-abs(_4160)) + abs(_4146);
    float _4200 = abs(_4153) + (-abs(_4167));
    float _4204 = _4187 + _4200;
    float _4211 = _4187 + (-_4200);
    _17 _4230 = _20(_30._m6[8u])._m0[4u];
    float _4234 = 2.0 * uintBitsToFloat(_4230._m0[2].z);
    float _4241 = (-_4139) + spvNClamp(fma(_4120, _4204, _4139), 0.0, 1.0);
    float _4248 = (-_4174) + spvNClamp(fma(_4120, _4211, _4174), 0.0, 1.0);
    _17 _4251 = _20(_30._m6[8u])._m0[4u];
    float _4255 = 2.0 * uintBitsToFloat(_4251._m0[2].w);
    float _4260 = fma(_4234, _4241, _64.x);
    float _4265 = fma(_4255, _4248, _64.y);
    uint _4270 = _187 >> 20u;
    uint _4271 = uint(int(_187) & 1048575);
    float _4285 = isnan(_4260) ? 0.0 : _4260;
    float _4287 = isnan(_4265) ? 0.0 : _4265;
    vec2 _4288 = vec2(_4285, _4287);
    vec2 _4289 = dFdxCoarse(_4288);
    vec2 _4290 = dFdyCoarse(_4288);
    vec4 _4292 = texture(nonuniformEXT(sampler2D(_45[(_4271 <= 1048575u) ? _4271 : 1048575u], _50[(_4270 <= 4095u) ? _4270 : 4095u])), vec2(_4285, _4287));
    float _4293 = _4292.x;
    _17 _4297 = _20(_30._m6[9u])._m0[16u];
    bool _4302 = _1376 > uintBitsToFloat(_4297._m0[0].x);
    float _128 = _64.y;
    if (!_4302)
    {
        _128 = 0.0;
    }
    float _129 = 2.0;
    if (!_4302)
    {
        _129 = 1.0;
    }
    float _130 = _129;
    float _131 = _128;
    if (_4302)
    {
        float _4314 = 1.0 / _2981;
        float _4318 = _2922 * _4314;
        float _4322 = _2931 * _4314;
        uint _4326 = _179 >> 20u;
        uint _4327 = uint(int(_179) & 1048575);
        float _4341 = isnan(_4318) ? 0.0 : _4318;
        float _4343 = isnan(_4322) ? 0.0 : _4322;
        vec2 _4344 = vec2(_4341, _4343);
        vec4 _4348 = texture(nonuniformEXT(sampler2D(_45[(_4327 <= 1048575u) ? _4327 : 1048575u], _50[(_4326 <= 4095u) ? _4326 : 4095u])), vec2(_4341, _4343));
        float _4349 = _4348.x;
        float _4352 = 0.0 + _2967;
        float _4355 = spvNClamp(_4352, 0.0, 1.0);
        _17 _4358 = _20(_30._m6[9u])._m0[16u];
        float _4366 = _1376 + (-uintBitsToFloat(_4358._m0[0].x));
        _17 _4369 = _20(_30._m6[9u])._m0[16u];
        _17 _4376 = _20(_30._m6[9u])._m0[16u];
        float _4381 = uintBitsToFloat(_4376._m0[0].y) + (-uintBitsToFloat(_4369._m0[0].x));
        float _4384 = 1.0 / _4381;
        float _4388 = _4366 * _4384;
        _130 = float(((_4355 <= _4349) || isnan(_4355)) || isnan(_4349));
        _131 = spvNClamp(_4388, 0.0, 1.0);
    }
    float _4410 = (-_125) + _130;
    float _4415 = fma(_4410, _131, _125);
    uint _4421 = _23(_30._m0)._m0[100u].x;
    float _4422 = uintBitsToFloat(_4421);
    int _132 = floatBitsToInt(_4293);
    int _133 = floatBitsToInt(_2972);
    int _134 = 1065353216;
    int _135 = floatBitsToInt(_4415);
    if (_4421 != 0u)
    {
        int _4431 = floatBitsToInt(_4422) & 255;
        int _136 = floatBitsToInt(_4293);
        if (uint(_4431) != 0u)
        {
            int _4440 = (123 - _4431) << 23;
            float _4447 = spvNClamp(_4293, 0.0, 1.0) * uintBitsToFloat(uint((_4431 + 131) << 23));
            float _4450 = floor(_4447);
            float _137;
            if (uint(_4431) > 10u)
            {
                float _4458 = _4450 * 0.0625;
                float _4461 = floor(_4458);
                float _4468 = _4458 + (-_4461);
                float _4473 = _4450 * uintBitsToFloat(uint(_4440));
                float _4480 = _4468 + (-_4473);
                float _4483 = _4480 + (-0.5);
                float _4490 = _4461 + ceil(_4483);
                _137 = _4490;
            }
            else
            {
                float _4493 = _4450 * 0.0625;
                float _4496 = _4493 + (-0.5);
                float _4501 = _4450 * uintBitsToFloat(uint(_4440));
                float _4508 = _4496 + (-_4501);
                _137 = ceil(_4508);
            }
            float _4521 = _137 / float(uint((1 << _4431) - 1));
            _136 = floatBitsToInt(_4521);
        }
        int _4526 = floatBitsToInt(_4422) & 255;
        int _138 = floatBitsToInt(_2972);
        if (uint(_4526) != 0u)
        {
            int _4535 = (123 - _4526) << 23;
            float _4542 = spvNClamp(_2972, 0.0, 1.0) * uintBitsToFloat(uint((_4526 + 131) << 23));
            float _4545 = floor(_4542);
            float _139;
            if (uint(_4526) > 10u)
            {
                float _4553 = _4545 * 0.0625;
                float _4556 = floor(_4553);
                float _4563 = _4553 + (-_4556);
                float _4568 = _4545 * uintBitsToFloat(uint(_4535));
                float _4575 = _4563 + (-_4568);
                float _4578 = _4575 + (-0.5);
                float _4585 = _4556 + ceil(_4578);
                _139 = _4585;
            }
            else
            {
                float _4588 = _4545 * 0.0625;
                float _4591 = _4588 + (-0.5);
                float _4596 = _4545 * uintBitsToFloat(uint(_4535));
                float _4603 = _4591 + (-_4596);
                _139 = ceil(_4603);
            }
            float _4616 = _139 / float(uint((1 << _4526) - 1));
            _138 = floatBitsToInt(_4616);
        }
        int _4621 = floatBitsToInt(_4422) & 255;
        int _140 = 1065353216;
        if (uint(_4621) != 0u)
        {
            int _4629 = (123 - _4621) << 23;
            float _4632 = 1.0 * uintBitsToFloat(uint((_4621 + 131) << 23));
            float _4635 = floor(_4632);
            float _141;
            if (uint(_4621) > 10u)
            {
                float _4643 = _4635 * 0.0625;
                float _4646 = floor(_4643);
                float _4653 = _4643 + (-_4646);
                float _4658 = _4635 * uintBitsToFloat(uint(_4629));
                float _4665 = _4653 + (-_4658);
                float _4668 = _4665 + (-0.5);
                float _4675 = _4646 + ceil(_4668);
                _141 = _4675;
            }
            else
            {
                float _4678 = _4635 * 0.0625;
                float _4681 = _4678 + (-0.5);
                float _4686 = _4635 * uintBitsToFloat(uint(_4629));
                float _4693 = _4681 + (-_4686);
                _141 = ceil(_4693);
            }
            float _4706 = _141 / float(uint((1 << _4621) - 1));
            _140 = floatBitsToInt(_4706);
        }
        int _4712 = int(_4421 >> 8u) & 255;
        int _142 = floatBitsToInt(_4415);
        if (uint(_4712) != 0u)
        {
            if (uint(_4712) == 2u)
            {
                float _4727 = spvNClamp(_4415, 0.0, 1.0) * 16384.0;
                float _4730 = floor(_4727);
                float _4733 = _4730 * 0.0625;
                float _4736 = _4733 + (-0.5);
                float _4739 = _4730 * 6.103515625e-05;
                float _4746 = _4736 + (-_4739);
                float _4749 = ceil(_4746);
                float _4755 = 0.0 + ((_4749 < 192.0) ? 0.0 : 1.0);
                float _4762 = _4755 + ((_4749 < 512.0) ? 0.0 : 1.0);
                float _4769 = _4762 + ((_4749 < 832.0) ? 0.0 : 1.0);
                float _4772 = _4769 / 3.0;
                _142 = floatBitsToInt(_4772);
            }
            else
            {
                int _4778 = (123 - _4712) << 23;
                float _4785 = spvNClamp(_4415, 0.0, 1.0) * uintBitsToFloat(uint((_4712 + 131) << 23));
                float _4788 = floor(_4785);
                float _143;
                if (uint(_4712) > 10u)
                {
                    float _4796 = _4788 * 0.0625;
                    float _4799 = floor(_4796);
                    float _4806 = _4796 + (-_4799);
                    float _4811 = _4788 * uintBitsToFloat(uint(_4778));
                    float _4818 = _4806 + (-_4811);
                    float _4821 = _4818 + (-0.5);
                    float _4828 = _4799 + ceil(_4821);
                    _143 = _4828;
                }
                else
                {
                    float _4831 = _4788 * 0.0625;
                    float _4834 = _4831 + (-0.5);
                    float _4839 = _4788 * uintBitsToFloat(uint(_4778));
                    float _4846 = _4834 + (-_4839);
                    _143 = ceil(_4846);
                }
                float _4859 = _143 / float(uint((1 << _4712) - 1));
                _142 = floatBitsToInt(_4859);
            }
        }
        _132 = _136;
        _133 = _138;
        _134 = _140;
        _135 = _142;
    }
    _67.x = uintBitsToFloat(uint(_132));
    _67.y = uintBitsToFloat(uint(_133));
    _67.z = uintBitsToFloat(uint(_134));
    _67.w = uintBitsToFloat(uint(_135));
}

