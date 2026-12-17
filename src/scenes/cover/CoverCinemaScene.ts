import * as THREE from 'three';
import {
  COVER_DURATION_SEC,
  clamp01,
  evaluateCoverTimeline,
  lerp,
} from './coverTimeline';
import {
  DARK_COVER_PALETTE,
  LIGHT_COVER_PALETTE,
  type CoverThemePalette,
  buildEarthAtmosphereMaterial,
  buildHumanParticleMaterial,
  buildMembraneGlassMaterial,
  buildStarfieldMaterial,
} from './coverShaders';
import {
  type SepHeadDescriptor,
  buildEntryStreakGeometry,
  buildHumanPenetrationBeam,
  buildHumanPointCloud,
  buildMagnetosphereLines,
  buildRadiationField,
  buildStarfieldGeometry,
  buildUnifiedMorphField,
  createSoftGlowTexture,
} from './coverGeometry';

export interface CoverPlaybackSnapshot {
  isPlaying: boolean;
  showCoverOverlay: boolean;
  showMathWhisper: boolean;
  activeCaptionIndex: number | null;
}

export interface CoverCinemaOptions {
  canvas: HTMLCanvasElement;
  initialTheme: 'dark' | 'light';
  reducedMotion: boolean;
  onSnapshot: (snap: CoverPlaybackSnapshot) => void;
  onContextLost?: () => void;
}

export class CoverCinemaScene {
  private readonly canvas: HTMLCanvasElement;
  private readonly renderer: THREE.WebGLRenderer;
  private readonly scene: THREE.Scene;
  private readonly camera: THREE.PerspectiveCamera;
  private readonly fog: THREE.FogExp2;
  private readonly onSnapshot: (snap: CoverPlaybackSnapshot) => void;
  private readonly onContextLost?: () => void;
  private readonly disposables: Array<{ dispose: () => void }> = [];

  private readonly starPoints: THREE.Points;
  private readonly earthGroup = new THREE.Group();
  private readonly radiationGroup = new THREE.Group();
  private readonly tunnelGroup = new THREE.Group();
  private readonly humanGroup = new THREE.Group();
  private readonly bioMathGroup = new THREE.Group();

  private readonly starMat: THREE.ShaderMaterial;
  private readonly earthMat: THREE.ShaderMaterial;
  private readonly earthHaloMat: THREE.ShaderMaterial;
  private readonly magMat: THREE.ShaderMaterial;
  private readonly heroBeamMat: THREE.ShaderMaterial;
  private readonly deltaSpurMat: THREE.ShaderMaterial;
  private readonly sepStreamMat: THREE.ShaderMaterial;
  private readonly sepHeads: SepHeadDescriptor[];
  private readonly siMat: THREE.LineBasicMaterial;
  private readonly entryStreakMat: THREE.ShaderMaterial;
  private readonly humanMat: THREE.ShaderMaterial;
  private readonly humanBeamGeo: THREE.TubeGeometry;
  private readonly humanBeamMat: THREE.ShaderMaterial;
  private readonly outerMembraneMesh: THREE.Mesh;
  private readonly innerMembraneMesh: THREE.Mesh;
  private readonly outerMembraneMat: THREE.ShaderMaterial;
  private readonly innerMembraneMat: THREE.ShaderMaterial;
  private readonly morphMat: THREE.ShaderMaterial;
  private readonly dnaTubeMat: THREE.ShaderMaterial;
  private readonly dsbSlashMat: THREE.ShaderMaterial;
  private readonly dsbFilamentMat: THREE.ShaderMaterial;
  private readonly mathAxesMat: THREE.LineBasicMaterial;
  private readonly emWaveMats: THREE.ShaderMaterial[] = [];

  private readonly heroBeamGeo: THREE.TubeGeometry;
  private readonly heroCurve: THREE.CatmullRomCurve3;
  private readonly heroHeadSprite: THREE.Sprite;
  private readonly chestHotspot: THREE.Sprite;

