import { useCallback } from 'react';
import * as THREE from 'three';
import { Bdi } from '../components/Bdi';
import { EpistemicTag } from '../components/EpistemicTag';
import { ThreeStage, type ThreeSceneContext } from '../components/ThreeStage';
import type { SlideProps } from './types';

function HelixFallbackSvg() {
  return (
    <svg viewBox="0 0 480 480" width="100%" height="100%" role="img" aria-label="شماتیک مارپیچ سه‌بعدی DNA">
      <text x="240" y="38" fill="var(--ink-2)" fontSize="20" textAnchor="middle">
        قطعه مارپیچ دوگانه (شماتیک)
      </text>
      <path
        d="M 170 80 C 310 130, 310 210, 170 260 C 310 310, 310 390, 170 440"
        fill="none"
        stroke="var(--sand)"
        strokeWidth="6"
      />
      <path
        d="M 310 80 C 170 130, 170 210, 310 260 C 170 310, 170 390, 310 440"
        fill="none"
        stroke="var(--sage)"
        strokeWidth="6"
      />
      {[105, 135, 195, 225, 285, 315, 375, 405].map((y, idx) => (
        <line key={idx} x1="196" y1={y} x2="284" y2={y} stroke="var(--ink-2)" strokeWidth="3" opacity="0.65" />
      ))}
    </svg>
  );
}

