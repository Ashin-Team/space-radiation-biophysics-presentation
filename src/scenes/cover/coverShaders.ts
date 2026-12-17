import * as THREE from 'three';

export interface CoverThemePalette {
  clearHex: number;
  fogHex: number;
  lightModeFloat: number;
  ink: string;
  ink2: string;
  sand: string;
  sage: string;
  ionH: string;
  ember: string;
  foci53bp1: string;
  fociXrcc1: string;
  earthCore: string;
  earthRim: string;
  gamma: string;
}

export const DARK_COVER_PALETTE: CoverThemePalette = {
  clearHex: 0x0b0d0e,
  fogHex: 0x0b0d0e,
  lightModeFloat: 0.0,
  ink: '#F2F0E9',
  ink2: '#C5C8C1',
  sand: '#D1B483',
  sage: '#9DAE9A',
  ionH: '#8CB8D6',
  ember: '#D79D8B',
  foci53bp1: '#D29CE8',
  fociXrcc1: '#86D99F',
  earthCore: '#0C1216',
  earthRim: '#7FA895',
  gamma: '#E2DFD7',
};

export const LIGHT_COVER_PALETTE: CoverThemePalette = {
  clearHex: 0xf1efe7,
  fogHex: 0xf1efe7,
  lightModeFloat: 1.0,
  ink: '#282C27',
  ink2: '#4E544C',
  sand: '#8D652B',
  sage: '#4B6650',
  ionH: '#245B82',
  ember: '#A64D3A',
  foci53bp1: '#7E3CA0',
  fociXrcc1: '#217346',
  earthCore: '#D9DCD5',
  earthRim: '#4B6650',
  gamma: '#5A6058',
};

// ==================== STARFIELD ====================

const STARFIELD_VERT = /* glsl */ `
attribute float aSize;
attribute float aSeed;
attribute vec3 aColor;

uniform float uTime;
uniform float uPixelRatio;

varying vec3 vColor;
varying float vAlpha;

void main() {
  vColor = aColor;
  float twinkle = 0.72 + 0.28 * sin(uTime * (0.9 + fract(aSeed * 1.7) * 1.4) + aSeed * 6.28318);
  vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
  float dist = max(-mvPos.z, 1.0);
  float depthFade = smoothstep(130.0, 22.0, dist);
  vAlpha = twinkle * (0.38 + 0.55 * depthFade);
  gl_PointSize = clamp((aSize * 88.0 * uPixelRatio) / dist, 1.1, 7.5);
  gl_Position = projectionMatrix * mvPos;
}
`;

const STARFIELD_FRAG = /* glsl */ `
uniform float uOpacity;
uniform float uLightMode;

varying vec3 vColor;
varying float vAlpha;

void main() {
  vec2 uv = gl_PointCoord - vec2(0.5);
  float r = length(uv);
  if (r > 0.5) discard;

  float core = smoothstep(0.50, 0.05, r);
  float halo = exp(-r * r * 16.0);
  vec3 darkCol = vColor;
  vec3 lightCol = vec3(0.32, 0.34, 0.30);
  vec3 finalCol = mix(darkCol, lightCol, uLightMode);
  float shape = mix(core * 0.55 + halo * 0.65, smoothstep(0.50, 0.16, r) * 0.42, uLightMode);
  float alpha = shape * vAlpha * uOpacity;
  if (alpha < 0.006) discard;
  gl_FragColor = vec4(finalCol, alpha);
}
`;

export function buildStarfieldMaterial(dpr: number, palette: CoverThemePalette): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    vertexShader: STARFIELD_VERT,
    fragmentShader: STARFIELD_FRAG,
    uniforms: {
      uTime: { value: 0.0 },
      uPixelRatio: { value: dpr },
      uOpacity: { value: 0.88 },
      uLightMode: { value: palette.lightModeFloat },
    },
    transparent: true,
    depthWrite: false,
    blending: palette.lightModeFloat > 0.5 ? THREE.NormalBlending : THREE.AdditiveBlending,
  });
}

// ==================== EARTH ATMOSPHERE ====================

const EARTH_ATMOSPHERE_VERT = /* glsl */ `
varying vec3 vNormal;
varying vec3 vViewDir;
varying vec3 vLocalPos;

void main() {
  vLocalPos = position;
  vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
  vNormal = normalize(normalMatrix * normal);
  vViewDir = normalize(-mvPos.xyz);
  gl_Position = projectionMatrix * mvPos;
}
`;

