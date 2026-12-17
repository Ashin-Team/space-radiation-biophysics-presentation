import { useCallback, useState } from 'react';
import * as THREE from 'three';
import { Bdi } from '../components/Bdi';
import { EpistemicTag } from '../components/EpistemicTag';
import { SvgTextFa } from '../components/SvgText';
import { ThreeStage, type ThreeSceneContext } from '../components/ThreeStage';
import type { SlideProps } from './types';

function OrbitalFallbackSvg() {
  return (
    <svg viewBox="0 0 1120 680" width="100%" height="100%" role="img" aria-label="شماتیک زمین، جو و مگنتوسفر در برابر SEP و GCR">
      {/* Solar direction indicator */}
      <SvgTextFa x="1080" y="68" fill="var(--sand)" fontSize="22" fontWeight="700" textAnchor="start">
        جهت تابش خورشیدی (خارج از کادر) ←
      </SvgTextFa>

      {/* Asymmetric magnetosphere */}
      <path
        d="M 830 340 C 830 140, 560 95, 110 155 M 830 340 C 830 540, 560 585, 110 525"
        fill="none"
        stroke="var(--sage)"
        strokeWidth="2.5"
        strokeDasharray="8 6"
      />
      {/* Atmosphere shell */}
      <circle cx="560" cy="340" r="154" fill="none" stroke="var(--ink-2)" strokeWidth="2" strokeDasharray="3 4" />
      {/* Matte Earth cross-section */}
      <circle cx="560" cy="340" r="126" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2.5" />
      {/* LEO ring */}
      <circle cx="560" cy="340" r="172" fill="none" stroke="var(--sand)" strokeWidth="1.5" />
      <rect x="414" y="102" width="292" height="36" rx="4" fill="var(--bg)" fillOpacity="0.92" stroke="var(--sand)" strokeWidth="1" />
      <SvgTextFa x="560" y="126" fill="var(--sand)" fontSize="20" fontWeight="600" textAnchor="middle">
        مدار پایین زمین (حفاظت نسبی)
      </SvgTextFa>

      {/* SEP paths */}
      <path d="M 1050 220 Q 860 225, 760 150" fill="none" stroke="var(--sand)" strokeWidth="2.8" />
      <path d="M 1050 295 Q 890 300, 810 420" fill="none" stroke="var(--sand)" strokeWidth="2.8" />

      {/* GCR multi-directional tracks */}
      <line x1="150" y1="80" x2="430" y2="270" stroke="var(--error)" strokeWidth="2" strokeDasharray="6 4" className="anim-track-flow" />
      <line x1="200" y1="600" x2="450" y2="410" stroke="var(--error)" strokeWidth="2" strokeDasharray="6 4" className="anim-track-flow" />
      <line x1="920" y1="590" x2="670" y2="430" stroke="var(--error)" strokeWidth="2" strokeDasharray="6 4" className="anim-track-flow" />

      {/* Interplanetary marker */}
      <circle cx="150" cy="340" r="7" fill="var(--error)" className="anim-pulse" />
      <SvgTextFa x="150" y="382" fill="var(--ink)" fontSize="20" textAnchor="middle">
        مسیر بین‌سیاره‌ای
      </SvgTextFa>

      <g>
        <rect x="690" y="546" width="380" height="90" fill="var(--bg)" stroke="var(--sand)" strokeWidth="1.8" />
        <line x1="720" y1="596" x2="1040" y2="596" stroke="var(--sand)" strokeWidth="3" strokeDasharray="10 6" className="anim-track-flow" />
        <SvgTextFa x="880" y="574" fill="var(--sand)" fontSize="20" fontWeight="700" textAnchor="middle">
          یک ردپای ذره برای تحلیل کمی
        </SvgTextFa>
      </g>
    </svg>
  );
}

