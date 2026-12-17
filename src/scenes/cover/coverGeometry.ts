import * as THREE from 'three';
import { getTimeCourse } from '../../data/researchSelectors';
import {
  type CoverThemePalette,
  buildDeltaSpurMaterial,
  buildDnaRibbonMaterial,
  buildEmWaveMaterial,
  buildEntryStreakMaterial,
  buildIonBeamMaterial,
  buildMagnetosphereMaterial,
  buildMathSplineMaterial,
  buildMorphParticleMaterial,
  buildSepStreamMaterial,
} from './coverShaders';

export function createSeededRng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export interface SampledRepairPoint {
  totalNorm: number; // N(t) / N0 in [0, 1]
  slowNorm: number; // N_s(t) / N0 in [0, 0.70]
}

export function createLockedFeRepairSampler(): (tHours: number) => SampledRepairPoint {
  const rows = getTimeCourse('IMR-90', 'Fe')
    .filter((r) => r.time_h <= 48)
    .sort((a, b) => a.time_h - b.time_h);

  const n0 = rows[0]?.n0_dsb_per_cell || 96.17;

  return (tHours: number): SampledRepairPoint => {
    if (rows.length === 0) return { totalNorm: 0.5, slowNorm: 0.35 };
    if (tHours <= rows[0].time_h) {
      return {
        totalNorm: rows[0].n_remaining_dsb_per_cell / n0,
        slowNorm: rows[0].n_slow_dsb_per_cell / n0,
      };
    }
    const last = rows[rows.length - 1];
    if (tHours >= last.time_h) {
      return {
        totalNorm: last.n_remaining_dsb_per_cell / n0,
        slowNorm: last.n_slow_dsb_per_cell / n0,
      };
    }
    for (let i = 0; i < rows.length - 1; i++) {
      const a = rows[i];
      const b = rows[i + 1];
      if (tHours >= a.time_h && tHours <= b.time_h) {
        const span = Math.max(b.time_h - a.time_h, 1e-6);
        const w = (tHours - a.time_h) / span;
        return {
          totalNorm:
            (a.n_remaining_dsb_per_cell + (b.n_remaining_dsb_per_cell - a.n_remaining_dsb_per_cell) * w) / n0,
          slowNorm:
            (a.n_slow_dsb_per_cell + (b.n_slow_dsb_per_cell - a.n_slow_dsb_per_cell) * w) / n0,
        };
      }
    }
    return { totalNorm: 0.025, slowNorm: 0.024 };
  };
}

export function createSoftGlowTexture(): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    grad.addColorStop(0.0, 'rgba(255, 255, 255, 1.0)');
    grad.addColorStop(0.18, 'rgba(255, 252, 240, 0.85)');
    grad.addColorStop(0.45, 'rgba(220, 200, 165, 0.28)');
    grad.addColorStop(1.0, 'rgba(0, 0, 0, 0.0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

// ==================== 1. STARFIELD (2,200 PTS) ====================

export function buildStarfieldGeometry(count: number): THREE.BufferGeometry {
  const rng = createSeededRng(104729);
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  const seeds = new Float32Array(count);

  const palette = [
    new THREE.Color('#F2F0E9'),
    new THREE.Color('#D1B483'),
    new THREE.Color('#C5C8C1'),
    new THREE.Color('#B7D0DF'),
  ];

  for (let i = 0; i < count; i++) {
    const shell = i % 3;
    const rMin = shell === 0 ? 26 : shell === 1 ? 52 : 84;
    const rMax = shell === 0 ? 52 : shell === 1 ? 84 : 125;
    const r = rMin + rng() * (rMax - rMin);
    const u = rng() * 2 - 1;
    const theta = rng() * Math.PI * 2;
    const s = Math.sqrt(Math.max(0, 1 - u * u));

    positions[i * 3] = r * s * Math.cos(theta);
    positions[i * 3 + 1] = r * u;
    positions[i * 3 + 2] = r * s * Math.sin(theta);

    const c = palette[Math.floor(rng() * palette.length)];
    colors[i * 3] = c.r;
    colors[i * 3 + 1] = c.g;
    colors[i * 3 + 2] = c.b;

    sizes[i] = shell === 0 ? 0.9 + rng() * 1.35 : shell === 1 ? 0.75 + rng() * 1.05 : 0.55 + rng() * 0.85;
    seeds[i] = rng() * 100.0;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('aColor', new THREE.BufferAttribute(colors, 3));
  geo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
  geo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1));
  return geo;
}

// ==================== 2. DIPOLE MAGNETOSPHERE (16 SHELLS) ====================

