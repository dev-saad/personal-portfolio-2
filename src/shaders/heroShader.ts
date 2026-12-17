export const heroVertexShader = /* glsl */ `
  uniform float uTime;
  uniform vec2 uPointer;
  uniform float uScroll;
  uniform float uVelocity;

  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying float vDisplacement;
  varying vec2 vUv;

  // Compact 3D Simplex Noise (Ashima Arts / Stefan Gustavson)
  vec4 permute(vec4 x) {
    return mod(((x * 34.0) + 1.0) * x, 289.0);
  }
  vec4 taylorInvSqrt(vec4 r) {
    return 1.79284291400159 - 0.85373472095314 * r;
  }

  float snoise(vec3 v) {
    const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
    const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);

    vec3 i  = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);

    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);

    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + C.yyy;
    vec3 x3 = x0 - D.yyy;

    i = mod(i, 289.0);
    vec4 p = permute(permute(permute(
              i.z + vec4(0.0, i1.z, i2.z, 1.0))
            + i.y + vec4(0.0, i1.y, i2.y, 1.0))
            + i.x + vec4(0.0, i1.x, i2.x, 1.0));

    float n_ = 1.0 / 7.0;
    vec3 ns = n_ * D.wyz - D.xzx;

    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_);

    vec4 x = x_ * ns.x + ns.yyyy;
    vec4 y = y_ * ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);

    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);

    vec4 s0 = floor(b0) * 2.0 + 1.0;
    vec4 s1 = floor(b1) * 2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));

    vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;

    vec3 p0 = vec3(a0.xy, h.x);
    vec3 p1 = vec3(a0.zw, h.y);
    vec3 p2 = vec3(a1.xy, h.z);
    vec3 p3 = vec3(a1.zw, h.w);

    vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
    p0 *= norm.x;
    p1 *= norm.y;
    p2 *= norm.z;
    p3 *= norm.w;

    vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
    m = m * m;
    return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
  }

  void main() {
    vUv = uv;
    vec3 pos = position;

    float freq = 1.35 + uScroll * 0.45;
    float speed = uTime * 0.28;
    float pointerInfluence = dot(pos.xy, uPointer) * 0.25;

    float n1 = snoise(pos * freq + vec3(speed, speed * 0.7, -speed * 0.4));
    float n2 = snoise(pos * (freq * 2.1) - vec3(speed * 1.1, 0.0, pointerInfluence));
    float disp = (n1 * 0.14 + n2 * 0.045) * (1.0 + clamp(abs(uVelocity) * 0.03, 0.0, 0.35));

    pos += normal * disp;
    vDisplacement = disp;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    vViewPos = -mvPosition.xyz;
    vNormal = normalize(normalMatrix * normal);

    gl_Position = projectionMatrix * mvPosition;
  }
`;

export const heroFragmentShader = /* glsl */ `
  uniform vec3 uColorBase;
  uniform vec3 uColorRidge;
  uniform vec3 uColorRim;
  uniform float uThemeMix;
  uniform float uTime;

  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying float vDisplacement;
  varying vec2 vUv;

  void main() {
    vec3 normal = normalize(vNormal);
    vec3 viewDir = normalize(vViewPos);

    // Key & fill directional studio lighting
    vec3 keyLight = normalize(vec3(0.6, 0.85, 0.7));
    vec3 fillLight = normalize(vec3(-0.75, -0.35, 0.55));

    float diffKey = max(dot(normal, keyLight), 0.0);
    float diffFill = max(dot(normal, fillLight), 0.0) * 0.38;

    // Specular highlight for tactile ceramic/anodized sheen
    vec3 halfVec = normalize(keyLight + viewDir);
    float spec = pow(max(dot(normal, halfVec), 0.0), 36.0) * mix(0.28, 0.52, uThemeMix);

    // Fresnel edge highlight
    float fresnel = pow(1.0 - clamp(dot(normal, viewDir), 0.0, 1.0), 2.8);

    // Subtle topographic contour lines along surface UV & elevation
    float contourWave = abs(fract((vDisplacement * 14.0 + vUv.x * 6.0) - 0.5) - 0.5);
    float contour = smoothstep(0.06, 0.0, contourWave) * 0.16;

    float ridgeFactor = smoothstep(-0.08, 0.12, vDisplacement);
    vec3 surfaceColor = mix(uColorBase, uColorRidge, ridgeFactor * 0.65 + diffKey * 0.35);

    vec3 shaded = surfaceColor * (0.58 + diffKey * 0.45 + diffFill)
                + uColorRim * (fresnel * 0.75 + spec + contour);

    gl_FragColor = vec4(shaded, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;
