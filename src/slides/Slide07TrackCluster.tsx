import { useCallback, useState } from 'react';
import * as THREE from 'three';
import { Bdi } from '../components/Bdi';
import { EpistemicTag } from '../components/EpistemicTag';
import { SvgTextFa, SvgTextLtr } from '../components/SvgText';
import { ThreeStage, type ThreeSceneContext } from '../components/ThreeStage';
import type { SlideProps } from './types';

// Deterministic illustrative marks (equal count = 20 in each equal volume)
const SPARSE_MARKS: Array<[number, number, number]> = [
  [-2.6, 0.7, 0.5], [-2.1, -0.5, -0.4], [-1.7, 0.2, 0.6], [-2.9, -0.2, 0.1], [-1.3, 0.8, -0.5],
  [-2.3, 0.5, -0.7], [-1.9, -0.8, 0.4], [-1.4, -0.3, -0.2], [-2.7, 0.1, -0.6], [-2.0, 0.9, 0.2],
  [-1.5, 0.4, 0.7], [-2.5, -0.7, 0.5], [-1.2, -0.6, 0.1], [-2.8, 0.6, -0.1], [-1.8, 0.1, -0.7],
  [-2.2, -0.2, 0.7], [-1.6, 0.7, 0.0], [-2.4, -0.4, -0.6], [-1.3, 0.0, 0.4], [-2.0, -0.6, -0.1],
];

const DENSE_MARKS: Array<[number, number, number]> = [
  [1.25, 0.04, 0.05], [1.38, -0.06, 0.02], [1.50, 0.05, -0.04], [1.62, -0.03, 0.06], [1.74, 0.02, -0.02],
  [1.86, 0.07, 0.03], [1.96, -0.05, -0.05], [2.04, 0.01, 0.04], [2.12, -0.04, -0.02], [2.20, 0.06, 0.01],
  [2.28, -0.02, 0.05], [2.36, 0.03, -0.04], [2.44, -0.06, 0.02], [2.52, 0.05, 0.03], [2.60, -0.01, -0.05],
  [2.68, 0.04, 0.02], [2.76, -0.04, 0.04], [2.84, 0.02, -0.03], [2.92, -0.03, 0.01], [3.00, 0.01, -0.02],
];

function TrackClusterFallback() {
  return (
    <svg viewBox="0 0 1120 480" width="100%" height="100%" role="img" aria-label="مقایسه رسوب پراکنده و متراکم در دو حجم هم‌اندازه">
      {/* Left volume: sparse */}
      <rect x="60" y="74" width="440" height="330" fill="var(--surface)" stroke="var(--sage)" strokeWidth="2" />
      <line x1="60" y1="239" x2="500" y2="239" stroke="var(--ink-2)" strokeWidth="3" />
      {SPARSE_MARKS.map(([x, y], idx) => (
        <circle key={idx} cx={280 + (x + 2.0) * 180} cy={239 + y * 140} r="6.5" fill="var(--sage)" />
      ))}

      {/* Right volume: concentrated */}
      <rect x="620" y="74" width="440" height="330" fill="var(--surface)" stroke="var(--sand)" strokeWidth="2" />
      <line x1="620" y1="239" x2="1060" y2="239" stroke="var(--ink-2)" strokeWidth="3" />
      {DENSE_MARKS.map(([x, y], idx) => (
        <circle key={idx} cx={660 + (x - 1.2) * 190} cy={239 + y * 160} r="6.5" fill="var(--sand)" />
      ))}
      <rect x="745" y="197" width="160" height="84" fill="none" stroke="var(--error)" strokeWidth="2.5" strokeDasharray="5 3" className="anim-pulse" />
    </svg>
  );
}