const EARTH_ATMOSPHERE_FRAG = /* glsl */ `
uniform float uTime;
uniform float uOpacity;
uniform float uLightMode;
uniform vec3 uCoreColor;
uniform vec3 uRimColor;
uniform vec3 uSunWarmColor;

varying vec3 vNormal;
varying vec3 vViewDir;
varying vec3 vLocalPos;

float fbmClouds(vec3 p, float t) {
  float n = 0.0;
  n += 0.50 * sin(p.x * 0.95 + t * 0.09) * cos(p.y * 1.15) * sin(p.z * 0.90 - t * 0.07);
  n += 0.30 * sin(p.x * 2.10 - p.z * 1.80 + t * 0.14) * cos(p.y * 2.40 + t * 0.05);
  n += 0.20 * cos(p.x * 4.20 + p.y * 3.80 - p.z * 3.60 - t * 0.18);
  return n * 0.5 + 0.5;
}

void main() {
  vec3 N = normalize(vNormal);
  vec3 V = normalize(vViewDir);
  vec3 sunDir = normalize(vec3(-0.78, 0.52, 0.42));

  float ndotv = max(dot(N, V), 0.0);
  float fresnel = pow(1.0 - ndotv, 2.85);
  float terminator = smoothstep(-0.22, 0.82, dot(N, sunDir));

  float clouds = smoothstep(0.46, 0.84, fbmClouds(vLocalPos * 0.42, uTime));
  float landHint = smoothstep(0.54, 0.78, fbmClouds(vLocalPos * 0.28 + vec3(2.1), 0.0));

  vec3 nightCol = uCoreColor;
  vec3 dayCol = mix(uCoreColor * 1.35 + vec3(0.03, 0.06, 0.07), uRimColor * 0.42, landHint * 0.55);
  vec3 surface = mix(nightCol, dayCol, terminator);

  vec3 atmo = uRimColor * (fresnel * (0.55 + 0.75 * terminator) + clouds * terminator * 0.22);
  vec3 cusp = uSunWarmColor * pow(fresnel, 4.2) * terminator * 0.55;

  float poleBand = smoothstep(0.76, 0.92, abs(normalize(vLocalPos).y)) * (1.0 - smoothstep(0.92, 0.99, abs(normalize(vLocalPos).y)));
  float auroraWave = 0.5 + 0.5 * sin(atan(vLocalPos.z, vLocalPos.x) * 6.0 + uTime * 1.6);
  vec3 aurora = uRimColor * poleBand * auroraWave * 0.35;

  vec3 darkResult = surface + atmo + cusp + aurora;
  vec3 lightDay = vec3(0.92, 0.91, 0.87);
  vec3 lightNight = vec3(0.72, 0.76, 0.72);
  vec3 lightSurface = mix(lightNight, lightDay, terminator);
  vec3 lightRim = mix(uRimColor, uSunWarmColor, terminator * 0.45);
  vec3 lightResult = mix(lightSurface, lightRim, fresnel * 0.46) - vec3(clouds * terminator * 0.03);

  vec3 finalCol = mix(darkResult, lightResult, uLightMode);
  gl_FragColor = vec4(finalCol, uOpacity * 0.96);
}
`;

export function buildEarthAtmosphereMaterial(palette: CoverThemePalette): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    vertexShader: EARTH_ATMOSPHERE_VERT,
    fragmentShader: EARTH_ATMOSPHERE_FRAG,
    uniforms: {
      uTime: { value: 0.0 },
      uOpacity: { value: 1.0 },
      uLightMode: { value: palette.lightModeFloat },
      uCoreColor: { value: new THREE.Color(palette.earthCore) },
      uRimColor: { value: new THREE.Color(palette.earthRim) },
      uSunWarmColor: { value: new THREE.Color(palette.sand) },
    },
    transparent: true,
    depthWrite: true,
  });
}

// ==================== MAGNETOSPHERE DIPOLE LINES ====================

const MAGNETOSPHERE_VERT = /* glsl */ `
attribute float aU;
attribute float aShell;

varying float vU;
varying float vShell;

void main() {
  vU = aU;
  vShell = aShell;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const MAGNETOSPHERE_FRAG = /* glsl */ `
uniform float uTime;
uniform float uOpacity;
uniform vec3 uColor;
uniform vec3 uPulseColor;

