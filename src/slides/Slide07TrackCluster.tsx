import { useCallback } from 'react';
import * as THREE from 'three';
import { Bdi } from '../components/Bdi';
import { EpistemicTag } from '../components/EpistemicTag';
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

function TrackClusterFallback({ cue }: { cue: number }) {
  return (
    <svg viewBox="0 0 1120 520" width="100%" height="100%" role="img" aria-label="مقایسه رسوب پراکنده و متراکم در دو حجم هم‌اندازه">
      {/* Left volume: sparse */}
      <rect x="60" y="70" width="440" height="320" fill="var(--surface)" stroke="var(--sage)" strokeWidth="2" />
      <text x="280" y="48" fill="var(--sage)" fontSize="24" fontWeight="700" textAnchor="middle">
        رسوب پراکنده‌تر (۲۰ علامت نمونه)
      </text>
      <line x1="60" y1="230" x2="500" y2="230" stroke="var(--ink-2)" strokeWidth="3" />
      {SPARSE_MARKS.map(([x, y], idx) => (
        <circle key={idx} cx={280 + (x + 2.0) * 180} cy={230 + y * 140} r="6" fill="var(--sage)" />
      ))}

      {/* Right volume: concentrated */}
      <rect x="620" y="70" width="440" height="320" fill="var(--surface)" stroke="var(--sand)" strokeWidth="2" />
      <text x="840" y="48" fill="var(--sand)" fontSize="24" fontWeight="700" textAnchor="middle">
        رسوب متراکم‌تر (۲۰ علامت نمونه)
      </text>
      <line x1="620" y1="230" x2="1060" y2="230" stroke="var(--ink-2)" strokeWidth="3" />
      {DENSE_MARKS.map(([x, y], idx) => (
        <circle key={idx} cx={660 + (x - 1.2) * 190} cy={230 + y * 160} r="6" fill="var(--sand)" />
      ))}
      {cue >= 2 ? (
        <rect x="745" y="188" width="160" height="84" fill="none" stroke="var(--error)" strokeWidth="2.5" strokeDasharray="5 3" />
      ) : null}
    </svg>
  );
}