  private rafId = 0;
  private lastNow = 0;
  private elapsedClock = 0;
  private progress = 0;
  private isPlaying = true;
  private isDisposed = false;
  private isTabHidden = false;
  private isContextLost = false;
  private contextLostTimerId: number | null = null;
  private theme: 'dark' | 'light';
  private viewportWidth = 1920;
  private viewportHeight = 1080;
  private currentDpr = 1;

  private pointerX = 0;
  private pointerY = 0;
  private smoothPtrX = 0;
  private smoothPtrY = 0;
  private hoveredChapter: 1 | 2 | 3 | null = null;
  private smoothHoverMorph = 1.0;
  private smoothHoverTrack = 0.0;
  private smoothHoverMath = 0.0;

  private readonly tmpVecA = new THREE.Vector3();
  private readonly tmpLook = new THREE.Vector3();

  private lastSnap: CoverPlaybackSnapshot;

  private readonly handleMouseMove = (e: MouseEvent) => {
    const w = window.innerWidth || 1;
    const h = window.innerHeight || 1;
    this.pointerX = (e.clientX / w) * 2 - 1;
    this.pointerY = (e.clientY / h) * 2 - 1;
  };

  private readonly handleVisibility = () => {
    this.isTabHidden = document.hidden;
    if (!this.isTabHidden) {
      this.lastNow = performance.now();
    }
  };

  private readonly handleContextLost = (event: Event) => {
    event.preventDefault();
    if (this.isDisposed) return;
    this.isContextLost = true;
    this.isPlaying = false;
    this.emitSnapshotIfChanged(evaluateCoverTimeline(this.progress));
    if (this.contextLostTimerId !== null) {
      window.clearTimeout(this.contextLostTimerId);
    }
    this.contextLostTimerId = window.setTimeout(() => {
      this.contextLostTimerId = null;
      if (!this.isDisposed && this.isContextLost) {
        this.onContextLost?.();
      }
    }, 1500);
  };

  private readonly handleContextRestored = () => {
    if (this.contextLostTimerId !== null) {
      window.clearTimeout(this.contextLostTimerId);
      this.contextLostTimerId = null;
    }
    if (this.isDisposed) return;
    this.isContextLost = false;
    this.lastNow = performance.now();
    this.applyThemeUniforms();
    this.syncViewportSize(
      this.canvas.clientWidth || this.viewportWidth,
      this.canvas.clientHeight || this.viewportHeight,
      true
    );
    this.renderSingleFrame(0);
  };

  private createResilientRenderer(canvas: HTMLCanvasElement): THREE.WebGLRenderer {
    const attempts: THREE.WebGLRendererParameters[] = [
      {
        canvas,
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
      },
      {
        canvas,
        antialias: false,
        alpha: false,
        powerPreference: 'default',
      },
    ];

    for (const params of attempts) {
      let candidate: THREE.WebGLRenderer | null = null;
      try {
        candidate = new THREE.WebGLRenderer(params);
        const gl = candidate.getContext();
        if (gl && !gl.isContextLost()) {
          return candidate;
        }
        candidate.dispose();
      } catch {
        try {
          candidate?.dispose();
        } catch {
          // ignore cleanup failure on partial context
        }
      }
    }

    throw new Error('WebGL context unavailable');
  }

  constructor(opts: CoverCinemaOptions) {
    this.canvas = opts.canvas;
    this.onSnapshot = opts.onSnapshot;
    this.onContextLost = opts.onContextLost;
    this.theme = opts.initialTheme;
    this.progress = opts.reducedMotion ? 1.0 : 0.0;
    this.isPlaying = !opts.reducedMotion;
    this.lastSnap = {
      isPlaying: !opts.reducedMotion,
      showCoverOverlay: opts.reducedMotion,
      showMathWhisper: false,
      activeCaptionIndex: null,
    };

    const palette = this.getPalette();
    this.renderer = this.createResilientRenderer(opts.canvas);

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.currentDpr = dpr;
    this.renderer.setPixelRatio(dpr);
    this.renderer.setClearColor(palette.clearHex, 1);

    this.scene = new THREE.Scene();
    this.fog = new THREE.FogExp2(palette.fogHex, 0.013);
    this.scene.fog = this.fog;

    const width = Math.max(Math.round(opts.canvas.clientWidth || 1920), 320);
    const height = Math.max(Math.round(opts.canvas.clientHeight || 1080), 240);
    this.viewportWidth = width;
    this.viewportHeight = height;
    this.renderer.setSize(width, height, false);
    this.camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 240);