export function buildMagnetosphereLines(palette: CoverThemePalette): {
  lines: THREE.LineSegments;
  geometry: THREE.BufferGeometry;
  material: THREE.ShaderMaterial;
} {
  const shells = [
    { L: 9.4, count: 8, offsetAz: 0 },
    { L: 12.2, count: 8, offsetAz: Math.PI / 8 },
  ];
  const segsPerLine = 56;
  const totalLines = shells.reduce((acc, s) => acc + s.count, 0);
  const totalSegs = totalLines * segsPerLine;

  const positions = new Float32Array(totalSegs * 2 * 3);
  const aU = new Float32Array(totalSegs * 2);
  const aShell = new Float32Array(totalSegs * 2);

  let ptr = 0;
  let lineIdx = 0;
  const tilt = 0.22;
  const cosT = Math.cos(tilt);
  const sinT = Math.sin(tilt);

  for (const sh of shells) {
    for (let k = 0; k < sh.count; k++) {
      const az = sh.offsetAz + (k / sh.count) * Math.PI * 2;
      const cosA = Math.cos(az);
      const sinA = Math.sin(az);
      const thetaMin = 0.38;
      const thetaMax = Math.PI - 0.38;

      for (let s = 0; s < segsPerLine; s++) {
        const u0 = s / segsPerLine;
        const u1 = (s + 1) / segsPerLine;
        const th0 = thetaMin + u0 * (thetaMax - thetaMin);
        const th1 = thetaMin + u1 * (thetaMax - thetaMin);

        for (let end = 0; end < 2; end++) {
          const th = end === 0 ? th0 : th1;
          const u = end === 0 ? u0 : u1;
          const sinTh = Math.sin(th);
          const r = sh.L * sinTh * sinTh;
          const lx = r * sinTh * cosA;
          const ly = r * Math.cos(th);
          const lz = r * sinTh * sinA;

          const rx = lx * cosT - ly * sinT;
          const ry = lx * sinT + ly * cosT;

          positions[ptr * 3] = rx;
          positions[ptr * 3 + 1] = ry;
          positions[ptr * 3 + 2] = lz;
          aU[ptr] = u;
          aShell[ptr] = lineIdx / totalLines;
          ptr++;
        }
      }
      lineIdx++;
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('aU', new THREE.BufferAttribute(aU, 1));
  geometry.setAttribute('aShell', new THREE.BufferAttribute(aShell, 1));

  const material = buildMagnetosphereMaterial(palette);
  const lines = new THREE.LineSegments(geometry, material);
  return { lines, geometry, material };
}

// ==================== 3. MULTI-SPECIES RADIATION FIELD ====================

export interface SepHeadDescriptor {
  curve: THREE.CatmullRomCurve3;
  sprite: THREE.Sprite;
  speed: number;
  phase: number;
}

export interface RadiationFieldBundle {
  group: THREE.Group;
  heroFeCurve: THREE.CatmullRomCurve3;
  heroFeTubeGeo: THREE.TubeGeometry;
  heroFeTubeMat: THREE.ShaderMaterial;
  heroHeadSprite: THREE.Sprite;
  deltaSpurMat: THREE.ShaderMaterial;
  gammaWaveMats: THREE.ShaderMaterial[];
  sepStreamMat: THREE.ShaderMaterial;
  sepHeads: SepHeadDescriptor[];
  siMat: THREE.LineBasicMaterial;
  disposables: Array<{ dispose: () => void }>;
}

export function buildRadiationField(
  palette: CoverThemePalette,
  glowTex: THREE.CanvasTexture
): RadiationFieldBundle {
  const rng = createSeededRng(8191);
  const lightMode = palette.lightModeFloat > 0.5;
  const group = new THREE.Group();
  const disposables: Array<{ dispose: () => void }> = [];

  // 3.1 Gamma / X-Ray Electromagnetic Wavepackets (5 straight unbent lines)
  const gammaWaveMats: THREE.ShaderMaterial[] = [];
  const gammaSpecs = [
    { start: new THREE.Vector3(-19, 8.6, -4.5), end: new THREE.Vector3(16, -5.2, 1.5), amp: 0.24, freq: 58.0 },
    { start: new THREE.Vector3(-18, 4.2, -7.2), end: new THREE.Vector3(17, 1.8, -1.2), amp: 0.20, freq: 66.0 },
    { start: new THREE.Vector3(-17, -1.8, -3.0), end: new THREE.Vector3(16, 6.4, 2.2), amp: 0.22, freq: 54.0 },
    { start: new THREE.Vector3(-16, 11.2, -1.5), end: new THREE.Vector3(14, -7.8, 3.6), amp: 0.19, freq: 62.0 },
    { start: new THREE.Vector3(-18, -5.8, -5.4), end: new THREE.Vector3(15, 2.5, 4.0), amp: 0.21, freq: 60.0 },
  ];

  const emSegs = 128;
  for (const spec of gammaSpecs) {
    const dir = new THREE.Vector3().subVectors(spec.end, spec.start).normalize();
    const perp = new THREE.Vector3(-dir.y, dir.x, 0.25).normalize();
    const pos = new Float32Array((emSegs + 1) * 3);
    const aU = new Float32Array(emSegs + 1);
    const aPerp = new Float32Array((emSegs + 1) * 3);

    for (let i = 0; i <= emSegs; i++) {
      const u = i / emSegs;
      pos[i * 3] = spec.start.x + (spec.end.x - spec.start.x) * u;
      pos[i * 3 + 1] = spec.start.y + (spec.end.y - spec.start.y) * u;
      pos[i * 3 + 2] = spec.start.z + (spec.end.z - spec.start.z) * u;
      aU[i] = u;
      aPerp[i * 3] = perp.x;
      aPerp[i * 3 + 1] = perp.y;
      aPerp[i * 3 + 2] = perp.z;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('aU', new THREE.BufferAttribute(aU, 1));
    geo.setAttribute('aPerpDir', new THREE.BufferAttribute(aPerp, 3));

    const mat = buildEmWaveMaterial(palette.gamma, spec.amp, spec.freq, lightMode);
    gammaWaveMats.push(mat);
    group.add(new THREE.Line(geo, mat));
    disposables.push(geo, mat);
  }

  // 3.2 Solar Energetic Protons (10 curved Lorentz trajectories: 7 deflecting, 3 auroral cusp)
  const sepCurves: THREE.CatmullRomCurve3[] = [
    // 7 magnetosphere-deflected trajectories
    new THREE.CatmullRomCurve3([
      new THREE.Vector3(-18.5, 9.2, -3.0),
      new THREE.Vector3(-9.2, 7.8, 0.4),
      new THREE.Vector3(-0.8, 9.8, 2.2),
      new THREE.Vector3(9.5, 11.4, -0.5),
      new THREE.Vector3(17.5, 9.6, -4.0),
    ]),
    new THREE.CatmullRomCurve3([
      new THREE.Vector3(-19.0, 6.0, -1.2),
      new THREE.Vector3(-10.5, 5.2, 2.5),
      new THREE.Vector3(-2.5, 8.2, 5.0),
      new THREE.Vector3(7.2, 10.6, 3.2),
      new THREE.Vector3(16.8, 7.8, -1.5),
    ]),
    new THREE.CatmullRomCurve3([
      new THREE.Vector3(-18.2, 3.4, -4.8),
      new THREE.Vector3(-9.8, 2.6, -2.0),
      new THREE.Vector3(-5.0, 7.4, -4.4),
      new THREE.Vector3(5.4, 9.4, -6.5),
      new THREE.Vector3(15.5, 6.2, -8.0),
    ]),
    new THREE.CatmullRomCurve3([
      new THREE.Vector3(-18.6, -0.8, 1.8),
      new THREE.Vector3(-11.2, -1.6, 4.2),
      new THREE.Vector3(-7.4, 3.6, 7.8),
      new THREE.Vector3(2.8, 7.4, 7.2),
      new THREE.Vector3(14.0, 5.6, 4.2),
    ]),
    new THREE.CatmullRomCurve3([
      new THREE.Vector3(-18.0, -4.4, -2.5),
      new THREE.Vector3(-10.4, -6.4, 1.2),
      new THREE.Vector3(-2.2, -9.8, 3.8),
      new THREE.Vector3(8.5, -10.8, 1.4),
      new THREE.Vector3(17.0, -8.5, -2.5),
    ]),
    new THREE.CatmullRomCurve3([
      new THREE.Vector3(-17.8, -7.2, 1.2),
      new THREE.Vector3(-9.5, -8.6, 3.6),
      new THREE.Vector3(0.4, -10.6, 4.8),
      new THREE.Vector3(10.2, -9.6, 2.0),
      new THREE.Vector3(17.6, -6.2, -1.8),
    ]),
    new THREE.CatmullRomCurve3([
      new THREE.Vector3(-19.2, 1.6, 3.5),
      new THREE.Vector3(-11.8, 1.2, 6.8),
      new THREE.Vector3(-5.8, -4.2, 9.4),
      new THREE.Vector3(4.2, -8.2, 7.4),
      new THREE.Vector3(14.8, -6.8, 3.5),
    ]),
    // 3 northern auroral-cusp funneling protons
    new THREE.CatmullRomCurve3([
      new THREE.Vector3(-17.2, 11.4, -2.4),
      new THREE.Vector3(-8.5, 9.2, 0.2),
      new THREE.Vector3(-1.4, 6.8, 1.2),
      new THREE.Vector3(0.1, 4.2, 0.6),
      new THREE.Vector3(0.4, 3.2, 0.2),
    ]),
    new THREE.CatmullRomCurve3([
      new THREE.Vector3(-16.0, 10.6, 2.6),
      new THREE.Vector3(-7.4, 8.2, 3.4),
      new THREE.Vector3(-1.2, 6.0, 2.6),
      new THREE.Vector3(0.5, 4.1, 1.3),
      new THREE.Vector3(0.7, 3.1, 0.5),
    ]),
    new THREE.CatmullRomCurve3([
      new THREE.Vector3(-15.4, 8.8, -5.6),
      new THREE.Vector3(-6.8, 7.4, -3.8),
      new THREE.Vector3(-0.6, 5.8, -1.6),
      new THREE.Vector3(0.6, 4.0, -0.5),
      new THREE.Vector3(0.8, 3.2, -0.1),
    ]),
  ];

  const sepSegs = 64;
  const sepPos = new Float32Array(sepCurves.length * sepSegs * 2 * 3);
  const sepU = new Float32Array(sepCurves.length * sepSegs * 2);
  const sepSeed = new Float32Array(sepCurves.length * sepSegs * 2);
  const sepHeads: SepHeadDescriptor[] = [];

  let sPtr = 0;
  const sepSpriteMat = new THREE.SpriteMaterial({
    map: glowTex,
    color: new THREE.Color(palette.ionH),
    transparent: true,
    opacity: 0.82,
    blending: lightMode ? THREE.NormalBlending : THREE.AdditiveBlending,
    depthWrite: false,
  });
  disposables.push(sepSpriteMat);

  for (let cIdx = 0; cIdx < sepCurves.length; cIdx++) {
    const curve = sepCurves[cIdx];
    const seedVal = (cIdx * 0.137 + 0.08) % 1.0;
    const pts = curve.getPoints(sepSegs);
    for (let s = 0; s < sepSegs; s++) {
      const p0 = pts[s];
      const p1 = pts[s + 1];
      sepPos[sPtr * 3] = p0.x;
      sepPos[sPtr * 3 + 1] = p0.y;
      sepPos[sPtr * 3 + 2] = p0.z;
      sepU[sPtr] = s / sepSegs;
      sepSeed[sPtr] = seedVal;
      sPtr++;

      sepPos[sPtr * 3] = p1.x;
      sepPos[sPtr * 3 + 1] = p1.y;
      sepPos[sPtr * 3 + 2] = p1.z;
      sepU[sPtr] = (s + 1) / sepSegs;
      sepSeed[sPtr] = seedVal;
      sPtr++;
    }

    const head = new THREE.Sprite(sepSpriteMat);
    head.scale.set(0.42, 0.42, 1);
    group.add(head);
    sepHeads.push({
      curve,
      sprite: head,
      speed: 0.2 + ((seedVal * 0.73) % 1) * 0.09,
      phase: seedVal,
    });
  }

  const sepGeo = new THREE.BufferGeometry();
  sepGeo.setAttribute('position', new THREE.BufferAttribute(sepPos, 3));
  sepGeo.setAttribute('aU', new THREE.BufferAttribute(sepU, 1));
  sepGeo.setAttribute('aStreamSeed', new THREE.BufferAttribute(sepSeed, 1));
  const sepStreamMat = buildSepStreamMaterial(palette);
  group.add(new THREE.LineSegments(sepGeo, sepStreamMat));
  disposables.push(sepGeo, sepStreamMat);

  // 3.3 Intermediate Heavy Ions (Si, 3 straighter tracks + 10 ionization ticks each)
  const siTracks = [
    { start: new THREE.Vector3(-17.4, 7.6, -2.8), end: new THREE.Vector3(6.8, -1.8, 3.6) },
    { start: new THREE.Vector3(-16.8, 2.2, -5.2), end: new THREE.Vector3(9.4, 4.4, 1.8) },
    { start: new THREE.Vector3(-15.2, -4.6, -3.4), end: new THREE.Vector3(8.0, 2.6, 4.4) },
  ];
  const siPositions: number[] = [];
  for (const tr of siTracks) {
    siPositions.push(tr.start.x, tr.start.y, tr.start.z, tr.end.x, tr.end.y, tr.end.z);
    const dir = new THREE.Vector3().subVectors(tr.end, tr.start).normalize();
    const perpA = new THREE.Vector3(-dir.y, dir.x, 0.35).normalize();
    const perpB = new THREE.Vector3().crossVectors(dir, perpA).normalize();
    for (let t = 0; t < 10; t++) {
      const f = 0.14 + (t / 9) * 0.72;
      const bx = tr.start.x + (tr.end.x - tr.start.x) * f;
      const by = tr.start.y + (tr.end.y - tr.start.y) * f;
      const bz = tr.start.z + (tr.end.z - tr.start.z) * f;
      const ang = t * 1.9 + rng() * 0.5;
      const tickLen = 0.28 + rng() * 0.24;
      const ox = (perpA.x * Math.cos(ang) + perpB.x * Math.sin(ang)) * tickLen;
      const oy = (perpA.y * Math.cos(ang) + perpB.y * Math.sin(ang)) * tickLen;
      const oz = (perpA.z * Math.cos(ang) + perpB.z * Math.sin(ang)) * tickLen;
      siPositions.push(bx, by, bz, bx + ox, by + oy, bz + oz);
    }
  }
  const siGeo = new THREE.BufferGeometry();
  siGeo.setAttribute('position', new THREE.Float32BufferAttribute(siPositions, 3));
  const siMat = new THREE.LineBasicMaterial({
    color: new THREE.Color(palette.sage),
    transparent: true,
    opacity: 0.44,
    depthWrite: false,
  });
  group.add(new THREE.LineSegments(siGeo, siMat));
  disposables.push(siGeo, siMat);

  // 3.4 HERO HEAVY ION — Fe (600 MeV/u) + 45 Branching Kinked Delta-Ray Spurs
  const heroFeCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-16.2, 10.2, -5.8),
    new THREE.Vector3(-8.4, 5.6, -0.6),
    new THREE.Vector3(-2.6, 1.9, 3.1),
    new THREE.Vector3(0.0, 0.25, 4.85),
  ]);
  const heroFeTubeGeo = new THREE.TubeGeometry(heroFeCurve, 96, 0.068, 10, false);
  const heroFeTubeMat = buildIonBeamMaterial(palette.ink, palette.sand, lightMode);
  group.add(new THREE.Mesh(heroFeTubeGeo, heroFeTubeMat));
  disposables.push(heroFeTubeGeo, heroFeTubeMat);

  const heroHeadMat = new THREE.SpriteMaterial({
    map: glowTex,
    color: new THREE.Color(palette.sand),
    transparent: true,
    opacity: 1.0,
    blending: lightMode ? THREE.NormalBlending : THREE.AdditiveBlending,
    depthWrite: false,
  });
  const heroHeadSprite = new THREE.Sprite(heroHeadMat);
  heroHeadSprite.scale.set(1.25, 1.25, 1);
  group.add(heroHeadSprite);
  disposables.push(heroHeadMat);

  // 45 kinked 3-segment delta-ray spurs along Fe trajectory
  const spurCount = 45;
  const segsPerSpur = 3;
  const spurPos = new Float32Array(spurCount * segsPerSpur * 2 * 3);
  const spurAttachU = new Float32Array(spurCount * segsPerSpur * 2);
  const spurTipFade = new Float32Array(spurCount * segsPerSpur * 2);

  let dPtr = 0;
  const upVec = new THREE.Vector3(0, 1, 0);
  const pt = new THREE.Vector3();
  const tan = new THREE.Vector3();
  const ortho1 = new THREE.Vector3();
  const ortho2 = new THREE.Vector3();
  const cur = new THREE.Vector3();
  const next = new THREE.Vector3();
  const stepDir = new THREE.Vector3();

  for (let i = 0; i < spurCount; i++) {
    const u = 0.08 + (i / (spurCount - 1)) * 0.88;
    heroFeCurve.getPointAt(u, pt);
    heroFeCurve.getTangentAt(u, tan).normalize();
    ortho1.crossVectors(tan, upVec).normalize();
    ortho2.crossVectors(tan, ortho1).normalize();

    const az = rng() * Math.PI * 2;
    const coneAng = 0.45 + rng() * 0.95; // forward-biased secondary electrons
    const radialDir = new THREE.Vector3()
      .addScaledVector(ortho1, Math.cos(az))
      .addScaledVector(ortho2, Math.sin(az))
      .normalize();

    stepDir
      .copy(tan)
      .multiplyScalar(Math.cos(coneAng))
      .addScaledVector(radialDir, Math.sin(coneAng))
      .normalize();

    cur.copy(pt);
    const totalLen = 0.55 + rng() * 1.15;

    for (let seg = 0; seg < segsPerSpur; seg++) {
      const segLen = (totalLen / segsPerSpur) * (0.85 + rng() * 0.35);
      // Kink slightly on each scattering step
      stepDir.x += (rng() - 0.5) * 0.42;
      stepDir.y += (rng() - 0.5) * 0.42;
      stepDir.z += (rng() - 0.5) * 0.42;
      stepDir.normalize();

      next.copy(cur).addScaledVector(stepDir, segLen);

      const fade0 = 1.0 - seg / segsPerSpur;
      const fade1 = 1.0 - (seg + 1) / segsPerSpur;

      spurPos[dPtr * 3] = cur.x;
      spurPos[dPtr * 3 + 1] = cur.y;
      spurPos[dPtr * 3 + 2] = cur.z;
      spurAttachU[dPtr] = u;
      spurTipFade[dPtr] = fade0;
      dPtr++;

      spurPos[dPtr * 3] = next.x;
      spurPos[dPtr * 3 + 1] = next.y;
      spurPos[dPtr * 3 + 2] = next.z;
      spurAttachU[dPtr] = u;
      spurTipFade[dPtr] = fade1;
      dPtr++;

      cur.copy(next);
    }
  }

  const deltaSpurGeo = new THREE.BufferGeometry();
  deltaSpurGeo.setAttribute('position', new THREE.BufferAttribute(spurPos, 3));
  deltaSpurGeo.setAttribute('aAttachU', new THREE.BufferAttribute(spurAttachU, 1));
  deltaSpurGeo.setAttribute('aTipFade', new THREE.BufferAttribute(spurTipFade, 1));
  const deltaSpurMat = buildDeltaSpurMaterial(palette.ember, lightMode);
  group.add(new THREE.LineSegments(deltaSpurGeo, deltaSpurMat));
  disposables.push(deltaSpurGeo, deltaSpurMat);

  return {
    group,
    heroFeCurve,
    heroFeTubeGeo,
    heroFeTubeMat,
    heroHeadSprite,
    deltaSpurMat,
    gammaWaveMats,
    sepStreamMat,
    sepHeads,
    siMat,
    disposables,
  };
}

