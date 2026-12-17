import { useCallback } from 'react';
import * as THREE from 'three';
import { Bdi } from '../components/Bdi';
import { EpistemicTag } from '../components/EpistemicTag';
import { SvgLtr, SvgTextFa } from '../components/SvgText';
import { ThreeStage, type ThreeSceneContext } from '../components/ThreeStage';
import type { SlideProps } from './types';

function HelixFallbackSvg() {
  // Exact sampled double-helix curve so base-pair rungs terminate directly on the strands
  const strandA: string[] = [];
  const strandB: string[] = [];
  const rungLines: Array<{ x1: number; x2: number; y: number }> = [];

  for (let i = 0; i <= 40; i++) {
    const u = i / 40;
    const y = 78 + u * 356;
    const theta = u * Math.PI * 2.5;
    const x1 = 240 + Math.sin(theta) * 76;
    const x2 = 240 - Math.sin(theta) * 76;
    strandA.push(`${i === 0 ? 'M' : 'L'} ${x1.toFixed(1)} ${y.toFixed(1)}`);
    strandB.push(`${i === 0 ? 'M' : 'L'} ${x2.toFixed(1)} ${y.toFixed(1)}`);
    if (i > 1 && i < 39 && i % 4 === 0 && Math.abs(x1 - x2) > 22) {
      rungLines.push({ x1, x2, y });
    }
  }

  return (
    <svg viewBox="0 0 480 480" width="100%" height="100%" role="img" aria-label="شماتیک مارپیچ سه‌بعدی DNA">
      <SvgTextFa x="240" y="38" fill="var(--ink-2)" fontSize="20" textAnchor="middle">
        قطعه مارپیچ دوگانه (شماتیک)
      </SvgTextFa>
      {rungLines.map((r, idx) => (
        <line
          key={idx}
          x1={r.x1}
          y1={r.y}
          x2={r.x2}
          y2={r.y}
          stroke="var(--ink-2)"
          strokeWidth="3.2"
          opacity="0.7"
        />
      ))}
      <path d={strandA.join(' ')} fill="none" stroke="var(--sand)" strokeWidth="6" strokeLinecap="round" />
      <path d={strandB.join(' ')} fill="none" stroke="var(--sage)" strokeWidth="6" strokeLinecap="round" />
    </svg>
  );
}

