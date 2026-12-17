export const COVER_DURATION_SEC = 18.0;

export interface CoverCaption {
  eyebrow: string;
  title: string;
  sub: string;
}

export const COVER_CAPTIONS: readonly CoverCaption[] = [
  {
    eyebrow: 'پرده ۱ · میدان تابش فضایی',
    title: 'پرتوها و ذرات کیهانی از اعماق فضا به میدان زمین می‌رسند',
    sub: 'امواج گاما، پروتون‌های خورشیدی و یون سنگین آهن در برخورد با سپر مغناطیسی',
  },
  {
    eyebrow: 'پرده ۲ · عبور از بدن انسان',
    title: 'ذره پرانرژی از بافت زنده عبور می‌کند',
    sub: 'ردپای متراکم یون سنگین، انرژی خود را در عمق بافت رها می‌سازد',
  },
  {
    eyebrow: 'پرده ۳ · درون هسته سلول و مارپیچ DNA',
    title: 'برخورد مستقیم به DNA، شکست دورشته‌ای و تجمع پاسخ ترمیم',
    sub: 'پروتئین‌های ترمیم اطراف شکست جمع می‌شوند تا سرنوشت سلول تعیین شود',
  },
  {
    eyebrow: 'پرده ۴ · مدل‌سازی ریاضی',
    title: 'تاریخچه ترمیم سلول به منحنی N(t) و انتگرال بار آسیب B(t) تبدیل می‌شود',
    sub: 'مساحت زیر منحنی، حافظه تجمعی آسیب را در طول زمان ثبت می‌کند',
  },
];

export interface CoverFrameState {
  progress: number;
  actIndex: 0 | 1 | 2 | 3 | 4;
  camPos: [number, number, number];
  camLookAt: [number, number, number];
  camFov: number;
  earthOpacity: number;
  earthShiftZ: number;
  earthScale: number;
  rayProgress: number;
  radiationFieldOpacity: number;
  entryTunnelOpacity: number;
  humanOpacity: number;
  humanAssemble: number;
  humanBeamProgress: number;
  humanImpact: number;
  humanDiveBokeh: number;
  membraneOpacity: number;
  membraneScale: number;
  membraneRipple: number;
  bioMathOpacity: number;
  dsbBreakAmt: number;
  dsbSlashOpacity: number;
  repairIn: number;
  morphWaveX: number;
  mathCurveDraw: number;
  axesOpacity: number;
  coverSlide: number;
  parallaxWeight: number;
  showCoverOverlay: boolean;
  showMathWhisper: boolean;
  activeCaptionIndex: number | null;
}