export function Slide07TrackCluster({ reducedMotion, theme }: SlideProps) {
  const [viewMode, setViewMode] = useState<'side' | 'top'>('side');

  const setupScene = useCallback((ctx: ThreeSceneContext) => {
    const { scene, camera, renderer } = ctx;
    const disposables: Array<{ dispose: () => void }> = [];

    scene.add(new THREE.AmbientLight(0xf2f0e9, 0.95));

    const worldGroup = new THREE.Group();
    scene.add(worldGroup);

    const boxGeo = new THREE.BoxGeometry(2.1, 1.8, 1.6);
    const edgesGeo = new THREE.EdgesGeometry(boxGeo);
    const edgeSage = new THREE.LineBasicMaterial({ color: 0x9dae9a });
    const edgeSand = new THREE.LineBasicMaterial({ color: 0xd1b483 });

    const leftBox = new THREE.LineSegments(edgesGeo, edgeSage);
    leftBox.position.set(-2.0, 0, 0);
    const rightBox = new THREE.LineSegments(edgesGeo, edgeSand);
    rightBox.position.set(2.0, 0, 0);
    worldGroup.add(leftBox, rightBox);
    disposables.push(boxGeo, edgesGeo, edgeSage, edgeSand);

    // Intersecting schematic DNA axis across both volumes
    const dnaMat = new THREE.MeshBasicMaterial({ color: 0xf2f0e9 });
    const dnaGeo = new THREE.CylinderGeometry(0.035, 0.035, 2.2, 10);
    const dnaLeft = new THREE.Mesh(dnaGeo, dnaMat);
    dnaLeft.rotation.z = Math.PI / 2;
    dnaLeft.position.set(-2.0, 0, 0);
    const dnaRight = new THREE.Mesh(dnaGeo, dnaMat);
    dnaRight.rotation.z = Math.PI / 2;
    dnaRight.position.set(2.0, 0, 0);
    worldGroup.add(dnaLeft, dnaRight);
    disposables.push(dnaGeo, dnaMat);

    // Equal 20 marks in each equal volume
    const dotGeo = new THREE.SphereGeometry(0.058, 10, 10);
    const matSage = new THREE.MeshBasicMaterial({ color: 0x9dae9a });
    const matSand = new THREE.MeshBasicMaterial({ color: 0xd1b483 });
    disposables.push(dotGeo, matSage, matSand);

    const dotMeshes: Array<{ mesh: THREE.Mesh; base: [number, number, number]; phase: number }> = [];
    SPARSE_MARKS.forEach(([x, y, z], idx) => {
      const m = new THREE.Mesh(dotGeo, matSage);
      m.position.set(x, y, z);
      worldGroup.add(m);
      dotMeshes.push({ mesh: m, base: [x, y, z], phase: idx * 0.45 });
    });
    DENSE_MARKS.forEach(([x, y, z], idx) => {
      const m = new THREE.Mesh(dotGeo, matSand);
      m.position.set(x, y, z);
      worldGroup.add(m);
      dotMeshes.push({ mesh: m, base: [x, y, z], phase: idx * 0.45 + 1.2 });
    });

    camera.position.set(0, 0.55, 7.8);
    const targetPos = new THREE.Vector3(0, 0.55, 7.8);

    return {
      updateCue: (c: number) => {
        if (c === 1) {
          targetPos.set(0, 5.6, 2.7);
        } else {
          targetPos.set(0, 0.55, 7.8);
        }
      },
      updateTheme: (mode: 'dark' | 'light') => {
        if (mode === 'light') {
          edgeSage.color.setHex(0x4b6650);
          edgeSand.color.setHex(0x8d652b);
          matSage.color.setHex(0x4b6650);
          matSand.color.setHex(0x8d652b);
          dnaMat.color.setHex(0x282c27);
        } else {
          edgeSage.color.setHex(0x9dae9a);
          edgeSand.color.setHex(0xd1b483);
          matSage.color.setHex(0x9dae9a);
          matSand.color.setHex(0xd1b483);
          dnaMat.color.setHex(0xf2f0e9);
        }
      },
      renderFrame: (elapsed: number) => {
        const swayX = Math.sin(elapsed * 0.45) * 0.16;
        camera.position.lerp(targetPos, 0.15);
        camera.lookAt(swayX * 0.3, 0, 0);
        worldGroup.rotation.y = Math.sin(elapsed * 0.35) * 0.08;
        for (const item of dotMeshes) {
          item.mesh.position.y = item.base[1] + Math.sin(elapsed * 1.6 + item.phase) * 0.015;
        }
        renderer.render(scene, camera);
      },
      dispose: () => disposables.forEach((d) => d.dispose()),
    };
  }, []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between', gap: '12px' }}>
      <div className="slide-header anim-enter" style={{ marginBottom: '4px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
          <EpistemicTag kind="educational-schematic" detail="توزیع مکانی آسیب در دو حجم برابر" />
          <div style={{ display: 'flex', gap: '8px' }}>
            <button
              type="button"
              className="stage-action-btn"
              aria-pressed={viewMode === 'side'}
              onClick={() => setViewMode('side')}
              style={{ fontSize: '18px', padding: '6px 14px' }}
            >
              نمای جانبی دو حجم
            </button>
            <button
              type="button"
              className="stage-action-btn"
              aria-pressed={viewMode === 'top'}
              onClick={() => setViewMode('top')}
              style={{ fontSize: '18px', padding: '6px 14px' }}
            >
              مقطع عرضی بالا
            </button>
          </div>
        </div>
        <h1 className="slide-title">هندسه آسیب: پراکنده یا خوشه‌ای؟</h1>
      </div>

      <div
        style={{
          flex: 1,
          minHeight: 0,
          display: 'grid',
          gridTemplateColumns: '1.12fr 0.88fr',
          gap: '28px',
          alignItems: 'stretch',
        }}
        className="slide-grid-2col"
      >
        {/* Left/Right Three.js volume comparison */}
        <div
          className="anim-stagger-1"
          style={{
            height: '100%',
            minHeight: '380px',
            border: '1px solid var(--rule-quiet)',
            background: 'var(--bg)',
            position: 'relative',
          }}
        >
          <ThreeStage
            cue={viewMode === 'top' ? 1 : 0}
            reducedMotion={reducedMotion}
            theme={theme}
            setupScene={setupScene}
            fallback={<TrackClusterFallback />}
            ariaLabel="مقایسه دو حجم مساوی با ۲۰ علامت پراکنده در سمت چپ و ۲۰ علامت متمرکز در سمت راست"
          />
          {/* CRITICAL: dir="ltr" aligns Left span with Left (-2.0) sparse volume and Right span with Right (+2.0) dense volume */}
          <div
            dir="ltr"
            style={{
              position: 'absolute',
              top: '14px',
              left: '24px',
              right: '24px',
              display: 'flex',
              justifyContent: 'space-between',
              pointerEvents: 'none',
              fontSize: '21px',
              fontWeight: 700,
              gap: '16px',
            }}
          >
            <span dir="rtl" style={{ color: 'var(--sage)' }}>
              رسوب پراکنده‌تر (۲۰ علامت نمونه)
            </span>
            <span dir="rtl" style={{ color: 'var(--sand)' }}>
              رسوب متراکم‌تر (۲۰ علامت نمونه)
            </span>
          </div>
          <div
            style={{
              position: 'absolute',
              bottom: '12px',
              right: '20px',
              fontSize: '18px',
              color: 'var(--ink-2)',
            }}
          >
            {viewMode === 'top' ? 'مقطع بالا برای مقایسه چگالی فضایی' : 'دو حجم برابر با شمارش یکسان علامت‌های آموزشی'}
          </div>
        </div>

        {/* Zoomed cluster explanation panel */}
        <div
          className="anim-stagger-2"
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
            minHeight: 0,
            border: '1px solid var(--sand)',
            borderRadius: 'var(--radius-card)',
            background: 'var(--surface)',
            padding: '22px',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '24px', fontWeight: 700, color: 'var(--sand)' }}>
              نمای نزدیک خوشه ضایعات
            </span>
            <span style={{ fontSize: '18px', color: 'var(--ink-2)' }}>هم‌مقیاس نیست</span>
          </div>

          <div style={{ flex: 1, minHeight: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg
              viewBox="0 0 640 300"
              width="100%"
              height="100%"
              preserveAspectRatio="xMidYMid meet"
              role="img"
              aria-label="شماتیک آسیب خوشه‌ای شامل SSB، DSB و آسیب باز در چند نانومتر"
            >
              <line x1="110" y1="48" x2="530" y2="48" stroke="var(--sand)" strokeWidth="2.2" />
              <line x1="110" y1="36" x2="110" y2="60" stroke="var(--sand)" strokeWidth="2.2" />
              <line x1="530" y1="36" x2="530" y2="60" stroke="var(--sand)" strokeWidth="2.2" />
              <SvgTextFa x="320" y="30" fill="var(--sand)" fontSize="21" fontWeight="700" textAnchor="middle">
                چند نانومتر (یک تا دو دور مارپیچ)
              </SvgTextFa>

              {/* DNA rails */}
              <line x1="55" y1="120" x2="208" y2="120" stroke="var(--ink)" strokeWidth="5.5" />
              <line x1="242" y1="120" x2="365" y2="120" stroke="var(--ink)" strokeWidth="5.5" />
              <line x1="395" y1="120" x2="585" y2="120" stroke="var(--ink)" strokeWidth="5.5" />

              <line x1="55" y1="204" x2="375" y2="204" stroke="var(--ink)" strokeWidth="5.5" />
              <line x1="405" y1="204" x2="585" y2="204" stroke="var(--ink)" strokeWidth="5.5" />

              {[96, 148, 198, 260, 310, 428, 480, 532].map((rx) => (
                <line key={rx} x1={rx} y1="125" x2={rx} y2="199" stroke="var(--rule-strong)" strokeWidth="3.2" />
              ))}

              {/* SSB + Base damage + DSB inside one cluster */}
              <circle cx="225" cy="120" r="12" fill="none" stroke="var(--sage)" strokeWidth="2.8" className="anim-pulse" />
              <polygon points="310,148 324,162 310,176 296,162" fill="var(--sand)" />
              <rect x="358" y="102" width="54" height="120" rx="4" fill="none" stroke="var(--error)" strokeWidth="2.4" />

              <SvgTextLtr x="225" y="264" fill="var(--sage)" fontSize="20" fontWeight="700" textAnchor="middle">
                SSB
              </SvgTextLtr>
              <SvgTextFa x="310" y="264" fill="var(--sand)" fontSize="20" fontWeight="700" textAnchor="middle">
                آسیب باز
              </SvgTextFa>
              <SvgTextLtr x="385" y="264" fill="var(--error)" fontSize="20" fontWeight="700" textAnchor="middle">
                DSB
              </SvgTextLtr>
            </svg>
          </div>

          <div style={{ fontSize: '21px', lineHeight: 1.6, color: 'var(--ink)' }}>
            فشردگی ضایعات باعث می‌شود آنزیم‌های ترمیم هنگام پردازش یک ضایعه، با ضایعه مجاور روبه‌رو شوند یا واسطه ترمیمی،{' '}
            <Bdi>DSB</Bdi> جدید ایجاد کند.
          </div>
        </div>
      </div>

      <div className="takeaway-line anim-stagger-3" style={{ fontSize: '23px' }}>
        <Bdi>LET</Bdi> بالا معمولاً احتمال و پیچیدگی آسیب خوشه‌ای را افزایش می‌دهد؛ اما تنها عامل تعیین‌کننده نیست.
      </div>
    </div>
  );
}