    const glowTex = createSoftGlowTexture();
    this.disposables.push(glowTex);

    // 1. Starfield
    const starGeo = buildStarfieldGeometry(2200);
    this.starMat = buildStarfieldMaterial(dpr, palette);
    this.starPoints = new THREE.Points(starGeo, this.starMat);
    this.scene.add(this.starPoints);
    this.disposables.push(starGeo, this.starMat);

    // 2. Earth + Outer Atmospheric Halo + Dipole Magnetosphere
    this.earthGroup.position.set(0.8, -2.4, 0);
    const earthGeo = new THREE.SphereGeometry(6.2, 72, 72);
    this.earthMat = buildEarthAtmosphereMaterial(palette);
    this.earthGroup.add(new THREE.Mesh(earthGeo, this.earthMat));

    const haloGeo = new THREE.SphereGeometry(6.62, 48, 48);
    this.earthHaloMat = buildMembraneGlassMaterial(palette.earthRim, palette.sand);
    this.earthHaloMat.side = THREE.BackSide;
    this.earthGroup.add(new THREE.Mesh(haloGeo, this.earthHaloMat));

    const magBundle = buildMagnetosphereLines(palette);
    this.magMat = magBundle.material;
    this.earthGroup.add(magBundle.lines);
    this.scene.add(this.earthGroup);
    this.disposables.push(
      earthGeo,
      this.earthMat,
      haloGeo,
      this.earthHaloMat,
      magBundle.geometry,
      magBundle.material
    );

    // 3. Multi-Species Radiation Field (gamma, SEP protons, Si, hero Fe + delta-ray spurs)
    const rad = buildRadiationField(palette, glowTex);
    this.heroCurve = rad.heroFeCurve;
    this.heroBeamGeo = rad.heroFeTubeGeo;
    this.heroBeamMat = rad.heroFeTubeMat;
    this.deltaSpurMat = rad.deltaSpurMat;
    this.heroHeadSprite = rad.heroHeadSprite;
    this.emWaveMats = rad.gammaWaveMats;
    this.sepStreamMat = rad.sepStreamMat;
    this.sepHeads = rad.sepHeads;
    this.siMat = rad.siMat;
    this.radiationGroup.add(rad.group);
    this.scene.add(this.radiationGroup);
    this.disposables.push(...rad.disposables);

    // 4. Relativistic Entry Tunnel Streaks (Transition 1 -> 2)
    const tunnelBundle = buildEntryStreakGeometry(400, palette);
    this.entryStreakMat = tunnelBundle.material;
    this.tunnelGroup.add(tunnelBundle.lines);
    this.scene.add(this.tunnelGroup);
    this.disposables.push(...tunnelBundle.disposables);

    // 5. Sculptural 4,800-pt Human Upper-Body Cloud + Penetrating Fe Track + Chest Impact Bloom
    const humanGeo = buildHumanPointCloud(4800);
    this.humanMat = buildHumanParticleMaterial(dpr, palette);
    const humanPoints = new THREE.Points(humanGeo, this.humanMat);
    humanPoints.frustumCulled = false;
    this.humanGroup.add(humanPoints);

    const humanBeam = buildHumanPenetrationBeam(palette);
    this.humanBeamGeo = humanBeam.geometry;
    this.humanBeamMat = humanBeam.material;
    this.humanGroup.add(humanBeam.mesh);