export function clamp01(v: number): number {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

export function easeOutQuart(t: number): number {
  const u = 1 - clamp01(t);
  return 1 - u * u * u * u;
}

interface CamWaypoint {
  p: number;
  pos: [number, number, number];
  look: [number, number, number];
  fov: number;
}

const CAM_WAYPOINTS: readonly CamWaypoint[] = [
  { p: 0.0, pos: [0.0, 1.6, 23.5], look: [0.2, -0.6, 0.0], fov: 40.0 },
  { p: 0.12, pos: [-1.2, 1.1, 19.2], look: [-0.4, -0.2, 1.2], fov: 41.5 },
  { p: 0.21, pos: [-0.8, 0.55, 13.4], look: [0.0, 0.1, 3.2], fov: 47.5 },
  { p: 0.26, pos: [0.0, 0.2, 9.2], look: [0.0, 0.15, 0.0], fov: 54.0 },
  { p: 0.32, pos: [0.6, 0.45, 13.8], look: [0.15, 0.2, 0.0], fov: 42.0 },
  { p: 0.41, pos: [0.45, 0.32, 10.6], look: [0.42, 0.28, 0.85], fov: 41.0 },
  { p: 0.49, pos: [0.42, 0.28, 3.2], look: [0.42, 0.28, 0.0], fov: 50.0 },
  { p: 0.54, pos: [0.1, 0.1, 14.8], look: [0.0, 0.0, 0.0], fov: 44.0 },
  { p: 0.62, pos: [-0.8, 0.35, 11.4], look: [0.0, 0.0, 0.0], fov: 40.5 },
  { p: 0.71, pos: [1.15, 0.2, 11.8], look: [0.0, 0.0, 0.0], fov: 40.0 },
  { p: 0.79, pos: [0.4, 0.1, 12.6], look: [0.0, 0.0, 0.0], fov: 40.0 },
  { p: 0.87, pos: [-0.35, 0.15, 13.0], look: [0.0, 0.0, 0.0], fov: 40.0 },
  { p: 0.98, pos: [0.0, 0.0, 13.6], look: [0.0, 0.0, 0.0], fov: 40.0 },
  { p: 1.0, pos: [0.0, 0.0, 13.6], look: [0.0, 0.0, 0.0], fov: 40.0 },
];

function sampleCamera(p: number): {
  pos: [number, number, number];
  look: [number, number, number];
  fov: number;
} {
  const clamped = clamp01(p);
  let i = 0;
  while (i < CAM_WAYPOINTS.length - 2 && clamped > CAM_WAYPOINTS[i + 1].p) {
    i++;
  }
  const a = CAM_WAYPOINTS[i];
  const b = CAM_WAYPOINTS[i + 1];
  const span = Math.max(b.p - a.p, 1e-5);
  const t = smoothstep(0, 1, (clamped - a.p) / span);
  return {
    pos: [lerp(a.pos[0], b.pos[0], t), lerp(a.pos[1], b.pos[1], t), lerp(a.pos[2], b.pos[2], t)],
    look: [lerp(a.look[0], b.look[0], t), lerp(a.look[1], b.look[1], t), lerp(a.look[2], b.look[2], t)],
    fov: lerp(a.fov, b.fov, t),
  };
}

export function evaluateCoverTimeline(rawProgress: number): CoverFrameState {
  const p = clamp01(rawProgress);
  const cam = sampleCamera(p);

  const earthOpacity = 1.0 - smoothstep(0.22, 0.3, p);
  const earthShiftZ = smoothstep(0.19, 0.3, p) * 14.5;
  const earthScale = 1.0 + smoothstep(0.19, 0.3, p) * 0.25;
  const rayProgress = clamp01(p / 0.23);
  const radiationFieldOpacity =
    smoothstep(0.01, 0.06, p) * (1.0 - smoothstep(0.21, 0.28, p));
  const entryTunnelOpacity =
    smoothstep(0.18, 0.24, p) * (1.0 - smoothstep(0.27, 0.33, p));

  const humanAssemble = smoothstep(0.22, 0.33, p);
  const humanOpacity =
    smoothstep(0.22, 0.28, p) * (1.0 - smoothstep(0.49, 0.55, p));
  const humanBeamProgress = smoothstep(0.29, 0.38, p);
  const humanImpact = smoothstep(0.34, 0.43, p);
  const humanDiveBokeh = smoothstep(0.44, 0.53, p);

  const membraneOpacity =
    smoothstep(0.47, 0.52, p) * (1.0 - smoothstep(0.67, 0.75, p));
  const membraneScale = lerp(0.55, 1.35, smoothstep(0.47, 0.57, p));
  const membraneRipple = smoothstep(0.49, 0.58, p);

  const bioMathOpacity = smoothstep(0.49, 0.55, p);
  const dsbSlashOpacity =
    smoothstep(0.58, 0.61, p) * (1.0 - smoothstep(0.64, 0.69, p));
  const dsbBreakAmt =
    smoothstep(0.59, 0.65, p) * (1.0 - smoothstep(0.73, 0.8, p));
  const repairIn = smoothstep(0.6, 0.69, p);
  const morphWaveX = lerp(-9.5, 9.5, smoothstep(0.72, 0.86, p));
  const mathCurveDraw = smoothstep(0.77, 0.89, p);
  const axesOpacity = smoothstep(0.8, 0.9, p) * 0.36;

  const coverSlide = easeOutQuart((p - 0.88) / 0.11);
  const parallaxWeight = clamp01(1.0 - entryTunnelOpacity * 0.7 - humanDiveBokeh * 0.7);

  let actIndex: 0 | 1 | 2 | 3 | 4 = 0;
  if (p >= 0.9) actIndex = 4;
  else if (p >= 0.74) actIndex = 3;
  else if (p >= 0.52) actIndex = 2;
  else if (p >= 0.26) actIndex = 1;

  let activeCaptionIndex: number | null = null;
  if (p >= 0.02 && p < 0.22) activeCaptionIndex = 0;
  else if (p >= 0.3 && p < 0.47) activeCaptionIndex = 1;
  else if (p >= 0.56 && p < 0.72) activeCaptionIndex = 2;
  else if (p >= 0.76 && p < 0.88) activeCaptionIndex = 3;

  return {
    progress: p,
    actIndex,
    camPos: cam.pos,
    camLookAt: cam.look,
    camFov: cam.fov,
    earthOpacity,
    earthShiftZ,
    earthScale,
    rayProgress,
    radiationFieldOpacity,
    entryTunnelOpacity,
    humanOpacity,
    humanAssemble,
    humanBeamProgress,
    humanImpact,
    humanDiveBokeh,
    membraneOpacity,
    membraneScale,
    membraneRipple,
    bioMathOpacity,
    dsbBreakAmt,
    dsbSlashOpacity,
    repairIn,
    morphWaveX,
    mathCurveDraw,
    axesOpacity,
    coverSlide,
    parallaxWeight,
    showCoverOverlay: p >= 0.9,
    showMathWhisper: p >= 0.78 && p < 0.89,
    activeCaptionIndex,
  };
}