// ==================== 4. ENTRY TUNNEL STREAKS (400 LINES) ====================

export function buildEntryStreakGeometry(
  count: number,
  palette: CoverThemePalette
): {
  lines: THREE.LineSegments;
  material: THREE.ShaderMaterial;
  disposables: Array<{ dispose: () => void }>;
} {
  const rng = createSeededRng(32771);
  const pos = new Float32Array(count * 2 * 3);
  const aEnd = new Float32Array(count * 2);
  const aSeed = new Float32Array(count * 2);
  const aColor = new Float32Array(count * 2 * 3);

  const cSand = new THREE.Color(palette.sand);
  const cSage = new THREE.Color(palette.sage);
  const cInk = new THREE.Color(palette.ink2);

  for (let i = 0; i < count; i++) {
    const r = 1.8 + Math.pow(rng(), 0.72) * 10.2;
    const ang = rng() * Math.PI * 2;
    const x = Math.cos(ang) * r;
    const y = Math.sin(ang) * r;
    const z = rng() * 46.0 - 24.0;
    const seed = rng();
    const col = i % 3 === 0 ? cSand : i % 3 === 1 ? cSage : cInk;

    for (let e = 0; e < 2; e++) {
      const idx = i * 2 + e;
      pos[idx * 3] = x;
      pos[idx * 3 + 1] = y;
      pos[idx * 3 + 2] = z;
      aEnd[idx] = e;
      aSeed[idx] = seed;
      aColor[idx * 3] = col.r;
      aColor[idx * 3 + 1] = col.g;
      aColor[idx * 3 + 2] = col.b;
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('aEnd', new THREE.BufferAttribute(aEnd, 1));
  geo.setAttribute('aSeed', new THREE.BufferAttribute(aSeed, 1));
  geo.setAttribute('aColor', new THREE.BufferAttribute(aColor, 3));

  const material = buildEntryStreakMaterial(palette);
  const lines = new THREE.LineSegments(geo, material);
  return { lines, material, disposables: [geo, material] };
}

// ==================== 5. SCULPTURAL HUMAN UPPER-BODY CLOUD (4,800 PTS) ====================

function torsoProfile(h: number): { rx: number; rz: number; y: number } {
  const y = -3.45 + h * 5.05;
  const ribCurve = Math.sin(h * Math.PI * 0.86);
  const shoulderShelf = h > 0.72 ? Math.sin(((h - 0.72) / 0.28) * Math.PI) * 0.55 : 0;
  const collarTaper = h > 0.9 ? 1 - (h - 0.9) / 0.1 : 1;
  const rx = (1.42 + ribCurve * 1.18 + shoulderShelf) * (0.45 + 0.55 * collarTaper);
  const rz = (0.86 + ribCurve * 0.42) * (0.55 + 0.45 * collarTaper);
  return { rx, rz, y };
}

function smoothstepCpu(e0: number, e1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - e0) / (e1 - e0)));
  return t * t * (3 - 2 * t);
}