    const hotMat = new THREE.SpriteMaterial({
      map: glowTex,
      color: new THREE.Color(palette.sand),
      transparent: true,
      opacity: 0,
      blending: palette.lightModeFloat > 0.5 ? THREE.NormalBlending : THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.chestHotspot = new THREE.Sprite(hotMat);
    this.chestHotspot.position.set(0.42, 0.28, 0.85);
    this.humanGroup.add(this.chestHotspot);
    this.scene.add(this.humanGroup);
    this.disposables.push(humanGeo, this.humanMat, this.humanBeamGeo, this.humanBeamMat, hotMat);

    // 6. Nested Translucent Fresnel Membranes + Unified B-DNA <-> Locked Math Morph Field
    const outerMemGeo = new THREE.SphereGeometry(8.4, 48, 48);
    this.outerMembraneMat = buildMembraneGlassMaterial(palette.sage, palette.sand);
    this.outerMembraneMesh = new THREE.Mesh(outerMemGeo, this.outerMembraneMat);
    this.bioMathGroup.add(this.outerMembraneMesh);

    const innerMemGeo = new THREE.SphereGeometry(6.2, 48, 48);
    this.innerMembraneMat = buildMembraneGlassMaterial(palette.sand, palette.ink);
    this.innerMembraneMesh = new THREE.Mesh(innerMemGeo, this.innerMembraneMat);
    this.bioMathGroup.add(this.innerMembraneMesh);

    const morph = buildUnifiedMorphField(4200, dpr, palette);
    this.morphMat = morph.particleMat;
    this.dnaTubeMat = morph.dnaTubeMat;
    this.dsbSlashMat = morph.dsbSlashMat;
    this.dsbFilamentMat = morph.dsbFilamentMat;
    this.mathAxesMat = morph.mathAxesMat;
    this.bioMathGroup.add(morph.group);
    this.scene.add(this.bioMathGroup);
    this.disposables.push(
      outerMemGeo,
      this.outerMembraneMat,
      innerMemGeo,
      this.innerMembraneMat,
      ...morph.disposables
    );

    this.applyThemeUniforms();
    window.addEventListener('mousemove', this.handleMouseMove, { passive: true });
    document.addEventListener('visibilitychange', this.handleVisibility);
    this.canvas.addEventListener('webglcontextlost', this.handleContextLost, false);
    this.canvas.addEventListener('webglcontextrestored', this.handleContextRestored, false);

    this.lastNow = performance.now();
    this.renderSingleFrame(0);
    this.onSnapshot({ ...this.lastSnap });
    this.rafId = requestAnimationFrame(this.tick);
  }

  private getPalette(): CoverThemePalette {
    return this.theme === 'light' ? LIGHT_COVER_PALETTE : DARK_COVER_PALETTE;
  }

  private emitSnapshotIfChanged(state: ReturnType<typeof evaluateCoverTimeline>): void {
    const next: CoverPlaybackSnapshot = {
      isPlaying: this.isPlaying,
      showCoverOverlay: state.showCoverOverlay,
      showMathWhisper: state.showMathWhisper,
      activeCaptionIndex: state.activeCaptionIndex,
    };
    if (
      next.isPlaying !== this.lastSnap.isPlaying ||
      next.showCoverOverlay !== this.lastSnap.showCoverOverlay ||
      next.showMathWhisper !== this.lastSnap.showMathWhisper ||
      next.activeCaptionIndex !== this.lastSnap.activeCaptionIndex
    ) {
      this.lastSnap = next;
      this.onSnapshot(next);
    }
  }

  private readonly tick = (now: number) => {
    if (this.isDisposed) return;
    this.rafId = requestAnimationFrame(this.tick);
    if (this.isTabHidden || this.isContextLost) return;

    const dt = Math.min(Math.max((now - this.lastNow) / 1000, 0), 0.05);
    this.lastNow = now;
    this.renderSingleFrame(dt);
  };

  private renderSingleFrame(dt: number): void {
    if (this.isContextLost) return;
    this.elapsedClock += dt;

    if (this.isPlaying) {
      this.progress += dt / COVER_DURATION_SEC;
      if (this.progress >= 1.0) {
        this.progress = 1.0;
        this.isPlaying = false;
      }
    }

    const s = evaluateCoverTimeline(this.progress);
    this.emitSnapshotIfChanged(s);

    this.smoothPtrX = lerp(this.smoothPtrX, this.pointerX, 0.055);
    this.smoothPtrY = lerp(this.smoothPtrY, this.pointerY, 0.055);

    const targetHoverMorph =
      s.showCoverOverlay && this.hoveredChapter === 2 ? 0.58 : 1.0;
    const targetHoverTrack =
      s.showCoverOverlay && this.hoveredChapter === 1 ? 1.0 : 0.0;
    const targetHoverMath =
      s.showCoverOverlay && this.hoveredChapter === 3 ? 1.0 : 0.0;
    this.smoothHoverMorph = lerp(this.smoothHoverMorph, targetHoverMorph, 0.06);
    this.smoothHoverTrack = lerp(this.smoothHoverTrack, targetHoverTrack, 0.07);
    this.smoothHoverMath = lerp(this.smoothHoverMath, targetHoverMath, 0.07);

    // Starfield
    this.starMat.uniforms.uTime.value = this.elapsedClock;
    this.starPoints.rotation.y = this.elapsedClock * 0.012 + this.smoothPtrX * 0.05;
    this.starPoints.rotation.x = this.smoothPtrY * 0.035;

    // Act 1: Earth + Magnetosphere
    this.earthGroup.visible = s.earthOpacity > 0.004;
    if (this.earthGroup.visible) {
      this.earthGroup.position.set(0.8, -2.4, s.earthShiftZ);
      this.earthGroup.scale.setScalar(s.earthScale);
      this.earthGroup.rotation.y = this.elapsedClock * 0.06;
      this.earthMat.uniforms.uTime.value = this.elapsedClock;
      this.earthMat.uniforms.uOpacity.value = s.earthOpacity;
      this.earthHaloMat.uniforms.uTime.value = this.elapsedClock;
      this.earthHaloMat.uniforms.uOpacity.value =
        s.earthOpacity * (this.theme === 'light' ? 0.18 : 0.55);
      this.magMat.uniforms.uTime.value = this.elapsedClock;
      this.magMat.uniforms.uOpacity.value = s.earthOpacity * 0.34;
    }

    // Act 1: Multi-species radiation field
    this.radiationGroup.visible = s.radiationFieldOpacity > 0.004;
    if (this.radiationGroup.visible) {
      const idxCount = this.heroBeamGeo.index ? this.heroBeamGeo.index.count : 0;
      this.heroBeamGeo.setDrawRange(0, Math.floor(s.rayProgress * idxCount));
      this.heroBeamMat.uniforms.uTime.value = this.elapsedClock;
      this.heroBeamMat.uniforms.uOpacity.value = s.radiationFieldOpacity * 0.94;
      this.deltaSpurMat.uniforms.uRayProgress.value = s.rayProgress;
      this.deltaSpurMat.uniforms.uOpacity.value = s.radiationFieldOpacity * 0.82;

      this.heroCurve.getPointAt(clamp01(s.rayProgress), this.tmpVecA);
      this.heroHeadSprite.position.copy(this.tmpVecA);
      const headScale = 1.15 + Math.sin(this.elapsedClock * 11.0) * 0.16;
      this.heroHeadSprite.scale.set(headScale, headScale, 1);
      (this.heroHeadSprite.material as THREE.SpriteMaterial).opacity = s.radiationFieldOpacity;

      this.sepStreamMat.uniforms.uTime.value = this.elapsedClock;
      this.sepStreamMat.uniforms.uOpacity.value = s.radiationFieldOpacity * 0.78;
      if (this.sepHeads.length > 0) {
        (this.sepHeads[0].sprite.material as THREE.SpriteMaterial).opacity =
          s.radiationFieldOpacity * 0.85;
      }
      for (let i = 0; i < this.sepHeads.length; i++) {
        const h = this.sepHeads[i];
        const u = (this.elapsedClock * h.speed + h.phase) % 1.0;
        h.curve.getPoint(u, this.tmpVecA);
        h.sprite.position.copy(this.tmpVecA);
      }

      this.siMat.opacity = s.radiationFieldOpacity * 0.44;

      for (let i = 0; i < this.emWaveMats.length; i++) {
        const m = this.emWaveMats[i];
        m.uniforms.uTime.value = this.elapsedClock;
        m.uniforms.uHead.value = (this.elapsedClock * (0.17 + i * 0.025) + i * 0.21) % 1.0;
        m.uniforms.uOpacity.value = s.radiationFieldOpacity * 0.58;
      }
    }

    // Transition 1 -> 2: Relativistic entry streaks
    this.tunnelGroup.visible = s.entryTunnelOpacity > 0.004;
    if (this.tunnelGroup.visible) {
      this.entryStreakMat.uniforms.uTime.value = this.elapsedClock;
      this.entryStreakMat.uniforms.uOpacity.value = s.entryTunnelOpacity * 0.72;
    }

    // Act 2: Human upper-body point cloud + chest impact
    this.humanGroup.visible = s.humanOpacity > 0.004;
    if (this.humanGroup.visible) {
      this.humanMat.uniforms.uTime.value = this.elapsedClock;
      this.humanMat.uniforms.uOpacity.value = s.humanOpacity;
      this.humanMat.uniforms.uAssemble.value = s.humanAssemble;
      this.humanMat.uniforms.uImpact.value = s.humanImpact;
      this.humanMat.uniforms.uDiveBokeh.value = s.humanDiveBokeh;

      const hBeamIdx = this.humanBeamGeo.index ? this.humanBeamGeo.index.count : 0;
      this.humanBeamGeo.setDrawRange(0, Math.floor(s.humanBeamProgress * hBeamIdx));
      this.humanBeamMat.uniforms.uTime.value = this.elapsedClock;
      this.humanBeamMat.uniforms.uOpacity.value =
        s.humanOpacity * (1.0 - s.humanDiveBokeh * 0.85) * 0.88;

      this.humanGroup.rotation.y =
        Math.sin(this.elapsedClock * 0.45) * 0.14 + this.smoothPtrX * 0.14 * s.parallaxWeight;
      (this.chestHotspot.material as THREE.SpriteMaterial).opacity =
        s.humanOpacity * s.humanImpact * 0.92;
      const hotScale = 0.8 + s.humanImpact * 1.1 + Math.sin(this.elapsedClock * 6.0) * 0.12;
      this.chestHotspot.scale.set(hotScale, hotScale, 1);
    }

    // Acts 3, 4 & 5: Membranes + Unified B-DNA <-> Locked Math Morph
    this.bioMathGroup.visible = s.bioMathOpacity > 0.004;
    if (this.bioMathGroup.visible) {
      const memVis = s.membraneOpacity > 0.004;
      this.outerMembraneMesh.visible = memVis;
      this.innerMembraneMesh.visible = memVis;
      if (memVis) {
        this.outerMembraneMesh.scale.setScalar(s.membraneScale);
        this.innerMembraneMesh.scale.setScalar(s.membraneScale * 0.96);
        this.outerMembraneMat.uniforms.uTime.value = this.elapsedClock;
        this.outerMembraneMat.uniforms.uOpacity.value = s.membraneOpacity * 0.52;
        this.outerMembraneMat.uniforms.uRipple.value = s.membraneRipple;
        this.innerMembraneMat.uniforms.uTime.value = this.elapsedClock;
        this.innerMembraneMat.uniforms.uOpacity.value = s.membraneOpacity * 0.65;
        this.innerMembraneMat.uniforms.uRipple.value = clamp01(s.membraneRipple * 1.15 - 0.1);
      }

      const helixRot = this.elapsedClock * 0.42;
      this.morphMat.uniforms.uTime.value = this.elapsedClock;
      this.morphMat.uniforms.uOpacity.value = s.bioMathOpacity;
      this.morphMat.uniforms.uHelixRot.value = helixRot;
      this.morphMat.uniforms.uBreakAmt.value = s.dsbBreakAmt;
      this.morphMat.uniforms.uRepairIn.value = s.repairIn;
      this.morphMat.uniforms.uWaveX.value = s.morphWaveX;
      this.morphMat.uniforms.uHoverMorph.value = this.smoothHoverMorph;
      this.morphMat.uniforms.uHoverTrackGlow.value = this.smoothHoverTrack;

      this.dnaTubeMat.uniforms.uHelixRot.value = helixRot;
      this.dnaTubeMat.uniforms.uBreakAmt.value = s.dsbBreakAmt;
      this.dnaTubeMat.uniforms.uWaveX.value = s.morphWaveX;
      this.dnaTubeMat.uniforms.uHoverMorph.value = this.smoothHoverMorph;
      this.dnaTubeMat.uniforms.uOpacity.value = s.bioMathOpacity * 0.3;

      this.dsbSlashMat.uniforms.uTime.value = this.elapsedClock;
      this.dsbSlashMat.uniforms.uOpacity.value = s.dsbSlashOpacity;
      this.dsbFilamentMat.uniforms.uOpacity.value = s.dsbSlashOpacity * 0.78;

      this.mathAxesMat.opacity = Math.min(
        1,
        s.axesOpacity * this.smoothHoverMorph * (1 + 0.45 * this.smoothHoverMath)
      );

      this.bioMathGroup.position.set(-4.35 * s.coverSlide, 0.28 * s.coverSlide, 0);
      this.bioMathGroup.scale.setScalar(
        lerp(1.0, 0.88, s.coverSlide) * (1 + 0.035 * this.smoothHoverMath)
      );
      this.bioMathGroup.rotation.y =
        lerp(lerp(0, -0.22, s.coverSlide), -0.08, this.smoothHoverMath) +
        this.smoothPtrX * 0.12 * s.parallaxWeight;
      this.bioMathGroup.rotation.x =
        lerp(0, 0.05, s.coverSlide) + this.smoothPtrY * 0.07 * s.parallaxWeight;
    }

    if (Math.abs(this.camera.fov - s.camFov) > 1e-4) {
      this.camera.fov = s.camFov;
      this.camera.updateProjectionMatrix();
    }
    this.camera.position.set(
      s.camPos[0] + this.smoothPtrX * 0.45 * s.parallaxWeight,
      s.camPos[1] - this.smoothPtrY * 0.28 * s.parallaxWeight,
      s.camPos[2]
    );
    this.tmpLook.set(s.camLookAt[0], s.camLookAt[1], s.camLookAt[2]);
    this.camera.lookAt(this.tmpLook);

    this.renderer.render(this.scene, this.camera);
  }

  public play(): void {
    if (this.progress >= 0.999) this.progress = 0;
    this.isPlaying = true;
    this.lastNow = performance.now();
    this.emitSnapshotIfChanged(evaluateCoverTimeline(this.progress));
  }

  public pause(): void {
    this.isPlaying = false;
    this.emitSnapshotIfChanged(evaluateCoverTimeline(this.progress));
  }

  public togglePlay(): boolean {
    if (this.isPlaying) this.pause();
    else this.play();
    return this.isPlaying;
  }

  public replay(): void {
    this.progress = 0;
    this.isPlaying = true;
    this.hoveredChapter = null;
    this.lastNow = performance.now();
    this.renderSingleFrame(0);
  }

  public setTheme(theme: 'dark' | 'light'): void {
    if (this.theme === theme) return;
    this.theme = theme;
    this.applyThemeUniforms();
    this.renderSingleFrame(0);
  }

  public setHoveredChapter(chapter: 1 | 2 | 3 | null): void {
    this.hoveredChapter = chapter;
  }

  private syncViewportSize(width: number, height: number, force = false): void {
    const w = Math.max(Math.round(width), 320);
    const h = Math.max(Math.round(height), 240);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const sizeChanged = w !== this.viewportWidth || h !== this.viewportHeight;
    const dprChanged = Math.abs(dpr - this.currentDpr) > 1e-4;
    if (!force && !sizeChanged && !dprChanged) return;

    this.viewportWidth = w;
    this.viewportHeight = h;

    if (dprChanged || force) {
      this.currentDpr = dpr;
      this.renderer.setPixelRatio(dpr);
      this.starMat.uniforms.uPixelRatio.value = dpr;
      this.humanMat.uniforms.uPixelRatio.value = dpr;
      this.morphMat.uniforms.uPixelRatio.value = dpr;
    }

    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h, false);
  }