varying float vU;
varying float vShell;

void main() {
  float poleFade = sin(vU * 3.14159265);
  float flow = pow(0.5 + 0.5 * sin(vU * 14.0 - uTime * 1.8 + vShell * 4.5), 4.0);
  vec3 col = mix(uColor, uPulseColor, flow * 0.45);
  float alpha = (0.28 + 0.72 * flow) * poleFade * uOpacity;
  if (alpha < 0.008) discard;
  gl_FragColor = vec4(col, alpha);
}
`;

export function buildMagnetosphereMaterial(palette: CoverThemePalette): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    vertexShader: MAGNETOSPHERE_VERT,
    fragmentShader: MAGNETOSPHERE_FRAG,
    uniforms: {
      uTime: { value: 0.0 },
      uOpacity: { value: 0.34 },
      uColor: { value: new THREE.Color(palette.sage) },
      uPulseColor: { value: new THREE.Color(palette.sand) },
    },
    transparent: true,
    depthWrite: false,
    blending: palette.lightModeFloat > 0.5 ? THREE.NormalBlending : THREE.AdditiveBlending,
  });
}

// ==================== EM WAVE (GAMMA / X-RAY) ====================

const EM_WAVE_VERT = /* glsl */ `
attribute float aU;
attribute vec3 aPerpDir;

uniform float uTime;
uniform float uHead;
uniform float uAmp;
uniform float uFreq;

varying float vEnv;

void main() {
  float d = aU - uHead;
  float env = exp(-(d * d) / 0.016);
  float osc = sin(aU * uFreq - uTime * 15.0) * env * uAmp;
  vec3 displaced = position + aPerpDir * osc;
  vEnv = env;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(displaced, 1.0);
}
`;

const EM_WAVE_FRAG = /* glsl */ `
uniform vec3 uColor;
uniform float uOpacity;

varying float vEnv;

void main() {
  float a = vEnv * uOpacity;
  if (a < 0.01) discard;
  gl_FragColor = vec4(uColor, a);
}
`;

export function buildEmWaveMaterial(
  color: string,
  amp: number,
  freq: number,
  lightMode: boolean
): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    vertexShader: EM_WAVE_VERT,
    fragmentShader: EM_WAVE_FRAG,
    uniforms: {
      uTime: { value: 0.0 },
      uHead: { value: 0.0 },
      uAmp: { value: amp },
      uFreq: { value: freq },
      uColor: { value: new THREE.Color(color) },
      uOpacity: { value: 0.58 },
    },
    transparent: true,
    depthWrite: false,
    blending: lightMode ? THREE.NormalBlending : THREE.AdditiveBlending,
  });
}

// ==================== SEP PROTON STREAMS ====================

const SEP_STREAM_VERT = /* glsl */ `
attribute float aU;
attribute float aStreamSeed;

varying float vU;
varying float vSeed;

void main() {
  vU = aU;
  vSeed = aStreamSeed;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const SEP_STREAM_FRAG = /* glsl */ `
uniform float uTime;
uniform float uOpacity;
uniform vec3 uColor;
uniform vec3 uBrightColor;

varying float vU;
varying float vSeed;

void main() {
  float head = fract(uTime * (0.20 + fract(vSeed * 0.73) * 0.09) + vSeed);
  float d = vU - head;
  if (d > 0.0) d -= 1.0;
  float trail = exp(d * 6.5) * smoothstep(-0.45, -0.01, d);
  float baseTrack = 0.14 * sin(vU * 3.14159265);
  vec3 col = mix(uColor, uBrightColor, trail * 0.7);
  float alpha = (baseTrack + trail * 0.85) * uOpacity;
  if (alpha < 0.008) discard;
  gl_FragColor = vec4(col, alpha);
}
`;

export function buildSepStreamMaterial(palette: CoverThemePalette): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    vertexShader: SEP_STREAM_VERT,
    fragmentShader: SEP_STREAM_FRAG,
    uniforms: {
      uTime: { value: 0.0 },
      uOpacity: { value: 0.72 },
      uColor: { value: new THREE.Color(palette.ionH) },
      uBrightColor: { value: new THREE.Color(palette.ink) },
    },
    transparent: true,
    depthWrite: false,
    blending: palette.lightModeFloat > 0.5 ? THREE.NormalBlending : THREE.AdditiveBlending,
  });
}

// ==================== ION BEAM TUBE ====================