export function buildHumanPointCloud(count: number): THREE.BufferGeometry {
  const rng = createSeededRng(49157);
  const positions = new Float32Array(count * 3);
  const aVortexPos = new Float32Array(count * 3);
  const aRimWeight = new Float32Array(count);
  const aChestGlow = new Float32Array(count);
  const aBreathMask = new Float32Array(count);
  const aSeed = new Float32Array(count);

  const headEnd = Math.floor(count * 0.18);
  const neckEnd = headEnd + Math.floor(count * 0.08);
  const torsoEnd = neckEnd + Math.floor(count * 0.54);
  const armsEnd = torsoEnd + Math.floor(count * 0.14);

  const impactX = 0.42;
  const impactY = 0.28;
  const impactZ = 0.85;

  for (let i = 0; i < count; i++) {
    let x = 0;
    let y = 0;
    let z = 0;
    let rimWeight = 0.7;

    if (i < headEnd) {
      // Cranium/Head (18%)
      const u = rng() * 2 - 1;
      const phi = rng() * Math.PI * 2;
      const s = Math.sqrt(Math.max(0, 1 - u * u));
      const shellR = 0.94 + rng() * 0.08;
      y = 3.45 + u * 1.38 * shellR;
      const jawTaper = u < -0.1 ? 1 - ((-0.1 - u) / 0.9) * 0.34 : 1.0;
      const browHint = Math.exp(-Math.pow((u - 0.08) / 0.18, 2)) * Math.max(0, Math.sin(phi)) * 0.08;
      x = s * Math.cos(phi) * 1.06 * jawTaper * shellR;
      z = (s * Math.sin(phi) * 1.16 * jawTaper + browHint) * shellR;
      rimWeight = 0.58 + 0.42 * Math.abs(Math.cos(phi));
    } else if (i < neckEnd) {
      // Neck & Trapezius (8%)
      const h = rng();
      const phi = rng() * Math.PI * 2;
      y = 1.48 + h * 0.72;
      const flare = 1.0 + Math.pow(1.0 - h, 2.2) * 0.82;
      const rx = 0.56 * flare;
      const rz = 0.52 * (1.0 + (1.0 - h) * 0.36);
      const rJitter = 0.94 + rng() * 0.1;
      x = Math.cos(phi) * rx * rJitter;
      z = Math.sin(phi) * rz * rJitter;
      rimWeight = 0.5 + 0.45 * Math.abs(Math.cos(phi));
    } else if (i < torsoEnd) {
      // Sculpted Thorax, Shoulders & Waist (54%)
      const h = rng();
      const phi = rng() * Math.PI * 2;
      const prof = torsoProfile(h);
      const rJitter = 0.92 + rng() * 0.1;
      const chestRelief =
        h > 0.5 && h < 0.85 ? Math.max(0, Math.sin(phi)) * Math.sin(((h - 0.5) / 0.35) * Math.PI) * 0.16 : 0;
      x = Math.cos(phi) * prof.rx * rJitter;
      y = prof.y;
      z = (Math.sin(phi) * prof.rz + chestRelief) * rJitter;
      const bottomFade = smoothstepCpu(-3.45, -2.55, y);
      rimWeight = (0.38 + 0.62 * Math.pow(Math.abs(Math.cos(phi)), 0.75)) * bottomFade;
    } else if (i < armsEnd) {
      // Upper Arms angled outward ±12° (14%)
      const side = i % 2 === 0 ? 1 : -1;
      const t = rng(); // 0 at deltoid shoulder -> 1 toward forearm fade
      const phi = rng() * Math.PI * 2;
      const armRad = (0.58 - t * 0.14) * (0.93 + rng() * 0.1);
      const baseShoulderX = side * 2.55;
      const baseShoulderY = 0.92;
      const tiltRad = 0.21; // ~12 degrees
      const along = t * 4.35;
      const cx = baseShoulderX + side * Math.sin(tiltRad) * along;
      const cy = baseShoulderY - Math.cos(tiltRad) * along;
      x = cx + Math.cos(phi) * armRad;
      y = cy;
      z = Math.sin(phi) * armRad * 0.92 - 0.08;
      const armFade = 1.0 - smoothstepCpu(0.75, 1.0, t);
      rimWeight = (0.42 + 0.54 * Math.abs(Math.cos(phi))) * armFade;
    } else {
      // Interior Thoracic Volume (6%) for 3D fly-through
      const h = 0.18 + rng() * 0.72;
      const prof = torsoProfile(h);
      const rad = Math.sqrt(rng()) * 0.65;
      const phi = rng() * Math.PI * 2;
      x = Math.cos(phi) * prof.rx * rad;
      y = prof.y;
      z = Math.sin(phi) * prof.rz * rad;
      rimWeight = 0.24 + rng() * 0.22;
    }

    positions[i * 3] = x;
    positions[i * 3 + 1] = y;
    positions[i * 3 + 2] = z;

    // Swirling cosmic vortex origin for Transition 1 -> 2 coalescence
    const vR = 7.5 + rng() * 7.2;
    const vAng = rng() * Math.PI * 2;
    const vY = (rng() - 0.5) * 11.5;
    aVortexPos[i * 3] = Math.cos(vAng) * vR;
    aVortexPos[i * 3 + 1] = vY;
    aVortexPos[i * 3 + 2] = Math.sin(vAng) * vR - 1.5;

    aRimWeight[i] = rimWeight;
    const dx = x - impactX;
    const dy = y - impactY;
    const dz = z - impactZ;
    const distSq = dx * dx + dy * dy + dz * dz;
    aChestGlow[i] = Math.exp(-distSq * 0.65);

    aBreathMask[i] = smoothstepCpu(-2.4, 0.2, y) * (1 - smoothstepCpu(0.9, 1.8, y));
    aSeed[i] = rng() * 100.0;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('aVortexPos', new THREE.BufferAttribute(aVortexPos, 3));
  geo.setAttribute('aRimWeight', new THREE.BufferAttribute(aRimWeight, 1));
  geo.setAttribute('aChestGlow', new THREE.BufferAttribute(aChestGlow, 1));
  geo.setAttribute('aBreathMask', new THREE.BufferAttribute(aBreathMask, 1));
  geo.setAttribute('aSeed', new THREE.BufferAttribute(aSeed, 1));
  return geo;
}

export function buildHumanPenetrationBeam(palette: CoverThemePalette): {
  mesh: THREE.Mesh;
  geometry: THREE.TubeGeometry;
  material: THREE.ShaderMaterial;
} {
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-6.4, 4.4, 3.6),
    new THREE.Vector3(-2.8, 2.2, 2.1),
    new THREE.Vector3(0.42, 0.28, 0.85),
  ]);
  const geometry = new THREE.TubeGeometry(curve, 64, 0.042, 8, false);
  const material = buildIonBeamMaterial(palette.ink, palette.sand, palette.lightModeFloat > 0.5);
  const mesh = new THREE.Mesh(geometry, material);
  return { mesh, geometry, material };
}

