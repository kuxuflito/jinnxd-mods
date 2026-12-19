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

layout(location = 8) in vec4 _80;
layout(location = 5) in vec4 _81;
layout(location = 4) in vec4 _82;
layout(location = 6) in vec4 _83;
layout(location = 7) in vec4 _84;
layout(location = 0) flat in vec4 _85;
layout(location = 2) noperspective in vec4 _86;
layout(location = 1) in vec4 _89;
layout(location = 0, index = 0) out vec4 _91;
layout(location = 11) in vec4 _93;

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
    uint64_t _379 = _23(_42._m1[1u])._m0[8u];
    uint64_t _383 = _23(_42._m1[1u])._m0[9u];
    uint64_t _387 = _23(_42._m1[1u])._m0[10u];
    uint _388 = uint(_387);
    uint64_t _390 = _23(_42._m1[1u])._m0[11u];
    uint _391 = uint(_390);
    uint64_t _393 = _23(_42._m1[1u])._m0[12u];
    uint _394 = uint(_393);
    uint64_t _396 = _23(_42._m1[1u])._m0[13u];
    uint _397 = uint(_396);
    uint64_t _399 = _23(_42._m1[1u])._m0[14u];
    uint _400 = uint(_399);
    uint64_t _402 = _23(_42._m1[1u])._m0[15u];
    uint _403 = uint(_402);
    uint64_t _406 = _23(_42._m1[1u])._m0[16u];
    uint _407 = uint(_406);
    uint64_t _410 = _23(_42._m1[1u])._m0[17u];
    uint _411 = uint(_410);
    uint64_t _414 = _23(_42._m1[1u])._m0[18u];
    uint _415 = uint(_414);
    uint64_t _418 = _23(_42._m1[1u])._m0[19u];
    uint _419 = uint(_418);
    bool _307 = false;
    bool _269 = false;
    bool _270 = false;
    uint _430 = _35(_42._m0)._m0[12u].x;
    float _434 = gl_FragCoord.x / uintBitsToFloat(_430);
    uint _441 = _35(_42._m0)._m0[10u].x;
    float _448 = _434 + (-uintBitsToFloat(_441));
    uint _457 = _35(_42._m0)._m0[12u].x;
    float _461 = gl_FragCoord.y / uintBitsToFloat(_457);
    uint _468 = _35(_42._m0)._m0[10u].y;
    float _475 = _461 + (-uintBitsToFloat(_468));
    float _490 = _80.z * gl_FragCoord.w;
    float _500 = _80.y * gl_FragCoord.w;
    float _510 = _80.x * gl_FragCoord.w;
    _29 _514 = _32(_42._m6[10u])._m0[4u];
    float _519 = _448 * uintBitsToFloat(_514._m0[2].z);
    float _522 = dFdxCoarse(_519);
    float _525 = dFdyCoarse(_519);
    float _528 = dFdxCoarse(_519);
    float _531 = dFdyCoarse(_519);
    _29 _535 = _32(_42._m6[10u])._m0[4u];
    float _540 = _475 * uintBitsToFloat(_535._m0[2].w);
    float _543 = dFdxCoarse(_540);
    float _546 = dFdyCoarse(_540);
    float _549 = dFdxCoarse(_540);
    float _552 = dFdyCoarse(_540);
    float _557 = 1.0 / gl_FragCoord.w;
    uint _565 = _397 >> 20u;
    uint _566 = uint(int(_397) & 1048575);
    float _584 = isnan(_519) ? 0.0 : _519;
    float _586 = isnan(_540) ? 0.0 : _540;
    vec2 _587 = vec2(_584, _586);
    vec2 _588 = dFdxCoarse(_587);
    vec2 _589 = dFdyCoarse(_587);
    vec4 _591 = texture(nonuniformEXT(sampler2D(_55[(_566 <= 1048575u) ? _566 : 1048575u], _60[(_565 <= 4095u) ? _565 : 4095u])), vec2(_584, _586));
    float _592 = _591.x;
    float _593 = _591.y;
    float _598 = _80.z;
    float _602 = _80.y;
    float _606 = _80.x;
    float _609 = roundEven(_598);
    float _627 = isnan(_609) ? 0.0 : intBitsToFloat((_609 >= 65536.0) ? 65535 : ((_609 < 0.0) ? 0 : int(uint(_609))));
    uint _630 = _388 >> 20u;
    uint _631 = uint(int(_388) & 1048575);
    float _648 = float(int(floatBitsToUint(_627)));
    float _650 = isnan(_606) ? 0.0 : _606;
    float _652 = isnan(_602) ? 0.0 : _602;
    vec2 _655 = vec2(_650, _652);
    vec2 _656 = dFdxCoarse(_655);
    vec2 _657 = dFdyCoarse(_655);
    vec4 _659 = texture(nonuniformEXT(sampler2DArray(_65[(_631 <= 1048575u) ? _631 : 1048575u], _60[(_630 <= 4095u) ? _630 : 4095u])), vec3(_650, _652, isnan(_648) ? 0.0 : _648));
    float _660 = _659.x;
    float _661 = _659.y;
    float _662 = _659.z;
    uint _666 = _394 >> 20u;
    uint _667 = uint(int(_394) & 1048575);
    float _682 = float(int(floatBitsToUint(_627)));
    float _684 = isnan(_606) ? 0.0 : _606;
    float _686 = isnan(_602) ? 0.0 : _602;
    vec2 _689 = vec2(_684, _686);
    vec2 _690 = dFdxCoarse(_689);
    vec2 _691 = dFdyCoarse(_689);
    vec4 _693 = texture(nonuniformEXT(sampler2DArray(_65[(_667 <= 1048575u) ? _667 : 1048575u], _60[(_666 <= 4095u) ? _666 : 4095u])), vec3(_684, _686, isnan(_682) ? 0.0 : _682));
    float _694 = _693.x;
    uint _698 = _391 >> 20u;
    uint _699 = uint(int(_391) & 1048575);
    float _714 = float(int(floatBitsToUint(_627)));
    float _716 = isnan(_606) ? 0.0 : _606;
    float _718 = isnan(_602) ? 0.0 : _602;
    vec2 _721 = vec2(_716, _718);
    vec2 _722 = dFdxCoarse(_721);
    vec2 _723 = dFdyCoarse(_721);
    vec2 _726 = texture(nonuniformEXT(sampler2DArray(_65[(_699 <= 1048575u) ? _699 : 1048575u], _60[(_698 <= 4095u) ? _698 : 4095u])), vec3(_716, _718, isnan(_714) ? 0.0 : _714)).xy;
    float _737 = _81.y * gl_FragCoord.w;
    float _747 = _81.z * gl_FragCoord.w;
    float _757 = _81.x * gl_FragCoord.w;
    float _767 = _82.y * gl_FragCoord.w;
    float _777 = _82.x * gl_FragCoord.w;
    _29 _780 = _32(_42._m6[11u])._m0[1u];
    _29 _784 = _32(_42._m6[10u])._m0[0u];
    float _789 = uintBitsToFloat(_780._m0[0].y) * uintBitsToFloat(_784._m0[0].y);
    _29 _792 = _32(_42._m6[11u])._m0[1u];
    _29 _796 = _32(_42._m6[10u])._m0[0u];
    float _801 = uintBitsToFloat(_792._m0[0].y) * uintBitsToFloat(_796._m0[1].y);
    _29 _804 = _32(_42._m6[11u])._m0[1u];
    _29 _808 = _32(_42._m6[10u])._m0[0u];
    float _813 = uintBitsToFloat(_804._m0[0].y) * uintBitsToFloat(_808._m0[2].y);
    float _823 = _82.z * gl_FragCoord.w;
    _29 _826 = _32(_42._m6[11u])._m0[1u];
    _29 _830 = _32(_42._m6[10u])._m0[0u];
    _29 _839 = _32(_42._m6[11u])._m0[1u];
    _29 _843 = _32(_42._m6[10u])._m0[0u];
    _29 _852 = _32(_42._m6[11u])._m0[1u];
    _29 _856 = _32(_42._m6[10u])._m0[0u];
    float _872 = _83.x * gl_FragCoord.w;
    _29 _875 = _32(_42._m6[11u])._m0[1u];
    _29 _879 = _32(_42._m6[10u])._m0[0u];
    _29 _888 = _32(_42._m6[11u])._m0[1u];
    _29 _892 = _32(_42._m6[10u])._m0[0u];
    _29 _901 = _32(_42._m6[11u])._m0[1u];
    _29 _905 = _32(_42._m6[10u])._m0[0u];
    float _921 = _84.x * gl_FragCoord.w;
    _29 _924 = _32(_42._m6[10u])._m0[0u];
    float _929 = fma(uintBitsToFloat(_875._m0[0].z), uintBitsToFloat(_879._m0[0].z), fma(uintBitsToFloat(_826._m0[0].x), uintBitsToFloat(_830._m0[0].x), _789)) + uintBitsToFloat(_924._m0[0].w);
    _29 _933 = _32(_42._m6[10u])._m0[0u];
    float _938 = fma(uintBitsToFloat(_888._m0[0].z), uintBitsToFloat(_892._m0[1].z), fma(uintBitsToFloat(_839._m0[0].x), uintBitsToFloat(_843._m0[1].x), _801)) + uintBitsToFloat(_933._m0[1].w);
    _29 _941 = _32(_42._m6[10u])._m0[0u];
    float _946 = fma(uintBitsToFloat(_901._m0[0].z), uintBitsToFloat(_905._m0[2].z), fma(uintBitsToFloat(_852._m0[0].x), uintBitsToFloat(_856._m0[2].x), _813)) + uintBitsToFloat(_941._m0[2].w);
    float _956 = _84.y * gl_FragCoord.w;
    float _966 = _84.z * gl_FragCoord.w;
    float _973 = _81.y;
    float _977 = _81.z;
    float _981 = _81.x;
    _29 _984 = _32(_42._m6[10u])._m0[0u];
    float _989 = _973 * uintBitsToFloat(_984._m0[2].y);
    _29 _992 = _32(_42._m6[10u])._m0[0u];
    float _997 = _973 * uintBitsToFloat(_992._m0[0].y);
    _29 _1000 = _32(_42._m6[10u])._m0[0u];
    float _1005 = _973 * uintBitsToFloat(_1000._m0[1].y);
    float _1009 = _82.x;
    _29 _1012 = _32(_42._m6[10u])._m0[0u];
    _29 _1021 = _32(_42._m6[10u])._m0[0u];
    _29 _1030 = _32(_42._m6[10u])._m0[0u];
    _29 _1039 = _32(_42._m6[11u])._m0[1u];
    float _1044 = _973 + uintBitsToFloat(_1039._m0[0].y);
    _29 _1047 = _32(_42._m6[10u])._m0[0u];
    _29 _1056 = _32(_42._m6[10u])._m0[0u];
    _29 _1065 = _32(_42._m6[10u])._m0[0u];
    float _1075 = _83.x;
    float _1079 = _946 + fma(_977, uintBitsToFloat(_1047._m0[2].z), fma(_981, uintBitsToFloat(_1012._m0[2].x), _989));
    float _1083 = _929 + fma(_977, uintBitsToFloat(_1056._m0[0].z), fma(_981, uintBitsToFloat(_1021._m0[0].x), _997));
    float _1087 = _938 + fma(_977, uintBitsToFloat(_1065._m0[1].z), fma(_981, uintBitsToFloat(_1030._m0[1].x), _1005));
    float _1091 = _84.x;
    _29 _1094 = _32(_42._m6[11u])._m0[1u];
    float _1099 = _981 + uintBitsToFloat(_1094._m0[0].x);
    _29 _1102 = _32(_42._m6[11u])._m0[1u];
    float _1107 = _977 + uintBitsToFloat(_1102._m0[0].z);
    float _1111 = _1087 * _1087;
    float _1115 = _84.y;
    float _1119 = _84.z;
    _29 _1123 = _32(_42._m6[10u])._m0[9u];
    float _1128 = _1087 * uintBitsToFloat(_1123._m0[3].y);
    _29 _1132 = _32(_42._m6[10u])._m0[8u];
    float _1137 = _1087 * uintBitsToFloat(_1132._m0[3].y);
    _29 _1141 = _32(_42._m6[10u])._m0[9u];
    float _1146 = _1087 * uintBitsToFloat(_1141._m0[0].y);
    _29 _1150 = _32(_42._m6[10u])._m0[9u];
    float _1155 = _1087 * uintBitsToFloat(_1150._m0[1].y);
    _29 _1159 = _32(_42._m6[10u])._m0[10u];
    float _1164 = _1087 * uintBitsToFloat(_1159._m0[0].y);
    bool _1171 = uint(floatBitsToInt(_85.x) & 32768) != 0u;
    _29 _1174 = _32(_42._m6[10u])._m0[9u];
    _29 _1184 = _32(_42._m6[10u])._m0[8u];
    _29 _1194 = _32(_42._m6[10u])._m0[9u];
    _29 _1204 = _32(_42._m6[10u])._m0[9u];
    _29 _1214 = _32(_42._m6[10u])._m0[10u];
    _29 _1224 = _32(_42._m6[10u])._m0[9u];
    _29 _1234 = _32(_42._m6[10u])._m0[9u];
    _29 _1244 = _32(_42._m6[10u])._m0[9u];
    _29 _1254 = _32(_42._m6[10u])._m0[10u];
    _29 _1264 = _32(_42._m6[10u])._m0[9u];
    float _1269 = fma(_1079, uintBitsToFloat(_1224._m0[3].z), fma(_1083, uintBitsToFloat(_1174._m0[3].x), _1128)) + uintBitsToFloat(_1264._m0[3].w);
    float _1273 = _1009 * _1119;
    _29 _1277 = _32(_42._m6[10u])._m0[8u];
    _29 _1293 = _32(_42._m6[10u])._m0[9u];
    float _1298 = fma(_1079, uintBitsToFloat(_1234._m0[0].z), fma(_1083, uintBitsToFloat(_1194._m0[0].x), _1146)) + uintBitsToFloat(_1293._m0[0].w);
    int _1302 = floatBitsToInt(_85.x) & 4095;
    _29 _1305 = _32(_42._m6[10u])._m0[8u];
    float _1310 = fma(_1079, uintBitsToFloat(_1277._m0[3].z), fma(_1083, uintBitsToFloat(_1184._m0[3].x), _1137)) + uintBitsToFloat(_1305._m0[3].w);
    _29 _1314 = _32(_42._m6[10u])._m0[9u];
    float _1319 = fma(_1079, uintBitsToFloat(_1244._m0[1].z), fma(_1083, uintBitsToFloat(_1204._m0[1].x), _1155)) + uintBitsToFloat(_1314._m0[1].w);
    _29 _1323 = _32(_42._m6[10u])._m0[10u];
    float _1328 = fma(_1079, uintBitsToFloat(_1254._m0[0].z), fma(_1083, uintBitsToFloat(_1214._m0[0].x), _1164)) + uintBitsToFloat(_1323._m0[0].w);
    _29 _1332 = _32(_42._m6[10u])._m0[3u];
    _29 _1341 = _32(_42._m6[10u])._m0[3u];
    float _1346 = _591.z + uintBitsToFloat(_1341._m0[0].w);
    float _1363 = _82.y;
    float _1367 = _82.z;
    _29 _1371 = _32(_42._m6[10u])._m0[3u];
    float _1376 = _1363 * uintBitsToFloat(_1371._m0[0].y);
    float _1380 = _1367 * _1115;
    float _1384 = _1363 * _1091;
    _29 _1395 = _32(_42._m6[10u])._m0[3u];
    _29 _1421 = _32(_42._m6[10u])._m0[3u];
    _29 _1436 = _32(_42._m6[10u])._m0[9u];
    float _1441 = _1087 * uintBitsToFloat(_1436._m0[2].y);
    _29 _1450 = _32(_42._m6[10u])._m0[9u];
    _29 _1460 = _32(_42._m6[10u])._m0[9u];
    float _1469 = inversesqrt(fma(_1079, _1079, fma(_1083, _1083, _1111)));
    _29 _1473 = _32(_42._m6[10u])._m0[9u];
    float _1478 = fma(_1079, uintBitsToFloat(_1460._m0[2].z), fma(_1083, uintBitsToFloat(_1450._m0[2].x), _1441)) + uintBitsToFloat(_1473._m0[2].w);
    float _97 = 0.0;
    if (!_1171)
    {
        _97 = _662;
    }
    float _1486 = _1087 * _1469;
    float _1491 = spvNMin(spvNMax(0.0, _591.w), 4.599999904632568359375);
    float _1495 = _1083 * _1469;
    float _1499 = _1079 * _1469;
    _29 _1503 = _32(_42._m6[10u])._m0[2u];
    float _1508 = _1486 * uintBitsToFloat(_1503._m0[3].y);
    float _1511 = trunc(_1491);
    int _1530 = isnan(_1511) ? 0 : ((_1511 >= 2147483648.0) ? 2147483647 : ((_1511 < (-2147483648.0)) ? int(0x80000000) : int(_1511)));
    _29 _1532 = _32(_42._m6[10u])._m0[3u];
    float _1537 = _1486 * uintBitsToFloat(_1532._m0[0].y);
    _29 _1541 = _32(_42._m6[10u])._m0[3u];
    float _1546 = _1486 * uintBitsToFloat(_1541._m0[1].y);
    _29 _1550 = _32(_42._m6[10u])._m0[2u];
    float _1563 = (-_1044) + _1346;
    _29 _1566 = _32(_42._m6[10u])._m0[3u];
    _29 _1576 = _32(_42._m6[10u])._m0[3u];
    _29 _1586 = _32(_42._m6[10u])._m0[2u];
    float _1592 = fma(_1499, uintBitsToFloat(_1586._m0[3].z), fma(_1495, uintBitsToFloat(_1550._m0[3].x), _1508));
    float _98 = _1546;
    if (!_1171)
    {
        _98 = _660;
    }
    _29 _1599 = _32(_42._m6[10u])._m0[3u];
    float _1605 = fma(_1499, uintBitsToFloat(_1599._m0[0].z), fma(_1495, uintBitsToFloat(_1566._m0[0].x), _1537));
    _29 _1609 = _32(_42._m6[10u])._m0[3u];
    float _1615 = fma(_1499, uintBitsToFloat(_1609._m0[1].z), fma(_1495, uintBitsToFloat(_1576._m0[1].x), _1546));
    float _99 = _1537;
    if (!_1171)
    {
        _99 = _661;
    }
    float _1621 = (spvNMin(-_1079, _593) > spvNMax(_592, uintBitsToFloat(_1332._m0[2].x))) ? _1563 : 0.0;
    float _100 = _99;
    float _101 = _98;
    float _102 = _97;
    if (_1171)
    {
        int _1625 = _1302 * 144;
        uint _1634 = uint(_1625 + 228) >> 2u;
        uint _1638 = _26(_42._m6[15u])._m0[_1634 >> 2u][_1634 & 3u];
        uint _1644 = uint(_1625 + 256) >> 2u;
        uint _1648 = _26(_42._m6[15u])._m0[_1644 >> 2u][_1644 & 3u];
        float _1653 = float(bitfieldExtract(floatBitsToUint(_85.x), int(24u), int(8u))) * 0.0039215688593685626983642578125;
        bool _1656 = uintBitsToFloat(_1638) > 0.0;
        bool _1668 = ((uintBitsToFloat(_1648) <= 0.0) || isnan(uintBitsToFloat(_1648))) && (!_1656);
        float _103 = _98;
        if (_1668)
        {
            _103 = _660;
        }
        float _104 = _99;
        if (_1668)
        {
            _104 = _661;
        }
        float _105 = _97;
        if (_1668)
        {
            _105 = _662;
        }
        _100 = _104;
        _101 = _103;
        _102 = _105;
        if (!((!_1656) && ((uintBitsToFloat(_1648) <= 0.0) || isnan(uintBitsToFloat(_1648)))))
        {
            float _1684 = trunc(_598);
            int _1706 = _1625 + 128;
            uint _1708 = uint(_1706) >> 2u;
            uint _1712 = _26(_42._m6[15u])._m0[_1708 >> 2u][_1708 & 3u];
            uint _1718 = bitfieldExtract(_1712, int(uint((_1706 & 3) << 3)), int(8u));
            bool _1723 = (uintBitsToFloat(_1638) > 0.0) || isnan(uintBitsToFloat(_1638));
            float _1726 = _661 * _661;
            bool _1732 = (uintBitsToFloat(_1648) > 0.0) || isnan(uintBitsToFloat(_1648));
            float _1736 = fma(_660, _660, _1726);
            float _1741 = fma(_662, _662, _1736);
            int _1744 = (isnan(_1684) ? 0 : ((_1684 >= 4294967296.0) ? (-1) : ((_1684 < 0.0) ? 0 : int(uint(_1684))))) << 7;
            float _106 = _104;
            if (!_1723)
            {
                _106 = 0.0;
            }
            uint _1750 = uint(_1744) >> 2u;
            uint _1754 = _26(_379)._m0[_1750 >> 2u][_1750 & 3u];
            uint _1759 = uint(int(_1750) + 1);
            uint _1763 = _26(_379)._m0[_1759 >> 2u][_1759 & 3u];
            uint _1768 = uint(_1744 + 8) >> 2u;
            uint _1772 = _26(_379)._m0[_1768 >> 2u][_1768 & 3u];
            float _1776 = uintBitsToFloat(_1763) * uintBitsToFloat(_1763);
            float _1781 = fma(uintBitsToFloat(_1754), uintBitsToFloat(_1754), _1776);
            float _107 = _1781;
            if (!_1723)
            {
                _107 = 0.0;
            }
            float _108 = _106;
            float _109 = _107;
            float _110 = _1736;
            if (_1723)
            {
                uint _1798 = uint(_1625 + 236) >> 2u;
                uint _1802 = _26(_42._m6[15u])._m0[_1798 >> 2u][_1798 & 3u];
                uint _1808 = uint(_1625 + 240) >> 2u;
                uint _1812 = _26(_42._m6[15u])._m0[_1808 >> 2u][_1808 & 3u];
                uint _1818 = uint(_1625 + 232) >> 2u;
                uint _1822 = _26(_42._m6[15u])._m0[_1818 >> 2u][_1818 & 3u];
                bool _1830 = (uintBitsToFloat(_1802) > 0.5) || isnan(uintBitsToFloat(_1802));
                float _1835 = (!_1830) ? (-uintBitsToFloat(_1812)) : uintBitsToFloat(_1812);
                float _111 = uintBitsToFloat(_1802);
                if (_1830)
                {
                    float _1841 = uintBitsToFloat(_1802) + (-0.5);
                    _111 = _1841;
                }
                bool _1851 = uint(int(_1718) & 1) != 0u;
                float _1855 = _111 * 2.0;
                float _1866 = spvNClamp(fma(_1835, -_1855, fma(_1835, _86.x, 1.0)), 0.0, 1.0);
                float _1871 = sqrt(_1866);
                float _1879 = (-_1866) + 1.0;
                float _1883 = (_1851 ? (-1000.0) : 1000.0) * uintBitsToFloat(_1822);
                float _1888 = uintBitsToFloat(_1638) * 10.0;
                float _1895 = (_1851 ? 0.0 : 1000.0) + (-_1883);
                float _1904 = _1888 * _1871;
                _108 = _1904;
                _109 = fma(_1879, _1895, _1883);
                _110 = _1871;
            }
            float _1911 = _1741 * fma(uintBitsToFloat(_1772), uintBitsToFloat(_1772), _1781);
            float _112 = _1741;
            float _113 = _110;
            if (!_1732)
            {
                _112 = 0.0;
                _113 = 0.0;
            }
            float _114 = _113;
            float _115 = _112;
            float _116 = uintBitsToFloat(_1648);
            float _117 = uintBitsToFloat(_1718);
            if (_1732)
            {
                uint _1925 = uint(_1625 + 264) >> 2u;
                uint _1929 = _26(_42._m6[15u])._m0[_1925 >> 2u][_1925 & 3u];
                uint _1933 = uint(int(_1925) + 1);
                uint _1937 = _26(_42._m6[15u])._m0[_1933 >> 2u][_1933 & 3u];
                float _1940 = uintBitsToFloat(_1648) * 10.0;
                uint _1946 = uint(_1625 + 260) >> 2u;
                uint _1950 = _26(_42._m6[15u])._m0[_1946 >> 2u][_1946 & 3u];
                float _1956 = (-uintBitsToFloat(_1929)) + 0.5;
                float _1961 = fma(_1653, _1956, uintBitsToFloat(_1929));
                bool _1975 = (_1961 > 0.5) || isnan(_1961);
                float _1980 = (!_1975) ? (-uintBitsToFloat(_1937)) : uintBitsToFloat(_1937);
                float _118 = _1961;
                if (_1975)
                {
                    float _1988 = _1961 + (-0.5);
                    _118 = _1988;
                }
                bool _1995 = uint(int(_1718) & 2) != 0u;
                float _1997 = _118 * 2.0;
                float _2011 = spvNClamp(fma(_1980, -_1997, fma(fma(_1653, -_86.x, _86.x), _1980, 1.0)), 0.0, 1.0);
                float _2016 = (_1995 ? (-1000.0) : 1000.0) * uintBitsToFloat(_1950);
                float _2026 = (_1995 ? 0.0 : 1000.0) + (-_2016);
                float _2032 = (-_2011) + 1.0;
                float _2037 = fma(_2032, _2026, _2016);
                float _2044 = (-_2037) + ((!_1995) ? 0.0 : 1000.0);
                float _2053 = _1940 * sqrt(_2011);
                _114 = _2053;
                _115 = fma(_1653, _2044, _2037);
                _116 = _1940;
                _117 = _2016;
            }
            float _2060 = inversesqrt(_1911);
            bool _2066 = (_108 > 0.0) || isnan(_108);
            float _2069 = _661 * uintBitsToFloat(_1763);
            float _2079 = fma(_662, uintBitsToFloat(_1772), fma(_660, uintBitsToFloat(_1754), _2069));
            float _119 = _1653;
            float _120 = _117;
            if (!_2066)
            {
                _119 = 0.0;
                _120 = 0.0;
            }
            float _121 = _116;
            if (!_2066)
            {
                _121 = 0.0;
            }
            float _2092 = _2079 * _2060;
            float _122 = _120;
            float _123 = _121;
            float _124 = _119;
            float _125 = _2079;
            float _126 = _2060;
            if (_2066)
            {
                uint _2106 = uint(_1625 + 216) >> 2u;
                uint _2110 = _26(_42._m6[15u])._m0[_2106 >> 2u][_2106 & 3u];
                uint _2114 = uint(int(_2106) + 1);
                uint _2118 = _26(_42._m6[15u])._m0[_2114 >> 2u][_2114 & 3u];
                uint _2129 = uint(_1625 + 224) >> 2u;
                uint _2133 = _26(_42._m6[15u])._m0[_2129 >> 2u][_2129 & 3u];
                float _2140 = log2(abs(_2092)) * abs(_109);
                float _2143 = exp2(_2140);
                float _2150 = (-uintBitsToFloat(_1754)) + uintBitsToFloat(_2110);
                float _2157 = (-uintBitsToFloat(_1763)) + uintBitsToFloat(_2118);
                float _2164 = (-uintBitsToFloat(_1772)) + uintBitsToFloat(_2133);
                float _127 = _2143;
                if (!((_109 >= 0.0) || isnan(_109)))
                {
                    float _2173 = (-_2143) + 1.0;
                    _127 = _2173;
                }
                float _2178 = _108 * _127;
                float _2182 = _2150 * _2178;
                float _2186 = _2157 * _2178;
                float _2190 = _2164 * _2178;
                _122 = _2186;
                _123 = _2190;
                _124 = _2182;
                _125 = _2157;
                _126 = _2150;
            }
            bool _2201 = (_114 > 0.0) || isnan(_114);
            float _128 = _126;
            if (!_2201)
            {
                _128 = _122;
            }
            float _129 = _125;
            if (!_2201)
            {
                _129 = _123;
            }
            float _130 = _128;
            float _131 = _124;
            float _132 = _129;
            float _133 = _109;
            float _134 = _108;
            float _135 = uintBitsToFloat(_1763);
            if (_2201)
            {
                uint _2222 = uint(_1625 + 244) >> 2u;
                uint _2226 = _26(_42._m6[15u])._m0[_2222 >> 2u][_2222 & 3u];
                float _2235 = _124 + uintBitsToFloat(_1754);
                float _2239 = _122 + uintBitsToFloat(_1763);
                float _2246 = log2(abs(_2092)) * abs(_115);
                float _2250 = _123 + uintBitsToFloat(_1772);
                uint _2256 = uint(_1625 + 248) >> 2u;
                uint _2260 = _26(_42._m6[15u])._m0[_2256 >> 2u][_2256 & 3u];
                uint _2264 = uint(int(_2256) + 1);
                uint _2268 = _26(_42._m6[15u])._m0[_2264 >> 2u][_2264 & 3u];
                float _2271 = exp2(_2246);
                float _2278 = (-_2235) + uintBitsToFloat(_2226);
                float _136 = _2271;
                if (!((_115 >= 0.0) || isnan(_115)))
                {
                    float _2287 = (-_2271) + 1.0;
                    _136 = _2287;
                }
                float _2292 = _114 * _136;
                float _2299 = (-_2239) + uintBitsToFloat(_2260);
                float _2306 = (-_2250) + uintBitsToFloat(_2268);
                _130 = fma(_2299, _2292, _122);
                _131 = fma(_2278, _2292, _124);
                _132 = fma(_2306, _2292, _123);
                _133 = _2292;
                _134 = _2246;
                _135 = _2299;
            }
            float _2331 = _661 + _130;
            float _2334 = spvNClamp(_2331, 0.0, 1.0);
            float _2338 = _660 + _131;
            float _2341 = spvNClamp(_2338, 0.0, 1.0);
            float _2345 = _662 + _132;
            float _2348 = spvNClamp(_2345, 0.0, 1.0);
            float _2353 = _2334 * 0.586610972881317138671875;
            float _2359 = fma(_2341, 0.298911988735198974609375, _2353);
            float _2365 = fma(_2348, 0.114477999508380889892578125, _2359);
            bool _2373 = (_2365 > 0.00999999977648258209228515625) || isnan(_2365);
            float _137 = _133;
            if (!_2373)
            {
                _137 = 0.023411743342876434326171875;
            }
            float _138 = _134;
            if (!_2373)
            {
                _138 = 0.023411743342876434326171875;
            }
            float _139 = _122;
            if (!_2373)
            {
                _139 = 0.023411743342876434326171875;
            }
            _100 = _138;
            _101 = _137;
            _102 = _139;
            if (_2373)
            {
                bool _2395 = (_2365 >= 0.013411744497716426849365234375) || isnan(_2365);
                bool _2399 = _2365 > 0.87099683284759521484375;
                float _140 = _2359;
                if (!_2395)
                {
                    float _2404 = 1.0 / _2365;
                    _140 = _2404;
                }
                float _141 = _138;
                if (_2395)
                {
                    _141 = _2334;
                }
                float _142 = _137;
                if (_2395)
                {
                    _142 = _2341;
                }
                float _143 = _139;
                if (_2395)
                {
                    _143 = _2348;
                }
                float _144 = _135;
                if (_2399)
                {
                    float _2419 = 1.0 / _2365;
                    _144 = _2419;
                }
                float _145 = _140;
                if (!_2395)
                {
                    float _2427 = _140 * 0.023411743342876434326171875;
                    _145 = _2427;
                }
                float _146 = _141;
                if (!_2395)
                {
                    float _2435 = _2334 * _145;
                    _146 = _2435;
                }
                float _147 = _142;
                if (!_2395)
                {
                    float _2443 = _2341 * _145;
                    _147 = _2443;
                }
                float _148 = _143;
                if (!_2395)
                {
                    float _2451 = _2348 * _145;
                    _148 = _2451;
                }
                float _149 = _2334;
                if (_2399)
                {
                    float _2459 = _144 * 0.86099684238433837890625;
                    _149 = _2459;
                }
                float _150 = _147;
                if (_2399)
                {
                    float _2466 = _149 * _147;
                    _150 = _2466;
                }
                float _151 = _146;
                if (_2399)
                {
                    float _2473 = _149 * _146;
                    _151 = _2473;
                }
                float _152 = _148;
                if (_2399)
                {
                    float _2480 = _149 * _148;
                    _152 = _2480;
                }
                _100 = _151;
                _101 = _150;
                _102 = _152;
            }
        }
    }
    float _2487 = 1.0 / _1319;
    float _2490 = 1.0 / _1328;
    float _2494 = _1310 * _2487;
    float _2498 = _1298 * _2487;
    float _2502 = _1478 * _2490;
    float _2506 = _1269 * _2490;
    uint _2511 = _407 >> 20u;
    uint _2512 = uint(int(_407) & 1048575);
    float _2526 = isnan(_2494) ? 0.0 : _2494;
    float _2528 = isnan(_2498) ? 0.0 : _2498;
    vec2 _2529 = vec2(_2526, _2528);
    vec2 _2530 = dFdxCoarse(_2529);
    vec2 _2531 = dFdyCoarse(_2529);
    uint _2539 = _403 >> 20u;
    uint _2540 = uint(int(_403) & 1048575);
    vec3 _2561 = textureGrad(nonuniformEXT(sampler2D(_55[(_2540 <= 1048575u) ? _2540 : 1048575u], _60[(_2539 <= 4095u) ? _2539 : 4095u])), vec2(_519, _540), vec2(_522, _543), vec2(_525, _546)).yzw;
    uint _2567 = _411 >> 20u;
    uint _2568 = uint(int(_411) & 1048575);
    float _2582 = isnan(_2502) ? 0.0 : _2502;
    float _2584 = isnan(_2506) ? 0.0 : _2506;
    vec2 _2585 = vec2(_2582, _2584);
    vec2 _2586 = dFdxCoarse(_2585);
    vec2 _2587 = dFdyCoarse(_2585);
    uint _2594 = _419 >> 20u;
    uint _2595 = uint(int(_419) & 1048575);
    vec4 _2615 = textureGrad(nonuniformEXT(sampler2D(_55[(_2595 <= 1048575u) ? _2595 : 1048575u], _60[(_2594 <= 4095u) ? _2594 : 4095u])), vec2(_519, _540), vec2(_528, _549), vec2(_531, _552));
    float _2618 = _2615.z;
    float _2619 = _2615.w;
    _29 _2623 = _32(_42._m6[10u])._m0[37u];
    float _2628 = _1079 * uintBitsToFloat(_2623._m0[3].x);
    _29 _2632 = _32(_42._m6[10u])._m0[37u];
    _29 _2640 = _32(_42._m6[10u])._m0[37u];
    float _2651 = _519 * float(int(_2632._m0[1].y));
    bool _2654 = _1621 > 0.0;
    float _2657 = _540 * float(int(_2640._m0[0].x));
    float _2660 = trunc(_2651);
    float _2675 = log2(spvNMax(_2628, 1.0));
    float _2678 = trunc(_2657);
    float _2695 = _2675 * 0.693147182464599609375;
    float _153 = _2498;
    if (!_2654)
    {
        _29 _2701 = _32(_42._m6[13u])._m0[1u];
        _153 = uintBitsToFloat(_2701._m0[1].x);
    }
    float _154 = _2675;
    if (!_2654)
    {
        _29 _2711 = _32(_42._m6[13u])._m0[1u];
        _154 = uintBitsToFloat(_2711._m0[1].z);
    }
    _29 _2718 = _32(_42._m6[10u])._m0[37u];
    float _2723 = _2695 * uintBitsToFloat(_2718._m0[2].w);
    float _155 = _2695;
    if (!_2654)
    {
        _29 _2730 = _32(_42._m6[13u])._m0[1u];
        _155 = uintBitsToFloat(_2730._m0[1].y);
    }
    float _2736 = trunc(_2723);
    float _156 = _155;
    float _157 = _153;
    float _158 = _154;
    if (_2654)
    {
        int _2753 = _1530 << 5;
        _29 _2756 = _32(_42._m6[13u])._m0[5u];
        float _2763 = 1.0 / (-uintBitsToFloat(_2756._m0[3].y));
        uint _2769 = uint(_2753 + 736) >> 2u;
        uint _2773 = _26(_42._m6[13u])._m0[_2769 >> 2u][_2769 & 3u];
        uint _2779 = uint(_2753 + 720) >> 2u;
        uint _2783 = _26(_42._m6[13u])._m0[_2779 >> 2u][_2779 & 3u];
        uint _2787 = uint(int(_2779) + 1);
        uint _2791 = _26(_42._m6[13u])._m0[_2787 >> 2u][_2787 & 3u];
        float _2795 = _1621 * _2763;
        uint _2801 = uint(_2753 + 728) >> 2u;
        uint _2805 = _26(_42._m6[13u])._m0[_2801 >> 2u][_2801 & 3u];
        float _2809 = _2795 * uintBitsToFloat(_2773);
        float _2816 = _2809 * (-uintBitsToFloat(_2783));
        float _2823 = _2809 * (-uintBitsToFloat(_2791));
        float _2833 = _2809 * (-uintBitsToFloat(_2805));
        _29 _2842 = _32(_42._m6[13u])._m0[1u];
        float _2847 = exp2(_2816) * uintBitsToFloat(_2842._m0[1].x);
        _29 _2850 = _32(_42._m6[13u])._m0[1u];
        float _2855 = exp2(_2823) * uintBitsToFloat(_2850._m0[1].y);
        _29 _2858 = _32(_42._m6[13u])._m0[1u];
        float _2863 = exp2(_2833) * uintBitsToFloat(_2858._m0[1].z);
        _156 = _2855;
        _157 = _2847;
        _158 = _2863;
    }
    _29 _2875 = _32(_42._m6[10u])._m0[37u];
    _29 _2885 = _32(_42._m6[10u])._m0[37u];
    _29 _2892 = _32(_42._m6[10u])._m0[37u];
    _29 _2910 = _32(_42._m6[10u])._m0[37u];
    _29 _2918 = _32(_42._m6[10u])._m0[37u];
    _29 _2926 = _32(_42._m6[10u])._m0[37u];
    _29 _2933 = _32(_42._m6[10u])._m0[37u];
    int _2938 = ((((min(max(0, (isnan(_2736) ? 0 : ((_2736 >= 2147483648.0) ? 2147483647 : ((_2736 < (-2147483648.0)) ? int(0x80000000) : int(_2736))))), (int(_2892._m0[1].z) + (-1))) * int(_2918._m0[0].y)) + ((min(max(0, (isnan(_2678) ? 0 : ((_2678 >= 2147483648.0) ? 2147483647 : ((_2678 < (-2147483648.0)) ? int(0x80000000) : int(_2678))))), (int(_2885._m0[0].x) + (-1))) * int(_2910._m0[1].y)) + min(max(0, (isnan(_2660) ? 0 : ((_2660 >= 2147483648.0) ? 2147483647 : ((_2660 < (-2147483648.0)) ? int(0x80000000) : int(_2660))))), (int(_2875._m0[1].y) + (-1))))) * int(_2926._m0[0].w)) + int(_2933._m0[0].z)) << 2;
    _29 _2941 = _32(_42._m6[8u])._m0[20u];
    int _2945 = _2938 + int(_2941._m0[1].x);
    _29 _2954 = _32(_42._m6[8u])._m0[20u];
    uint _2959 = uint(_2945);
    uint _2973 = _35(_42._m0)._m0[108u].x;
    uint _2979 = _35(_42._m0)._m0[108u].y;
    uint64_t _2990 = _10(((uint64_t(_2979) << 32u) | uint64_t(_2973)) + (uint64_t(((uint(int(_2954._m0[1].y) + (int((uint(_2945) < uint(_2938)) ? 4294967295u : 0u) & 1)) << 2u) | (_2959 >> 30u)) & 1023u) * 16ul))._m0;
    uint _2996 = uintPointer(_2990 + uint64_t(_2959 & 1073741823u)).value;
    int _3002 = _2938 + 4;
    float _3008 = fma(_726.y, 2.007874011993408203125, -1.007874011993408203125);
    float _3011 = fma(_726.x, 2.007874011993408203125, -1.007874011993408203125);
    bool _3017 = (_592 != 0.0) || isnan(_592);
    float _3020 = _3008 * _3008;
    _29 _3024 = _32(_42._m6[12u])._m0[12u];
    float _3029 = _2561.z * uintBitsToFloat(_3024._m0[2].z);
    float _3041 = _1075 * _3008;
    float _3047 = (-_2615.x) + 1.0;
    float _3053 = (-_2615.y) + 1.0;
    float _3059 = (-fma(_3011, _3011, _3020)) + 1.0;
    float _3072 = (-texture(nonuniformEXT(sampler2D(_55[(_2568 <= 1048575u) ? _2568 : 1048575u], _60[(_2567 <= 4095u) ? _2567 : 4095u])), vec2(_2582, _2584)).x) + 1.0;
    float _3079 = fma(_1367, _1091, -_1273) * _3041;
    _29 _3082 = _32(_42._m6[8u])._m0[20u];
    int _3086 = _3002 + int(_3082._m0[1].x);
    _29 _3094 = _32(_42._m6[8u])._m0[20u];
    uint _3099 = uint(_3086);
    uint _3109 = _35(_42._m0)._m0[108u].x;
    uint _3114 = _35(_42._m0)._m0[108u].y;
    uint64_t _3124 = _10(((uint64_t(_3114) << 32u) | uint64_t(_3109)) + (uint64_t(((uint(int(_3094._m0[1].y) + (int((uint(_3086) < uint(_3002)) ? 4294967295u : 0u) & 1)) << 2u) | (_3099 >> 30u)) & 1023u) * 16ul))._m0;
    uint _3129 = uintPointer(_3124 + uint64_t(_3099 & 1073741823u)).value;
    float _3130 = uintBitsToFloat(_3129);
    float _3132 = sqrt(spvNClamp(_3059, 0.0, 1.0));
    float _3148 = 0.0 + _100;
    float _3155 = fma(_1363, _1119, -_1380) * _3041;
    float _3159 = fma(_1009, _1115, -_1384) * _3041;
    float _3164 = _101 * 1.2000000476837158203125;
    float _3195 = _102 * 0.800000011920928955078125;
    float _3211 = fma(fma(spvNClamp(_3148, 0.0, 1.0), 0.37999999523162841796875, -_100), 0.77499997615814208984375, _100);
    float _3222 = fma(fma(spvNClamp(_3164, 0.0, 1.0), 0.37999999523162841796875, -_101), 0.77499997615814208984375, _101);
    float _3226 = (!(uint(floatBitsToInt(uintBitsToFloat(gl_FrontFacing ? 4294967295u : 0u)) & 1) != 0u)) ? (-1.0) : 1.0;
    float _3230 = _3211 * 0.586600005626678466796875;
    float _3239 = fma(fma(spvNClamp(_3195, 0.0, 1.0), 0.37999999523162841796875, -_102), 0.77499997615814208984375, _102);
    float _3254 = fma(_1363, _3132, fma(_1115, _3011, _3079)) * _3226;
    uint _3257 = uint((_1302 * 144) + 156) >> 2u;
    uint _3261 = _26(_42._m6[15u])._m0[_3257 >> 2u][_3257 & 3u];
    float _3270 = fma(_1009, _3132, fma(_1091, _3011, _3155)) * _3226;
    float _3275 = _3222 + 0.014999999664723873138427734375;
    float _3278 = _3239 + 0.014999999664723873138427734375;
    float _3281 = _3211 + 0.014999999664723873138427734375;
    float _3285 = fma(_1367, _3132, fma(_1119, _3011, _3159)) * _3226;
    float _3298 = fma(_3239, 0.1143999993801116943359375, fma(_3222, 0.29890000820159912109375, _3230));
    float _3302 = _3254 * _3254;
    _29 _3310 = _32(_42._m6[10u])._m0[10u];
    float _3315 = _3072 * uintBitsToFloat(_3310._m0[1].y);
    float _3329 = _3298 * 77.0238037109375;
    float _3343 = (-_3222) + spvNMin(_3275, _101);
    float _3354 = (-spvNClamp(_3329, 0.0, 1.0)) + 1.0;
    float _3361 = (-_3239) + spvNMin(_3278, _102);
    float _3368 = (-_3211) + spvNMin(_3281, _100);
    float _3373 = fma(_3354, _3343, _3222);
    float _3376 = inversesqrt(fma(_3285, _3285, fma(_3270, _3270, _3302)));
    float _3381 = fma(_3354, _3361, _3239);
    float _3386 = fma(_3354, _3368, _3211);
    float _3391 = _3373 + (-0.100000001490116119384765625);
    float _3394 = uintBitsToFloat(_3261) * 0.0039215688593685626983642578125;
    float _3397 = _3381 + (-0.100000001490116119384765625);
    float _3400 = _3386 + (-0.100000001490116119384765625);
    bool _3402 = ((_593 > (-_1079)) && (!_3017)) || ((_592 < (-_1079)) && _3017);
    float _159 = _3394;
    if (uint(floatBitsToInt(_85.x) & 8192) != 0u)
    {
        uint _3410 = uint((_1302 * 48) + 32) >> 2u;
        uint _3414 = _26(_383)._m0[_3410 >> 2u][_3410 & 3u];
        _159 = uintBitsToFloat(_3414);
    }
    float _3433 = spvNClamp(fma(_3298, 7.77405452728271484375, -6.77405452728271484375), 0.0, 1.0);
    float _3440 = (-_3373) + spvNMax(_3391, _101);
    float _3447 = (-_3381) + spvNMax(_3397, _102);
    float _3451 = _3285 * _3376;
    float _3458 = (-_3386) + spvNMax(_3400, _100);
    float _3462 = _3270 * _3376;
    float _3480 = _2561.y * 6.283185482025146484375;
    _29 _3484 = _32(_42._m6[13u])._m0[13u];
    float _3493 = _3254 * _3376;
    float _3504 = (!_3402) ? 0.0 : 1.0;
    float _3528 = _3480 * 0.15915493667125701904296875;
    float _3534 = (-_3504) + 1.0;
    _29 _3543 = _32(_42._m6[13u])._m0[13u];
    float _3548 = spvNMax(spvNMax(0.0, _3029), spvNMax(spvNMax(0.0, _2561.x), uintBitsToFloat(_3484._m0[3].y))) + uintBitsToFloat(_3543._m0[3].w);
    float _3551 = spvNClamp(_3548, 0.0, 1.0);
    _29 _3554 = _32(_42._m6[10u])._m0[2u];
    float _3559 = _3493 * uintBitsToFloat(_3554._m0[3].y);
    _29 _3562 = _32(_42._m6[10u])._m0[3u];
    float _3567 = _3493 * uintBitsToFloat(_3562._m0[0].y);
    float _3571 = _3551 * _3534;
    _29 _3574 = _32(_42._m6[10u])._m0[3u];
    float _3579 = _3493 * uintBitsToFloat(_3574._m0[1].y);
    float _3582 = _3528 * 6.283185482025146484375;
    _29 _3588 = _32(_42._m6[10u])._m0[2u];
    _29 _3607 = _32(_42._m6[10u])._m0[3u];
    _29 _3616 = _32(_42._m6[10u])._m0[3u];
    _29 _3625 = _32(_42._m6[10u])._m0[2u];
    float _3631 = fma(_3451, uintBitsToFloat(_3625._m0[3].z), fma(_3462, uintBitsToFloat(_3588._m0[3].x), _3559));
    float _3634 = spvNClamp(fma(_3571, 1.8181817531585693359375, -0.8181817531585693359375), 0.0, 1.0) * 0.5;
    _29 _3637 = _32(_42._m6[10u])._m0[3u];
    float _3643 = fma(_3451, uintBitsToFloat(_3637._m0[0].z), fma(_3462, uintBitsToFloat(_3607._m0[0].x), _3567));
    float _3646 = _3528 * 6.283185482025146484375;
    _29 _3652 = _32(_42._m6[10u])._m0[3u];
    float _3658 = fma(_3451, uintBitsToFloat(_3652._m0[1].z), fma(_3462, uintBitsToFloat(_3616._m0[1].x), _3579));
    float _3663 = fma(_3634, fma(_1367, _3226, -_3451), _3451);
    float _3668 = fma(_3634, fma(_1009, _3226, -_3462), _3462);
    float _3673 = fma(_3634, fma(_1363, _3226, -_3493), _3493);
    _29 _3677 = _32(_42._m6[13u])._m0[13u];
    float _3682 = _3029 * uintBitsToFloat(_3677._m0[3].z);
    _29 _3685 = _32(_42._m6[10u])._m0[0u];
    float _3693 = _3663 * (-uintBitsToFloat(_3685._m0[0].y));
    _29 _3696 = _32(_42._m6[10u])._m0[0u];
    float _3704 = _3668 * (-uintBitsToFloat(_3696._m0[1].y));
    _29 _3707 = _32(_42._m6[10u])._m0[0u];
    float _3715 = _3673 * (-uintBitsToFloat(_3707._m0[2].y));
    float _3719 = _3682 * cos(_3582);
    _29 _3722 = _32(_42._m6[10u])._m0[0u];
    float _3734 = fma(_3668, -uintBitsToFloat(_3722._m0[2].y), -_3693);
    _29 _3737 = _32(_42._m6[10u])._m0[0u];
    float _3749 = fma(_3673, -uintBitsToFloat(_3737._m0[0].y), -_3704);
    _29 _3752 = _32(_42._m6[10u])._m0[0u];
    float _3764 = fma(_3663, -uintBitsToFloat(_3752._m0[1].y), -_3715);
    float _3774 = _89.x * gl_FragCoord.w;
    float _3778 = _3663 * _3734;
    float _3782 = _3668 * _3749;
    float _3786 = _3682 * sin(_3646);
    float _3811 = _3673 * _3764;
    float _3826 = fma(fma(_3663, _3764, -_3782), _3786, fma(_3734, _3719, _3673));
    float _3839 = fma(fma(_3673, _3749, -_3778), _3786, fma(_3764, _3719, _3668));
    float _3843 = _3826 * _3826;
    float _3848 = fma(fma(_3668, _3734, -_3811), _3786, fma(_3749, _3719, _3663));
    float _3855 = 0.0 + _3571;
    _29 _3867 = _32(_42._m6[13u])._m0[15u];
    _29 _3875 = _32(_42._m6[13u])._m0[15u];
    float _3880 = uintBitsToFloat(_3875._m0[0].w) + (-uintBitsToFloat(_3867._m0[0].z));
    _29 _3886 = _32(_42._m6[13u])._m0[15u];
    float _3894 = (-_1079) + (-uintBitsToFloat(_3886._m0[0].z));
    float _3902 = 1.0 / _3880;
    _29 _3908 = _32(_42._m6[13u])._m0[15u];
    float _3916 = (-_1079) + (-uintBitsToFloat(_3908._m0[1].x));
    float _3926 = spvNClamp(fma(spvNMax(_3504, _3551), 1.8181817531585693359375, -0.8181817531585693359375), 0.0, 1.0);
    float _3933 = fma(_3433, _3440, _3373) + (-_101);
    _29 _3937 = _32(_42._m6[13u])._m0[15u];
    float _3942 = _3916 * uintBitsToFloat(_3937._m0[1].y);
    float _3959 = fma(_3433, _3458, _3386) + (-_100);
    float _3962 = inversesqrt(fma(_3848, _3848, fma(_3839, _3839, _3843)));
    float _3966 = _89.x;
    float _3972 = (-spvNMax(_3047, _3053)) + 1.0;
    float _3977 = fma(_3926, _3933, _101);
    _29 _3981 = _32(_42._m6[10u])._m0[10u];
    float _3986 = spvNClamp(_3942, 0.0, 1.0) * uintBitsToFloat(_3981._m0[1].x);
    float _3992 = (-_2619) + 1.0;
    float _3998 = (-texture(nonuniformEXT(sampler2D(_55[(_2512 <= 1048575u) ? _2512 : 1048575u], _60[(_2511 <= 4095u) ? _2511 : 4095u])), vec2(_2526, _2528)).x) + 1.0;
    float _4005 = (-_694) + fma(_694, 0.300000011920928955078125, 0.100000001490116119384765625);
    float _4009 = _3894 * _3902;
    float _4017 = fma(_3926, _3959, _100);
    float _4024 = fma(_3433, _3447, _3381) + (-_102);
    float _4044 = _1592 * _3631;
    float _4048 = _3826 * _3962;
    float _4052 = _3839 * _3962;
    float _4056 = _3848 * _3962;
    float _4061 = fma(spvNClamp(_3855, 0.0, 1.0), _4005, _694);
    float _4065 = _1486 * _4048;
    float _4086 = fma(fma(spvNClamp(_4009, 0.0, 1.0), _3992, _2619), 0.75, 0.25);
    float _4096 = fma(_3926, _4024, _102);
    float _4102 = (-spvNClamp(fma(_3986, _3998, _3315), 0.0, 1.0)) + 1.0;
    float _4110 = fma(-_1615, _3658, fma(-_1605, _3643, -_4044));
    float _4115 = fma(_1499, _4056, fma(_1495, _4052, _4065));
    float _4119 = _3966 * _4086;
    _29 _4122 = _32(_42._m6[14u])._m0[0u];
    float _4134 = 0.0 + _4110;
    float _4137 = spvNClamp(_4134, 0.0, 1.0);
    float _4141 = _4115 + _4115;
    float _4145 = _4061 * _4061;
    _29 _4148 = _32(_42._m6[14u])._m0[0u];
    float _4153 = spvNClamp(fma(spvNMin(spvNMin(_3972, 1.0), 1.0), _4102, uintBitsToFloat(_4122._m0[0].z)), 0.0, 1.0) * uintBitsToFloat(_4148._m0[0].y);
    float _4161 = fma(_4048, -_4141, _1486);
    float _4169 = fma(_4052, -_4141, _1495);
    float _4177 = fma(_4056, -_4141, _1499);
    _29 _4180 = _32(_42._m6[10u])._m0[2u];
    float _4185 = _4161 * uintBitsToFloat(_4180._m0[3].y);
    _29 _4188 = _32(_42._m6[10u])._m0[3u];
    float _4193 = _4161 * uintBitsToFloat(_4188._m0[0].y);
    _29 _4196 = _32(_42._m6[10u])._m0[3u];
    float _4201 = _4161 * uintBitsToFloat(_4196._m0[1].y);
    _29 _4204 = _32(_42._m6[10u])._m0[2u];
    _29 _4213 = _32(_42._m6[10u])._m0[3u];
    _29 _4222 = _32(_42._m6[10u])._m0[3u];
    _29 _4231 = _32(_42._m6[10u])._m0[2u];
    float _4237 = fma(_4177, uintBitsToFloat(_4231._m0[3].z), fma(_4169, uintBitsToFloat(_4204._m0[3].x), _4185));
    _29 _4245 = _32(_42._m6[10u])._m0[3u];
    float _4251 = fma(_4177, uintBitsToFloat(_4245._m0[0].z), fma(_4169, uintBitsToFloat(_4213._m0[0].x), _4193));
    _29 _4254 = _32(_42._m6[10u])._m0[3u];
    float _4260 = fma(_4177, uintBitsToFloat(_4254._m0[1].z), fma(_4169, uintBitsToFloat(_4222._m0[1].x), _4201));
    float _4264 = fma(_2618, 0.800000011920928955078125, 0.20000000298023223876953125) * _4119;
    _29 _4269 = _32(_42._m6[13u])._m0[28u];
    int _4276 = min(int(_2996), int(_4269._m0[1].x)) + 1;
    float _160;
    float _161;
    float _162;
    float _163;
    float _164;
    float _165;
    float _166;
    float _167;
    float _168;
    float _169;
    if (!(_4276 > 0))
    {
        _160 = 1.0;
        _161 = 0.0;
        _162 = 0.0;
        _163 = 0.0;
        _164 = 0.0;
        _165 = 0.0;
        _166 = 0.0;
        _167 = 0.0;
        _168 = 0.0;
        _169 = 0.0;
    }
    else
    {
        int _171 = 0;
        float _172 = 0.0;
        float _173 = 0.0;
        float _174 = 0.0;
        float _175 = 0.0;
        float _176 = 0.0;
        float _177 = 0.0;
        float _178 = 0.0;
        float _179 = 0.0;
        float _180 = 0.0;
        float _181 = 1.0;
        float _182 = 0.0;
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
        float _203 = 0.0;
        float _204 = 0.0;
        float _205 = 0.0;
        float _206 = 0.0;
        float _207 = 0.0;
        float _208 = 0.0;
        float _209 = 0.0;
        int _210;
        float _211;
        float _212;
        float _213;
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
        int _225;
        float _226;
        float _227;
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
        int _241;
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
        int _255;
        float _276;
        float _278;
        float _280;
        float _282;
        float _283;
        float _284;
        float _285;
        bool _286;
        int _288;
        float _298;
        float _299;
        float _300;
        float _301;
        float _302;
        float _303;
        float _304;
        float _305;
        float _306;
        // The sun: the first iteration of the light loop.
        {
            bool _4327 = false;
            if (!_4327)
            {
                _29 _4336 = _32(_42._m6[13u])._m0[5u];
                float _4344 = (-_1605) + (-uintBitsToFloat(_4336._m0[3].y));
                _29 _4351 = _32(_42._m6[13u])._m0[5u];
                float _4359 = (-_1592) + (-uintBitsToFloat(_4351._m0[3].x));
                _29 _4366 = _32(_42._m6[13u])._m0[5u];
                float _4374 = (-_1615) + (-uintBitsToFloat(_4366._m0[3].z));
                float _4378 = _4344 * _4344;
                float _4391 = inversesqrt(fma(_4374, _4374, fma(_4359, _4359, _4378)));
                float _4395 = _4344 * _4391;
                float _4399 = _4359 * _4391;
                float _4403 = _4374 * _4391;
                float _4407 = _3643 * _4395;
                _29 _4410 = _32(_42._m6[13u])._m0[5u];
                float _4418 = _4395 * (-uintBitsToFloat(_4410._m0[3].y));
                _29 _4426 = _32(_42._m6[13u])._m0[5u];
                _29 _4438 = _32(_42._m6[13u])._m0[5u];
                float _4446 = _3643 * (-uintBitsToFloat(_4438._m0[3].y));
                _29 _4457 = _32(_42._m6[13u])._m0[5u];
                _29 _4472 = _32(_42._m6[13u])._m0[5u];
                _29 _4484 = _32(_42._m6[13u])._m0[5u];
                float _4493 = fma(_3658, -uintBitsToFloat(_4484._m0[3].z), fma(_3631, -uintBitsToFloat(_4472._m0[3].x), _4446));
                float _4496 = 0.0 + _4493;
                _210 = 1;
                _29 _4502 = _32(_42._m6[13u])._m0[1u];
                _211 = uintBitsToFloat(_4502._m0[0].x);
                _212 = _4493;
                _29 _4507 = _32(_42._m6[13u])._m0[1u];
                _213 = uintBitsToFloat(_4507._m0[0].y);
                _214 = spvNClamp(fma(_3658, _4403, fma(_3631, _4399, _4407)), 0.0, 1.0);
                _29 _4512 = _32(_42._m6[13u])._m0[1u];
                _215 = uintBitsToFloat(_4512._m0[0].z);
                _216 = spvNClamp(_4496, 0.0, 1.0);
                _217 = _4137;
                _218 = spvNClamp(fma(_4403, -uintBitsToFloat(_4457._m0[3].z), fma(_4399, -uintBitsToFloat(_4426._m0[3].x), _4418)), 0.0, 1.0);
                _219 = _157;
                _220 = 1.0;
                _221 = _4153;
                _222 = _156;
                _223 = _158;
                _224 = 1.0;
                _225 = floatBitsToInt(_181);
                _226 = _196;
                _227 = _197;
                _228 = _198;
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
            }
            else
            {
                _29 _4523 = _32(_42._m6[10u])._m0[37u];
                int _4528 = (((floatBitsToInt(_3130) + 1073741823) + _171) + int(_4523._m0[1].x)) << 2;
                _29 _4530 = _32(_42._m6[8u])._m0[20u];
                int _4534 = _4528 + int(_4530._m0[1].x);
                _29 _4542 = _32(_42._m6[8u])._m0[20u];
                uint _4547 = uint(_4534);
                uint _4557 = _35(_42._m0)._m0[108u].x;
                uint _4562 = _35(_42._m0)._m0[108u].y;
                uint64_t _4572 = _10(((uint64_t(_4562) << 32u) | uint64_t(_4557)) + (uint64_t(((uint(int(_4542._m0[1].y) + (int((uint(_4534) < uint(_4528)) ? 4294967295u : 0u) & 1)) << 2u) | (_4547 >> 30u)) & 1023u) * 16ul))._m0;
                uint _4577 = uintPointer(_4572 + uint64_t(_4547 & 1073741823u)).value;
                float _4578 = uintBitsToFloat(_4577);
                int _4584 = (floatBitsToInt(_4578) * 96) + 16;
                _29 _4587 = _32(_42._m6[8u])._m0[20u];
                int _4591 = _4584 + int(_4587._m0[2].x);
                _29 _4600 = _32(_42._m6[8u])._m0[20u];
                uint _4605 = uint(_4591);
                uint _4615 = _35(_42._m0)._m0[108u].x;
                uint _4620 = _35(_42._m0)._m0[108u].y;
                uint64_t _4630 = _10(((uint64_t(_4620) << 32u) | uint64_t(_4615)) + (uint64_t(((uint(int(_4600._m0[2].y) + (int((uint(_4591) < uint(_4584)) ? 4294967295u : 0u) & 1)) << 2u) | (_4605 >> 30u)) & 1023u) * 16ul))._m0;
                uint _4635 = uintPointer(_4630 + uint64_t(_4605 & 1073741823u)).value;
                if (!(_4635 != 5u))
                {
                    _210 = 0;
                    _211 = _195;
                    _212 = _194;
                    _213 = _193;
                    _214 = _192;
                    _215 = _191;
                    _216 = _190;
                    _217 = _189;
                    _218 = _188;
                    _219 = _187;
                    _220 = _186;
                    _221 = _185;
                    _222 = _184;
                    _223 = _183;
                    _224 = _182;
                    _225 = floatBitsToInt(_181);
                    _226 = _196;
                    _227 = _197;
                    _228 = _198;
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
                }
                else
                {
                    int _4646 = (floatBitsToInt(_4578) * 96) + 32;
                    int _4649 = _4646 + 64;
                    int _4650 = _4646 + 16;
                    int _4651 = _4646 + 32;
                    int _4652 = _4646 + 48;
                    _29 _4654 = _32(_42._m6[8u])._m0[20u];
                    int _4658 = _4649 + int(_4654._m0[2].x);
                    _29 _4666 = _32(_42._m6[8u])._m0[20u];
                    int _4671 = _4658 + 4;
                    uint _4679 = uint(_4671);
                    uint _4689 = _35(_42._m0)._m0[108u].x;
                    uint _4694 = _35(_42._m0)._m0[108u].y;
                    uint64_t _4704 = _10(((uint64_t(_4694) << 32u) | uint64_t(_4689)) + (uint64_t(((uint((int(_4666._m0[2].y) + (int((uint(_4658) < uint(_4649)) ? 4294967295u : 0u) & 1)) + (int((uint(_4671) < uint(_4658)) ? 4294967295u : 0u) & 1)) << 2u) | (_4679 >> 30u)) & 1023u) * 16ul))._m0;
                    uint _4709 = uintPointer(_4704 + uint64_t(_4679 & 1073741823u)).value;
                    _29 _4712 = _32(_42._m6[8u])._m0[20u];
                    int _4716 = _4646 + int(_4712._m0[2].x);
                    _29 _4724 = _32(_42._m6[8u])._m0[20u];
                    uint _4729 = uint(_4716);
                    uint _4739 = _35(_42._m0)._m0[108u].x;
                    uint _4744 = _35(_42._m0)._m0[108u].y;
                    uint64_t _4754 = _10(((uint64_t(_4744) << 32u) | uint64_t(_4739)) + (uint64_t(((uint(int(_4724._m0[2].y) + (int((uint(_4716) < uint(_4646)) ? 4294967295u : 0u) & 1)) << 2u) | (_4729 >> 30u)) & 1023u) * 16ul))._m0;
                    uvec4 _4759 = uvec4Pointer(_4754 + uint64_t(_4729 & 1073741823u)).value;
                    float _4764 = uintBitsToFloat(_4759.x);
                    float _4765 = uintBitsToFloat(_4759.y);
                    float _4766 = uintBitsToFloat(_4759.z);
                    float _4767 = uintBitsToFloat(_4759.w);
                    _29 _4769 = _32(_42._m6[8u])._m0[20u];
                    int _4773 = _4650 + int(_4769._m0[2].x);
                    _29 _4781 = _32(_42._m6[8u])._m0[20u];
                    uint _4786 = uint(_4773);
                    uint _4796 = _35(_42._m0)._m0[108u].x;
                    uint _4801 = _35(_42._m0)._m0[108u].y;
                    uint64_t _4811 = _10(((uint64_t(_4801) << 32u) | uint64_t(_4796)) + (uint64_t(((uint(int(_4781._m0[2].y) + (int((uint(_4773) < uint(_4650)) ? 4294967295u : 0u) & 1)) << 2u) | (_4786 >> 30u)) & 1023u) * 16ul))._m0;
                    uvec4 _4816 = uvec4Pointer(_4811 + uint64_t(_4786 & 1073741823u)).value;
                    float _4824 = uintBitsToFloat(_4816.w);
                    _29 _4826 = _32(_42._m6[8u])._m0[20u];
                    int _4830 = _4651 + int(_4826._m0[2].x);
                    _29 _4838 = _32(_42._m6[8u])._m0[20u];
                    uint _4843 = uint(_4830);
                    uint _4853 = _35(_42._m0)._m0[108u].x;
                    uint _4858 = _35(_42._m0)._m0[108u].y;
                    uint64_t _4868 = _10(((uint64_t(_4858) << 32u) | uint64_t(_4853)) + (uint64_t(((uint(int(_4838._m0[2].y) + (int((uint(_4830) < uint(_4651)) ? 4294967295u : 0u) & 1)) << 2u) | (_4843 >> 30u)) & 1023u) * 16ul))._m0;
                    uvec4 _4873 = uvec4Pointer(_4868 + uint64_t(_4843 & 1073741823u)).value;
                    _29 _4883 = _32(_42._m6[8u])._m0[20u];
                    int _4887 = _4652 + int(_4883._m0[2].x);
                    _29 _4895 = _32(_42._m6[8u])._m0[20u];
                    uint _4900 = uint(_4887);
                    uint _4910 = _35(_42._m0)._m0[108u].x;
                    uint _4915 = _35(_42._m0)._m0[108u].y;
                    uint64_t _4925 = _10(((uint64_t(_4915) << 32u) | uint64_t(_4910)) + (uint64_t(((uint(int(_4895._m0[2].y) + (int((uint(_4887) < uint(_4652)) ? 4294967295u : 0u) & 1)) << 2u) | (_4900 >> 30u)) & 1023u) * 16ul))._m0;
                    uvec4 _4930 = uvec4Pointer(_4925 + uint64_t(_4900 & 1073741823u)).value;
                    if (!(_4635 != 0u))
                    {
                        float _4948 = _1044 + (-uintBitsToFloat(_4816.y));
                        float _4955 = _1099 + (-uintBitsToFloat(_4816.x));
                        float _4962 = _1107 + (-uintBitsToFloat(_4816.z));
                        float _4966 = _4948 * _4948;
                        float _4976 = fma(_4962, _4962, fma(_4955, _4955, _4966));
                        float _4979 = inversesqrt(_4976);
                        float _4983 = _4948 * _4979;
                        float _4987 = _4955 * _4979;
                        float _4991 = _4962 * _4979;
                        float _4994 = sqrt(_4976);
                        float _5004 = (-_1605) + (-_4983);
                        float _5014 = (-_1592) + (-_4987);
                        float _5024 = (-_1615) + (-_4991);
                        float _5031 = _3643 * (-_4983);
                        float _5035 = _5004 * _5004;
                        float _5056 = fma(_3658, -_4991, fma(_3631, -_4987, _5031));
                        float _5070 = uintBitsToFloat(_4759.w) * _4994;
                        float _5073 = 0.0 + _5056;
                        float _5079 = inversesqrt(fma(_5024, _5024, fma(_5014, _5014, _5035)));
                        float _5088 = _5070 * _5070;
                        float _5098 = spvNClamp(fma(-_5088, _5088, 1.0), 0.0, 1.0);
                        float _5101 = 1.0 / fma(uintBitsToFloat(_4873.z), _4976, fma(uintBitsToFloat(_4873.y), _4994, uintBitsToFloat(_4873.x)));
                        float _5105 = _5098 * _5098;
                        float _5109 = _5004 * _5079;
                        float _5113 = _5014 * _5079;
                        float _5117 = _5024 * _5079;
                        float _5124 = _4983 * (-_5109);
                        float _5128 = _3643 * _5109;
                        float _5140 = _5105 * _5101;
                        _240 = _4983;
                        _241 = 1;
                        _242 = _4987;
                        _243 = _4764;
                        _244 = _4991;
                        _245 = _4765;
                        _246 = _4766;
                        _247 = 1.0;
                        _248 = _5056;
                        _249 = _5140;
                        _250 = _4137;
                        _251 = spvNClamp(_5073, 0.0, 1.0);
                        _252 = spvNClamp(fma(_3658, _5117, fma(_3631, _5113, _5128)), 0.0, 1.0);
                        _253 = spvNClamp(fma(-_4991, _5117, fma(-_4987, _5113, _5124)), 0.0, 1.0);
                        _254 = _5140;
                        _255 = floatBitsToInt(_181);
                    }
                    else
                    {
                        if (!(_4635 != 1u))
                        {
                            float _5177 = _1044 + (-uintBitsToFloat(_4816.y));
                            float _5184 = _1099 + (-uintBitsToFloat(_4816.x));
                            float _5191 = _1107 + (-uintBitsToFloat(_4816.z));
                            float _5194 = 1.0 / uintBitsToFloat(_4709);
                            float _5198 = _5177 * _5177;
                            float _5208 = fma(_5191, _5191, fma(_5184, _5184, _5198));
                            float _5211 = inversesqrt(_5208);
                            float _5214 = sqrt(_5208);
                            float _5218 = _5177 * _5211;
                            float _5222 = _5184 * _5211;
                            float _5226 = _5191 * _5211;
                            float _5236 = (-_1605) + (-_5218);
                            float _5246 = (-_1592) + (-_5222);
                            float _5250 = uintBitsToFloat(_4930.y) * _5218;
                            float _5260 = (-_1615) + (-_5226);
                            float _5264 = _5236 * _5236;
                            float _5273 = _5214 * _5194;
                            float _5276 = spvNClamp(_5273, 0.0, 1.0);
                            float _5286 = fma(uintBitsToFloat(_4930.z), _5226, fma(uintBitsToFloat(_4930.x), _5222, _5250));
                            float _5290 = _5276 * _5276;
                            bool _5312 = ((_5286 >= uintBitsToFloat(_4873.w)) || isnan(_5286)) || isnan(uintBitsToFloat(_4873.w));
                            float _5315 = _5290 * _5290;
                            float _5318 = inversesqrt(fma(_5260, _5260, fma(_5246, _5246, _5264)));
                            float _5322 = _5290 * _5315;
                            float _5326 = _5236 * _5318;
                            float _256 = _5236;
                            if (!_5312)
                            {
                                _256 = 0.0;
                            }
                            float _257 = _256;
                            if (_5312)
                            {
                                bool _5342 = ((uintBitsToFloat(_4816.w) >= _5286) || isnan(uintBitsToFloat(_4816.w))) || isnan(_5286);
                                float _258 = _4824;
                                if (_5342)
                                {
                                    float _5350 = uintBitsToFloat(_4816.w) + (-uintBitsToFloat(_4873.w));
                                    _258 = _5350;
                                }
                                float _259 = uintBitsToFloat(_4873.w);
                                if (_5342)
                                {
                                    float _5360 = (-uintBitsToFloat(_4873.w)) + _5286;
                                    _259 = _5360;
                                }
                                float _260 = _256;
                                if (_5342)
                                {
                                    float _5366 = 1.0 / _258;
                                    _260 = _5366;
                                }
                                float _261 = _259;
                                if (_5342)
                                {
                                    float _5373 = _259 * _260;
                                    _261 = spvNClamp(_5373, 0.0, 1.0);
                                }
                                float _262 = _260;
                                if (!_5342)
                                {
                                    _262 = 1.0;
                                }
                                float _263 = _5290;
                                if (_5342)
                                {
                                    _263 = log2(abs(_261));
                                }
                                float _264 = _263;
                                if (_5342)
                                {
                                    float _5396 = uintBitsToFloat(_4930.w) * _263;
                                    _264 = _5396;
                                }
                                float _265 = _262;
                                if (_5342)
                                {
                                    _265 = exp2(_264);
                                }
                                _257 = _265;
                            }
                            bool _5407 = _257 > 0.0;
                            float _5410 = _5246 * _5318;
                            float _5414 = _3643 * _5326;
                            float _5421 = _5218 * (-_5326);
                            float _5425 = _5260 * _5318;
                            float _5429 = _5322 * fma(_5276, -6.0, 7.0);
                            float _5473 = _3643 * (-_5218);
                            float _266 = _5286;
                            if (!_5407)
                            {
                                _266 = 0.0;
                            }
                            float _267 = _266;
                            if (_5407)
                            {
                                float _5489 = uintBitsToFloat(_4759.w) * _5214;
                                float _5498 = _5489 * _5489;
                                float _5501 = 1.0 / fma(uintBitsToFloat(_4873.z), _5208, fma(uintBitsToFloat(_4873.y), _5214, uintBitsToFloat(_4873.x)));
                                float _5511 = spvNClamp(fma(-_5498, _5498, 1.0), 0.0, 1.0);
                                float _5515 = _5511 * _5511;
                                float _5519 = _5515 * _5501;
                                float _5523 = _5519 * _257;
                                _267 = _5523;
                            }
                            float _5536 = (((uintBitsToFloat(_4709) != 0.0) || isnan(uintBitsToFloat(_4709))) ? _5429 : 1.0) * _267;
                            float _5544 = fma(_3658, -_5226, fma(_3631, -_5222, _5473));
                            float _5547 = 0.0 + _5544;
                            _240 = _5218;
                            _241 = 1;
                            _242 = _5222;
                            _243 = _4764;
                            _244 = _5226;
                            _245 = _4765;
                            _246 = _4766;
                            _247 = 1.0;
                            _248 = _5544;
                            _249 = _5536;
                            _250 = _4137;
                            _251 = spvNClamp(_5547, 0.0, 1.0);
                            _252 = spvNClamp(fma(_3658, _5425, fma(_3631, _5410, _5414)), 0.0, 1.0);
                            _253 = spvNClamp(fma(-_5226, _5425, fma(-_5222, _5410, _5421)), 0.0, 1.0);
                            _254 = _5536;
                            _255 = floatBitsToInt(_181);
                        }
                        else
                        {
                            if (!(_4635 != 2u))
                            {
                                float _5563 = _1044 + (-uintBitsToFloat(_4816.y));
                                float _5570 = _1099 + (-uintBitsToFloat(_4816.x));
                                float _5577 = _1107 + (-uintBitsToFloat(_4816.z));
                                float _5580 = _4110 * 2.0;
                                float _5584 = _5563 * _5563;
                                float _5589 = fma(_3631, _5580, _1592);
                                float _5599 = fma(_3658, _5580, _1615);
                                float _5604 = fma(_5577, _5577, fma(_5570, _5570, _5584));
                                float _5607 = inversesqrt(_5604);
                                float _5610 = sqrt(_5604);
                                float _5614 = _5570 * _5607;
                                float _5618 = _5563 * _5607;
                                float _5622 = _5577 * _5607;
                                float _5627 = fma(_3643, _5580, _1605);
                                float _5631 = _5610 * _5614;
                                float _5635 = _5610 * _5618;
                                float _5639 = _5610 * _5622;
                                float _5643 = uintBitsToFloat(_4759.w) * _5610;
                                float _5647 = _5631 * _5589;
                                float _5651 = _5643 * _5643;
                                float _5672 = spvNClamp(fma(-_5651, _5651, 1.0), 0.0, 1.0);
                                float _5680 = fma(-_5639, _5599, fma(-_5635, _5627, -_5647));
                                float _5684 = _5672 * _5672;
                                float _5689 = fma(_5627, _5680, _5635);
                                float _5694 = fma(_5589, _5680, _5631);
                                float _5699 = fma(_5599, _5680, _5639);
                                float _5703 = _5689 * _5689;
                                float _5720 = uintBitsToFloat(_4816.w) * sqrt(fma(_5699, _5699, fma(_5694, _5694, _5703)));
                                float _5724 = uintBitsToFloat(_4816.w) * _5610;
                                float _5727 = 1.0 / _5724;
                                float _5730 = 1.0 / _5720;
                                float _5742 = 0.0 + _5730;
                                float _5745 = spvNClamp(_5742, 0.0, 1.0);
                                float _5753 = fma(_5689, _5745, -_5635);
                                float _5761 = fma(_5694, _5745, -_5631);
                                float _5769 = fma(_5699, _5745, -_5639);
                                float _5773 = _5753 * _5753;
                                float _5786 = inversesqrt(fma(_5769, _5769, fma(_5761, _5761, _5773)));
                                float _5790 = _5753 * _5786;
                                float _5794 = _5761 * _5786;
                                float _5798 = _5769 * _5786;
                                float _5801 = spvNMax(_5724, 1.0);
                                float _5808 = (-_1605) + _5790;
                                float _5815 = (-_1592) + _5794;
                                float _5822 = (-_1615) + _5798;
                                float _5825 = 1.0 / spvNClamp(fma(_5727, 0.3333333432674407958984375, _4145), 0.0, 1.0);
                                float _5829 = _5808 * _5808;
                                float _5833 = _5801 * _5801;
                                float _5837 = _3643 * _5790;
                                float _5850 = 1.0 / _5833;
                                float _5870 = _3643 * (-_5618);
                                float _5873 = inversesqrt(fma(_5822, _5822, fma(_5815, _5815, _5829)));
                                float _5877 = _4145 * _5825;
                                float _5889 = _5877 * _5877;
                                float _5901 = _5684 * _5850;
                                float _5905 = _5889 * _5901;
                                float _5909 = _5808 * _5873;
                                float _5913 = _5815 * _5873;
                                float _5917 = _5822 * _5873;
                                float _5921 = _5790 * _5909;
                                float _5925 = _3643 * _5909;
                                _240 = _5618;
                                _241 = 1;
                                _242 = _5614;
                                _243 = _4764;
                                _244 = _5622;
                                _245 = _4765;
                                _246 = _4766;
                                _247 = 1.0;
                                _248 = fma(_3658, -_5622, fma(_3631, -_5614, _5870));
                                _249 = _5901;
                                _250 = _4137;
                                _251 = spvNClamp(fma(_3658, _5798, fma(_3631, _5794, _5837)), 0.0, 1.0);
                                _252 = spvNClamp(fma(_3658, _5917, fma(_3631, _5913, _5925)), 0.0, 1.0);
                                _253 = spvNClamp(fma(_5798, _5917, fma(_5794, _5913, _5921)), 0.0, 1.0);
                                _254 = _5905;
                                _255 = floatBitsToInt(_181);
                            }
                            else
                            {
                                uint _5963 = uint(int(min(uint(floatBitsToInt(uintBitsToFloat(_4635)) + (-100)), 4u)) << 2) >> 2u;
                                uint _5967 = _26(_42._m6[9u])._m0[_5963 >> 2u][_5963 & 3u];
                                if (!(_5967 == 14176u))
                                {
                                    _269 = _5967 == 17072u;
                                    if (!_269)
                                    {
                                        _270 = _5967 == 15648u;
                                        if (!_270)
                                        {
                                            uint _5992 = _35(_42._m0)._m0[100u].x;
                                            float _5993 = uintBitsToFloat(_5992);
                                            int _271 = floatBitsToInt(_4764);
                                            int _272 = floatBitsToInt(_4765);
                                            int _273 = floatBitsToInt(_4766);
                                            int _274 = floatBitsToInt(_4767);
                                            if (_5992 != 0u)
                                            {
                                                int _6004 = floatBitsToInt(_5993) & 255;
                                                int _275 = floatBitsToInt(_4764);
                                                if (uint(_6004) != 0u)
                                                {
                                                    int _6019 = (123 - _6004) << 23;
                                                    float _6026 = spvNClamp(uintBitsToFloat(_4759.x), 0.0, 1.0) * uintBitsToFloat(uint((_6004 + 131) << 23));
                                                    float _6029 = floor(_6026);
                                                    if (uint(_6004) > 10u)
                                                    {
                                                        float _6039 = _6029 * 0.0625;
                                                        float _6042 = floor(_6039);
                                                        float _6049 = _6039 + (-_6042);
                                                        float _6054 = _6029 * uintBitsToFloat(uint(_6019));
                                                        float _6061 = _6049 + (-_6054);
                                                        float _6064 = _6061 + (-0.5);
                                                        float _6071 = _6042 + ceil(_6064);
                                                        _276 = _6071;
                                                    }
                                                    else
                                                    {
                                                        float _6074 = _6029 * 0.0625;
                                                        float _6077 = _6074 + (-0.5);
                                                        float _6082 = _6029 * uintBitsToFloat(uint(_6019));
                                                        float _6089 = _6077 + (-_6082);
                                                        _276 = ceil(_6089);
                                                    }
                                                    float _6102 = _276 / float(uint((1 << _6004) - 1));
                                                    _275 = floatBitsToInt(_6102);
                                                }
                                                int _6107 = floatBitsToInt(_5993) & 255;
                                                int _277 = floatBitsToInt(_4765);
                                                if (uint(_6107) != 0u)
                                                {
                                                    int _6116 = (123 - _6107) << 23;
                                                    float _6123 = spvNClamp(uintBitsToFloat(_4759.y), 0.0, 1.0) * uintBitsToFloat(uint((_6107 + 131) << 23));
                                                    float _6126 = floor(_6123);
                                                    if (uint(_6107) > 10u)
                                                    {
                                                        float _6134 = _6126 * 0.0625;
                                                        float _6137 = floor(_6134);
                                                        float _6144 = _6134 + (-_6137);
                                                        float _6149 = _6126 * uintBitsToFloat(uint(_6116));
                                                        float _6156 = _6144 + (-_6149);
                                                        float _6159 = _6156 + (-0.5);
                                                        float _6166 = _6137 + ceil(_6159);
                                                        _278 = _6166;
                                                    }
                                                    else
                                                    {
                                                        float _6169 = _6126 * 0.0625;
                                                        float _6172 = _6169 + (-0.5);
                                                        float _6177 = _6126 * uintBitsToFloat(uint(_6116));
                                                        float _6184 = _6172 + (-_6177);
                                                        _278 = ceil(_6184);
                                                    }
                                                    float _6197 = _278 / float(uint((1 << _6107) - 1));
                                                    _277 = floatBitsToInt(_6197);
                                                }
                                                int _6202 = floatBitsToInt(_5993) & 255;
                                                int _279 = floatBitsToInt(_4766);
                                                if (uint(_6202) != 0u)
                                                {
                                                    int _6211 = (123 - _6202) << 23;
                                                    float _6218 = spvNClamp(uintBitsToFloat(_4759.z), 0.0, 1.0) * uintBitsToFloat(uint((_6202 + 131) << 23));
                                                    float _6221 = floor(_6218);
                                                    if (uint(_6202) > 10u)
                                                    {
                                                        float _6229 = _6221 * 0.0625;
                                                        float _6232 = floor(_6229);
                                                        float _6239 = _6229 + (-_6232);
                                                        float _6244 = _6221 * uintBitsToFloat(uint(_6211));
                                                        float _6251 = _6239 + (-_6244);
                                                        float _6254 = _6251 + (-0.5);
                                                        float _6261 = _6232 + ceil(_6254);
                                                        _280 = _6261;
                                                    }
                                                    else
                                                    {
                                                        float _6264 = _6221 * 0.0625;
                                                        float _6267 = _6264 + (-0.5);
                                                        float _6272 = _6221 * uintBitsToFloat(uint(_6211));
                                                        float _6279 = _6267 + (-_6272);
                                                        _280 = ceil(_6279);
                                                    }
                                                    float _6292 = _280 / float(uint((1 << _6202) - 1));
                                                    _279 = floatBitsToInt(_6292);
                                                }
                                                int _6298 = int(_5992 >> 8u) & 255;
                                                int _281 = floatBitsToInt(_4767);
                                                if (uint(_6298) != 0u)
                                                {
                                                    if (uint(_6298) == 2u)
                                                    {
                                                        float _6315 = spvNClamp(uintBitsToFloat(_4759.w), 0.0, 1.0) * 16384.0;
                                                        float _6318 = floor(_6315);
                                                        float _6321 = _6318 * 0.0625;
                                                        float _6324 = _6321 + (-0.5);
                                                        float _6329 = _6318 * 6.103515625e-05;
                                                        float _6336 = _6324 + (-_6329);
                                                        float _6339 = ceil(_6336);
                                                        float _6347 = 0.0 + ((_6339 < 192.0) ? 0.0 : 1.0);
                                                        float _6356 = _6347 + ((_6339 < 512.0) ? 0.0 : 1.0);
                                                        float _6365 = _6356 + ((_6339 < 832.0) ? 0.0 : 1.0);
                                                        float _6370 = _6365 / 3.0;
                                                        _281 = floatBitsToInt(_6370);
                                                    }
                                                    else
                                                    {
                                                        int _6376 = (123 - _6298) << 23;
                                                        float _6383 = spvNClamp(uintBitsToFloat(_4759.w), 0.0, 1.0) * uintBitsToFloat(uint((_6298 + 131) << 23));
                                                        float _6386 = floor(_6383);
                                                        if (uint(_6298) > 10u)
                                                        {
                                                            float _6394 = _6386 * 0.0625;
                                                            float _6397 = floor(_6394);
                                                            float _6404 = _6394 + (-_6397);
                                                            float _6409 = _6386 * uintBitsToFloat(uint(_6376));
                                                            float _6416 = _6404 + (-_6409);
                                                            float _6419 = _6416 + (-0.5);
                                                            float _6426 = _6397 + ceil(_6419);
                                                            _282 = _6426;
                                                        }
                                                        else
                                                        {
                                                            float _6429 = _6386 * 0.0625;
                                                            float _6432 = _6429 + (-0.5);
                                                            float _6437 = _6386 * uintBitsToFloat(uint(_6376));
                                                            float _6444 = _6432 + (-_6437);
                                                            _282 = ceil(_6444);
                                                        }
                                                        float _6457 = _282 / float(uint((1 << _6298) - 1));
                                                        _281 = floatBitsToInt(_6457);
                                                    }
                                                }
                                                _271 = _275;
                                                _272 = _277;
                                                _273 = _279;
                                                _274 = _281;
                                            }
                                            _91.x = uintBitsToFloat(uint(_271));
                                            _91.y = uintBitsToFloat(uint(_272));
                                            _91.z = uintBitsToFloat(uint(_273));
                                            _91.w = uintBitsToFloat(uint(_274));
                                            return;
                                        }
                                    }
                                }
                                if (!_269)
                                {
                                    if (!_270)
                                    {
                                        float _6490 = _1044 + (-uintBitsToFloat(_4816.y));
                                        float _6497 = _1099 + (-uintBitsToFloat(_4816.x));
                                        float _6504 = _1107 + (-uintBitsToFloat(_4816.z));
                                        float _6507 = _4110 * 2.0;
                                        float _6511 = _6490 * _6490;
                                        float _6516 = fma(_3631, _6507, _1592);
                                        float _6526 = fma(_3658, _6507, _1615);
                                        float _6531 = fma(_6504, _6504, fma(_6497, _6497, _6511));
                                        float _6534 = inversesqrt(_6531);
                                        float _6537 = sqrt(_6531);
                                        float _6541 = _6497 * _6534;
                                        float _6545 = _6490 * _6534;
                                        float _6549 = _6504 * _6534;
                                        float _6554 = fma(_3643, _6507, _1605);
                                        float _6558 = _6537 * _6541;
                                        float _6562 = _6537 * _6545;
                                        float _6566 = _6537 * _6549;
                                        float _6573 = (-uintBitsToFloat(_4709)) + _6537;
                                        float _6577 = _6558 * _6516;
                                        float _6593 = spvNMax(_6573, 0.001000000047497451305389404296875);
                                        float _6601 = fma(-_6566, _6526, fma(-_6562, _6554, -_6577));
                                        float _6610 = fma(_6554, _6601, _6562);
                                        float _6615 = fma(_6516, _6601, _6558);
                                        float _6620 = fma(_6526, _6601, _6566);
                                        float _6624 = _6610 * _6610;
                                        float _6627 = 1.0 / fma(_6593, _6593, 1.0);
                                        float _6644 = uintBitsToFloat(_4816.w) * sqrt(fma(_6620, _6620, fma(_6615, _6615, _6624)));
                                        float _6648 = uintBitsToFloat(_4816.w) * _6537;
                                        float _6651 = 1.0 / _6644;
                                        float _6654 = 1.0 / _6648;
                                        float _6657 = 0.0 + _6651;
                                        float _6660 = spvNClamp(_6657, 0.0, 1.0);
                                        float _6668 = fma(_6610, _6660, -_6562);
                                        float _6676 = fma(_6615, _6660, -_6558);
                                        float _6684 = fma(_6620, _6660, -_6566);
                                        float _6688 = _6668 * _6668;
                                        float _6703 = 1.0 / spvNClamp(fma(_6654, 0.3333333432674407958984375, _4145), 0.0, 1.0);
                                        float _6711 = inversesqrt(fma(_6684, _6684, fma(_6676, _6676, _6688)));
                                        float _6715 = uintBitsToFloat(_4759.w) * _6537;
                                        float _6719 = _6715 * _6715;
                                        float _6723 = _4145 * _6703;
                                        float _6733 = spvNClamp(fma(-_6719, _6719, 1.0), 0.0, 1.0);
                                        float _6737 = _6733 * _6733;
                                        float _6741 = _6668 * _6711;
                                        float _6745 = _6676 * _6711;
                                        float _6749 = _6684 * _6711;
                                        float _6753 = _6737 * _6627;
                                        float _6760 = (-_1605) + _6741;
                                        float _6767 = (-_1592) + _6745;
                                        float _6774 = (-_1615) + _6749;
                                        float _6778 = _3643 * _6741;
                                        float _6782 = _6760 * _6760;
                                        float _6805 = inversesqrt(fma(_6774, _6774, fma(_6767, _6767, _6782)));
                                        float _6816 = _6723 * _6723;
                                        float _6820 = fma(spvNClamp(fma(_4061, 2.1276595592498779296875, -0.063829787075519561767578125), 0.0, 1.0), 0.670000016689300537109375, 0.02999999932944774627685546875) * _6627;
                                        float _6824 = _6816 * _6820;
                                        float _6828 = _6737 * _6824;
                                        float _6837 = _6760 * _6805;
                                        float _6841 = _6767 * _6805;
                                        float _6848 = _3643 * (-_6545);
                                        float _6852 = _6774 * _6805;
                                        float _6856 = _6741 * _6837;
                                        float _6860 = _3643 * _6837;
                                        _240 = _6545;
                                        _241 = 1;
                                        _242 = _6541;
                                        _243 = _4764;
                                        _244 = _6549;
                                        _245 = _4765;
                                        _246 = _4766;
                                        _247 = 1.0;
                                        _248 = fma(_3658, -_6549, fma(_3631, -_6541, _6848));
                                        _249 = _6753;
                                        _250 = _4137;
                                        _251 = spvNClamp(fma(_3658, _6749, fma(_3631, _6745, _6778)), 0.0, 1.0);
                                        _252 = spvNClamp(fma(_3658, _6852, fma(_3631, _6841, _6860)), 0.0, 1.0);
                                        _253 = spvNClamp(fma(_6749, _6852, fma(_6745, _6841, _6856)), 0.0, 1.0);
                                        _254 = _6828;
                                        _255 = floatBitsToInt(_181);
                                    }
                                }
                                if ((false || _270) || _269)
                                {
                                    if (!_269)
                                    {
                                        _270 = false;
                                        float _6929 = (-0.0) + unpackHalf2x16(_4759.z).y;
                                        float _6935 = (-0.0) + unpackHalf2x16(_4816.x).y;
                                        float _6941 = (-0.0) + unpackHalf2x16(_4759.x).y;
                                        float _6945 = _1044 * _6929;
                                        float _6951 = (-0.0) + unpackHalf2x16(_4759.z).x;
                                        float _6955 = _1044 * _6935;
                                        float _6961 = (-0.0) + unpackHalf2x16(_4816.x).x;
                                        float _6965 = _1044 * _6941;
                                        float _6971 = (-0.0) + unpackHalf2x16(_4759.x).x;
                                        float _6982 = (-0.0) + unpackHalf2x16(_4759.w).x;
                                        float _6993 = (-0.0) + unpackHalf2x16(_4816.y).x;
                                        float _7004 = (-0.0) + unpackHalf2x16(_4759.y).x;
                                        float _7015 = (-0.0) + unpackHalf2x16(_4759.w).y;
                                        float _7026 = (-0.0) + unpackHalf2x16(_4816.y).y;
                                        float _7037 = (-0.0) + unpackHalf2x16(_4759.y).y;
                                        float _7041 = _7015 + fma(_1107, _6982, fma(_1099, _6951, _6945));
                                        float _7045 = _7026 + fma(_1107, _6993, fma(_1099, _6961, _6955));
                                        float _7049 = _7037 + fma(_1107, _7004, fma(_1099, _6971, _6965));
                                        float _7055 = abs(_7041) * 2.0;
                                        _283 = _7055;
                                        float _7061 = abs(_7045) * 2.0;
                                        _284 = _7061;
                                        float _7067 = abs(_7049) * 2.0;
                                        _285 = _7067;
                                        _286 = ((_285 <= 1.0) && (!((_283 > 1.0) || isnan(_283)))) && (_284 <= 1.0);
                                    }
                                    if ((!_286) && (!_269))
                                    {
                                        _240 = 0.0;
                                        _241 = 0;
                                        _242 = 0.0;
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
                                        _255 = floatBitsToInt(_181);
                                    }
                                    else
                                    {
                                        if (!_269)
                                        {
                                            float _7114 = float(int(_4816.z >> 8u) & 255);
                                            float _7120 = float(floatBitsToInt(uintBitsToFloat(_4816.z)) & 255);
                                            float _7129 = (-_7114) + float(int(_4816.w >> 8u) & 255);
                                            float _7138 = (-_7120) + float(floatBitsToInt(_4824) & 255);
                                            float _7141 = float(int(_4816.z >> 16u) & 255);
                                            float _7144 = _7129 * 0.0039215688593685626983642578125;
                                            float _7150 = _7138 * 0.0039215688593685626983642578125;
                                            float _7169 = (-_7141) + float(int(_4816.w >> 16u) & 255);
                                            float _7172 = 1.0 / _7144;
                                            float _7180 = _7169 * 0.0039215688593685626983642578125;
                                            float _7183 = 1.0 / _7150;
                                            float _7186 = 1.0 / _7180;
                                            float _7190 = fma(_7114, -0.0039215688593685626983642578125, _283) * _7172;
                                            float _7193 = spvNClamp(_7190, 0.0, 1.0);
                                            float _7197 = _7193 * _7193;
                                            float _7201 = fma(_7120, -0.0039215688593685626983642578125, _285) * _7183;
                                            float _7204 = spvNClamp(_7201, 0.0, 1.0);
                                            float _7215 = (-uintBitsToFloat(_4873.x)) + 1.0;
                                            float _7219 = fma(_7141, -0.0039215688593685626983642578125, _284) * _7186;
                                            float _7222 = spvNClamp(_7219, 0.0, 1.0);
                                            float _7233 = 0.0 + sqrt(fma(_7222, _7222, fma(_7204, _7204, _7197)));
                                            _240 = 0.0;
                                            _241 = 0;
                                            _242 = 0.0;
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
                                            _255 = floatBitsToInt(fma(spvNClamp(_7233, 0.0, 1.0), _7215, uintBitsToFloat(_4873.x)));
                                        }
                                        if (false || _269)
                                        {
                                            _269 = false;
                                            bool _7249 = _4635 != 103u;
                                            int _287 = floatBitsToInt(_4824);
                                            if (_7249)
                                            {
                                                _287 = 0;
                                            }
                                            _240 = _209;
                                            _241 = _287;
                                            _242 = _208;
                                            _243 = _207;
                                            _244 = _206;
                                            _245 = _205;
                                            _246 = _204;
                                            _247 = _203;
                                            _248 = _202;
                                            _249 = _201;
                                            _250 = _200;
                                            _251 = _199;
                                            _252 = _198;
                                            _253 = _197;
                                            _254 = _196;
                                            _255 = floatBitsToInt(_181);
                                            if (!_7249)
                                            {
                                                float _7263 = _1044 + (-uintBitsToFloat(_4816.y));
                                                float _7270 = _1099 + (-uintBitsToFloat(_4816.x));
                                                float _7277 = _1107 + (-uintBitsToFloat(_4816.z));
                                                float _7280 = 1.0 / uintBitsToFloat(_4873.w);
                                                float _7284 = _7263 * _7263;
                                                float _7298 = uintBitsToFloat(_4873.y) * _7263;
                                                float _7306 = inversesqrt(fma(_7277, _7277, fma(_7270, _7270, _7284)));
                                                float _7315 = fma(uintBitsToFloat(_4873.z), _7277, fma(uintBitsToFloat(_4873.x), _7270, _7298)) * _7280;
                                                float _7318 = spvNClamp(_7315, 0.0, 1.0);
                                                float _7340 = (-_1044) + fma(uintBitsToFloat(_4873.y), _7318, uintBitsToFloat(_4816.y));
                                                float _7344 = _7263 * _7306;
                                                float _7348 = _7270 * _7306;
                                                float _7352 = _7277 * _7306;
                                                float _7359 = (-_1099) + fma(uintBitsToFloat(_4873.x), _7318, uintBitsToFloat(_4816.x));
                                                float _7369 = (-_1605) + (-_7344);
                                                float _7379 = (-_1592) + (-_7348);
                                                float _7383 = _7340 * _7340;
                                                float _7393 = (-_1615) + (-_7352);
                                                float _7397 = _7369 * _7369;
                                                float _7404 = (-_1107) + fma(uintBitsToFloat(_4873.z), _7318, uintBitsToFloat(_4816.z));
                                                float _7429 = spvNMax(fma(_7404, _7404, fma(_7359, _7359, _7383)), 9.9999997473787516355514526367188e-05);
                                                float _7432 = inversesqrt(fma(_7393, _7393, fma(_7379, _7379, _7397)));
                                                float _7438 = inversesqrt(_7429);
                                                float _7442 = _7379 * _7432;
                                                float _7446 = _7369 * _7432;
                                                float _7450 = _7393 * _7432;
                                                float _7454 = uintBitsToFloat(_4759.w) * sqrt(_7429);
                                                float _7458 = _3643 * _7446;
                                                float _7462 = _7454 * _7454;
                                                float _7471 = _7340 * _7438;
                                                float _7475 = _7359 * _7438;
                                                float _7490 = _7344 * (-_7446);
                                                float _7494 = _3643 * _7471;
                                                float _7504 = spvNClamp(fma(-_7462, _7462, 1.0), 0.0, 1.0);
                                                float _7511 = _3643 * (-_7344);
                                                float _7528 = _7404 * _7438;
                                                float _7532 = _7438 * _7438;
                                                float _7536 = _7504 * _7504;
                                                float _7564 = _7532 * _7536;
                                                _240 = _7344;
                                                _241 = 1;
                                                _242 = _7348;
                                                _243 = _4764;
                                                _244 = _7352;
                                                _245 = _4765;
                                                _246 = _4766;
                                                _247 = 1.0;
                                                _248 = fma(_3658, _7528, fma(_3631, _7475, _7494));
                                                _249 = _7564;
                                                _250 = _4137;
                                                _251 = spvNClamp(fma(_3658, -_7352, fma(_3631, -_7348, _7511)), 0.0, 1.0);
                                                _252 = spvNClamp(fma(_3658, _7450, fma(_3631, _7442, _7458)), 0.0, 1.0);
                                                _253 = spvNClamp(fma(-_7352, _7450, fma(-_7348, _7442, _7490)), 0.0, 1.0);
                                                _254 = 0.0;
                                                _255 = floatBitsToInt(_181);
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                    _29 _7595 = _32(_42._m6[10u])._m0[0u];
                    float _7600 = _240 * uintBitsToFloat(_7595._m0[2].y);
                    _29 _7603 = _32(_42._m6[10u])._m0[0u];
                    float _7608 = _240 * uintBitsToFloat(_7603._m0[0].y);
                    _29 _7611 = _32(_42._m6[10u])._m0[0u];
                    float _7616 = _240 * uintBitsToFloat(_7611._m0[1].y);
                    _29 _7619 = _32(_42._m6[10u])._m0[0u];
                    _29 _7628 = _32(_42._m6[10u])._m0[0u];
                    _29 _7637 = _32(_42._m6[10u])._m0[0u];
                    _29 _7646 = _32(_42._m6[10u])._m0[0u];
                    _29 _7655 = _32(_42._m6[10u])._m0[0u];
                    _29 _7664 = _32(_42._m6[10u])._m0[0u];
                    _210 = _241;
                    _211 = fma(_244, uintBitsToFloat(_7655._m0[0].z), fma(_242, uintBitsToFloat(_7628._m0[0].x), _7608));
                    _212 = _248;
                    _213 = fma(_244, uintBitsToFloat(_7664._m0[1].z), fma(_242, uintBitsToFloat(_7637._m0[1].x), _7616));
                    _214 = _252;
                    _215 = fma(_244, uintBitsToFloat(_7646._m0[2].z), fma(_242, uintBitsToFloat(_7619._m0[2].x), _7600));
                    _216 = _251;
                    _217 = _250;
                    _218 = _253;
                    _219 = _243;
                    _220 = _249;
                    _221 = _247;
                    _222 = _245;
                    _223 = _246;
                    _224 = _254;
                    _225 = _255;
                    _226 = _254;
                    _227 = _253;
                    _228 = _252;
                    _229 = _251;
                    _230 = _250;
                    _231 = _249;
                    _232 = _248;
                    _233 = _247;
                    _234 = _246;
                    _235 = _245;
                    _236 = _244;
                    _237 = _243;
                    _238 = _242;
                    _239 = _240;
                }
            }
            _288 = _225;
            float _289 = _176;
            float _290 = _177;
            float _291 = _175;
            float _292 = _174;
            float _293 = _173;
            float _294 = _172;
            float _295 = _180;
            float _296 = _179;
            float _297 = _178;
            if (uint(_210 & 1) != 0u)
            {
                float _7709 = _1495 * _211;
                _29 _7713 = _32(_42._m6[12u])._m0[5u];
                float _7718 = _212 + uintBitsToFloat(_7713._m0[2].w);
                float _7721 = spvNClamp(_7718, 0.0, 1.0);
                float _7725 = _4145 * _4145;
                float _7742 = (-_7721) + 1.0;
                _29 _7761 = _32(_42._m6[12u])._m0[5u];
                _29 _7771 = _32(_42._m6[12u])._m0[5u];
                float _7775 = 1.0 / uintBitsToFloat(_7771._m0[1].y);
                float _7782 = fma(_4061, 0.5, 0.5);
                float _7789 = _7721 * fma(_7742, uintBitsToFloat(_7761._m0[3].x), _7721);
                float _7800 = _7782 * 0.5;
                float _7804 = _7800 * _7782;
                _29 _7813 = _32(_42._m6[12u])._m0[5u];
                float _7817 = 1.0 + uintBitsToFloat(_7813._m0[2].w);
                _29 _7821 = _32(_42._m6[12u])._m0[5u];
                float _7825 = (-1.0) + uintBitsToFloat(_7821._m0[1].y);
                float _7831 = (-_7804) + 1.0;
                float _7838 = _7825 * _7825;
                float _7846 = 1.0 / _7817;
                float _7867 = log2(abs(spvNMin(spvNMax(fma(-_1499, _215, fma(-_1486, _213, -_7709)), 0.001000000047497451305389404296875), 1.0))) * _7775;
                _29 _7870 = _32(_42._m6[12u])._m0[5u];
                float _7874 = 1.0 + uintBitsToFloat(_7870._m0[1].y);
                float _7877 = 1.0 / fma(_7831, _216, _7804);
                _29 _7881 = _32(_42._m6[12u])._m0[12u];
                float _7888 = 1.0 + (-uintBitsToFloat(_7881._m0[2].x));
                float _7892 = _7874 * fma(_7838, -0.4000000059604644775390625, 0.4000000059604644775390625);
                float _7896 = spvNMin(_7789, 1.0) * _7846;
                _29 _7899 = _32(_42._m6[12u])._m0[5u];
                float _7911 = fma(_7838, uintBitsToFloat(_7899._m0[1].y), _7892) * 6.283185482025146484375;
                float _7914 = 1.0 / fma(_7831, _217, _7804);
                float _7917 = 1.0 / spvNMax(fma(fma(_7725, _214, -_214), _214, 1.0), 9.9999999747524270787835121154785e-07);
                float _7932 = 1.0 / _7911;
                float _7935 = _7877 * 0.25;
                float _7939 = _7935 * _7914;
                float _7943 = fma(_218, -5.554729938507080078125, -6.9831600189208984375) * _218;
                float _7950 = _4145 * _7917;
                float _7953 = 0.0 + _212;
                float _7956 = spvNClamp(_7953, 0.0, 1.0);
                float _7963 = _7950 * _7950;
                float _7967 = _7956 + _101;
                float _7974 = _7956 + _100;
                float _7981 = _7956 + _102;
                float _7988 = _7874 * _7932;
                float _7990 = _4327 ? _4264 : 1.0;
                float _7994 = _7963 * 0.3183098733425140380859375;
                float _7998 = _7896 * spvNClamp(_7967, 0.0, 1.0);
                float _8002 = fma(_7838, exp2(_7867), fma(_7838, -0.20000000298023223876953125, 0.20000000298023223876953125)) * _7988;
                float _8008 = (-_159) + 1.0;
                float _8015 = _7994 * spvNMax(0.0, _7939);
                float _8019 = _7896 * spvNClamp(_7974, 0.0, 1.0);
                float _8023 = spvNClamp(_8008, 0.0, 1.0) * _7990;
                float _8027 = _219 * _220;
                float _8031 = _3977 * _7998;
                float _8041 = _221 * 0.3183098733425140380859375;
                float _8045 = _8027 * _8023;
                float _8049 = _4017 * _8019;
                float _8053 = _7896 * spvNClamp(_7981, 0.0, 1.0);
                float _8057 = _8015 * _216;
                float _8061 = _8031 * _8045;
                float _8065 = _159 * _8002;
                float _8069 = _4096 * _8053;
                float _8073 = fma(exp2(_7943), 0.959999978542327880859375, 0.039999999105930328369140625) * _8057;
                float _8082 = _222 * _220;
                float _8086 = _8027 * _101;
                float _8090 = _8082 * _8023;
                float _8094 = _8049 * _8090;
                float _8098 = _223 * _220;
                float _8107 = _8098 * _8023;
                float _8111 = _8069 * _8107;
                float _8120 = _4153 + _7888;
                float _8127 = _7990 * _224;
                float _8131 = _8098 * _102;
                float _8134 = (!_4327) ? spvNClamp(_8120, 0.0, 1.0) : 1.0;
                float _8137 = _8073 * _8127;
                float _8141 = _8131 * _8065;
                float _8145 = _8082 * _100;
                float _8149 = _8134 * _8065;
                float _8153 = _221 * _8137;
                _289 = fma(_8086, _8149, _176);
                _290 = fma(_8145, _8149, _177);
                _291 = fma(_8141, _8134, _175);
                _292 = fma(_8111, _8041, _174);
                _293 = fma(_8094, _8041, _173);
                _294 = fma(_8061, _8041, _172);
                _295 = fma(_223, _8153, _180);
                _296 = fma(_222, _8153, _179);
                _297 = fma(_219, _8153, _178);
            }
            _298 = _289;
            _299 = _290;
            _300 = _291;
            _301 = _292;
            _302 = _293;
            _303 = _294;
            _304 = _295;
            _305 = _296;
            _306 = _297;
        }
        int _8194 = _171 + 1;
        _307 = _8194 >= _4276;
        if (!_307)
        {
            _171 = _8194;
            _172 = _303;
            _173 = _302;
            _174 = _301;
            _175 = _300;
            _176 = _298;
            _177 = _299;
            _178 = _306;
            _179 = _305;
            _180 = _304;
            _181 = intBitsToFloat(_288);
            _182 = _224;
            _183 = _223;
            _184 = _222;
            _185 = _221;
            _186 = _220;
            _187 = _219;
            _188 = _218;
            _189 = _217;
            _190 = _216;
            _191 = _215;
            _192 = _214;
            _193 = _213;
            _194 = _212;
            _195 = _211;
            _196 = _226;
            _197 = _227;
            _198 = _228;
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
            do
            {
                bool _4327 = true;
                if (!_4327)
                {
                    _29 _4336 = _32(_42._m6[13u])._m0[5u];
                    float _4344 = (-_1605) + (-uintBitsToFloat(_4336._m0[3].y));
                    _29 _4351 = _32(_42._m6[13u])._m0[5u];
                    float _4359 = (-_1592) + (-uintBitsToFloat(_4351._m0[3].x));
                    _29 _4366 = _32(_42._m6[13u])._m0[5u];
                    float _4374 = (-_1615) + (-uintBitsToFloat(_4366._m0[3].z));
                    float _4378 = _4344 * _4344;
                    float _4391 = inversesqrt(fma(_4374, _4374, fma(_4359, _4359, _4378)));
                    float _4395 = _4344 * _4391;
                    float _4399 = _4359 * _4391;
                    float _4403 = _4374 * _4391;
                    float _4407 = _3643 * _4395;
                    _29 _4410 = _32(_42._m6[13u])._m0[5u];
                    float _4418 = _4395 * (-uintBitsToFloat(_4410._m0[3].y));
                    _29 _4426 = _32(_42._m6[13u])._m0[5u];
                    _29 _4438 = _32(_42._m6[13u])._m0[5u];
                    float _4446 = _3643 * (-uintBitsToFloat(_4438._m0[3].y));
                    _29 _4457 = _32(_42._m6[13u])._m0[5u];
                    _29 _4472 = _32(_42._m6[13u])._m0[5u];
                    _29 _4484 = _32(_42._m6[13u])._m0[5u];
                    float _4493 = fma(_3658, -uintBitsToFloat(_4484._m0[3].z), fma(_3631, -uintBitsToFloat(_4472._m0[3].x), _4446));
                    float _4496 = 0.0 + _4493;
                    _210 = 1;
                    _29 _4502 = _32(_42._m6[13u])._m0[1u];
                    _211 = uintBitsToFloat(_4502._m0[0].x);
                    _212 = _4493;
                    _29 _4507 = _32(_42._m6[13u])._m0[1u];
                    _213 = uintBitsToFloat(_4507._m0[0].y);
                    _214 = spvNClamp(fma(_3658, _4403, fma(_3631, _4399, _4407)), 0.0, 1.0);
                    _29 _4512 = _32(_42._m6[13u])._m0[1u];
                    _215 = uintBitsToFloat(_4512._m0[0].z);
                    _216 = spvNClamp(_4496, 0.0, 1.0);
                    _217 = _4137;
                    _218 = spvNClamp(fma(_4403, -uintBitsToFloat(_4457._m0[3].z), fma(_4399, -uintBitsToFloat(_4426._m0[3].x), _4418)), 0.0, 1.0);
                    _219 = _157;
                    _220 = 1.0;
                    _221 = _4153;
                    _222 = _156;
                    _223 = _158;
                    _224 = 1.0;
                    _225 = floatBitsToInt(_181);
                    _226 = _196;
                    _227 = _197;
                    _228 = _198;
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
                }
                else
                {
                    _29 _4523 = _32(_42._m6[10u])._m0[37u];
                    int _4528 = (((floatBitsToInt(_3130) + 1073741823) + _171) + int(_4523._m0[1].x)) << 2;
                    _29 _4530 = _32(_42._m6[8u])._m0[20u];
                    int _4534 = _4528 + int(_4530._m0[1].x);
                    _29 _4542 = _32(_42._m6[8u])._m0[20u];
                    uint _4547 = uint(_4534);
                    uint _4557 = _35(_42._m0)._m0[108u].x;
                    uint _4562 = _35(_42._m0)._m0[108u].y;
                    uint64_t _4572 = _10(((uint64_t(_4562) << 32u) | uint64_t(_4557)) + (uint64_t(((uint(int(_4542._m0[1].y) + (int((uint(_4534) < uint(_4528)) ? 4294967295u : 0u) & 1)) << 2u) | (_4547 >> 30u)) & 1023u) * 16ul))._m0;
                    uint _4577 = uintPointer(_4572 + uint64_t(_4547 & 1073741823u)).value;
                    float _4578 = uintBitsToFloat(_4577);
                    int _4584 = (floatBitsToInt(_4578) * 96) + 16;
                    _29 _4587 = _32(_42._m6[8u])._m0[20u];
                    int _4591 = _4584 + int(_4587._m0[2].x);
                    _29 _4600 = _32(_42._m6[8u])._m0[20u];
                    uint _4605 = uint(_4591);
                    uint _4615 = _35(_42._m0)._m0[108u].x;
                    uint _4620 = _35(_42._m0)._m0[108u].y;
                    uint64_t _4630 = _10(((uint64_t(_4620) << 32u) | uint64_t(_4615)) + (uint64_t(((uint(int(_4600._m0[2].y) + (int((uint(_4591) < uint(_4584)) ? 4294967295u : 0u) & 1)) << 2u) | (_4605 >> 30u)) & 1023u) * 16ul))._m0;
                    uint _4635 = uintPointer(_4630 + uint64_t(_4605 & 1073741823u)).value;
                    if (!(_4635 != 5u))
                    {
                        _210 = 0;
                        _211 = _195;
                        _212 = _194;
                        _213 = _193;
                        _214 = _192;
                        _215 = _191;
                        _216 = _190;
                        _217 = _189;
                        _218 = _188;
                        _219 = _187;
                        _220 = _186;
                        _221 = _185;
                        _222 = _184;
                        _223 = _183;
                        _224 = _182;
                        _225 = floatBitsToInt(_181);
                        _226 = _196;
                        _227 = _197;
                        _228 = _198;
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
                    }
                    else
                    {
                        int _4646 = (floatBitsToInt(_4578) * 96) + 32;
                        int _4649 = _4646 + 64;
                        int _4650 = _4646 + 16;
                        int _4651 = _4646 + 32;
                        int _4652 = _4646 + 48;
                        _29 _4654 = _32(_42._m6[8u])._m0[20u];
                        int _4658 = _4649 + int(_4654._m0[2].x);
                        _29 _4666 = _32(_42._m6[8u])._m0[20u];
                        int _4671 = _4658 + 4;
                        uint _4679 = uint(_4671);
                        uint _4689 = _35(_42._m0)._m0[108u].x;
                        uint _4694 = _35(_42._m0)._m0[108u].y;
                        uint64_t _4704 = _10(((uint64_t(_4694) << 32u) | uint64_t(_4689)) + (uint64_t(((uint((int(_4666._m0[2].y) + (int((uint(_4658) < uint(_4649)) ? 4294967295u : 0u) & 1)) + (int((uint(_4671) < uint(_4658)) ? 4294967295u : 0u) & 1)) << 2u) | (_4679 >> 30u)) & 1023u) * 16ul))._m0;
                        uint _4709 = uintPointer(_4704 + uint64_t(_4679 & 1073741823u)).value;
                        _29 _4712 = _32(_42._m6[8u])._m0[20u];
                        int _4716 = _4646 + int(_4712._m0[2].x);
                        _29 _4724 = _32(_42._m6[8u])._m0[20u];
                        uint _4729 = uint(_4716);
                        uint _4739 = _35(_42._m0)._m0[108u].x;
                        uint _4744 = _35(_42._m0)._m0[108u].y;
                        uint64_t _4754 = _10(((uint64_t(_4744) << 32u) | uint64_t(_4739)) + (uint64_t(((uint(int(_4724._m0[2].y) + (int((uint(_4716) < uint(_4646)) ? 4294967295u : 0u) & 1)) << 2u) | (_4729 >> 30u)) & 1023u) * 16ul))._m0;
                        uvec4 _4759 = uvec4Pointer(_4754 + uint64_t(_4729 & 1073741823u)).value;
                        float _4764 = uintBitsToFloat(_4759.x);
                        float _4765 = uintBitsToFloat(_4759.y);
                        float _4766 = uintBitsToFloat(_4759.z);
                        float _4767 = uintBitsToFloat(_4759.w);
                        _29 _4769 = _32(_42._m6[8u])._m0[20u];
                        int _4773 = _4650 + int(_4769._m0[2].x);
                        _29 _4781 = _32(_42._m6[8u])._m0[20u];
                        uint _4786 = uint(_4773);
                        uint _4796 = _35(_42._m0)._m0[108u].x;
                        uint _4801 = _35(_42._m0)._m0[108u].y;
                        uint64_t _4811 = _10(((uint64_t(_4801) << 32u) | uint64_t(_4796)) + (uint64_t(((uint(int(_4781._m0[2].y) + (int((uint(_4773) < uint(_4650)) ? 4294967295u : 0u) & 1)) << 2u) | (_4786 >> 30u)) & 1023u) * 16ul))._m0;
                        uvec4 _4816 = uvec4Pointer(_4811 + uint64_t(_4786 & 1073741823u)).value;
                        float _4824 = uintBitsToFloat(_4816.w);
                        _29 _4826 = _32(_42._m6[8u])._m0[20u];
                        int _4830 = _4651 + int(_4826._m0[2].x);
                        _29 _4838 = _32(_42._m6[8u])._m0[20u];
                        uint _4843 = uint(_4830);
                        uint _4853 = _35(_42._m0)._m0[108u].x;
                        uint _4858 = _35(_42._m0)._m0[108u].y;
                        uint64_t _4868 = _10(((uint64_t(_4858) << 32u) | uint64_t(_4853)) + (uint64_t(((uint(int(_4838._m0[2].y) + (int((uint(_4830) < uint(_4651)) ? 4294967295u : 0u) & 1)) << 2u) | (_4843 >> 30u)) & 1023u) * 16ul))._m0;
                        uvec4 _4873 = uvec4Pointer(_4868 + uint64_t(_4843 & 1073741823u)).value;
                        _29 _4883 = _32(_42._m6[8u])._m0[20u];
                        int _4887 = _4652 + int(_4883._m0[2].x);
                        _29 _4895 = _32(_42._m6[8u])._m0[20u];
                        uint _4900 = uint(_4887);
                        uint _4910 = _35(_42._m0)._m0[108u].x;
                        uint _4915 = _35(_42._m0)._m0[108u].y;
                        uint64_t _4925 = _10(((uint64_t(_4915) << 32u) | uint64_t(_4910)) + (uint64_t(((uint(int(_4895._m0[2].y) + (int((uint(_4887) < uint(_4652)) ? 4294967295u : 0u) & 1)) << 2u) | (_4900 >> 30u)) & 1023u) * 16ul))._m0;
                        uvec4 _4930 = uvec4Pointer(_4925 + uint64_t(_4900 & 1073741823u)).value;
                        if (!(_4635 != 0u))
                        {
                            float _4948 = _1044 + (-uintBitsToFloat(_4816.y));
                            float _4955 = _1099 + (-uintBitsToFloat(_4816.x));
                            float _4962 = _1107 + (-uintBitsToFloat(_4816.z));
                            float _4966 = _4948 * _4948;
                            float _4976 = fma(_4962, _4962, fma(_4955, _4955, _4966));
                            float _4979 = inversesqrt(_4976);
                            float _4983 = _4948 * _4979;
                            float _4987 = _4955 * _4979;
                            float _4991 = _4962 * _4979;
                            float _4994 = sqrt(_4976);
                            float _5004 = (-_1605) + (-_4983);
                            float _5014 = (-_1592) + (-_4987);
                            float _5024 = (-_1615) + (-_4991);
                            float _5031 = _3643 * (-_4983);
                            float _5035 = _5004 * _5004;
                            float _5056 = fma(_3658, -_4991, fma(_3631, -_4987, _5031));
                            float _5070 = uintBitsToFloat(_4759.w) * _4994;
                            float _5073 = 0.0 + _5056;
                            float _5079 = inversesqrt(fma(_5024, _5024, fma(_5014, _5014, _5035)));
                            float _5088 = _5070 * _5070;
                            float _5098 = spvNClamp(fma(-_5088, _5088, 1.0), 0.0, 1.0);
                            float _5101 = 1.0 / fma(uintBitsToFloat(_4873.z), _4976, fma(uintBitsToFloat(_4873.y), _4994, uintBitsToFloat(_4873.x)));
                            float _5105 = _5098 * _5098;
                            float _5109 = _5004 * _5079;
                            float _5113 = _5014 * _5079;
                            float _5117 = _5024 * _5079;
                            float _5124 = _4983 * (-_5109);
                            float _5128 = _3643 * _5109;
                            float _5140 = _5105 * _5101;
                            _240 = _4983;
                            _241 = 1;
                            _242 = _4987;
                            _243 = _4764;
                            _244 = _4991;
                            _245 = _4765;
                            _246 = _4766;
                            _247 = 1.0;
                            _248 = _5056;
                            _249 = _5140;
                            _250 = _4137;
                            _251 = spvNClamp(_5073, 0.0, 1.0);
                            _252 = spvNClamp(fma(_3658, _5117, fma(_3631, _5113, _5128)), 0.0, 1.0);
                            _253 = spvNClamp(fma(-_4991, _5117, fma(-_4987, _5113, _5124)), 0.0, 1.0);
                            _254 = _5140;
                            _255 = floatBitsToInt(_181);
                        }
                        else
                        {
                            if (!(_4635 != 1u))
                            {
                                float _5177 = _1044 + (-uintBitsToFloat(_4816.y));
                                float _5184 = _1099 + (-uintBitsToFloat(_4816.x));
                                float _5191 = _1107 + (-uintBitsToFloat(_4816.z));
                                float _5194 = 1.0 / uintBitsToFloat(_4709);
                                float _5198 = _5177 * _5177;
                                float _5208 = fma(_5191, _5191, fma(_5184, _5184, _5198));
                                float _5211 = inversesqrt(_5208);
                                float _5214 = sqrt(_5208);
                                float _5218 = _5177 * _5211;
                                float _5222 = _5184 * _5211;
                                float _5226 = _5191 * _5211;
                                float _5236 = (-_1605) + (-_5218);
                                float _5246 = (-_1592) + (-_5222);
                                float _5250 = uintBitsToFloat(_4930.y) * _5218;
                                float _5260 = (-_1615) + (-_5226);
                                float _5264 = _5236 * _5236;
                                float _5273 = _5214 * _5194;
                                float _5276 = spvNClamp(_5273, 0.0, 1.0);
                                float _5286 = fma(uintBitsToFloat(_4930.z), _5226, fma(uintBitsToFloat(_4930.x), _5222, _5250));
                                float _5290 = _5276 * _5276;
                                bool _5312 = ((_5286 >= uintBitsToFloat(_4873.w)) || isnan(_5286)) || isnan(uintBitsToFloat(_4873.w));
                                float _5315 = _5290 * _5290;
                                float _5318 = inversesqrt(fma(_5260, _5260, fma(_5246, _5246, _5264)));
                                float _5322 = _5290 * _5315;
                                float _5326 = _5236 * _5318;
                                float _256 = _5236;
                                if (!_5312)
                                {
                                    _256 = 0.0;
                                }
                                float _257 = _256;
                                if (_5312)
                                {
                                    bool _5342 = ((uintBitsToFloat(_4816.w) >= _5286) || isnan(uintBitsToFloat(_4816.w))) || isnan(_5286);
                                    float _258 = _4824;
                                    if (_5342)
                                    {
                                        float _5350 = uintBitsToFloat(_4816.w) + (-uintBitsToFloat(_4873.w));
                                        _258 = _5350;
                                    }
                                    float _259 = uintBitsToFloat(_4873.w);
                                    if (_5342)
                                    {
                                        float _5360 = (-uintBitsToFloat(_4873.w)) + _5286;
                                        _259 = _5360;
                                    }
                                    float _260 = _256;
                                    if (_5342)
                                    {
                                        float _5366 = 1.0 / _258;
                                        _260 = _5366;
                                    }
                                    float _261 = _259;
                                    if (_5342)
                                    {
                                        float _5373 = _259 * _260;
                                        _261 = spvNClamp(_5373, 0.0, 1.0);
                                    }
                                    float _262 = _260;
                                    if (!_5342)
                                    {
                                        _262 = 1.0;
                                    }
                                    float _263 = _5290;
                                    if (_5342)
                                    {
                                        _263 = log2(abs(_261));
                                    }
                                    float _264 = _263;
                                    if (_5342)
                                    {
                                        float _5396 = uintBitsToFloat(_4930.w) * _263;
                                        _264 = _5396;
                                    }
                                    float _265 = _262;
                                    if (_5342)
                                    {
                                        _265 = exp2(_264);
                                    }
                                    _257 = _265;
                                }
                                bool _5407 = _257 > 0.0;
                                float _5410 = _5246 * _5318;
                                float _5414 = _3643 * _5326;
                                float _5421 = _5218 * (-_5326);
                                float _5425 = _5260 * _5318;
                                float _5429 = _5322 * fma(_5276, -6.0, 7.0);
                                float _5473 = _3643 * (-_5218);
                                float _266 = _5286;
                                if (!_5407)
                                {
                                    _266 = 0.0;
                                }
                                float _267 = _266;
                                if (_5407)
                                {
                                    float _5489 = uintBitsToFloat(_4759.w) * _5214;
                                    float _5498 = _5489 * _5489;
                                    float _5501 = 1.0 / fma(uintBitsToFloat(_4873.z), _5208, fma(uintBitsToFloat(_4873.y), _5214, uintBitsToFloat(_4873.x)));
                                    float _5511 = spvNClamp(fma(-_5498, _5498, 1.0), 0.0, 1.0);
                                    float _5515 = _5511 * _5511;
                                    float _5519 = _5515 * _5501;
                                    float _5523 = _5519 * _257;
                                    _267 = _5523;
                                }
                                float _5536 = (((uintBitsToFloat(_4709) != 0.0) || isnan(uintBitsToFloat(_4709))) ? _5429 : 1.0) * _267;
                                float _5544 = fma(_3658, -_5226, fma(_3631, -_5222, _5473));
                                float _5547 = 0.0 + _5544;
                                _240 = _5218;
                                _241 = 1;
                                _242 = _5222;
                                _243 = _4764;
                                _244 = _5226;
                                _245 = _4765;
                                _246 = _4766;
                                _247 = 1.0;
                                _248 = _5544;
                                _249 = _5536;
                                _250 = _4137;
                                _251 = spvNClamp(_5547, 0.0, 1.0);
                                _252 = spvNClamp(fma(_3658, _5425, fma(_3631, _5410, _5414)), 0.0, 1.0);
                                _253 = spvNClamp(fma(-_5226, _5425, fma(-_5222, _5410, _5421)), 0.0, 1.0);
                                _254 = _5536;
                                _255 = floatBitsToInt(_181);
                            }
                            else
                            {
                                if (!(_4635 != 2u))
                                {
                                    float _5563 = _1044 + (-uintBitsToFloat(_4816.y));
                                    float _5570 = _1099 + (-uintBitsToFloat(_4816.x));
                                    float _5577 = _1107 + (-uintBitsToFloat(_4816.z));
                                    float _5580 = _4110 * 2.0;
                                    float _5584 = _5563 * _5563;
                                    float _5589 = fma(_3631, _5580, _1592);
                                    float _5599 = fma(_3658, _5580, _1615);
                                    float _5604 = fma(_5577, _5577, fma(_5570, _5570, _5584));
                                    float _5607 = inversesqrt(_5604);
                                    float _5610 = sqrt(_5604);
                                    float _5614 = _5570 * _5607;
                                    float _5618 = _5563 * _5607;
                                    float _5622 = _5577 * _5607;
                                    float _5627 = fma(_3643, _5580, _1605);
                                    float _5631 = _5610 * _5614;
                                    float _5635 = _5610 * _5618;
                                    float _5639 = _5610 * _5622;
                                    float _5643 = uintBitsToFloat(_4759.w) * _5610;
                                    float _5647 = _5631 * _5589;
                                    float _5651 = _5643 * _5643;
                                    float _5672 = spvNClamp(fma(-_5651, _5651, 1.0), 0.0, 1.0);
                                    float _5680 = fma(-_5639, _5599, fma(-_5635, _5627, -_5647));
                                    float _5684 = _5672 * _5672;
                                    float _5689 = fma(_5627, _5680, _5635);
                                    float _5694 = fma(_5589, _5680, _5631);
                                    float _5699 = fma(_5599, _5680, _5639);
                                    float _5703 = _5689 * _5689;
                                    float _5720 = uintBitsToFloat(_4816.w) * sqrt(fma(_5699, _5699, fma(_5694, _5694, _5703)));
                                    float _5724 = uintBitsToFloat(_4816.w) * _5610;
                                    float _5727 = 1.0 / _5724;
                                    float _5730 = 1.0 / _5720;
                                    float _5742 = 0.0 + _5730;
                                    float _5745 = spvNClamp(_5742, 0.0, 1.0);
                                    float _5753 = fma(_5689, _5745, -_5635);
                                    float _5761 = fma(_5694, _5745, -_5631);
                                    float _5769 = fma(_5699, _5745, -_5639);
                                    float _5773 = _5753 * _5753;
                                    float _5786 = inversesqrt(fma(_5769, _5769, fma(_5761, _5761, _5773)));
                                    float _5790 = _5753 * _5786;
                                    float _5794 = _5761 * _5786;
                                    float _5798 = _5769 * _5786;
                                    float _5801 = spvNMax(_5724, 1.0);
                                    float _5808 = (-_1605) + _5790;
                                    float _5815 = (-_1592) + _5794;
                                    float _5822 = (-_1615) + _5798;
                                    float _5825 = 1.0 / spvNClamp(fma(_5727, 0.3333333432674407958984375, _4145), 0.0, 1.0);
                                    float _5829 = _5808 * _5808;
                                    float _5833 = _5801 * _5801;
                                    float _5837 = _3643 * _5790;
                                    float _5850 = 1.0 / _5833;
                                    float _5870 = _3643 * (-_5618);
                                    float _5873 = inversesqrt(fma(_5822, _5822, fma(_5815, _5815, _5829)));
                                    float _5877 = _4145 * _5825;
                                    float _5889 = _5877 * _5877;
                                    float _5901 = _5684 * _5850;
                                    float _5905 = _5889 * _5901;
                                    float _5909 = _5808 * _5873;
                                    float _5913 = _5815 * _5873;
                                    float _5917 = _5822 * _5873;
                                    float _5921 = _5790 * _5909;
                                    float _5925 = _3643 * _5909;
                                    _240 = _5618;
                                    _241 = 1;
                                    _242 = _5614;
                                    _243 = _4764;
                                    _244 = _5622;
                                    _245 = _4765;
                                    _246 = _4766;
                                    _247 = 1.0;
                                    _248 = fma(_3658, -_5622, fma(_3631, -_5614, _5870));
                                    _249 = _5901;
                                    _250 = _4137;
                                    _251 = spvNClamp(fma(_3658, _5798, fma(_3631, _5794, _5837)), 0.0, 1.0);
                                    _252 = spvNClamp(fma(_3658, _5917, fma(_3631, _5913, _5925)), 0.0, 1.0);
                                    _253 = spvNClamp(fma(_5798, _5917, fma(_5794, _5913, _5921)), 0.0, 1.0);
                                    _254 = _5905;
                                    _255 = floatBitsToInt(_181);
                                }
                                else
                                {
                                    uint _5963 = uint(int(min(uint(floatBitsToInt(uintBitsToFloat(_4635)) + (-100)), 4u)) << 2) >> 2u;
                                    uint _5967 = _26(_42._m6[9u])._m0[_5963 >> 2u][_5963 & 3u];
                                    if (!(_5967 == 14176u))
                                    {
                                        _269 = _5967 == 17072u;
                                        if (!_269)
                                        {
                                            _270 = _5967 == 15648u;
                                            if (!_270)
                                            {
                                                uint _5992 = _35(_42._m0)._m0[100u].x;
                                                float _5993 = uintBitsToFloat(_5992);
                                                int _271 = floatBitsToInt(_4764);
                                                int _272 = floatBitsToInt(_4765);
                                                int _273 = floatBitsToInt(_4766);
                                                int _274 = floatBitsToInt(_4767);
                                                if (_5992 != 0u)
                                                {
                                                    int _6004 = floatBitsToInt(_5993) & 255;
                                                    int _275 = floatBitsToInt(_4764);
                                                    if (uint(_6004) != 0u)
                                                    {
                                                        int _6019 = (123 - _6004) << 23;
                                                        float _6026 = spvNClamp(uintBitsToFloat(_4759.x), 0.0, 1.0) * uintBitsToFloat(uint((_6004 + 131) << 23));
                                                        float _6029 = floor(_6026);
                                                        if (uint(_6004) > 10u)
                                                        {
                                                            float _6039 = _6029 * 0.0625;
                                                            float _6042 = floor(_6039);
                                                            float _6049 = _6039 + (-_6042);
                                                            float _6054 = _6029 * uintBitsToFloat(uint(_6019));
                                                            float _6061 = _6049 + (-_6054);
                                                            float _6064 = _6061 + (-0.5);
                                                            float _6071 = _6042 + ceil(_6064);
                                                            _276 = _6071;
                                                        }
                                                        else
                                                        {
                                                            float _6074 = _6029 * 0.0625;
                                                            float _6077 = _6074 + (-0.5);
                                                            float _6082 = _6029 * uintBitsToFloat(uint(_6019));
                                                            float _6089 = _6077 + (-_6082);
                                                            _276 = ceil(_6089);
                                                        }
                                                        float _6102 = _276 / float(uint((1 << _6004) - 1));
                                                        _275 = floatBitsToInt(_6102);
                                                    }
                                                    int _6107 = floatBitsToInt(_5993) & 255;
                                                    int _277 = floatBitsToInt(_4765);
                                                    if (uint(_6107) != 0u)
                                                    {
                                                        int _6116 = (123 - _6107) << 23;
                                                        float _6123 = spvNClamp(uintBitsToFloat(_4759.y), 0.0, 1.0) * uintBitsToFloat(uint((_6107 + 131) << 23));
                                                        float _6126 = floor(_6123);
                                                        if (uint(_6107) > 10u)
                                                        {
                                                            float _6134 = _6126 * 0.0625;
                                                            float _6137 = floor(_6134);
                                                            float _6144 = _6134 + (-_6137);
                                                            float _6149 = _6126 * uintBitsToFloat(uint(_6116));
                                                            float _6156 = _6144 + (-_6149);
                                                            float _6159 = _6156 + (-0.5);
                                                            float _6166 = _6137 + ceil(_6159);
                                                            _278 = _6166;
                                                        }
                                                        else
                                                        {
                                                            float _6169 = _6126 * 0.0625;
                                                            float _6172 = _6169 + (-0.5);
                                                            float _6177 = _6126 * uintBitsToFloat(uint(_6116));
                                                            float _6184 = _6172 + (-_6177);
                                                            _278 = ceil(_6184);
                                                        }
                                                        float _6197 = _278 / float(uint((1 << _6107) - 1));
                                                        _277 = floatBitsToInt(_6197);
                                                    }
                                                    int _6202 = floatBitsToInt(_5993) & 255;
                                                    int _279 = floatBitsToInt(_4766);
                                                    if (uint(_6202) != 0u)
                                                    {
                                                        int _6211 = (123 - _6202) << 23;
                                                        float _6218 = spvNClamp(uintBitsToFloat(_4759.z), 0.0, 1.0) * uintBitsToFloat(uint((_6202 + 131) << 23));
                                                        float _6221 = floor(_6218);
                                                        if (uint(_6202) > 10u)
                                                        {
                                                            float _6229 = _6221 * 0.0625;
                                                            float _6232 = floor(_6229);
                                                            float _6239 = _6229 + (-_6232);
                                                            float _6244 = _6221 * uintBitsToFloat(uint(_6211));
                                                            float _6251 = _6239 + (-_6244);
                                                            float _6254 = _6251 + (-0.5);
                                                            float _6261 = _6232 + ceil(_6254);
                                                            _280 = _6261;
                                                        }
                                                        else
                                                        {
                                                            float _6264 = _6221 * 0.0625;
                                                            float _6267 = _6264 + (-0.5);
                                                            float _6272 = _6221 * uintBitsToFloat(uint(_6211));
                                                            float _6279 = _6267 + (-_6272);
                                                            _280 = ceil(_6279);
                                                        }
                                                        float _6292 = _280 / float(uint((1 << _6202) - 1));
                                                        _279 = floatBitsToInt(_6292);
                                                    }
                                                    int _6298 = int(_5992 >> 8u) & 255;
                                                    int _281 = floatBitsToInt(_4767);
                                                    if (uint(_6298) != 0u)
                                                    {
                                                        if (uint(_6298) == 2u)
                                                        {
                                                            float _6315 = spvNClamp(uintBitsToFloat(_4759.w), 0.0, 1.0) * 16384.0;
                                                            float _6318 = floor(_6315);
                                                            float _6321 = _6318 * 0.0625;
                                                            float _6324 = _6321 + (-0.5);
                                                            float _6329 = _6318 * 6.103515625e-05;
                                                            float _6336 = _6324 + (-_6329);
                                                            float _6339 = ceil(_6336);
                                                            float _6347 = 0.0 + ((_6339 < 192.0) ? 0.0 : 1.0);
                                                            float _6356 = _6347 + ((_6339 < 512.0) ? 0.0 : 1.0);
                                                            float _6365 = _6356 + ((_6339 < 832.0) ? 0.0 : 1.0);
                                                            float _6370 = _6365 / 3.0;
                                                            _281 = floatBitsToInt(_6370);
                                                        }
                                                        else
                                                        {
                                                            int _6376 = (123 - _6298) << 23;
                                                            float _6383 = spvNClamp(uintBitsToFloat(_4759.w), 0.0, 1.0) * uintBitsToFloat(uint((_6298 + 131) << 23));
                                                            float _6386 = floor(_6383);
                                                            if (uint(_6298) > 10u)
                                                            {
                                                                float _6394 = _6386 * 0.0625;
                                                                float _6397 = floor(_6394);
                                                                float _6404 = _6394 + (-_6397);
                                                                float _6409 = _6386 * uintBitsToFloat(uint(_6376));
                                                                float _6416 = _6404 + (-_6409);
                                                                float _6419 = _6416 + (-0.5);
                                                                float _6426 = _6397 + ceil(_6419);
                                                                _282 = _6426;
                                                            }
                                                            else
                                                            {
                                                                float _6429 = _6386 * 0.0625;
                                                                float _6432 = _6429 + (-0.5);
                                                                float _6437 = _6386 * uintBitsToFloat(uint(_6376));
                                                                float _6444 = _6432 + (-_6437);
                                                                _282 = ceil(_6444);
                                                            }
                                                            float _6457 = _282 / float(uint((1 << _6298) - 1));
                                                            _281 = floatBitsToInt(_6457);
                                                        }
                                                    }
                                                    _271 = _275;
                                                    _272 = _277;
                                                    _273 = _279;
                                                    _274 = _281;
                                                }
                                                _91.x = uintBitsToFloat(uint(_271));
                                                _91.y = uintBitsToFloat(uint(_272));
                                                _91.z = uintBitsToFloat(uint(_273));
                                                _91.w = uintBitsToFloat(uint(_274));
                                                return;
                                            }
                                        }
                                    }
                                    if (!_269)
                                    {
                                        if (!_270)
                                        {
                                            float _6490 = _1044 + (-uintBitsToFloat(_4816.y));
                                            float _6497 = _1099 + (-uintBitsToFloat(_4816.x));
                                            float _6504 = _1107 + (-uintBitsToFloat(_4816.z));
                                            float _6507 = _4110 * 2.0;
                                            float _6511 = _6490 * _6490;
                                            float _6516 = fma(_3631, _6507, _1592);
                                            float _6526 = fma(_3658, _6507, _1615);
                                            float _6531 = fma(_6504, _6504, fma(_6497, _6497, _6511));
                                            float _6534 = inversesqrt(_6531);
                                            float _6537 = sqrt(_6531);
                                            float _6541 = _6497 * _6534;
                                            float _6545 = _6490 * _6534;
                                            float _6549 = _6504 * _6534;
                                            float _6554 = fma(_3643, _6507, _1605);
                                            float _6558 = _6537 * _6541;
                                            float _6562 = _6537 * _6545;
                                            float _6566 = _6537 * _6549;
                                            float _6573 = (-uintBitsToFloat(_4709)) + _6537;
                                            float _6577 = _6558 * _6516;
                                            float _6593 = spvNMax(_6573, 0.001000000047497451305389404296875);
                                            float _6601 = fma(-_6566, _6526, fma(-_6562, _6554, -_6577));
                                            float _6610 = fma(_6554, _6601, _6562);
                                            float _6615 = fma(_6516, _6601, _6558);
                                            float _6620 = fma(_6526, _6601, _6566);
                                            float _6624 = _6610 * _6610;
                                            float _6627 = 1.0 / fma(_6593, _6593, 1.0);
                                            float _6644 = uintBitsToFloat(_4816.w) * sqrt(fma(_6620, _6620, fma(_6615, _6615, _6624)));
                                            float _6648 = uintBitsToFloat(_4816.w) * _6537;
                                            float _6651 = 1.0 / _6644;
                                            float _6654 = 1.0 / _6648;
                                            float _6657 = 0.0 + _6651;
                                            float _6660 = spvNClamp(_6657, 0.0, 1.0);
                                            float _6668 = fma(_6610, _6660, -_6562);
                                            float _6676 = fma(_6615, _6660, -_6558);
                                            float _6684 = fma(_6620, _6660, -_6566);
                                            float _6688 = _6668 * _6668;
                                            float _6703 = 1.0 / spvNClamp(fma(_6654, 0.3333333432674407958984375, _4145), 0.0, 1.0);
                                            float _6711 = inversesqrt(fma(_6684, _6684, fma(_6676, _6676, _6688)));
                                            float _6715 = uintBitsToFloat(_4759.w) * _6537;
                                            float _6719 = _6715 * _6715;
                                            float _6723 = _4145 * _6703;
                                            float _6733 = spvNClamp(fma(-_6719, _6719, 1.0), 0.0, 1.0);
                                            float _6737 = _6733 * _6733;
                                            float _6741 = _6668 * _6711;
                                            float _6745 = _6676 * _6711;
                                            float _6749 = _6684 * _6711;
                                            float _6753 = _6737 * _6627;
                                            float _6760 = (-_1605) + _6741;
                                            float _6767 = (-_1592) + _6745;
                                            float _6774 = (-_1615) + _6749;
                                            float _6778 = _3643 * _6741;
                                            float _6782 = _6760 * _6760;
                                            float _6805 = inversesqrt(fma(_6774, _6774, fma(_6767, _6767, _6782)));
                                            float _6816 = _6723 * _6723;
                                            float _6820 = fma(spvNClamp(fma(_4061, 2.1276595592498779296875, -0.063829787075519561767578125), 0.0, 1.0), 0.670000016689300537109375, 0.02999999932944774627685546875) * _6627;
                                            float _6824 = _6816 * _6820;
                                            float _6828 = _6737 * _6824;
                                            float _6837 = _6760 * _6805;
                                            float _6841 = _6767 * _6805;
                                            float _6848 = _3643 * (-_6545);
                                            float _6852 = _6774 * _6805;
                                            float _6856 = _6741 * _6837;
                                            float _6860 = _3643 * _6837;
                                            _240 = _6545;
                                            _241 = 1;
                                            _242 = _6541;
                                            _243 = _4764;
                                            _244 = _6549;
                                            _245 = _4765;
                                            _246 = _4766;
                                            _247 = 1.0;
                                            _248 = fma(_3658, -_6549, fma(_3631, -_6541, _6848));
                                            _249 = _6753;
                                            _250 = _4137;
                                            _251 = spvNClamp(fma(_3658, _6749, fma(_3631, _6745, _6778)), 0.0, 1.0);
                                            _252 = spvNClamp(fma(_3658, _6852, fma(_3631, _6841, _6860)), 0.0, 1.0);
                                            _253 = spvNClamp(fma(_6749, _6852, fma(_6745, _6841, _6856)), 0.0, 1.0);
                                            _254 = _6828;
                                            _255 = floatBitsToInt(_181);
                                        }
                                    }
                                    if ((false || _270) || _269)
                                    {
                                        if (!_269)
                                        {
                                            _270 = false;
                                            float _6929 = (-0.0) + unpackHalf2x16(_4759.z).y;
                                            float _6935 = (-0.0) + unpackHalf2x16(_4816.x).y;
                                            float _6941 = (-0.0) + unpackHalf2x16(_4759.x).y;
                                            float _6945 = _1044 * _6929;
                                            float _6951 = (-0.0) + unpackHalf2x16(_4759.z).x;
                                            float _6955 = _1044 * _6935;
                                            float _6961 = (-0.0) + unpackHalf2x16(_4816.x).x;
                                            float _6965 = _1044 * _6941;
                                            float _6971 = (-0.0) + unpackHalf2x16(_4759.x).x;
                                            float _6982 = (-0.0) + unpackHalf2x16(_4759.w).x;
                                            float _6993 = (-0.0) + unpackHalf2x16(_4816.y).x;
                                            float _7004 = (-0.0) + unpackHalf2x16(_4759.y).x;
                                            float _7015 = (-0.0) + unpackHalf2x16(_4759.w).y;
                                            float _7026 = (-0.0) + unpackHalf2x16(_4816.y).y;
                                            float _7037 = (-0.0) + unpackHalf2x16(_4759.y).y;
                                            float _7041 = _7015 + fma(_1107, _6982, fma(_1099, _6951, _6945));
                                            float _7045 = _7026 + fma(_1107, _6993, fma(_1099, _6961, _6955));
                                            float _7049 = _7037 + fma(_1107, _7004, fma(_1099, _6971, _6965));
                                            float _7055 = abs(_7041) * 2.0;
                                            _283 = _7055;
                                            float _7061 = abs(_7045) * 2.0;
                                            _284 = _7061;
                                            float _7067 = abs(_7049) * 2.0;
                                            _285 = _7067;
                                            _286 = ((_285 <= 1.0) && (!((_283 > 1.0) || isnan(_283)))) && (_284 <= 1.0);
                                        }
                                        if ((!_286) && (!_269))
                                        {
                                            _240 = 0.0;
                                            _241 = 0;
                                            _242 = 0.0;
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
                                            _255 = floatBitsToInt(_181);
                                        }
                                        else
                                        {
                                            if (!_269)
                                            {
                                                float _7114 = float(int(_4816.z >> 8u) & 255);
                                                float _7120 = float(floatBitsToInt(uintBitsToFloat(_4816.z)) & 255);
                                                float _7129 = (-_7114) + float(int(_4816.w >> 8u) & 255);
                                                float _7138 = (-_7120) + float(floatBitsToInt(_4824) & 255);
                                                float _7141 = float(int(_4816.z >> 16u) & 255);
                                                float _7144 = _7129 * 0.0039215688593685626983642578125;
                                                float _7150 = _7138 * 0.0039215688593685626983642578125;
                                                float _7169 = (-_7141) + float(int(_4816.w >> 16u) & 255);
                                                float _7172 = 1.0 / _7144;
                                                float _7180 = _7169 * 0.0039215688593685626983642578125;
                                                float _7183 = 1.0 / _7150;
                                                float _7186 = 1.0 / _7180;
                                                float _7190 = fma(_7114, -0.0039215688593685626983642578125, _283) * _7172;
                                                float _7193 = spvNClamp(_7190, 0.0, 1.0);
                                                float _7197 = _7193 * _7193;
                                                float _7201 = fma(_7120, -0.0039215688593685626983642578125, _285) * _7183;
                                                float _7204 = spvNClamp(_7201, 0.0, 1.0);
                                                float _7215 = (-uintBitsToFloat(_4873.x)) + 1.0;
                                                float _7219 = fma(_7141, -0.0039215688593685626983642578125, _284) * _7186;
                                                float _7222 = spvNClamp(_7219, 0.0, 1.0);
                                                float _7233 = 0.0 + sqrt(fma(_7222, _7222, fma(_7204, _7204, _7197)));
                                                _240 = 0.0;
                                                _241 = 0;
                                                _242 = 0.0;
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
                                                _255 = floatBitsToInt(fma(spvNClamp(_7233, 0.0, 1.0), _7215, uintBitsToFloat(_4873.x)));
                                            }
                                            if (false || _269)
                                            {
                                                _269 = false;
                                                bool _7249 = _4635 != 103u;
                                                int _287 = floatBitsToInt(_4824);
                                                if (_7249)
                                                {
                                                    _287 = 0;
                                                }
                                                _240 = _209;
                                                _241 = _287;
                                                _242 = _208;
                                                _243 = _207;
                                                _244 = _206;
                                                _245 = _205;
                                                _246 = _204;
                                                _247 = _203;
                                                _248 = _202;
                                                _249 = _201;
                                                _250 = _200;
                                                _251 = _199;
                                                _252 = _198;
                                                _253 = _197;
                                                _254 = _196;
                                                _255 = floatBitsToInt(_181);
                                                if (!_7249)
                                                {
                                                    float _7263 = _1044 + (-uintBitsToFloat(_4816.y));
                                                    float _7270 = _1099 + (-uintBitsToFloat(_4816.x));
                                                    float _7277 = _1107 + (-uintBitsToFloat(_4816.z));
                                                    float _7280 = 1.0 / uintBitsToFloat(_4873.w);
                                                    float _7284 = _7263 * _7263;
                                                    float _7298 = uintBitsToFloat(_4873.y) * _7263;
                                                    float _7306 = inversesqrt(fma(_7277, _7277, fma(_7270, _7270, _7284)));
                                                    float _7315 = fma(uintBitsToFloat(_4873.z), _7277, fma(uintBitsToFloat(_4873.x), _7270, _7298)) * _7280;
                                                    float _7318 = spvNClamp(_7315, 0.0, 1.0);
                                                    float _7340 = (-_1044) + fma(uintBitsToFloat(_4873.y), _7318, uintBitsToFloat(_4816.y));
                                                    float _7344 = _7263 * _7306;
                                                    float _7348 = _7270 * _7306;
                                                    float _7352 = _7277 * _7306;
                                                    float _7359 = (-_1099) + fma(uintBitsToFloat(_4873.x), _7318, uintBitsToFloat(_4816.x));
                                                    float _7369 = (-_1605) + (-_7344);
                                                    float _7379 = (-_1592) + (-_7348);
                                                    float _7383 = _7340 * _7340;
                                                    float _7393 = (-_1615) + (-_7352);
                                                    float _7397 = _7369 * _7369;
                                                    float _7404 = (-_1107) + fma(uintBitsToFloat(_4873.z), _7318, uintBitsToFloat(_4816.z));
                                                    float _7429 = spvNMax(fma(_7404, _7404, fma(_7359, _7359, _7383)), 9.9999997473787516355514526367188e-05);
                                                    float _7432 = inversesqrt(fma(_7393, _7393, fma(_7379, _7379, _7397)));
                                                    float _7438 = inversesqrt(_7429);
                                                    float _7442 = _7379 * _7432;
                                                    float _7446 = _7369 * _7432;
                                                    float _7450 = _7393 * _7432;
                                                    float _7454 = uintBitsToFloat(_4759.w) * sqrt(_7429);
                                                    float _7458 = _3643 * _7446;
                                                    float _7462 = _7454 * _7454;
                                                    float _7471 = _7340 * _7438;
                                                    float _7475 = _7359 * _7438;
                                                    float _7490 = _7344 * (-_7446);
                                                    float _7494 = _3643 * _7471;
                                                    float _7504 = spvNClamp(fma(-_7462, _7462, 1.0), 0.0, 1.0);
                                                    float _7511 = _3643 * (-_7344);
                                                    float _7528 = _7404 * _7438;
                                                    float _7532 = _7438 * _7438;
                                                    float _7536 = _7504 * _7504;
                                                    float _7564 = _7532 * _7536;
                                                    _240 = _7344;
                                                    _241 = 1;
                                                    _242 = _7348;
                                                    _243 = _4764;
                                                    _244 = _7352;
                                                    _245 = _4765;
                                                    _246 = _4766;
                                                    _247 = 1.0;
                                                    _248 = fma(_3658, _7528, fma(_3631, _7475, _7494));
                                                    _249 = _7564;
                                                    _250 = _4137;
                                                    _251 = spvNClamp(fma(_3658, -_7352, fma(_3631, -_7348, _7511)), 0.0, 1.0);
                                                    _252 = spvNClamp(fma(_3658, _7450, fma(_3631, _7442, _7458)), 0.0, 1.0);
                                                    _253 = spvNClamp(fma(-_7352, _7450, fma(-_7348, _7442, _7490)), 0.0, 1.0);
                                                    _254 = 0.0;
                                                    _255 = floatBitsToInt(_181);
                                                }
                                            }
                                        }
                                    }
                                }
                            }
                        }
                        _29 _7595 = _32(_42._m6[10u])._m0[0u];
                        float _7600 = _240 * uintBitsToFloat(_7595._m0[2].y);
                        _29 _7603 = _32(_42._m6[10u])._m0[0u];
                        float _7608 = _240 * uintBitsToFloat(_7603._m0[0].y);
                        _29 _7611 = _32(_42._m6[10u])._m0[0u];
                        float _7616 = _240 * uintBitsToFloat(_7611._m0[1].y);
                        _29 _7619 = _32(_42._m6[10u])._m0[0u];
                        _29 _7628 = _32(_42._m6[10u])._m0[0u];
                        _29 _7637 = _32(_42._m6[10u])._m0[0u];
                        _29 _7646 = _32(_42._m6[10u])._m0[0u];
                        _29 _7655 = _32(_42._m6[10u])._m0[0u];
                        _29 _7664 = _32(_42._m6[10u])._m0[0u];
                        _210 = _241;
                        _211 = fma(_244, uintBitsToFloat(_7655._m0[0].z), fma(_242, uintBitsToFloat(_7628._m0[0].x), _7608));
                        _212 = _248;
                        _213 = fma(_244, uintBitsToFloat(_7664._m0[1].z), fma(_242, uintBitsToFloat(_7637._m0[1].x), _7616));
                        _214 = _252;
                        _215 = fma(_244, uintBitsToFloat(_7646._m0[2].z), fma(_242, uintBitsToFloat(_7619._m0[2].x), _7600));
                        _216 = _251;
                        _217 = _250;
                        _218 = _253;
                        _219 = _243;
                        _220 = _249;
                        _221 = _247;
                        _222 = _245;
                        _223 = _246;
                        _224 = _254;
                        _225 = _255;
                        _226 = _254;
                        _227 = _253;
                        _228 = _252;
                        _229 = _251;
                        _230 = _250;
                        _231 = _249;
                        _232 = _248;
                        _233 = _247;
                        _234 = _246;
                        _235 = _245;
                        _236 = _244;
                        _237 = _243;
                        _238 = _242;
                        _239 = _240;
                    }
                }
                _288 = _225;
                float _289 = _176;
                float _290 = _177;
                float _291 = _175;
                float _292 = _174;
                float _293 = _173;
                float _294 = _172;
                float _295 = _180;
                float _296 = _179;
                float _297 = _178;
                if (uint(_210 & 1) != 0u)
                {
                    float _7709 = _1495 * _211;
                    _29 _7713 = _32(_42._m6[12u])._m0[5u];
                    float _7718 = _212 + uintBitsToFloat(_7713._m0[2].w);
                    float _7721 = spvNClamp(_7718, 0.0, 1.0);
                    float _7725 = _4145 * _4145;
                    float _7742 = (-_7721) + 1.0;
                    _29 _7761 = _32(_42._m6[12u])._m0[5u];
                    _29 _7771 = _32(_42._m6[12u])._m0[5u];
                    float _7775 = 1.0 / uintBitsToFloat(_7771._m0[1].y);
                    float _7782 = fma(_4061, 0.5, 0.5);
                    float _7789 = _7721 * fma(_7742, uintBitsToFloat(_7761._m0[3].x), _7721);
                    float _7800 = _7782 * 0.5;
                    float _7804 = _7800 * _7782;
                    _29 _7813 = _32(_42._m6[12u])._m0[5u];
                    float _7817 = 1.0 + uintBitsToFloat(_7813._m0[2].w);
                    _29 _7821 = _32(_42._m6[12u])._m0[5u];
                    float _7825 = (-1.0) + uintBitsToFloat(_7821._m0[1].y);
                    float _7831 = (-_7804) + 1.0;
                    float _7838 = _7825 * _7825;
                    float _7846 = 1.0 / _7817;
                    float _7867 = log2(abs(spvNMin(spvNMax(fma(-_1499, _215, fma(-_1486, _213, -_7709)), 0.001000000047497451305389404296875), 1.0))) * _7775;
                    _29 _7870 = _32(_42._m6[12u])._m0[5u];
                    float _7874 = 1.0 + uintBitsToFloat(_7870._m0[1].y);
                    float _7877 = 1.0 / fma(_7831, _216, _7804);
                    _29 _7881 = _32(_42._m6[12u])._m0[12u];
                    float _7888 = 1.0 + (-uintBitsToFloat(_7881._m0[2].x));
                    float _7892 = _7874 * fma(_7838, -0.4000000059604644775390625, 0.4000000059604644775390625);
                    float _7896 = spvNMin(_7789, 1.0) * _7846;
                    _29 _7899 = _32(_42._m6[12u])._m0[5u];
                    float _7911 = fma(_7838, uintBitsToFloat(_7899._m0[1].y), _7892) * 6.283185482025146484375;
                    float _7914 = 1.0 / fma(_7831, _217, _7804);
                    float _7917 = 1.0 / spvNMax(fma(fma(_7725, _214, -_214), _214, 1.0), 9.9999999747524270787835121154785e-07);
                    float _7932 = 1.0 / _7911;
                    float _7935 = _7877 * 0.25;
                    float _7939 = _7935 * _7914;
                    float _7943 = fma(_218, -5.554729938507080078125, -6.9831600189208984375) * _218;
                    float _7950 = _4145 * _7917;
                    float _7953 = 0.0 + _212;
                    float _7956 = spvNClamp(_7953, 0.0, 1.0);
                    float _7963 = _7950 * _7950;
                    float _7967 = _7956 + _101;
                    float _7974 = _7956 + _100;
                    float _7981 = _7956 + _102;
                    float _7988 = _7874 * _7932;
                    float _7990 = _4327 ? _4264 : 1.0;
                    float _7994 = _7963 * 0.3183098733425140380859375;
                    float _7998 = _7896 * spvNClamp(_7967, 0.0, 1.0);
                    float _8002 = fma(_7838, exp2(_7867), fma(_7838, -0.20000000298023223876953125, 0.20000000298023223876953125)) * _7988;
                    float _8008 = (-_159) + 1.0;
                    float _8015 = _7994 * spvNMax(0.0, _7939);
                    float _8019 = _7896 * spvNClamp(_7974, 0.0, 1.0);
                    float _8023 = spvNClamp(_8008, 0.0, 1.0) * _7990;
                    float _8027 = _219 * _220;
                    float _8031 = _3977 * _7998;
                    float _8041 = _221 * 0.3183098733425140380859375;
                    float _8045 = _8027 * _8023;
                    float _8049 = _4017 * _8019;
                    float _8053 = _7896 * spvNClamp(_7981, 0.0, 1.0);
                    float _8057 = _8015 * _216;
                    float _8061 = _8031 * _8045;
                    float _8065 = _159 * _8002;
                    float _8069 = _4096 * _8053;
                    float _8073 = fma(exp2(_7943), 0.959999978542327880859375, 0.039999999105930328369140625) * _8057;
                    float _8082 = _222 * _220;
                    float _8086 = _8027 * _101;
                    float _8090 = _8082 * _8023;
                    float _8094 = _8049 * _8090;
                    float _8098 = _223 * _220;
                    float _8107 = _8098 * _8023;
                    float _8111 = _8069 * _8107;
                    float _8120 = _4153 + _7888;
                    float _8127 = _7990 * _224;
                    float _8131 = _8098 * _102;
                    float _8134 = (!_4327) ? spvNClamp(_8120, 0.0, 1.0) : 1.0;
                    float _8137 = _8073 * _8127;
                    float _8141 = _8131 * _8065;
                    float _8145 = _8082 * _100;
                    float _8149 = _8134 * _8065;
                    float _8153 = _221 * _8137;
                    _289 = fma(_8086, _8149, _176);
                    _290 = fma(_8145, _8149, _177);
                    _291 = fma(_8141, _8134, _175);
                    _292 = fma(_8111, _8041, _174);
                    _293 = fma(_8094, _8041, _173);
                    _294 = fma(_8061, _8041, _172);
                    _295 = fma(_223, _8153, _180);
                    _296 = fma(_222, _8153, _179);
                    _297 = fma(_219, _8153, _178);
                }
                _298 = _289;
                _299 = _290;
                _300 = _291;
                _301 = _292;
                _302 = _293;
                _303 = _294;
                _304 = _295;
                _305 = _296;
                _306 = _297;
                int _8194 = _171 + 1;
                _307 = _8194 >= _4276;
                if (_307)
                {
                    break;
                }
                _171 = _8194;
                _172 = _303;
                _173 = _302;
                _174 = _301;
                _175 = _300;
                _176 = _298;
                _177 = _299;
                _178 = _306;
                _179 = _305;
                _180 = _304;
                _181 = intBitsToFloat(_288);
                _182 = _224;
                _183 = _223;
                _184 = _222;
                _185 = _221;
                _186 = _220;
                _187 = _219;
                _188 = _218;
                _189 = _217;
                _190 = _216;
                _191 = _215;
                _192 = _214;
                _193 = _213;
                _194 = _212;
                _195 = _211;
                _196 = _226;
                _197 = _227;
                _198 = _228;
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
            } while (true);
        }
        _307 = false;
        _160 = intBitsToFloat(_288);
        _161 = _306;
        _162 = _305;
        _163 = _304;
        _164 = _303;
        _165 = _302;
        _166 = _301;
        _167 = _298;
        _168 = _299;
        _169 = _300;
    }
    _29 _8245 = _32(_42._m6[13u])._m0[24u];
    float _8250 = _4061 * uintBitsToFloat(_8245._m0[1].x);
    float _8277 = 1.0 / spvNMax(abs(_4260), spvNMax(abs(_4237), abs(_4251)));
    float _8280 = 1.0 / spvNMax(abs(_3658), spvNMax(abs(_3631), abs(_3643)));
    float _8284 = _4237 * _8277;
    float _8288 = _4251 * _8277;
    float _8295 = _4260 * (-_8277);
    float _8299 = _3631 * _8280;
    float _8306 = _3658 * (-_8280);
    float _8310 = _3643 * _8280;
    uint _8314 = _415 >> 20u;
    uint _8315 = uint(int(_415) & 1048575);
    vec4 _8338 = textureLod(nonuniformEXT(samplerCube(_70[(_8315 <= 1048575u) ? _8315 : 1048575u], _60[(_8314 <= 4095u) ? _8314 : 4095u])), vec3(isnan(_8284) ? 0.0 : _8284, isnan(_8288) ? 0.0 : _8288, isnan(_8295) ? 0.0 : _8295), _8250);
    uint _8345 = _415 >> 20u;
    _29 _8347 = _32(_42._m6[13u])._m0[24u];
    uint _8350 = uint(int(_415) & 1048575);
    vec4 _8372 = textureLod(nonuniformEXT(samplerCube(_70[(_8350 <= 1048575u) ? _8350 : 1048575u], _60[(_8345 <= 4095u) ? _8345 : 4095u])), vec3(isnan(_8299) ? 0.0 : _8299, isnan(_8310) ? 0.0 : _8310, isnan(_8306) ? 0.0 : _8306), uintBitsToFloat(_8347._m0[1].x));
    float _8388 = _89.x * gl_FragCoord.w;
    float _8398 = _93.x * gl_FragCoord.w;
    float _8408 = _93.y * gl_FragCoord.w;
    float _8418 = _93.z * gl_FragCoord.w;
    float _8424 = (-_4061) + 1.0;
    float _8428 = _2618 * _4086;
    float _8432 = _8424 * _8424;
    float _8443 = _8432 * _8432;
    float _8447 = _4264 * _160;
    float _8484 = _8443 * fma(_8443, 1.894999980926513671875, -0.16879999637603759765625);
    _29 _8500 = _32(_42._m6[13u])._m0[17u];
    float _8505 = _8447 * uintBitsToFloat(_8500._m0[0].x);
    float _8518 = fma(_3643, 0.5, 0.5);
    float _8529 = 1.0 / gl_FragCoord.w;
    float _8532 = 0.0 + spvNMin(_8484, fma(_4137, fma(_4137, fma(_4137, -5.068999767303466796875, 8.40400028228759765625), -4.853000164031982421875), 0.990299999713897705078125));
    float _8535 = spvNClamp(_8532, 0.0, 1.0);
    _29 _8539 = _32(_42._m6[13u])._m0[18u];
    _29 _8547 = _32(_42._m6[13u])._m0[18u];
    float _8552 = (-uintBitsToFloat(_8539._m0[2].z)) + uintBitsToFloat(_8547._m0[1].z);
    float _8559 = (-_8535) + spvNClamp(fma(_4137, fma(_4137, 0.19390000402927398681640625, fma(_8443, 1.4040000438690185546875, -0.522800028324127197265625)), fma(_8443, fma(_8443, fma(_8443, 2.6610000133514404296875, -3.6029999256134033203125), 1.69900000095367431640625), 0.604499995708465576171875)), 0.0, 1.0);
    _29 _8562 = _32(_42._m6[13u])._m0[18u];
    float _8576 = _8529 * _8388;
    float _8580 = _8529 * _8398;
    float _8584 = _8529 * _8408;
    float _8588 = _8529 * _8418;
    float _8592 = _8576 * _8428;
    _29 _8601 = _32(_42._m6[13u])._m0[18u];
    _29 _8609 = _32(_42._m6[13u])._m0[18u];
    float _8614 = (-uintBitsToFloat(_8601._m0[2].x)) + uintBitsToFloat(_8609._m0[1].x);
    _29 _8618 = _32(_42._m6[13u])._m0[18u];
    _29 _8626 = _32(_42._m6[13u])._m0[18u];
    float _8631 = (-uintBitsToFloat(_8618._m0[2].y)) + uintBitsToFloat(_8626._m0[1].y);
    float _8635 = _4096 * fma(_8588, _8505, fma(_8518, _8552, uintBitsToFloat(_8562._m0[2].z)));
    _29 _8638 = _32(_42._m6[13u])._m0[18u];
    _29 _8647 = _32(_42._m6[13u])._m0[18u];
    _29 _8679 = _32(_42._m6[10u])._m0[16u];
    float _8684 = log2(abs(_8338.w)) * uintBitsToFloat(_8679._m0[0].y);
    _29 _8690 = _32(_42._m6[10u])._m0[16u];
    float _8695 = log2(abs(_8372.w)) * uintBitsToFloat(_8690._m0[0].y);
    _29 _8701 = _32(_42._m6[10u])._m0[16u];
    float _8706 = exp2(_8684) * uintBitsToFloat(_8701._m0[0].x);
    _29 _8709 = _32(_42._m6[13u])._m0[17u];
    float _8716 = (-uintBitsToFloat(_8709._m0[0].x)) + 1.0;
    float _8720 = fma(_8559, 0.039999999105930328369140625, _8535) * _8706;
    _29 _8723 = _32(_42._m6[14u])._m0[0u];
    float _8728 = _8716 * uintBitsToFloat(_8723._m0[2].x);
    _29 _8731 = _32(_42._m6[10u])._m0[16u];
    float _8736 = exp2(_8695) * uintBitsToFloat(_8731._m0[0].x);
    float _8740 = _8592 * _8720;
    float _8744 = _8338.z * _8720;
    float _8748 = _4017 * fma(_8584, _8505, fma(_8518, _8631, uintBitsToFloat(_8647._m0[2].y)));
    float _8752 = _8372.x * _8736;
    float _8756 = _8372.y * _8736;
    float _8760 = _8372.z * _8736;
    float _8764 = _3977 * fma(_8580, _8505, fma(_8518, _8614, uintBitsToFloat(_8638._m0[2].x)));
    float _8768 = _8592 * _8728;
    float _8772 = _3977 * _8752;
    float _8776 = _4017 * _8756;
    float _8780 = _4096 * _8760;
    float _8784 = _8338.x * _8740;
    float _8788 = _8338.y * _8740;
    float _8792 = _8744 * _8592;
    float _8797 = fma(_8772, _8768, _8764);
    float _8802 = fma(_8776, _8768, _8748);
    float _8807 = fma(_8780, _8768, _8635);
    _29 _8810 = _32(_42._m6[14u])._m0[0u];
    float _8815 = _8784 * uintBitsToFloat(_8810._m0[2].y);
    _29 _8818 = _32(_42._m6[14u])._m0[0u];
    float _8823 = _8788 * uintBitsToFloat(_8818._m0[2].y);
    _29 _8826 = _32(_42._m6[14u])._m0[0u];
    float _8831 = _8792 * uintBitsToFloat(_8826._m0[2].y);
    float _308 = _8748;
    if (!_3402)
    {
        _308 = _8802;
    }
    float _309 = _8788;
    if (!_3402)
    {
        _309 = _8815;
    }
    float _310 = _8784;
    if (!_3402)
    {
        _310 = _8823;
    }
    float _311 = _8797;
    float _312 = _308;
    float _313 = _8807;
    float _314 = _161;
    float _315 = _162;
    float _316 = _163;
    float _317 = _309;
    float _318 = _310;
    float _319 = _8831;
    if (_3402)
    {
        _29 _8849 = _32(_42._m6[13u])._m0[18u];
        _29 _8854 = _32(_42._m6[13u])._m0[18u];
        float _8860 = fma(_1107, uintBitsToFloat(_8849._m0[3].w), uintBitsToFloat(_8854._m0[3].z));
        _29 _8863 = _32(_42._m6[13u])._m0[18u];
        _29 _8868 = _32(_42._m6[13u])._m0[18u];
        float _8874 = fma(_1099, uintBitsToFloat(_8863._m0[3].w), uintBitsToFloat(_8868._m0[3].x));
        _29 _8877 = _32(_42._m6[13u])._m0[18u];
        _29 _8882 = _32(_42._m6[13u])._m0[18u];
        float _8888 = fma(_1044, uintBitsToFloat(_8877._m0[3].w), uintBitsToFloat(_8882._m0[3].y));
        uint _8893 = _400 >> 20u;
        uint _8894 = uint(int(_400) & 1048575);
        float _8910 = isnan(_8874) ? 0.0 : _8874;
        float _8912 = isnan(_8888) ? 0.0 : _8888;
        float _8914 = isnan(_8860) ? 0.0 : _8860;
        vec3 _8915 = vec3(_8910, _8912, _8914);
        vec3 _8920 = texture(nonuniformEXT(sampler3D(_75[(_8894 <= 1048575u) ? _8894 : 1048575u], _60[(_8893 <= 4095u) ? _8893 : 4095u])), vec3(_8910, _8912, _8914)).xyz;
        int _8924 = _1530 << 5;
        float _8926 = _1491 + 9.9999997473787516355514526367188e-05;
        _29 _8933 = _32(_42._m6[13u])._m0[19u];
        float _8938 = (-_1044) + uintBitsToFloat(_8933._m0[3].x);
        uint _8944 = uint(_8924 + 740) >> 2u;
        uint _8948 = _26(_42._m6[13u])._m0[_8944 >> 2u][_8944 & 3u];
        float _8954 = _4153 + (-1.0);
        _29 _8958 = _32(_42._m6[13u])._m0[14u];
        float _8963 = _8588 * uintBitsToFloat(_8958._m0[0].y);
        float _8971 = fma(_1367, uintBitsToFloat(_1421._m0[0].z), fma(_1009, uintBitsToFloat(_1395._m0[0].x), _1376)) + 1.0;
        _29 _8978 = _32(_42._m6[13u])._m0[19u];
        float _8983 = _4017 * uintBitsToFloat(_8978._m0[0].y);
        _29 _8987 = _32(_42._m6[13u])._m0[19u];
        float _8992 = _4096 * uintBitsToFloat(_8987._m0[0].z);
        uint _8996 = uint(_8924 + 720) >> 2u;
        uint _9000 = _26(_42._m6[13u])._m0[_8996 >> 2u][_8996 & 3u];
        uint _9004 = uint(int(_8996) + 1);
        uint _9008 = _26(_42._m6[13u])._m0[_9004 >> 2u][_9004 & 3u];
        uint _9015 = uint(_8924 + 728) >> 2u;
        uint _9019 = _26(_42._m6[13u])._m0[_9015 >> 2u][_9015 & 3u];
        float _9026 = _8926 + (-floor(_8926));
        _29 _9031 = _32(_42._m6[13u])._m0[14u];
        float _9036 = _8584 * uintBitsToFloat(_9031._m0[0].y);
        _29 _9039 = _32(_42._m6[13u])._m0[14u];
        float _9044 = _8580 * uintBitsToFloat(_9039._m0[0].y);
        float _9051 = (!(_9026 >= 0.5)) ? _1621 : _8938;
        float _9053 = _9036 * 0.586610972881317138671875;
        float _9056 = fma(floor(fma(_1491, 2.0, 0.00019999999494757503271102905273438)), -0.5, _8926) * 10.0;
        float _9062 = 0.0 + (-_9051);
        float _9069 = _1621 * uintBitsToFloat(_8948);
        _29 _9081 = _32(_42._m6[13u])._m0[19u];
        float _9093 = _9069 * (-uintBitsToFloat(_9000));
        float _9096 = _9051 * 2.0;
        float _9104 = _9051 * 0.0476190485060214996337890625;
        float _9114 = _9069 * (-uintBitsToFloat(_9008));
        float _9124 = (-spvNClamp(_9104, 0.0, 1.0)) + 1.0;
        float _9131 = _9069 * (-uintBitsToFloat(_9019));
        float _9134 = exp2(_9093);
        float _9138 = spvNMax(spvNClamp(_9062, 0.0, 1.0), spvNClamp(_9096, 0.0, 1.0)) * _9124;
        float _9141 = fma(_8963, 0.114477999508380889892578125, fma(_9044, 0.298911988735198974609375, _9053)) + (-1.0);
        float _9145 = _9138 * fma(_8954, uintBitsToFloat(_9081._m0[0].w), 1.0);
        _29 _9148 = _32(_42._m6[13u])._m0[17u];
        float _9156 = exp2(_9114);
        _29 _9160 = _32(_42._m6[13u])._m0[19u];
        float _9165 = _3977 * uintBitsToFloat(_9160._m0[0].x);
        float _9169 = spvNClamp(_8971, 0.0, 1.0) * _9145;
        float _9173 = fma(_9141, uintBitsToFloat(_9148._m0[0].x), 1.0) * _9169;
        float _9176 = exp2(_9131);
        float _9180 = _8797 * _9134;
        float _9184 = _9056 * _9173;
        float _9188 = _8815 * _9134;
        float _9192 = _8802 * _9156;
        float _9196 = _8823 * _9156;
        float _9200 = _8807 * _9176;
        float _9204 = _8831 * _9176;
        float _9208 = _8920.x * _9165;
        float _9212 = _8920.y * _8983;
        float _9216 = _8920.z * _8992;
        _311 = _9180;
        _312 = _9192;
        _313 = _9200;
        _314 = fma(_9208, _9184, _161);
        _315 = fma(_9212, _9184, _162);
        _316 = fma(_9216, _9184, _163);
        _317 = _9188;
        _318 = _9196;
        _319 = _9204;
    }
    float _9244 = _164 + _311;
    float _9248 = _165 + _312;
    float _9252 = _166 + _313;
    float _9256 = _9244 + _314;
    float _9260 = _9248 + _315;
    float _9264 = _9252 + _316;
    float _9268 = _9256 + _317;
    float _9272 = _9260 + _318;
    float _9276 = _9264 + _319;
    float _9280 = _9268 + _167;
    float _9284 = _9272 + _168;
    float _9288 = _9276 + _169;
    _29 _9292 = _32(_42._m6[12u])._m0[6u];
    float _9297 = _659.w * uintBitsToFloat(_9292._m0[2].w);
    uint _9303 = _35(_42._m0)._m0[100u].x;
    float _9304 = uintBitsToFloat(_9303);
    int _320 = floatBitsToInt(_9280);
    int _321 = floatBitsToInt(_9284);
    int _322 = floatBitsToInt(_9288);
    int _323 = floatBitsToInt(_9297);
    if (_9303 != 0u)
    {
        int _9313 = floatBitsToInt(_9304) & 255;
        int _324 = floatBitsToInt(_9280);
        if (uint(_9313) != 0u)
        {
            int _9322 = (123 - _9313) << 23;
            float _9329 = spvNClamp(_9280, 0.0, 1.0) * uintBitsToFloat(uint((_9313 + 131) << 23));
            float _9332 = floor(_9329);
            float _325;
            if (uint(_9313) > 10u)
            {
                float _9340 = _9332 * 0.0625;
                float _9343 = floor(_9340);
                float _9350 = _9340 + (-_9343);
                float _9355 = _9332 * uintBitsToFloat(uint(_9322));
                float _9362 = _9350 + (-_9355);
                float _9365 = _9362 + (-0.5);
                float _9372 = _9343 + ceil(_9365);
                _325 = _9372;
            }
            else
            {
                float _9375 = _9332 * 0.0625;
                float _9378 = _9375 + (-0.5);
                float _9383 = _9332 * uintBitsToFloat(uint(_9322));
                float _9390 = _9378 + (-_9383);
                _325 = ceil(_9390);
            }
            float _9403 = _325 / float(uint((1 << _9313) - 1));
            _324 = floatBitsToInt(_9403);
        }
        int _9408 = floatBitsToInt(_9304) & 255;
        int _326 = floatBitsToInt(_9284);
        if (uint(_9408) != 0u)
        {
            int _9417 = (123 - _9408) << 23;
            float _9424 = spvNClamp(_9284, 0.0, 1.0) * uintBitsToFloat(uint((_9408 + 131) << 23));
            float _9427 = floor(_9424);
            float _327;
            if (uint(_9408) > 10u)
            {
                float _9435 = _9427 * 0.0625;
                float _9438 = floor(_9435);
                float _9445 = _9435 + (-_9438);
                float _9450 = _9427 * uintBitsToFloat(uint(_9417));
                float _9457 = _9445 + (-_9450);
                float _9460 = _9457 + (-0.5);
                float _9467 = _9438 + ceil(_9460);
                _327 = _9467;
            }
            else
            {
                float _9470 = _9427 * 0.0625;
                float _9473 = _9470 + (-0.5);
                float _9478 = _9427 * uintBitsToFloat(uint(_9417));
                float _9485 = _9473 + (-_9478);
                _327 = ceil(_9485);
            }
            float _9498 = _327 / float(uint((1 << _9408) - 1));
            _326 = floatBitsToInt(_9498);
        }
        int _9503 = floatBitsToInt(_9304) & 255;
        int _328 = floatBitsToInt(_9288);
        if (uint(_9503) != 0u)
        {
            int _9512 = (123 - _9503) << 23;
            float _9519 = spvNClamp(_9288, 0.0, 1.0) * uintBitsToFloat(uint((_9503 + 131) << 23));
            float _9522 = floor(_9519);
            float _329;
            if (uint(_9503) > 10u)
            {
                float _9530 = _9522 * 0.0625;
                float _9533 = floor(_9530);
                float _9540 = _9530 + (-_9533);
                float _9545 = _9522 * uintBitsToFloat(uint(_9512));
                float _9552 = _9540 + (-_9545);
                float _9555 = _9552 + (-0.5);
                float _9562 = _9533 + ceil(_9555);
                _329 = _9562;
            }
            else
            {
                float _9565 = _9522 * 0.0625;
                float _9568 = _9565 + (-0.5);
                float _9573 = _9522 * uintBitsToFloat(uint(_9512));
                float _9580 = _9568 + (-_9573);
                _329 = ceil(_9580);
            }
            float _9593 = _329 / float(uint((1 << _9503) - 1));
            _328 = floatBitsToInt(_9593);
        }
        int _9599 = int(_9303 >> 8u) & 255;
        int _330 = floatBitsToInt(_9297);
        if (uint(_9599) != 0u)
        {
            if (uint(_9599) == 2u)
            {
                float _9614 = spvNClamp(_9297, 0.0, 1.0) * 16384.0;
                float _9617 = floor(_9614);
                float _9620 = _9617 * 0.0625;
                float _9623 = _9620 + (-0.5);
                float _9626 = _9617 * 6.103515625e-05;
                float _9633 = _9623 + (-_9626);
                float _9636 = ceil(_9633);
                float _9642 = 0.0 + ((_9636 < 192.0) ? 0.0 : 1.0);
                float _9649 = _9642 + ((_9636 < 512.0) ? 0.0 : 1.0);
                float _9656 = _9649 + ((_9636 < 832.0) ? 0.0 : 1.0);
                float _9659 = _9656 / 3.0;
                _330 = floatBitsToInt(_9659);
            }
            else
            {
                int _9665 = (123 - _9599) << 23;
                float _9672 = spvNClamp(_9297, 0.0, 1.0) * uintBitsToFloat(uint((_9599 + 131) << 23));
                float _9675 = floor(_9672);
                float _331;
                if (uint(_9599) > 10u)
                {
                    float _9683 = _9675 * 0.0625;
                    float _9686 = floor(_9683);
                    float _9693 = _9683 + (-_9686);
                    float _9698 = _9675 * uintBitsToFloat(uint(_9665));
                    float _9705 = _9693 + (-_9698);
                    float _9708 = _9705 + (-0.5);
                    float _9715 = _9686 + ceil(_9708);
                    _331 = _9715;
                }
                else
                {
                    float _9718 = _9675 * 0.0625;
                    float _9721 = _9718 + (-0.5);
                    float _9726 = _9675 * uintBitsToFloat(uint(_9665));
                    float _9733 = _9721 + (-_9726);
                    _331 = ceil(_9733);
                }
                float _9746 = _331 / float(uint((1 << _9599) - 1));
                _330 = floatBitsToInt(_9746);
            }
        }
        _320 = _324;
        _321 = _326;
        _322 = _328;
        _323 = _330;
    }
    _91.x = uintBitsToFloat(uint(_320));
    _91.y = uintBitsToFloat(uint(_321));
    _91.z = uintBitsToFloat(uint(_322));
    _91.w = uintBitsToFloat(uint(_323));
}