  public resize(width: number, height: number): void {
    this.syncViewportSize(width, height, false);
  }

  private applyThemeUniforms(): void {
    const p = this.getPalette();
    this.renderer.setClearColor(p.clearHex, 1);
    this.fog.color.setHex(p.fogHex);
    const blend = this.theme === 'light' ? THREE.NormalBlending : THREE.AdditiveBlending;

    for (const mat of [this.starMat, this.humanMat, this.morphMat, this.entryStreakMat]) {
      mat.uniforms.uLightMode.value = p.lightModeFloat;
      mat.blending = blend;
      mat.needsUpdate = true;
    }

    for (const mat of [
      this.magMat,
      this.heroBeamMat,
      this.deltaSpurMat,
      this.sepStreamMat,
      this.humanBeamMat,
      this.dnaTubeMat,
      this.dsbSlashMat,
      this.dsbFilamentMat,
      ...this.emWaveMats,
    ]) {
      mat.blending = blend;
      mat.needsUpdate = true;
    }

    this.earthMat.uniforms.uLightMode.value = p.lightModeFloat;
    this.earthMat.uniforms.uCoreColor.value.set(p.earthCore);
    this.earthMat.uniforms.uRimColor.value.set(p.earthRim);
    this.earthMat.uniforms.uSunWarmColor.value.set(p.sand);

    this.earthHaloMat.uniforms.uColor.value.set(p.earthRim);
    this.earthHaloMat.uniforms.uHighlightColor.value.set(p.sand);

    this.magMat.uniforms.uColor.value.set(p.sage);
    this.magMat.uniforms.uPulseColor.value.set(p.sand);

    this.heroBeamMat.uniforms.uCoreColor.value.set(p.ink);
    this.heroBeamMat.uniforms.uEdgeColor.value.set(p.sand);
    this.humanBeamMat.uniforms.uCoreColor.value.set(p.ink);
    this.humanBeamMat.uniforms.uEdgeColor.value.set(p.sand);
    this.deltaSpurMat.uniforms.uColor.value.set(p.ember);

    this.sepStreamMat.uniforms.uColor.value.set(p.ionH);
    this.sepStreamMat.uniforms.uBrightColor.value.set(p.ink);
    this.siMat.color.set(p.sage);
    for (const m of this.emWaveMats) {
      m.uniforms.uColor.value.set(p.gamma);
    }

    const heroHeadMat = this.heroHeadSprite.material as THREE.SpriteMaterial;
    heroHeadMat.color.set(p.sand);
    heroHeadMat.blending = blend;
    heroHeadMat.needsUpdate = true;

    const chestMat = this.chestHotspot.material as THREE.SpriteMaterial;
    chestMat.color.set(p.sand);
    chestMat.blending = blend;
    chestMat.needsUpdate = true;

    if (this.sepHeads.length > 0) {
      const sepSprMat = this.sepHeads[0].sprite.material as THREE.SpriteMaterial;
      sepSprMat.color.set(p.ionH);
      sepSprMat.blending = blend;
      sepSprMat.needsUpdate = true;
    }

    this.outerMembraneMat.uniforms.uColor.value.set(p.sage);
    this.outerMembraneMat.uniforms.uHighlightColor.value.set(p.sand);
    this.innerMembraneMat.uniforms.uColor.value.set(p.sand);
    this.innerMembraneMat.uniforms.uHighlightColor.value.set(p.ink);

    this.dnaTubeMat.uniforms.uColor.value.set(p.sage);
    this.dnaTubeMat.uniforms.uEmberColor.value.set(p.ember);
    this.dsbSlashMat.uniforms.uCoreColor.value.set(p.ink);
    this.dsbSlashMat.uniforms.uEdgeColor.value.set(p.ember);
    this.dsbFilamentMat.uniforms.uColor.value.set(p.sand);
    this.mathAxesMat.color.set(p.ink);
  }

  public dispose(): void {
    this.isDisposed = true;
    cancelAnimationFrame(this.rafId);
    if (this.contextLostTimerId !== null) {
      window.clearTimeout(this.contextLostTimerId);
      this.contextLostTimerId = null;
    }
    window.removeEventListener('mousemove', this.handleMouseMove);
    document.removeEventListener('visibilitychange', this.handleVisibility);
    this.canvas.removeEventListener('webglcontextlost', this.handleContextLost, false);
    this.canvas.removeEventListener('webglcontextrestored', this.handleContextRestored, false);
    for (const d of this.disposables) {
      d.dispose();
    }
    this.renderer.dispose();
  }
}