// ==================== 6. UNIFIED B-DNA <-> LOCKED MATH MORPH (4,200 PTS) ====================

const HELIX_LEN = 12.0;
const HELIX_RADIUS = 1.62;
const HELIX_TURNS = 3.2;
const MINOR_GROOVE_PHASE = 2.25;

function sampleStrandPoint(u: number, isStrandB: boolean): [number, number, number] {
  const x = (u - 0.5) * HELIX_LEN;
  const theta = u * Math.PI * 2 * HELIX_TURNS + (isStrandB ? MINOR_GROOVE_PHASE : 0);
  const y = Math.sin(theta) * HELIX_RADIUS;
  const z = Math.cos(theta) * HELIX_RADIUS;
  return [x, y, z];
}

export interface UnifiedMorphBundle {
  group: THREE.Group;
  particleMat: THREE.ShaderMaterial;
  dnaTubeMat: THREE.ShaderMaterial;
  dsbSlashMat: THREE.ShaderMaterial;
  dsbFilamentMat: THREE.ShaderMaterial;
  mathSplineGeo: THREE.TubeGeometry;
  mathSplineMat: THREE.ShaderMaterial;
  mathAxesMat: THREE.LineBasicMaterial;
  disposables: Array<{ dispose: () => void }>;
}

export function buildUnifiedMorphField(
  count: number,
  dpr: number,
  palette: CoverThemePalette
): UnifiedMorphBundle {
  const rng = createSeededRng(73687);
  const sampleRepair = createLockedFeRepairSampler();
  const group = new THREE.Group();
  const disposables: Array<{ dispose: () => void }> = [];

  const positions = new Float32Array(count * 3);
  const aBreakOffset = new Float32Array(count * 3);
  const aMathPos = new Float32Array(count * 3);
  const aCtrlOffset = new Float32Array(count * 3);
  const aDnaColor = new Float32Array(count * 3);
  const aMathColor = new Float32Array(count * 3);
  const aSize = new Float32Array(count);
  const aSeed = new Float32Array(count);
  const aRole = new Float32Array(count);

  const cInk = new THREE.Color(palette.ink);
  const cInk2 = new THREE.Color(palette.ink2);
  const cSand = new THREE.Color(palette.sand);
  const cSage = new THREE.Color(palette.sage);
  const cEmber = new THREE.Color(palette.ember);
  const c53bp1 = new THREE.Color(palette.foci53bp1);
  const cXrcc1 = new THREE.Color(palette.fociXrcc1);

  // Math sculpture coordinate frame (locked Fe 1 Gy IMR-90, t in [0, 48 h])
  const mathXMin = -4.2;
  const mathXMax = 4.2;
  const mathYMin = -2.2;
  const mathYMax = 2.55;
  const mapMathX = (tH: number) => mathXMin + (tH / 48.0) * (mathXMax - mathXMin);
  const mapMathY = (norm: number) => mathYMin + norm * (mathYMax - mathYMin);

  const strandCount = 1600;
  const rungCount = 1400;
  const repairCount = 800;
  const rungPairs = 44;

  // Assign DNA bio coordinates & roles
  for (let i = 0; i < count; i++) {
    let bx = 0;
    let by = 0;
    let bz = 0;
    let role = 0;
    let size = 1.0;
    let dnaCol = cInk;

    if (i < strandCount) {
      // Sugar-phosphate backbones
      role = 0;
      const isB = i % 2 === 1;
      const u = ((i >> 1) + rng() * 0.85) / (strandCount * 0.5);
      const [sx, sy, sz] = sampleStrandPoint(u, isB);
      const spread = 0.11;
      bx = sx + (rng() - 0.5) * spread;
      by = sy + (rng() - 0.5) * spread;
      bz = sz + (rng() - 0.5) * spread;
      size = 1.05 + rng() * 0.55;
      dnaCol = isB ? cSage : cInk;
    } else if (i < strandCount + rungCount) {
      // Complementary base-pair rungs (44 pairs)
      role = 1;
      const j = i - strandCount;
      const pairIdx = j % rungPairs;
      const u = (pairIdx + 0.5) / rungPairs;
      const [ax, ay, az] = sampleStrandPoint(u, false);
      const [cx, cy, cz] = sampleStrandPoint(u, true);
      const frac = 0.08 + rng() * 0.84;
      bx = ax + (cx - ax) * frac + (rng() - 0.5) * 0.05;
      by = ay + (cy - ay) * frac + (rng() - 0.5) * 0.05;
      bz = az + (cz - az) * frac + (rng() - 0.5) * 0.05;
      size = 0.78 + rng() * 0.42;
      dnaCol = frac < 0.5 ? cInk2 : cSand;
    } else if (i < strandCount + rungCount + repairCount) {
      // Repair protein foci (53BP1 / XRCC1 / sand) gathering around x ~ 0 DSB
      role = 2;
      const ang = rng() * Math.PI * 2;
      const rad = 0.55 + Math.pow(rng(), 0.7) * 1.65;
      bx = (rng() - 0.5) * 1.45;
      by = Math.sin(ang) * rad;
      bz = Math.cos(ang) * rad;
      size = 1.12 + rng() * 0.65;
      const pick = i % 3;
      dnaCol = pick === 0 ? c53bp1 : pick === 1 ? cXrcc1 : cSand;
    } else {
      // Ambient chromatin dust
      role = 3;
      bx = (rng() - 0.5) * 15.0;
      by = (rng() - 0.5) * 8.0;
      bz = (rng() - 0.5) * 6.5;
      size = 0.62 + rng() * 0.45;
      dnaCol = cInk2;
    }

    positions[i * 3] = bx;
    positions[i * 3 + 1] = by;
    positions[i * 3 + 2] = bz;
    aRole[i] = role;
    aSize[i] = size;
    aSeed[i] = rng() * 100.0;

    // DSB fracture recoil near x ~ 0
    if ((role === 0 || role === 1) && Math.abs(bx) < 1.35) {
      const prox = 1.0 - Math.abs(bx) / 1.35;
      const sgn = bx >= 0 ? 1 : -1;
      aBreakOffset[i * 3] = sgn * (0.45 + prox * 0.95);
      aBreakOffset[i * 3 + 1] = by * prox * 0.48 + (rng() - 0.5) * 0.35 * prox;
      aBreakOffset[i * 3 + 2] = bz * prox * 0.48 + (rng() - 0.5) * 0.35 * prox;
      if (Math.abs(bx) < 0.68) {
        dnaCol = cEmber;
      }
    }

    aDnaColor[i * 3] = dnaCol.r;
    aDnaColor[i * 3 + 1] = dnaCol.g;
    aDnaColor[i * 3 + 2] = dnaCol.b;

    // Assign destination Math coordinates (1,100 N(t) curve + 2,100 B(t) integral + 600 N_s(t) + 400 frame dust)
    let mx = 0;
    let my = 0;
    let mz = 0;
    let mathCol = cSand;

    if (i < 1100) {
      // Glowing N(t) / N0 curve ridge
      const tH = Math.pow(i / 1099, 1.35) * 48.0;
      const pt = sampleRepair(tH);
      mx = mapMathX(tH) + (rng() - 0.5) * 0.04;
      my = mapMathY(pt.totalNorm) + (rng() - 0.5) * 0.05;
      mz = (rng() - 0.5) * 0.14;
      mathCol = i % 3 === 0 ? cInk : cSand;
    } else if (i < 3200) {
      // Volumetric golden Burden Integral B(t) = ∫ N(u) du beneath N(t)
      const uT = Math.pow(rng(), 1.55); // denser where N(t) is tall for even visual area density
      const tH = uT * 48.0;
      const pt = sampleRepair(tH);
      const fillFrac = Math.pow(rng(), 0.85);
      mx = mapMathX(tH);
      my = mapMathY(pt.totalNorm * fillFrac);
      mz = (rng() - 0.5) * 0.42;
      mathCol = fillFrac > 0.72 ? cSand : cSand.clone().lerp(cEmber, 0.22);
    } else if (i < 3800) {
      // Slow-repair component N_s(t) / N0 offset cleanly at z = +0.58
      const j = i - 3200;
      const tH = Math.pow(j / 599, 1.2) * 48.0;
      const pt = sampleRepair(tH);
      mx = mapMathX(tH) + (rng() - 0.5) * 0.04;
      my = mapMathY(pt.slowNorm) + (rng() - 0.5) * 0.04;
      mz = 0.58 + (rng() - 0.5) * 0.1;
      mathCol = cSage;
    } else {
      // Calm subtle floating ambient context particles around the sculpture
      mx = mathXMin - 0.6 + rng() * (mathXMax - mathXMin + 1.2);
      my = mathYMin - 0.4 + rng() * (mathYMax - mathYMin + 0.9);
      mz = -1.2 + rng() * 2.4;
      mathCol = cInk2;
    }

    aMathPos[i * 3] = mx;
    aMathPos[i * 3 + 1] = my;
    aMathPos[i * 3 + 2] = mz;

    aMathColor[i * 3] = mathCol.r;
    aMathColor[i * 3 + 1] = mathCol.g;
    aMathColor[i * 3 + 2] = mathCol.b;

    // Cubic Bezier midpoint arc offset
    aCtrlOffset[i * 3] = (rng() - 0.5) * 1.4;
    aCtrlOffset[i * 3 + 1] = (rng() - 0.5) * 2.2 + 0.45;
    aCtrlOffset[i * 3 + 2] = (rng() - 0.5) * 2.2;
  }

  const particleGeo = new THREE.BufferGeometry();
  particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  particleGeo.setAttribute('aBreakOffset', new THREE.BufferAttribute(aBreakOffset, 3));
  particleGeo.setAttribute('aMathPos', new THREE.BufferAttribute(aMathPos, 3));
  particleGeo.setAttribute('aCtrlOffset', new THREE.BufferAttribute(aCtrlOffset, 3));
  particleGeo.setAttribute('aDnaColor', new THREE.BufferAttribute(aDnaColor, 3));
  particleGeo.setAttribute('aMathColor', new THREE.BufferAttribute(aMathColor, 3));
  particleGeo.setAttribute('aSize', new THREE.BufferAttribute(aSize, 1));
  particleGeo.setAttribute('aSeed', new THREE.BufferAttribute(aSeed, 1));
  particleGeo.setAttribute('aRole', new THREE.BufferAttribute(aRole, 1));

  const particleMat = buildMorphParticleMaterial(dpr, palette);
  group.add(new THREE.Points(particleGeo, particleMat));
  disposables.push(particleGeo, particleMat);

  // Twin subtle dissolving DNA backbone ribbons
  const dnaTubeMat = buildDnaRibbonMaterial(palette);
  disposables.push(dnaTubeMat);
  for (const isB of [false, true]) {
    const pts: THREE.Vector3[] = [];
    const steps = 110;
    for (let s = 0; s <= steps; s++) {
      const [sx, sy, sz] = sampleStrandPoint(s / steps, isB);
      pts.push(new THREE.Vector3(sx, sy, sz));
    }
    const curve = new THREE.CatmullRomCurve3(pts);
    const tubeGeo = new THREE.TubeGeometry(curve, 110, 0.052, 8, false);
    group.add(new THREE.Mesh(tubeGeo, dnaTubeMat));
    disposables.push(tubeGeo);
  }

  // Diagonal DSB Fe slash beam + fine delta-ray filaments across x ~ 0
  const slashCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-2.6, 3.9, 1.3),
    new THREE.Vector3(0.0, 0.0, 0.0),
    new THREE.Vector3(2.6, -3.9, -1.3),
  ]);
  const dsbSlashGeo = new THREE.TubeGeometry(slashCurve, 48, 0.036, 8, false);
  const dsbSlashMat = buildIonBeamMaterial(palette.ink, palette.ember, palette.lightModeFloat > 0.5);
  group.add(new THREE.Mesh(dsbSlashGeo, dsbSlashMat));
  disposables.push(dsbSlashGeo, dsbSlashMat);

  const dsbFilaments: number[] = [];
  const dsbFilAttach: number[] = [];
  const dsbFilFade: number[] = [];
  const slPt = new THREE.Vector3();
  for (let f = 0; f < 14; f++) {
    const u = 0.16 + (f / 13) * 0.68;
    slashCurve.getPointAt(u, slPt);
    const dirX = (rng() - 0.5) * 1.4;
    const dirY = (rng() - 0.5) * 1.1;
    const dirZ = (rng() - 0.5) * 1.1;
    const midX = slPt.x + dirX * 0.45;
    const midY = slPt.y + dirY * 0.45;
    const midZ = slPt.z + dirZ * 0.45;
    const tipX = midX + dirX * 0.5 + (rng() - 0.5) * 0.35;
    const tipY = midY + dirY * 0.5 + (rng() - 0.5) * 0.35;
    const tipZ = midZ + dirZ * 0.5 + (rng() - 0.5) * 0.35;
    dsbFilaments.push(slPt.x, slPt.y, slPt.z, midX, midY, midZ, midX, midY, midZ, tipX, tipY, tipZ);
    dsbFilAttach.push(0, 0, 0, 0);
    dsbFilFade.push(1.0, 0.55, 0.55, 0.0);
  }
  const dsbFilGeo = new THREE.BufferGeometry();
  dsbFilGeo.setAttribute('position', new THREE.Float32BufferAttribute(dsbFilaments, 3));
  dsbFilGeo.setAttribute('aAttachU', new THREE.Float32BufferAttribute(dsbFilAttach, 1));
  dsbFilGeo.setAttribute('aTipFade', new THREE.Float32BufferAttribute(dsbFilFade, 1));
  const dsbFilMat = buildDeltaSpurMaterial(palette.sand, palette.lightModeFloat > 0.5);
  dsbFilMat.uniforms.uRayProgress.value = 1.0;
  group.add(new THREE.LineSegments(dsbFilGeo, dsbFilMat));
  disposables.push(dsbFilGeo, dsbFilMat);

  // Progressive 3D N(t)/N0 curve spline from locked data
  const splinePts: THREE.Vector3[] = [];
  const splineSamples = 96;
  for (let i = 0; i <= splineSamples; i++) {
    const tH = (i / splineSamples) * 48.0;
    const pt = sampleRepair(tH);
    splinePts.push(new THREE.Vector3(mapMathX(tH), mapMathY(pt.totalNorm), 0.04));
  }
  const mathCurve = new THREE.CatmullRomCurve3(splinePts);
  const mathSplineGeo = new THREE.TubeGeometry(mathCurve, 120, 0.046, 8, false);
  const mathSplineMat = buildMathSplineMaterial(palette);
  group.add(new THREE.Mesh(mathSplineGeo, mathSplineMat));
  disposables.push(mathSplineGeo, mathSplineMat);

  // Minimal hairline 3D axes + subtle ticks
  const axVerts: number[] = [
    // X axis (t: 0..48 h)
    mathXMin - 0.15, mathYMin, 0, mathXMax + 0.35, mathYMin, 0,
    // Y axis (N(t)/N0: 0..1)
    mathXMin, mathYMin - 0.15, 0, mathXMin, mathYMax + 0.35, 0,
    // Subtle Z depth tick for N_s(t) plane
    mathXMin, mathYMin, 0, mathXMin, mathYMin, 0.85,
  ];
  for (const tTick of [6, 12, 24, 36, 48]) {
    const tx = mapMathX(tTick);
    axVerts.push(tx, mathYMin - 0.1, 0, tx, mathYMin + 0.06, 0);
  }
  for (const yTick of [0.25, 0.5, 0.75, 1.0]) {
    const ty = mapMathY(yTick);
    axVerts.push(mathXMin - 0.1, ty, 0, mathXMin + 0.06, ty, 0);
  }

  const mathAxesGeo = new THREE.BufferGeometry();
  mathAxesGeo.setAttribute('position', new THREE.Float32BufferAttribute(axVerts, 3));
  const mathAxesMat = new THREE.LineBasicMaterial({
    color: new THREE.Color(palette.ink),
    transparent: true,
    opacity: 0.0,
    depthWrite: false,
  });
  group.add(new THREE.LineSegments(mathAxesGeo, mathAxesMat));
  disposables.push(mathAxesGeo, mathAxesMat);

  return {
    group,
    particleMat,
    dnaTubeMat,
    dsbSlashMat,
    dsbFilamentMat: dsbFilMat,
    mathSplineGeo,
    mathSplineMat,
    mathAxesMat,
    disposables,
  };
}