export function Slide07TrackCluster({ cue, reducedMotion }: SlideProps) {
  const setupScene = useCallback((ctx: ThreeSceneContext) => {
    const { scene, camera, renderer } = ctx;
    const disposables: Array<{ dispose: () => void }> = [];

    scene.add(new THREE.AmbientLight(0xf2f0e9, 0.95));

    const boxGeo = new THREE.BoxGeometry(2.1, 1.8, 1.6);
    const edgesGeo = new THREE.EdgesGeometry(boxGeo);
    const edgeSage = new THREE.LineBasicMaterial({ color: 0x9dae9a });
    const edgeSand = new THREE.LineBasicMaterial({ color: 0xd1b483 });

    const leftBox = new THREE.LineSegments(edgesGeo, edgeSage);
    leftBox.position.set(-2.0, 0, 0);
    const rightBox = new THREE.LineSegments(edgesGeo, edgeSand);
    rightBox.position.set(2.0, 0, 0);
    scene.add(leftBox, rightBox);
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
    scene.add(dnaLeft, dnaRight);
    disposables.push(dnaGeo, dnaMat);

    // Equal 20 marks in each equal volume
    const dotGeo = new THREE.SphereGeometry(0.055, 10, 10);
    const matSage = new THREE.MeshBasicMaterial({ color: 0x9dae9a });
    const matSand = new THREE.MeshBasicMaterial({ color: 0xd1b483 });
    disposables.push(dotGeo, matSage, matSand);

    SPARSE_MARKS.forEach(([x, y, z]) => {
      const m = new THREE.Mesh(dotGeo, matSage);
      m.position.set(x, y, z);
      scene.add(m);
    });
    DENSE_MARKS.forEach(([x, y, z]) => {
      const m = new THREE.Mesh(dotGeo, matSand);
      m.position.set(x, y, z);
      scene.add(m);
    });

    camera.position.set(0, 0.6, 6.8);
    const targetPos = new THREE.Vector3(0, 0.6, 6.8);
    let currentCue = 0;

    return {
      updateCue: (c: number) => {
        currentCue = c;
        if (c === 0) {
          targetPos.set(0, 0.6, 6.8);
        } else if (c === 1) {
          targetPos.set(0, 5.2, 2.8);
        } else {
          targetPos.set(1.8, 0.9, 4.4);
        }
      },
      renderFrame: () => {
        camera.position.lerp(targetPos, 0.22);
        camera.lookAt(currentCue >= 2 ? 1.8 : 0, 0, 0);
        renderer.render(scene, camera);
      },
      dispose: () => disposables.forEach((d) => d.dispose()),
    };
  }, []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between' }}>
      <div className="slide-header">
        <EpistemicTag kind="educational-schematic" detail="بخش ۱.۳ و جدول ۱ گزارش — توزیع مکانی آسیب در دو حجم برابر" />
        <h1 className="slide-title">هندسه آسیب: پراکنده یا خوشه‌ای؟</h1>
      </div>

      <div
        style={{
          flex: 1,
          minHeight: 0,
          display: 'grid',
          gridTemplateColumns: cue >= 2 ? '1.1fr 0.9fr' : '1fr',
          gap: '28px',
          alignItems: 'center',
        }}
        className="slide-grid-2col"
      >
        <div
          style={{
            height: '100%',
            minHeight: '380px',
            border: '1px solid var(--rule-quiet)',
            background: 'var(--bg)',
            position: 'relative',
          }}
        >
          <ThreeStage
            cue={cue}
            reducedMotion={reducedMotion}
            setupScene={setupScene}
            fallback={<TrackClusterFallback cue={cue} />}
            ariaLabel="مقایسه دو حجم مساوی با ۲۰ علامت پراکنده در برابر ۲۰ علامت متمرکز"
          />
          <div
            style={{
              position: 'absolute',
              top: '14px',
              left: '24px',
              right: '24px',
              display: 'flex',
              justifyContent: 'space-between',
              pointerEvents: 'none',
              fontSize: '23px',
              fontWeight: 700,
            }}
          >
            <span style={{ color: 'var(--sage)' }}>رسوب پراکنده‌تر (۲۰ علامت نمونه)</span>
            <span style={{ color: 'var(--sand)' }}>رسوب متراکم‌تر (۲۰ علامت نمونه)</span>
          </div>
          <div
            style={{
              position: 'absolute',
              bottom: '12px',
              right: '24px',
              fontSize: '18px',
              color: 'var(--ink-2)',
            }}
          >
            {cue === 1 ? 'نمای مقطعی بالا برای مقایسه چگالی فضایی' : 'دو حجم برابر با شمارش یکسان علامت‌های آموزشی'}
          </div>
        </div>

        {cue >= 2 ? (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '18px',
              border: '1px solid var(--sand)',
              background: 'var(--surface)',
              padding: '22px',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '24px', fontWeight: 700, color: 'var(--sand)' }}>
                نمای نزدیک خوشه ضایعات
              </span>
              <span style={{ fontSize: '17px', color: 'var(--ink-2)' }}>هم‌مقیاس نیست</span>
            </div>

            <svg viewBox="0 0 640 240" width="100%" height="220" role="img" aria-label="شماتیک آسیب خوشه‌ای شامل SSB، DSB و آسیب باز در چند نانومتر">
              {/* Local helical turns bracket */}
              <line x1="120" y1="36" x2="520" y2="36" stroke="var(--sand)" strokeWidth="2" />
              <line x1="120" y1="26" x2="120" y2="46" stroke="var(--sand)" strokeWidth="2" />
              <line x1="520" y1="26" x2="520" y2="46" stroke="var(--sand)" strokeWidth="2" />
              <text x="320" y="24" fill="var(--sand)" fontSize="20" fontWeight="700" textAnchor="middle">
                چند نانومتر / یک تا دو دور مارپیچ
              </text>

              {/* DNA rails */}
              <line x1="60" y1="95" x2="210" y2="95" stroke="var(--ink)" strokeWidth="5" />
              <line x1="240" y1="95" x2="365" y2="95" stroke="var(--ink)" strokeWidth="5" />
              <line x1="395" y1="95" x2="580" y2="95" stroke="var(--ink)" strokeWidth="5" />

              <line x1="60" y1="165" x2="375" y2="165" stroke="var(--ink)" strokeWidth="5" />
              <line x1="405" y1="165" x2="580" y2="165" stroke="var(--ink)" strokeWidth="5" />

              {[100, 150, 200, 260, 310, 425, 475, 525].map((rx) => (
                <line key={rx} x1={rx} y1="99" x2={rx} y2="161" stroke="var(--rule-strong)" strokeWidth="3" />
              ))}

              {/* SSB + Base damage + DSB inside one cluster */}
              <circle cx="225" cy="95" r="10" fill="none" stroke="var(--sage)" strokeWidth="2.5" />
              <polygon points="310,120 322,130 310,140 298,130" fill="var(--sand)" />
              <rect x="360" y="80" width="50" height="100" fill="none" stroke="var(--error)" strokeWidth="2" />

              <text x="225" y="212" fill="var(--sage)" fontSize="18" textAnchor="middle">SSB</text>
              <text x="310" y="212" fill="var(--sand)" fontSize="18" textAnchor="middle">آسیب باز</text>
              <text x="385" y="212" fill="var(--error)" fontSize="18" textAnchor="middle">DSB</text>
            </svg>

            <div style={{ fontSize: '21px', lineHeight: 1.6, color: 'var(--ink)' }}>
              فشردگی ضایعات باعث می‌شود آنزیم‌های ترمیم یک ضایعه، با ضایعه مجاور تداخل پیدا کنند یا واسطه ترمیمی، <Bdi>DSB</Bdi> تازه بسازد.
            </div>
          </div>
        ) : null}
      </div>

      <div className="takeaway-line" style={{ fontSize: '23px' }}>
        <Bdi>LET</Bdi> بالا معمولاً احتمال و پیچیدگی آسیب خوشه‌ای را افزایش می‌دهد؛ اما تنها عامل نیست.
      </div>
    </div>
  );
}