export function Slide05DnaLanguage({ cue, reducedMotion, theme }: SlideProps) {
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
        targetAngle = 0.2 + c * 0.5;
      },
      updateTheme: (mode: 'dark' | 'light') => {
        if (mode === 'light') {
          matA.color.setHex(0x8d652b);
          matB.color.setHex(0x4b6650);
          rungMat.color.setHex(0x4e544c);
        } else {
          matA.color.setHex(0xd1b483);
          matB.color.setHex(0x9dae9a);
          rungMat.color.setHex(0xc5c8c1);
        }
      },
      renderFrame: (elapsed: number) => {
        dnaGroup.rotation.y = targetAngle + elapsed * 0.28;
        renderer.render(scene, camera);
      },
      dispose: () => disposables.forEach((d) => d.dispose()),
    };
  }, []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between', gap: '12px' }}>
      <div className="slide-header anim-enter" style={{ marginBottom: '6px' }}>
        <EpistemicTag kind="educational-schematic" detail="زبان مشترک شمارش ضایعات DNA" />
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
            cue={cue}
            reducedMotion={reducedMotion}
            theme={theme}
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
            نمای سه‌بعدی مارپیچ و باز شدن به نردبان دوبعدی
          </div>
        </div>

        {/* Reusable flat 2D ladder grammar */}
        <div className="anim-stagger-2" style={{ height: '100%', minHeight: 0, display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div style={{ flex: 1, minHeight: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg viewBox="0 0 980 400" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" role="img" aria-label="نردبان دوبعدی DNA با مثال‌های SSB، DSB، آسیب باز و علامت خوشه">
            {/* Highlight one base pair */}
            <rect
              x="76"
              y="108"
              width="72"
              height="164"
              fill="var(--sand-soft)"
              stroke="var(--sand)"
              strokeWidth="1.5"
            />
            <SvgTextFa x="112" y="88" fill="var(--sand)" fontSize="21" fontWeight="700" textAnchor="middle">
              یک جفت‌باز (<SvgLtr>bp</SvgLtr>)
            </SvgTextFa>

            {/* Top backbone rail (with SSB gap at x=300 and DSB gap at x=510) */}
            <line x1="60" y1="128" x2="282" y2="128" stroke="var(--ink)" strokeWidth="6" pathLength={100} className="anim-draw" />
            <line x1="322" y1="128" x2="492" y2="128" stroke="var(--ink)" strokeWidth="6" pathLength={100} className="anim-draw" />
            <line x1="534" y1="128" x2="920" y2="128" stroke="var(--ink)" strokeWidth="6" pathLength={100} className="anim-draw" />

            {/* Bottom backbone rail */}
            <line x1="60" y1="252" x2="500" y2="252" stroke="var(--ink)" strokeWidth="6" pathLength={100} className="anim-draw" />
            <line x1="542" y1="252" x2="920" y2="252" stroke="var(--ink)" strokeWidth="6" pathLength={100} className="anim-draw" />

            {/* Base pair rungs */}
            {[112, 162, 212, 262, 342, 392, 442, 562, 612, 662, 712, 762, 812, 862].map((x) => (
              <line key={x} x1={x} y1="132" x2={x} y2="248" stroke="var(--rule-strong)" strokeWidth="3" />
            ))}

            {/* 1. SSB marker */}
            <circle cx="302" cy="128" r="14" fill="none" stroke="var(--sage)" strokeWidth="3" strokeDasharray="4 3" className="anim-pulse" />
            <SvgTextFa x="302" y="64" fill="var(--sage)" fontSize="22" fontWeight="700" textAnchor="middle">
              شکست تک‌رشته‌ای (<SvgLtr>SSB</SvgLtr>)
            </SvgTextFa>

            {/* 2. DSB marker */}
            <rect x="488" y="106" width="58" height="168" fill="none" stroke="var(--error)" strokeWidth="2.5" />
            <SvgTextFa x="517" y="316" fill="var(--error)" fontSize="23" fontWeight="700" textAnchor="middle">
              شکست دو‌رشته‌ای (<SvgLtr>DSB</SvgLtr>)
            </SvgTextFa>

            {/* 3. Base damage marker */}
            <polygon points="662,175 676,190 662,205 648,190" fill="var(--sand)" />
            <SvgTextFa x="662" y="64" fill="var(--sand)" fontSize="22" fontWeight="700" textAnchor="middle">
              آسیب باز (ستون سالم)
            </SvgTextFa>

            {/* 4. Cluster hint */}
            <rect x="752" y="102" width="136" height="176" fill="none" stroke="var(--sand)" strokeWidth="2" strokeDasharray="6 4" />
            <polygon points="812,176 824,190 812,204 800,190" fill="var(--error)" className="anim-pulse" />
            <circle cx="862" cy="128" r="7" fill="var(--error)" className="anim-pulse" />
            <SvgTextFa x="820" y="316" fill="var(--sand)" fontSize="21" fontWeight="600" textAnchor="middle">
              مجاورت چند ضایعه (آسیب خوشه‌ای)
            </SvgTextFa>
            </svg>
          </div>

          <div
            className="anim-stagger-3"
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
              borderInlineStart: '3px solid var(--sand)',
              paddingInlineStart: '16px',
            }}
          >
            <div style={{ fontSize: '23px', color: 'var(--ink)' }}>
              اندازه ژنوم با تعداد جفت‌بازها (<Bdi>bp</Bdi>) بیان می‌شود.
            </div>
            <div style={{ fontSize: '25px', fontWeight: 700, color: 'var(--sand)' }}>
              بازده آسیب: تعداد شکست مورد انتظار به ازای دوز و اندازه ژنوم
            </div>
          </div>
        </div>
      </div>

      <div className="caveat-line anim-stagger-4">
        مثال‌های بالا ضایعات جایگزین در زبان شمارش مدل‌اند و تصویر میکروسکوپی یا ساختار اتمی واقعی نیستند.
      </div>
    </div>
  );
}