export function Slide05DnaLanguage({ cue, reducedMotion }: SlideProps) {
  const setupScene = useCallback((ctx: ThreeSceneContext) => {
    const { scene, camera, renderer } = ctx;
    const disposables: Array<{ dispose: () => void }> = [];

    scene.add(new THREE.AmbientLight(0xf2f0e9, 0.9));
    const dl = new THREE.DirectionalLight(0xd1b483, 0.9);
    dl.position.set(4, 6, 6);
    scene.add(dl);

    const dnaGroup = new THREE.Group();
    scene.add(dnaGroup);

    const ptsA: THREE.Vector3[] = [];
    const ptsB: THREE.Vector3[] = [];
    const rungs = 16;
    const cylGeo = new THREE.CylinderGeometry(0.04, 0.04, 1.5, 10);
    const rungMat = new THREE.MeshStandardMaterial({ color: 0xc5c8c1, roughness: 0.7 });
    disposables.push(cylGeo, rungMat);

    for (let i = 0; i <= 48; i++) {
      const t = (i / 48) * Math.PI * 3.2;
      const y = (i / 48 - 0.5) * 5.2;
      const x1 = Math.cos(t) * 0.75;
      const z1 = Math.sin(t) * 0.75;
      ptsA.push(new THREE.Vector3(x1, y, z1));
      ptsB.push(new THREE.Vector3(-x1, y, -z1));
    }

    for (let j = 1; j < rungs; j++) {
      const t = (j / rungs) * Math.PI * 3.2;
      const y = (j / rungs - 0.5) * 5.2;
      const mesh = new THREE.Mesh(cylGeo, rungMat);
      mesh.position.set(0, y, 0);
      mesh.rotation.z = Math.PI / 2;
      mesh.rotation.y = -t;
      dnaGroup.add(mesh);
    }

    const tubeA = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ptsA), 64, 0.08, 12, false);
    const tubeB = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ptsB), 64, 0.08, 12, false);
    const matA = new THREE.MeshStandardMaterial({ color: 0xd1b483, roughness: 0.6 });
    const matB = new THREE.MeshStandardMaterial({ color: 0x9dae9a, roughness: 0.6 });
    dnaGroup.add(new THREE.Mesh(tubeA, matA), new THREE.Mesh(tubeB, matB));
    disposables.push(tubeA, tubeB, matA, matB);

    camera.position.set(0, 0, 7.6);
    let targetAngle = 0.2;

    return {
      updateCue: (c: number) => {
        targetAngle = 0.2 + c * 0.65;
      },
      renderFrame: (elapsed: number) => {
        dnaGroup.rotation.y = targetAngle + elapsed * 0.25;
        renderer.render(scene, camera);
      },
      dispose: () => disposables.forEach((d) => d.dispose()),
    };
  }, []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between' }}>
      <div className="slide-header">
        <EpistemicTag kind="educational-schematic" detail="بخش ۱.۳ و جدول ۱ گزارش — زبان مشترک ضایعات DNA" />
        <h1 className="slide-title"><Bdi>DNA</Bdi> و زبان شمارش آسیب</h1>
      </div>

      <div
        style={{
          flex: 1,
          minHeight: 0,
          display: 'grid',
          gridTemplateColumns: '0.72fr 1.28fr',
          gap: '32px',
          alignItems: 'center',
        }}
        className="slide-grid-2col"
      >
        {/* 3D helix cutaway */}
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
            fallback={<HelixFallbackSvg />}
            ariaLabel="قطعه سه‌بعدی مارپیچ DNA متصل به نردبان دوبعدی"
          />
          <div
            style={{
              position: 'absolute',
              bottom: '16px',
              right: '16px',
              fontSize: '18px',
              color: 'var(--ink-2)',
              background: 'var(--surface)',
              padding: '4px 10px',
              border: '1px solid var(--rule-quiet)',
            }}
          >
            نمای اتصال سه‌بعدی به نردبان دوبعدی
          </div>
        </div>

        {/* Reusable flat 2D ladder grammar */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <svg viewBox="0 0 980 410" width="100%" height="100%" role="img" aria-label="نردبان دوبعدی DNA با مثال‌های SSB، DSB، آسیب باز و علامت خوشه">
            {/* Highlight one base pair on cue 1 */}
            <rect
              x="76"
              y="108"
              width="72"
              height="164"
              fill={cue >= 1 ? 'var(--sand-soft)' : 'none'}
              stroke={cue >= 1 ? 'var(--sand)' : 'var(--rule-quiet)'}
              strokeWidth="1.5"
            />
            <text x="112" y="88" fill="var(--sand)" fontSize="21" fontWeight="700" textAnchor="middle">
              یک جفت‌باز (bp)
            </text>

            {/* Top backbone rail (with SSB gap at x=300 and DSB gap at x=510) */}
            <line x1="60" y1="128" x2="282" y2="128" stroke="var(--ink)" strokeWidth="6" />
            <line x1="322" y1="128" x2="492" y2="128" stroke="var(--ink)" strokeWidth="6" />
            <line x1="534" y1="128" x2="920" y2="128" stroke="var(--ink)" strokeWidth="6" />

            {/* Bottom backbone rail (intact at SSB, broken at DSB x=520) */}
            <line x1="60" y1="252" x2="500" y2="252" stroke="var(--ink)" strokeWidth="6" />
            <line x1="542" y1="252" x2="920" y2="252" stroke="var(--ink)" strokeWidth="6" />

            {/* Base pair rungs */}
            {[112, 162, 212, 262, 342, 392, 442, 562, 612, 662, 712, 762, 812, 862].map((x) => (
              <line key={x} x1={x} y1="132" x2={x} y2="248" stroke="var(--rule-strong)" strokeWidth="3" />
            ))}

            {/* 1. SSB marker */}
            <circle cx="302" cy="128" r="14" fill="none" stroke="var(--sage)" strokeWidth="3" strokeDasharray="4 3" />
            <text x="302" y="64" fill="var(--sage)" fontSize="22" fontWeight="700" textAnchor="middle">
              شکست تک‌رشته‌ای (SSB)
            </text>

            {/* 2. DSB marker */}
            <rect x="488" y="106" width="58" height="168" fill="none" stroke="var(--error)" strokeWidth="2.5" />
            <text x="517" y="316" fill="var(--error)" fontSize="23" fontWeight="700" textAnchor="middle">
              شکست دورشته‌ای (DSB)
            </text>

            {/* 3. Base damage marker (changed rung shape at x=662, intact rails!) */}
            <polygon points="662,175 676,190 662,205 648,190" fill="var(--sand)" />
            <text x="662" y="64" fill="var(--sand)" fontSize="22" fontWeight="700" textAnchor="middle">
              آسیب باز (ستون سالم)
            </text>

            {/* 4. Cluster hint (nearby breaks/base lesions bracketed) */}
            <rect x="752" y="102" width="136" height="176" fill="none" stroke="var(--sand)" strokeWidth="2" strokeDasharray="6 4" />
            <polygon points="812,176 824,190 812,204 800,190" fill="var(--error)" />
            <circle cx="862" cy="128" r="7" fill="var(--error)" />
            <text x="820" y="316" fill="var(--sand)" fontSize="21" fontWeight="600" textAnchor="middle">
              نشانگر مجاورت خوشه‌ای (اسلاید ۷)
            </text>
          </svg>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
              borderInlineStart: '3px solid var(--sand)',
              paddingInlineStart: '16px',
            }}
          >
            <div style={{ fontSize: '23px', color: cue >= 1 ? 'var(--ink)' : 'var(--ink-2)' }}>
              اندازه ژنوم با تعداد جفت‌بازها (<Bdi>bp</Bdi>) بیان می‌شود.
            </div>
            <div
              style={{
                fontSize: '25px',
                fontWeight: 700,
                color: 'var(--sand)',
                opacity: cue >= 2 ? 1 : 0.25,
                transition: 'opacity 300ms var(--ease-calm)',
              }}
            >
              بازده آسیب: تعداد شکست مورد انتظار به ازای دوز و اندازه ژنوم
            </div>
          </div>
        </div>
      </div>

      <div className="caveat-line">
        مثال‌های بالا ضایعات جایگزین در زبان شمارش مدل‌اند و تصویر میکروسکوپی یا ساختار اتمی واقعی نیستند.
      </div>
    </div>
  );
}