const ION_BEAM_VERT = /* glsl */ `
varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const ION_BEAM_FRAG = /* glsl */ `
uniform float uTime;
uniform float uOpacity;
uniform vec3 uCoreColor;
uniform vec3 uEdgeColor;

varying vec2 vUv;

void main() {
  float radial = abs(vUv.y - 0.5) * 2.0;
  float core = smoothstep(1.0, 0.15, radial);
  float pulse = 0.80 + 0.20 * sin(vUv.x * 40.0 - uTime * 20.0);
  float tailFade = smoothstep(0.0, 0.12, vUv.x);
  vec3 col = mix(uEdgeColor, uCoreColor, core * 0.85);
  gl_FragColor = vec4(col, uOpacity * pulse * tailFade * (0.45 + 0.55 * core));
}
`;

export function buildIonBeamMaterial(
  coreColor: string,
  edgeColor: string,
  lightMode: boolean
): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    vertexShader: ION_BEAM_VERT,
    fragmentShader: ION_BEAM_FRAG,
    uniforms: {
      uTime: { value: 0.0 },
      uOpacity: { value: 0.94 },
      uCoreColor: { value: new THREE.Color(coreColor) },
      uEdgeColor: { value: new THREE.Color(edgeColor) },
    },
    transparent: true,
    depthWrite: false,
    blending: lightMode ? THREE.NormalBlending : THREE.AdditiveBlending,
  });
}

// ==================== DELTA-RAY SPURS ====================

const DELTA_SPUR_VERT = /* glsl */ `
attribute float aAttachU;
attribute float aTipFade;

varying float vAttachU;
varying float vTipFade;

void main() {
  vAttachU = aAttachU;
  vTipFade = aTipFade;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const DELTA_SPUR_FRAG = /* glsl */ `
uniform float uRayProgress;
uniform float uOpacity;
uniform vec3 uColor;

varying float vAttachU;
varying float vTipFade;

void main() {
  float reveal = smoothstep(vAttachU, vAttachU + 0.045, uRayProgress);
  float a = reveal * vTipFade * uOpacity;
  if (a < 0.01) discard;
  gl_FragColor = vec4(uColor, a);
}
`;

export function buildDeltaSpurMaterial(color: string, lightMode: boolean): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    vertexShader: DELTA_SPUR_VERT,
    fragmentShader: DELTA_SPUR_FRAG,
    uniforms: {
      uRayProgress: { value: 0.0 },
      uOpacity: { value: 0.82 },
      uColor: { value: new THREE.Color(color) },
    },
    transparent: true,
    depthWrite: false,
    blending: lightMode ? THREE.NormalBlending : THREE.AdditiveBlending,
  });
}

// ==================== ENTRY STREAK TUNNEL ====================

const ENTRY_STREAK_VERT = /* glsl */ `
attribute float aEnd;
attribute float aSeed;
attribute vec3 aColor;

uniform float uTime;

varying vec3 vColor;
varying float vAlpha;

void main() {
  float speed = 16.0 + fract(aSeed * 3.17) * 14.0;
  float zCycle = mod(position.z + uTime * speed + aSeed * 40.0, 46.0) - 24.0;
  float streakLen = 1.6 + fract(aSeed * 5.71) * 2.4;
  vec3 pos = vec3(position.x, position.y, zCycle - aEnd * streakLen);
  vColor = aColor;
  float zEnv = smoothstep(-24.0, -14.0, pos.z) * (1.0 - smoothstep(10.0, 21.0, pos.z));
  vAlpha = (1.0 - aEnd * 0.72) * zEnv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
}
`;

const ENTRY_STREAK_FRAG = /* glsl */ `
uniform float uOpacity;
uniform float uLightMode;

varying vec3 vColor;
varying float vAlpha;

void main() {
  vec3 col = mix(vColor, vColor * 0.48, uLightMode);
  float a = vAlpha * uOpacity;
  if (a < 0.008) discard;
  gl_FragColor = vec4(col, a);
}
`;

export function buildEntryStreakMaterial(palette: CoverThemePalette): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    vertexShader: ENTRY_STREAK_VERT,
    fragmentShader: ENTRY_STREAK_FRAG,
    uniforms: {
      uTime: { value: 0.0 },
      uOpacity: { value: 0.0 },
      uLightMode: { value: palette.lightModeFloat },
    },
    transparent: true,
    depthWrite: false,
    blending: palette.lightModeFloat > 0.5 ? THREE.NormalBlending : THREE.AdditiveBlending,
  });
}

