import { useCallback } from 'react';
import * as THREE from 'three';
import { Bdi } from '../components/Bdi';
import { EpistemicTag } from '../components/EpistemicTag';
import { ThreeStage, type ThreeSceneContext } from '../components/ThreeStage';
import type { SlideProps } from './types';

function OrbitalFallbackSvg({ cue }: { cue: number }) {
  return (
    <svg viewBox="0 0 1120 680" width="100%" height="100%" role="img" aria-label="شماتیک زمین، جو و مگنتوسفر در برابر SEP و GCR">
      {/* Off-frame solar direction indicator */}
      <text x="1080" y="72" fill="var(--sand)" fontSize="22" fontWeight="700" textAnchor="end">
        جهت تابش خورشیدی (خارج از کادر) ←
      </text>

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
      <text x="560" y="154" fill="var(--sand)" fontSize="20" textAnchor="middle">
        مدار پایین زمین (حفاظت نسبی)
      </text>

      {/* SEP paths from sunward side */}
      <path d="M 1050 220 Q 860 225, 760 150" fill="none" stroke="var(--sand)" strokeWidth="2.8" />
      <path d="M 1050 295 Q 890 300, 810 420" fill="none" stroke="var(--sand)" strokeWidth="2.8" />

      {/* GCR multi-directional straight high-energy tracks */}
      <line x1="150" y1="80" x2="430" y2="270" stroke="var(--error)" strokeWidth="2" strokeDasharray="6 4" />
      <line x1="200" y1="600" x2="450" y2="410" stroke="var(--error)" strokeWidth="2" strokeDasharray="6 4" />
      <line x1="920" y1="590" x2="670" y2="430" stroke="var(--error)" strokeWidth="2" strokeDasharray="6 4" />

      {/* Interplanetary probe marker */}
      <circle cx="150" cy="340" r="7" fill="var(--error)" />
      <text x="150" y="382" fill="var(--ink)" fontSize="20" textAnchor="middle">
        مسیر بین‌سیاره‌ای
      </text>

      {cue >= 2 ? (
        <g>
          <rect x="690" y="540" width="380" height="92" fill="var(--bg)" stroke="var(--sand)" strokeWidth="2" />
          <line x1="720" y1="586" x2="1040" y2="586" stroke="var(--sand)" strokeWidth="3" />
          <text x="880" y="566" fill="var(--sand)" fontSize="20" fontWeight="700" textAnchor="middle">
            نمونه یک ردپای تابشی در اسلاید بعد
          </text>
        </g>
      ) : null}
    </svg>
  );
}