export function Slide03Orbital({ cue, reducedMotion, theme }: SlideProps) {
  const [leoZoom, setLeoZoom] = useState(false);

  const setupScene = useCallback((ctx: ThreeSceneContext) => {
    const { scene, camera, renderer } = ctx;
    const disposables: Array<{ dispose: () => void }> = [];

    const ambient = new THREE.AmbientLight(0xf2f0e9, 0.85);
    const dir = new THREE.DirectionalLight(0xd1b483, 1.0);
    dir.position.set(10, 4, 6);
    scene.add(ambient, dir);

    const group = new THREE.Group();
    group.position.set(-0.35, 0, 0);
    scene.add(group);

    const earthGeo = new THREE.SphereGeometry(1.45, 36, 28);
    const earthMat = new THREE.MeshStandardMaterial({
      color: 0x394039,
      roughness: 0.92,
      metalness: 0.04,
    });
    const earth = new THREE.Mesh(earthGeo, earthMat);
    group.add(earth);
    disposables.push(earthGeo, earthMat);

    const wireGeo = new THREE.SphereGeometry(1.47, 16, 12);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x70776d,
      wireframe: true,
      transparent: true,
      opacity: 0.35,
    });
    group.add(new THREE.Mesh(wireGeo, wireMat));
    disposables.push(wireGeo, wireMat);

    const atmoGeo = new THREE.RingGeometry(1.64, 1.72, 64);
    const atmoMat = new THREE.MeshBasicMaterial({
      color: 0xc5c8c1,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.45,
    });
    group.add(new THREE.Mesh(atmoGeo, atmoMat));
    disposables.push(atmoGeo, atmoMat);

    const leoGeo = new THREE.RingGeometry(1.94, 1.97, 72);
    const leoMat = new THREE.MeshBasicMaterial({ color: 0xd1b483, side: THREE.DoubleSide });
    group.add(new THREE.Mesh(leoGeo, leoMat));
    disposables.push(leoGeo, leoMat);

    const magMat = new THREE.LineBasicMaterial({ color: 0x9dae9a, transparent: true, opacity: 0.8 });
    disposables.push(magMat);
    for (const sign of [-1, 1]) {
      const pts: THREE.Vector3[] = [];
      for (let i = 0; i <= 40; i++) {
        const t = i / 40;
        const x = 2.6 - t * 7.2;
        const y = sign * (1.2 + Math.sin(t * Math.PI * 0.72) * 1.45);
        pts.push(new THREE.Vector3(x, y, 0));
      }
      const g = new THREE.BufferGeometry().setFromPoints(pts);
      group.add(new THREE.Line(g, magMat));
      disposables.push(g);
    }

    const sepMat = new THREE.LineBasicMaterial({ color: 0xd1b483 });
    const sepBeadMat = new THREE.MeshBasicMaterial({ color: 0xd1b483 });
    const beadGeo = new THREE.SphereGeometry(0.065, 10, 10);
    disposables.push(sepMat, sepBeadMat, beadGeo);
    const sepBeads: Array<{ mesh: THREE.Mesh; curve: THREE.QuadraticBezierCurve3; offset: number }> = [];
    for (const [idx, yOff] of [-1.2, 0.9, 1.6].entries()) {
      const curve = new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(5.6, yOff, 0.2),
        new THREE.Vector3(2.5, yOff * 0.85, 0.2),
        new THREE.Vector3(1.1, yOff * 1.9, 0.2)
      );
      const g = new THREE.BufferGeometry().setFromPoints(curve.getPoints(32));
      group.add(new THREE.Line(g, sepMat));
      disposables.push(g);

      const bead = new THREE.Mesh(beadGeo, sepBeadMat);
      group.add(bead);
      sepBeads.push({ mesh: bead, curve, offset: idx * 0.33 });
    }

    const gcrMat = new THREE.LineDashedMaterial({ color: 0xd79d8b, dashSize: 0.24, gapSize: 0.14 });
    const gcrBeadMat = new THREE.MeshBasicMaterial({ color: 0xd79d8b });
    disposables.push(gcrMat, gcrBeadMat);
    const gcrSegs = [
      [new THREE.Vector3(-4.5, 2.5, 0.3), new THREE.Vector3(-1.3, 0.6, 0.3)],
      [new THREE.Vector3(-4.2, -2.3, 0.3), new THREE.Vector3(-1.2, -0.7, 0.3)],
      [new THREE.Vector3(3.8, -2.8, 0.3), new THREE.Vector3(1.4, -0.9, 0.3)],
    ];
    const gcrBeads: Array<{ mesh: THREE.Mesh; a: THREE.Vector3; b: THREE.Vector3; offset: number }> = [];
    for (const [idx, [a, b]] of gcrSegs.entries()) {
      const g = new THREE.BufferGeometry().setFromPoints([a, b]);
      const line = new THREE.Line(g, gcrMat);
      line.computeLineDistances();
      group.add(line);
      disposables.push(g);

      const bead = new THREE.Mesh(beadGeo, gcrBeadMat);
      group.add(bead);
      gcrBeads.push({ mesh: bead, a, b, offset: idx * 0.35 });
    }

    camera.position.set(-0.3, 0, 8.6);
    let targetZ = 8.6;
    let targetX = -0.3;

    return {
      updateCue: (c: number) => {
        if (c === 1) {
          targetZ = 5.8;
          targetX = 0.55;
        } else {
          targetZ = 8.6;
          targetX = -0.3;
        }
      },
      updateTheme: (mode: 'dark' | 'light') => {
        if (mode === 'light') {
          earthMat.color.setHex(0x6b7369);
          wireMat.color.setHex(0x4e544c);
          atmoMat.color.setHex(0x6a7167);
          leoMat.color.setHex(0x8d652b);
          magMat.color.setHex(0x4b6650);
          sepMat.color.setHex(0x8d652b);
          sepBeadMat.color.setHex(0x8d652b);
          gcrMat.color.setHex(0xa64d3a);
          gcrBeadMat.color.setHex(0xa64d3a);
        } else {
          earthMat.color.setHex(0x394039);
          wireMat.color.setHex(0x70776d);
          atmoMat.color.setHex(0xc5c8c1);
          leoMat.color.setHex(0xd1b483);
          magMat.color.setHex(0x9dae9a);
          sepMat.color.setHex(0xd1b483);
          sepBeadMat.color.setHex(0xd1b483);
          gcrMat.color.setHex(0xd79d8b);
          gcrBeadMat.color.setHex(0xd79d8b);
        }
      },
      renderFrame: (elapsed: number) => {
        camera.position.z += (targetZ - camera.position.z) * 0.14;
        camera.position.x += (targetX - camera.position.x) * 0.14;
        earth.rotation.y = elapsed * 0.12;
        for (const sb of sepBeads) {
          const u = (elapsed * 0.28 + sb.offset) % 1;
          sb.mesh.position.copy(sb.curve.getPoint(u));
        }
        for (const gb of gcrBeads) {
          const u = (elapsed * 0.36 + gb.offset) % 1;
          gb.mesh.position.lerpVectors(gb.a, gb.b, u);
        }
        renderer.render(scene, camera);
      },
      dispose: () => {
        disposables.forEach((d) => d.dispose());
      },
    };
  }, []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between', gap: '12px' }}>
      <div className="slide-header anim-enter" style={{ marginBottom: '6px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <EpistemicTag kind="educational-schematic" detail="سپر مغناطیسی زمین و میدان‌های تابش فضایی" />
          <button
            type="button"
            className="stage-action-btn"
            aria-pressed={leoZoom}
            onClick={() => setLeoZoom((v) => !v)}
            style={{ fontSize: '18px', padding: '6px 14px' }}
          >
            {leoZoom ? 'نمای کلی مگنتوسفر' : 'بزرگ‌نمایی مدار پایین (LEO)'}
          </button>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '24px' }}>
          <h1 className="slide-title">بیرون از سپر زمین</h1>
          <span className="slide-subtitle" style={{ color: 'var(--sand)' }}>
            دو میدان تابشی متفاوت: <Bdi>SEP</Bdi> و <Bdi>GCR</Bdi>
          </span>
        </div>
      </div>

      <div
        style={{
          flex: 1,
          minHeight: 0,
          display: 'grid',
          gridTemplateColumns: '1.35fr 0.65fr',
          gap: '32px',
          alignItems: 'center',
        }}
        className="slide-grid-2col"
      >
        <div
          className="anim-stagger-1"
          style={{
            height: '100%',
            minHeight: '420px',
            border: '1px solid var(--rule-quiet)',
            background: 'var(--bg)',
            position: 'relative',
          }}
        >
          <ThreeStage
            cue={leoZoom ? 1 : cue}
            reducedMotion={reducedMotion}
            theme={theme}
            setupScene={setupScene}
            fallback={<OrbitalFallbackSvg />}
            ariaLabel="نمایش سه‌بعدی شماتیک زمین، مگنتوسفر و میدان‌های SEP و GCR"
          />
          <div
            style={{
              position: 'absolute',
              left: '20px',
              bottom: '20px',
              background: 'var(--surface)',
              border: '1px solid var(--sand)',
              padding: '10px 16px',
              fontSize: '19px',
            }}
          >
            <div style={{ color: 'var(--sand)', fontWeight: 700, marginBottom: '6px' }}>
              جداسازی یک ردپای نمونه برای سنجش کمی
            </div>
            <svg viewBox="0 0 320 24" width="300" height="22" aria-hidden="true">
              <line x1="8" y1="12" x2="310" y2="12" stroke="var(--sand)" strokeWidth="2.6" strokeDasharray="10 6" className="anim-track-flow" />
              <circle cx="95" cy="12" r="4.5" fill="var(--ink)" />
              <circle cx="170" cy="12" r="4.5" fill="var(--ink)" />
              <circle cx="245" cy="12" r="4.5" fill="var(--ink)" />
            </svg>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div className="anim-stagger-2" style={{ borderInlineStart: '3px solid var(--sand)', paddingInlineStart: '16px' }}>
            <div style={{ fontSize: '24px', fontWeight: 700, color: 'var(--sand)' }}>
              <Bdi>SEP</Bdi>: افزایش‌های مقطعی، عمدتاً پروتون
            </div>
            <div style={{ fontSize: '20px', color: 'var(--ink-2)', marginTop: '4px' }}>
              در رویدادهای خورشیدی؛ همراه با الکترون و برخی یون‌های سنگین.
            </div>
          </div>

          <div className="anim-stagger-3" style={{ borderInlineStart: '3px solid var(--error)', paddingInlineStart: '16px' }}>
            <div style={{ fontSize: '24px', fontWeight: 700, color: 'var(--error)' }}>
              <Bdi>GCR</Bdi>: نسبتاً پیوسته، عمدتاً پروتون و هلیوم
            </div>
            <div style={{ fontSize: '20px', color: 'var(--ink-2)', marginTop: '4px' }}>
              با سهم کوچک‌تر اما اثرگذار از هسته‌های سنگین پرانرژی <Bdi>HZE</Bdi> (مانند آهن و سیلیکون).
            </div>
          </div>

          <div className="anim-stagger-4" style={{ borderInlineStart: '3px solid var(--sage)', paddingInlineStart: '16px' }}>
            <div style={{ fontSize: '24px', fontWeight: 700, color: 'var(--sage)' }}>
              حفاظت نسبی در مدار پایین زمین
            </div>
            <div style={{ fontSize: '20px', color: 'var(--ink-2)', marginTop: '4px' }}>
              میدان مغناطیسی بخشی از ذرات باردار را منحرف می‌کند (نه فوتون‌ها را) و جو زمین دوز سطح را کاهش می‌دهد.
            </div>
          </div>
        </div>
      </div>

      <div className="caveat-line anim-stagger-5">
        میدان واقعی فضا مختلط و طولانی‌مدت است؛ آزمایش‌های سلولی پرتودهی حاد کنترل‌شده دارند.
      </div>
    </div>
  );
}