// ==================== HUMAN UPPER-BODY POINT CLOUD ====================

const HUMAN_PARTICLE_VERT = /* glsl */ `
attribute vec3 aVortexPos;
attribute float aRimWeight;
attribute float aChestGlow;
attribute float aBreathMask;
attribute float aSeed;

uniform float uTime;
uniform float uPixelRatio;
uniform float uAssemble;
uniform float uImpact;
uniform float uDiveBokeh;

varying vec3 vColor;
varying float vAlpha;
varying float vBokehSoft;

void main() {
  float delay = fract(aSeed * 0.61803) * 0.18;
  float t = smoothstep(delay, 0.82 + delay, uAssemble);
  float ease = t * t * (3.0 - 2.0 * t);

  float swirl = (1.0 - ease) * 2.6;
  float cs = cos(swirl);
  float sn = sin(swirl);
  vec3 vStart = vec3(
    aVortexPos.x * cs - aVortexPos.z * sn,
    aVortexPos.y,
    aVortexPos.x * sn + aVortexPos.z * cs
  );

  float breath = 1.0 + sin(uTime * 1.15) * 0.018 * aBreathMask * ease;
  vec3 bodyPos = vec3(position.x * breath, position.y, position.z * breath);
  vec3 pos = mix(vStart, bodyPos, ease);

  vec3 chestCenter = vec3(0.42, 0.28, 0.85);
  vec3 fromChest = pos - chestCenter;
  pos += normalize(fromChest + vec3(0.0001)) * uDiveBokeh * 1.45 * (1.0 - aChestGlow);

  vec3 baseCol = mix(vec3(0.62, 0.68, 0.66), vec3(0.92, 0.90, 0.86), aRimWeight);
  float ripple = 0.5 + 0.5 * sin(length(fromChest) * 7.5 - uTime * 8.5);
  float hot = aChestGlow * uImpact;
  vec3 impactCol = mix(vec3(0.82, 0.71, 0.51), vec3(0.96, 0.84, 0.66), ripple);
  vColor = mix(baseCol, impactCol, clamp(hot * 1.15, 0.0, 1.0));

  vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
  float dist = max(-mvPos.z, 0.35);

  float nearFade = smoothstep(0.55, 2.35, -mvPos.z);
  float nearBokeh = 1.0 + (1.0 - smoothstep(1.2, 5.5, dist)) * (1.8 + uDiveBokeh * 2.6);
  vBokehSoft = clamp((nearBokeh - 1.0) * 0.45, 0.0, 1.0);

  vAlpha = (0.34 + 0.58 * aRimWeight + 0.35 * hot) * nearFade * (0.85 + 0.15 * sin(uTime * 1.5 + aSeed));
  gl_PointSize = clamp((88.0 * uPixelRatio * nearBokeh * (0.75 + 0.45 * aRimWeight)) / dist, 1.4, 52.0);
  gl_Position = projectionMatrix * mvPos;
}
`;

const HUMAN_PARTICLE_FRAG = /* glsl */ `
uniform float uOpacity;
uniform float uLightMode;

varying vec3 vColor;
varying float vAlpha;
varying float vBokehSoft;

void main() {
  float r = length(gl_PointCoord - vec2(0.5));
  if (r > 0.5) discard;

  float sharp = smoothstep(0.50, 0.08, r);
  float bokeh = smoothstep(0.50, 0.24, r) * (0.45 + 0.55 * smoothstep(0.18, 0.44, r));
  float disc = mix(sharp, bokeh, vBokehSoft);

  vec3 col = mix(vColor, vColor * 0.42, uLightMode);
  float alpha = disc * vAlpha * uOpacity * mix(1.0, 0.55, vBokehSoft);
  if (alpha < 0.008) discard;

  gl_FragColor = vec4(col, alpha);
}
`;

export function buildHumanParticleMaterial(dpr: number, palette: CoverThemePalette): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    vertexShader: HUMAN_PARTICLE_VERT,
    fragmentShader: HUMAN_PARTICLE_FRAG,
    uniforms: {
      uTime: { value: 0.0 },
      uPixelRatio: { value: dpr },
      uAssemble: { value: 0.0 },
      uImpact: { value: 0.0 },
      uDiveBokeh: { value: 0.0 },
      uOpacity: { value: 0.0 },
      uLightMode: { value: palette.lightModeFloat },
    },
    transparent: true,
    depthWrite: false,
    blending: palette.lightModeFloat > 0.5 ? THREE.NormalBlending : THREE.AdditiveBlending,
  });
}