export function Slide03Orbital({ cue, reducedMotion }: SlideProps) {
  const setupScene = useCallback((ctx: ThreeSceneContext) => {
    const { scene, camera, renderer } = ctx;
    const disposables: Array<{ dispose: () => void }> = [];

    const ambient = new THREE.AmbientLight(0xf2f0e9, 0.85);
    const dir = new THREE.DirectionalLight(0xd1b483, 1.0);
    dir.position.set(10, 4, 6);
    scene.add(ambient, dir);

    const group = new THREE.Group();
    group.position.set(-0.4, 0, 0);
    scene.add(group);

    // Matte Earth sphere
    const earthGeo = new THREE.SphereGeometry(1.45, 36, 28);
    const earthMat = new THREE.MeshStandardMaterial({
      color: 0x394039,
      roughness: 0.92,
      metalness: 0.04,
    });
    const earth = new THREE.Mesh(earthGeo, earthMat);
    group.add(earth);
    disposables.push(earthGeo, earthMat);

    // Geodetic wireframe suggestion
    const wireGeo = new THREE.SphereGeometry(1.47, 16, 12);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x70776d,
      wireframe: true,
      transparent: true,
      opacity: 0.35,
    });
    group.add(new THREE.Mesh(wireGeo, wireMat));
    disposables.push(wireGeo, wireMat);

    // Thin atmospheric shell
    const atmoGeo = new THREE.RingGeometry(1.64, 1.72, 64);
    const atmoMat = new THREE.MeshBasicMaterial({
      color: 0xc5c8c1,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.45,
    });
    group.add(new THREE.Mesh(atmoGeo, atmoMat));
    disposables.push(atmoGeo, atmoMat);

    // LEO ring
    const leoGeo = new THREE.RingGeometry(1.94, 1.97, 72);
    const leoMat = new THREE.MeshBasicMaterial({ color: 0xd1b483, side: THREE.DoubleSide });
    group.add(new THREE.Mesh(leoGeo, leoMat));
    disposables.push(leoGeo, leoMat);

    // Asymmetric magnetospheric envelope curves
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

    // Conceptual SEP trajectories (deflected arcs from sunward right)
    const sepMat = new THREE.LineBasicMaterial({ color: 0xd1b483 });
    disposables.push(sepMat);
    for (const yOff of [-1.2, 0.9, 1.6]) {
      const curve = new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(5.6, yOff, 0.2),
        new THREE.Vector3(2.5, yOff * 0.85, 0.2),
        new THREE.Vector3(1.1, yOff * 1.9, 0.2)
      );
      const g = new THREE.BufferGeometry().setFromPoints(curve.getPoints(32));
      group.add(new THREE.Line(g, sepMat));
      disposables.push(g);
    }

    // Conceptual GCR straight multi-directional trajectories
    const gcrMat = new THREE.LineDashedMaterial({ color: 0xd79d8b, dashSize: 0.24, gapSize: 0.14 });
    disposables.push(gcrMat);
    const gcrSegs = [
      [new THREE.Vector3(-4.5, 2.5, 0.3), new THREE.Vector3(-1.3, 0.6, 0.3)],
      [new THREE.Vector3(-4.2, -2.3, 0.3), new THREE.Vector3(-1.2, -0.7, 0.3)],
      [new THREE.Vector3(3.8, -2.8, 0.3), new THREE.Vector3(1.4, -0.9, 0.3)],
    ];
    for (const [a, b] of gcrSegs) {
      const g = new THREE.BufferGeometry().setFromPoints([a, b]);
      const line = new THREE.Line(g, gcrMat);
      line.computeLineDistances();
      group.add(line);
      disposables.push(g);
    }

    camera.position.set(0, 0, 8.8);
    let targetZ = 8.8;
    let targetX = -0.3;

    return {
      updateCue: (c: number) => {
        if (c === 0) {
          targetZ = 8.8;
          targetX = -0.3;
        } else if (c === 1) {
          targetZ = 5.9;
          targetX = 0.65;
        } else {
          targetZ = 7.4;
          targetX = -0.8;
        }
      },
      renderFrame: (elapsed: number) => {
        camera.position.z += (targetZ - camera.position.z) * 0.18;
        camera.position.x += (targetX - camera.position.x) * 0.18;
        earth.rotation.y = elapsed * 0.08;
        renderer.render(scene, camera);
      },
      dispose: () => {
        disposables.forEach((d) => d.dispose());
      },
    };
  }, []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between' }}>
      <div className="slide-header">
        <EpistemicTag kind="educational-schematic" detail="بخش ۱.۱ گزارش — سپر زمین و منابع تابش فضایی" />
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
          style={{
            height: '100%',
            minHeight: '420px',
            border: '1px solid var(--rule-quiet)',
            background: 'var(--bg)',
            position: 'relative',
          }}
        >
          <ThreeStage
            cue={cue}
            reducedMotion={reducedMotion}
            setupScene={setupScene}
            fallback={<OrbitalFallbackSvg cue={cue} />}
            ariaLabel="نمایش سه‌بعدی شماتیک زمین، مگنتوسفر و میدان‌های SEP و GCR"
          />
          {cue >= 2 ? (
            <div
              style={{
                position: 'absolute',
                left: '24px',
                bottom: '24px',
                background: 'var(--surface)',
                border: '1px solid var(--sand)',
                padding: '12px 18px',
                fontSize: '20px',
              }}
            >
              <div style={{ color: 'var(--sand)', fontWeight: 700, marginBottom: '6px' }}>
                جداسازی یک ردپای نمونه برای سنجش کمی (اسلاید ۴)
              </div>
              <svg viewBox="0 0 320 26" width="320" height="26" aria-hidden="true">
                <line x1="8" y1="13" x2="300" y2="13" stroke="var(--sand)" strokeWidth="3" />
                <circle cx="95" cy="13" r="4" fill="var(--ink)" />
                <circle cx="170" cy="13" r="4" fill="var(--ink)" />
                <circle cx="245" cy="13" r="4" fill="var(--ink)" />
              </svg>
            </div>
          ) : null}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
          <div style={{ borderInlineStart: '3px solid var(--sand)', paddingInlineStart: '16px' }}>
            <div style={{ fontSize: '24px', fontWeight: 700, color: 'var(--sand)' }}>
              <Bdi>SEP</Bdi>: افزایش‌های مقطعی، عمدتاً پروتون
            </div>
            <div style={{ fontSize: '20px', color: 'var(--ink-2)', marginTop: '4px' }}>
              در رویدادهای خورشیدی؛ همراه با الکترون و برخی یون‌های سنگین.
            </div>
          </div>

          <div style={{ borderInlineStart: '3px solid var(--error)', paddingInlineStart: '16px' }}>
            <div style={{ fontSize: '24px', fontWeight: 700, color: 'var(--error)' }}>
              <Bdi>GCR</Bdi>: نسبتاً پیوسته، عمدتاً پروتون و هلیوم با سهم کم یون‌های سنگین
            </div>
            <div style={{ fontSize: '20px', color: 'var(--ink-2)', marginTop: '4px' }}>
              هسته‌های پرانرژی <Bdi>HZE</Bdi> (مانند آهن و سیلیکون) با فراوانی کمتر اما آسیب پیچیده‌تر.
            </div>
          </div>

          <div style={{ borderInlineStart: '3px solid var(--sage)', paddingInlineStart: '16px' }}>
            <div style={{ fontSize: '24px', fontWeight: 700, color: 'var(--sage)' }}>
              حفاظت نسبی در مدار پایین زمین
            </div>
            <div style={{ fontSize: '20px', color: 'var(--ink-2)', marginTop: '4px' }}>
              میدان مغناطیسی بخشی از ذرات باردار را منحرف می‌کند (نه فوتون‌ها را) و جو زمین دوز سطح را کاهش می‌دهد.
            </div>
          </div>
        </div>
      </div>

      <div className="caveat-line">
        میدان واقعی فضا مختلط و طولانی‌مدت است؛ آزمایش‌ها پرتودهی کنترل‌شده دارند.
      </div>
    </div>
  );
}