// ==================== MEMBRANE FRESNEL GLASS ====================

const MEMBRANE_GLASS_VERT = /* glsl */ `
uniform float uTime;

varying vec3 vNormal;
varying vec3 vViewDir;
varying float vPolar;

void main() {
  float organic = sin(position.x * 0.72 + uTime * 0.85)
                * cos(position.y * 0.68 - uTime * 0.65)
                * sin(position.z * 0.75 + uTime * 0.55) * 0.16;
  vec3 pos = position + normal * organic;
  vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
  vNormal = normalize(normalMatrix * normal);
  vViewDir = normalize(-mvPos.xyz);
  vPolar = clamp(1.0 - abs(dot(vNormal, vViewDir)), 0.0, 1.0);
  gl_Position = projectionMatrix * mvPos;
}
`;

const MEMBRANE_GLASS_FRAG = /* glsl */ `
uniform vec3 uColor;
uniform vec3 uHighlightColor;
uniform float uOpacity;
uniform float uRipple;

varying float vPolar;

void main() {
  float rim = pow(vPolar, 2.35);
  float ring = exp(-pow((vPolar - uRipple) / 0.09, 2.0)) * (1.0 - smoothstep(0.85, 1.0, uRipple));
  vec3 col = mix(uColor, uHighlightColor, ring * 0.75);
  float alpha = (rim * 0.48 + ring * 0.42) * uOpacity;
  if (alpha < 0.008) discard;
  gl_FragColor = vec4(col, alpha);
}
`;

export function buildMembraneGlassMaterial(
  color: string,
  highlightColor: string
): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    vertexShader: MEMBRANE_GLASS_VERT,
    fragmentShader: MEMBRANE_GLASS_FRAG,
    uniforms: {
      uTime: { value: 0.0 },
      uColor: { value: new THREE.Color(color) },
      uHighlightColor: { value: new THREE.Color(highlightColor) },
      uOpacity: { value: 0.0 },
      uRipple: { value: 0.0 },
    },
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
}

// ==================== UNIFIED DNA <-> MATH MORPH PARTICLES ====================

const MORPH_PARTICLE_VERT = /* glsl */ `
attribute vec3 aBreakOffset;
attribute vec3 aMathPos;
attribute vec3 aCtrlOffset;
attribute vec3 aDnaColor;
attribute vec3 aMathColor;
attribute float aSize;
attribute float aSeed;
attribute float aRole;

uniform float uTime;
uniform float uPixelRatio;
uniform float uHelixRot;
uniform float uBreakAmt;
uniform float uRepairIn;
uniform float uWaveX;
uniform float uHoverMorph;
uniform float uHoverTrackGlow;

varying vec3 vColor;
varying float vAlpha;
varying float vFlash;

vec3 cheapCurl(vec3 p, float t) {
  float a = sin(p.y * 0.85 + t * 0.70) * cos(p.z * 0.75 - t * 0.50);
  float b = sin(p.z * 0.90 - t * 0.60) * cos(p.x * 0.80 + t * 0.40);
  float c = sin(p.x * 0.85 + t * 0.50) * cos(p.y * 0.95 - t * 0.65);
  return vec3(a - c, b - a, c - b);
}

vec3 cubicBezier(vec3 p0, vec3 p1, vec3 p2, vec3 p3, float t) {
  float u = 1.0 - t;
  return u * u * u * p0
       + 3.0 * u * u * t * p1
       + 3.0 * u * t * t * p2
       + t * t * t * p3;
}

void main() {
  vec3 bio = position + aBreakOffset * uBreakAmt;

  float isRepair = smoothstep(1.5, 1.9, aRole) * (1.0 - smoothstep(2.1, 2.5, aRole));
  if (isRepair > 0.5) {
    float gather = smoothstep(0.0, 1.0, uRepairIn);
    float outerScale = mix(3.4, 1.0, gather);
    float spin = (1.0 - gather) * 3.8 + uTime * 0.55 + aSeed;
    float cs = cos(spin);
    float sn = sin(spin);
    vec3 orb = vec3(bio.x, bio.y * cs - bio.z * sn, bio.y * sn + bio.z * cs);
    bio = orb * outerScale;
  }

  float isDust = smoothstep(2.5, 2.9, aRole);
  if (isDust > 0.5) {
    bio += cheapCurl(bio * 0.25, uTime * 0.35) * 0.35;
  }

  float waveMorph = smoothstep(0.0, 1.0, (uWaveX - position.x) / 3.4);
  float localMorph = clamp(waveMorph * uHoverMorph, 0.0, 1.0);

  float rotAng = uHelixRot * (1.0 - localMorph);
  float cR = cos(rotAng);
  float sR = sin(rotAng);
  vec3 bioRot = vec3(bio.x, bio.y * cR - bio.z * sR, bio.y * sR + bio.z * cR);

  float livingWave = sin(uTime * 1.45 - aMathPos.x * 0.65 + aSeed * 0.15) * 0.055 * localMorph;
  vec3 mathPos = aMathPos + vec3(0.0, livingWave, 0.0);

  float midEnv = sin(localMorph * 3.14159265);
  vec3 curlDisp = cheapCurl(bioRot * 0.32 + vec3(aSeed), uTime * 0.9) * 0.90 * midEnv;
  vec3 midPt = mix(bioRot, mathPos, 0.5) + aCtrlOffset + curlDisp;
  vec3 ctrl1 = mix(bioRot, midPt, 0.65);
  vec3 ctrl2 = mix(midPt, mathPos, 0.35);
  vec3 finalPos = cubicBezier(bioRot, ctrl1, ctrl2, mathPos, localMorph);

  vFlash = pow(midEnv, 1.5);

  vec3 col = mix(aDnaColor, aMathColor, localMorph);
  float trackShimmer = uHoverTrackGlow * (0.5 + 0.5 * sin(finalPos.x * 1.8 - uTime * 4.2));
  col = mix(col, vec3(0.95, 0.85, 0.64), vFlash * 0.55 + trackShimmer * 0.25);
  vColor = col;

  float repairVis = mix(1.0, smoothstep(0.02, 0.45, uRepairIn), isRepair);
  vAlpha = repairVis * (0.78 + 0.22 * sin(uTime * 1.8 + aSeed)) * mix(1.0, 0.48, isDust);

  vec4 mvPos = modelViewMatrix * vec4(finalPos, 1.0);
  float dist = max(-mvPos.z, 1.0);
  float dof = 1.0 + smoothstep(14.5, 24.0, dist) * 0.45;
  float flashBoost = 1.0 + vFlash * 0.42;

  gl_PointSize = clamp((aSize * 108.0 * uPixelRatio * dof * flashBoost) / dist, 1.5, 44.0);
  gl_Position = projectionMatrix * mvPos;
}
`;

const MORPH_PARTICLE_FRAG = /* glsl */ `
uniform float uOpacity;
uniform float uLightMode;

varying vec3 vColor;
varying float vAlpha;
varying float vFlash;

void main() {
  vec2 uv = gl_PointCoord - vec2(0.5);
  float r = length(uv);
  if (r > 0.5) discard;

  float core = smoothstep(0.50, 0.06, r);
  float halo = exp(-r * r * 14.5);

  vec3 darkCol = vColor + vec3(0.22, 0.18, 0.12) * (core * 0.45 + vFlash * 0.35);
  vec3 lightTint = mix(vColor * 0.44, vColor * 0.62, core);
  vec3 finalCol = mix(darkCol, lightTint, uLightMode);

  float shapeAlpha = mix(core * 0.52 + halo * 0.78, smoothstep(0.50, 0.14, r) * 0.92, uLightMode);
  float alpha = shapeAlpha * vAlpha * uOpacity;
  if (alpha < 0.008) discard;

  gl_FragColor = vec4(finalCol, alpha);
}
`;

export function buildMorphParticleMaterial(
  dpr: number,
  palette: CoverThemePalette
): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    vertexShader: MORPH_PARTICLE_VERT,
    fragmentShader: MORPH_PARTICLE_FRAG,
    uniforms: {
      uTime: { value: 0.0 },
      uPixelRatio: { value: dpr },
      uHelixRot: { value: 0.0 },
      uBreakAmt: { value: 0.0 },
      uRepairIn: { value: 0.0 },
      uWaveX: { value: -9.5 },
      uHoverMorph: { value: 1.0 },
      uHoverTrackGlow: { value: 0.0 },
      uOpacity: { value: 0.0 },
      uLightMode: { value: palette.lightModeFloat },
    },
    transparent: true,
    depthWrite: false,
    blending: palette.lightModeFloat > 0.5 ? THREE.NormalBlending : THREE.AdditiveBlending,
  });
}

// ==================== DISSOLVING DNA RIBBON TUBES ====================

const DNA_RIBBON_VERT = /* glsl */ `
uniform float uHelixRot;
uniform float uBreakAmt;

varying float vLocalX;
varying vec2 vUv;

void main() {
  vLocalX = position.x;
  vUv = uv;
  float breakProx = smoothstep(1.35, 0.0, abs(position.x));
  float sgn = position.x >= 0.0 ? 1.0 : -1.0;
  vec3 p = position + vec3(sgn * (0.45 + breakProx * 0.95) * breakProx * uBreakAmt, 0.0, 0.0);

  float cR = cos(uHelixRot);
  float sR = sin(uHelixRot);
  vec3 rotP = vec3(p.x, p.y * cR - p.z * sR, p.y * sR + p.z * cR);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(rotP, 1.0);
}
`;

const DNA_RIBBON_FRAG = /* glsl */ `
uniform float uWaveX;
uniform float uOpacity;
uniform float uBreakAmt;
uniform float uHoverMorph;
uniform vec3 uColor;
uniform vec3 uEmberColor;

varying float vLocalX;
varying vec2 vUv;

void main() {
  if (abs(vLocalX) < 0.52 * uBreakAmt) discard;
  float waveHide = smoothstep(0.0, 1.0, (uWaveX - vLocalX) / 2.6);
  float vis = 1.0 - clamp(waveHide * uHoverMorph, 0.0, 1.0);
  if (vis < 0.01) discard;

  float emberGlow = smoothstep(1.25, 0.45, abs(vLocalX)) * uBreakAmt;
  vec3 col = mix(uColor, uEmberColor, emberGlow * 0.85);
  float edge = 0.65 + 0.35 * sin(vUv.y * 3.14159265);
  gl_FragColor = vec4(col, vis * edge * uOpacity);
}
`;

export function buildDnaRibbonMaterial(palette: CoverThemePalette): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    vertexShader: DNA_RIBBON_VERT,
    fragmentShader: DNA_RIBBON_FRAG,
    uniforms: {
      uHelixRot: { value: 0.0 },
      uBreakAmt: { value: 0.0 },
      uWaveX: { value: -9.5 },
      uHoverMorph: { value: 1.0 },
      uOpacity: { value: 0.3 },
      uColor: { value: new THREE.Color(palette.sage) },
      uEmberColor: { value: new THREE.Color(palette.ember) },
    },
    transparent: true,
    depthWrite: false,
    blending: palette.lightModeFloat > 0.5 ? THREE.NormalBlending : THREE.AdditiveBlending,
  });
}

// ==================== MATH SPLINE N(t) CURVE ====================

const MATH_SPLINE_VERT = /* glsl */ `
varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const MATH_SPLINE_FRAG = /* glsl */ `
uniform float uTime;
uniform float uOpacity;
uniform vec3 uCoreColor;
uniform vec3 uEdgeColor;

varying vec2 vUv;

void main() {
  float shimmer = 0.84 + 0.16 * sin(vUv.x * 18.0 - uTime * 3.2);
  float radial = abs(vUv.y - 0.5) * 2.0;
  float core = smoothstep(1.0, 0.1, radial);
  vec3 col = mix(uEdgeColor, uCoreColor, core * 0.72);
  float alpha = uOpacity * shimmer * (0.58 + 0.42 * core);
  if (alpha < 0.008) discard;
  gl_FragColor = vec4(col, alpha);
}
`;

export function buildMathSplineMaterial(palette: CoverThemePalette): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    vertexShader: MATH_SPLINE_VERT,
    fragmentShader: MATH_SPLINE_FRAG,
    uniforms: {
      uTime: { value: 0.0 },
      uOpacity: { value: 0.0 },
      uCoreColor: { value: new THREE.Color(palette.ink) },
      uEdgeColor: { value: new THREE.Color(palette.sand) },
    },
    transparent: true,
    depthWrite: false,
    blending: palette.lightModeFloat > 0.5 ? THREE.NormalBlending : THREE.AdditiveBlending,
  });
}
