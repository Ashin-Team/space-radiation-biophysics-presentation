import { useEffect, useState } from 'react';
import { Bdi } from '../components/Bdi';
import { SvgLtr, SvgTextFa, SvgTextLtr } from '../components/SvgText';
import { RESEARCH_DATA } from '../data/generated/researchData';
import { getE02Pipeline1Gy, getE05OverallMetrics, getTimeCourse, type ParticleId } from '../data/researchSelectors';
import { DECK_SPEAKERS_LINE_FA } from '../data/slides';
import type { SlideProps } from './types';

const PARTICLE_ORDER: ParticleId[] = ['Fe', 'Si', 'H', 'gamma'];

const PARTICLE_META: Record<
  ParticleId,
  {
    btnLabel: string;
    trackLabelFa: string;
    accent: string;
    isHighLet: boolean;
    spurs: number;
  }
> = {
  Fe: {
    btnLabel: 'آهن (Fe)',
    trackLabelFa: 'ردپای سنگین پرانرژی Fe (600 MeV/u)',
    accent: 'var(--sand)',
    isHighLet: true,
    spurs: 5,
  },
  Si: {
    btnLabel: 'سیلیسیم (Si)',
    trackLabelFa: 'ردپای سنگین میانی Si',
    accent: 'var(--sage)',
    isHighLet: true,
    spurs: 3,
  },
  H: {
    btnLabel: 'پروتون (H)',
    trackLabelFa: 'ردپای پراکنده پروتون H',
    accent: 'var(--ion-h)',
    isHighLet: false,
    spurs: 1,
  },
  gamma: {
    btnLabel: 'گاما (γ)',
    trackLabelFa: 'پرتو فوتونی مرجع γ',
    accent: 'var(--ink-2)',
    isHighLet: false,
    spurs: 0,
  },
};

function buildHelixGeometry() {
  const strandA: string[] = [];
  const strandB: string[] = [];
  const rungs: Array<{ x: number; y1: number; y2: number; broken: boolean }> = [];
  const samples = 44;

  for (let i = 0; i <= samples; i++) {
    const u = i / samples;
    const x = 315 + u * 180;
    const theta = u * Math.PI * 2.6;
    const y1 = 366 + Math.sin(theta) * 34;
    const y2 = 366 - Math.sin(theta) * 34;
    const isGap = Math.abs(x - 405) < 9;

    if (isGap) {
      strandA.push(`M ${x.toFixed(1)} ${y1.toFixed(1)}`);
      strandB.push(`M ${x.toFixed(1)} ${y2.toFixed(1)}`);
    } else {
      const cmd = i === 0 || Math.abs(315 + ((i - 1) / samples) * 180 - 405) < 9 ? 'M' : 'L';
      strandA.push(`${cmd} ${x.toFixed(1)} ${y1.toFixed(1)}`);
      strandB.push(`${cmd} ${x.toFixed(1)} ${y2.toFixed(1)}`);
    }

    if (i > 1 && i < samples - 1 && i % 3 === 0 && Math.abs(y1 - y2) > 14) {
      rungs.push({ x, y1, y2, broken: Math.abs(x - 405) < 14 });
    }
  }

  return {
    strandAD: strandA.join(' '),
    strandBD: strandB.join(' '),
    rungs,
  };
}

const HELIX = buildHelixGeometry();

export function Slide01Threshold({ onGoToSlide, resetToken }: SlideProps) {
  const [activeParticle, setActiveParticle] = useState<ParticleId>('Fe');
  const [hoveredChapter, setHoveredChapter] = useState<1 | 2 | 3 | null>(null);

  useEffect(() => {
    setActiveParticle('Fe');
    setHoveredChapter(null);
  }, [resetToken]);

  const pipeline = getE02Pipeline1Gy();
  const activeRow = pipeline.find((r) => r.particle === activeParticle) ?? pipeline[3];
  const meta = PARTICLE_META[activeParticle];

  const timeRows = getTimeCourse('IMR-90', activeParticle).filter((r) => r.time_h <= 48);
  const overallMetrics = getE05OverallMetrics();

  // Kinetics integrator coordinates (Right chamber: x 440..736, y 568..696)
  const mapKtX = (t: number) => 440 + (t / 48) * 296;
  const mapKtY = (n: number) => 696 - (n / 105) * 124;
  const kineticsCurveD = timeRows
    .map((r, i) => `${i === 0 ? 'M' : 'L'} ${mapKtX(r.time_h).toFixed(1)} ${mapKtY(r.n_remaining_dsb_per_cell).toFixed(1)}`)
    .join(' ');
  const kineticsAreaD =
    timeRows.length > 0
      ? `${kineticsCurveD} L ${mapKtX(timeRows[timeRows.length - 1].time_h).toFixed(1)} 696 L ${mapKtX(0).toFixed(1)} 696 Z`
      : '';

  // Hill saturation curve coordinates (Left chamber upper: x 52..372, y 558..648)
  const imr90Sweep = [...RESEARCH_DATA.e01DoseSweep]
    .filter((r) => r.cell_type === 'IMR-90')
    .sort((a, b) => a.burden_dsb_h_per_cell - b.burden_dsb_h_per_cell);
  const hillPts = imr90Sweep.filter(
    (r, idx, arr) => idx === 0 || r.burden_dsb_h_per_cell - arr[idx - 1].burden_dsb_h_per_cell > 60
  );
  const mapHillX = (b: number) => 52 + (Math.min(b, 4200) / 4200) * 320;
  const mapHillY = (s: number) => 648 - (s / 70) * 86;
  const hillCurveD = hillPts
    .map((r, i) => `${i === 0 ? 'M' : 'L'} ${mapHillX(r.burden_dsb_h_per_cell).toFixed(1)} ${mapHillY(r.s_c_percent).toFixed(1)}`)
    .join(' ');

  const activeHillX = mapHillX(activeRow.burden_dsb_h_per_cell);
  const activeHillY = mapHillY(activeRow.s_c_imr90_percent);

  // Delta-ray spurs along incoming track from (72, 66) -> (405, 366)
  const deltaSpurs = Array.from({ length: meta.spurs }, (_, idx) => {
    const frac = 0.24 + idx * 0.14;
    const bx = 72 + (405 - 72) * frac;
    const by = 66 + (366 - 66) * frac;
    const side = idx % 2 === 0 ? 1 : -1;
    const ex = bx + side * 26 - 10;
    const ey = by - side * 24 + 14;
    return { bx, by, ex, ey };
  });

  // Reticle radial ticks around cx=405, cy=366, r=114
  const reticleTicks = Array.from({ length: 36 }, (_, i) => {
    const ang = (i * 10 * Math.PI) / 180;
    const rIn = i % 3 === 0 ? 105 : 109;
    const rOut = 114;
    return {
      x1: 405 + Math.cos(ang) * rIn,
      y1: 366 + Math.sin(ang) * rIn,
      x2: 405 + Math.cos(ang) * rOut,
      y2: 366 + Math.sin(ang) * rOut,
      major: i % 3 === 0,
    };
  });

  const chapters: Array<{
    num: 1 | 2 | 3;
    faNum: string;
    target: number;
    title: string;
    meta: string;
    accent: string;
  }> = [
    {
      num: 1,
      faNum: '۰۱',
      target: 2,
      title: 'تابش و آسیب اولیه',
      meta: 'آنیتا · اسلایدهای ۲ تا ۱۰',
      accent: 'var(--sand)',
    },
    {
      num: 2,
      faNum: '۰۲',
      target: 11,
      title: 'پاسخ زیستی و پیری',
      meta: 'فاطمه · اسلایدهای ۱۱ تا ۱۹',
      accent: 'var(--sage)',
    },
    {
      num: 3,
      faNum: '۰۳',
      target: 20,
      title: 'مدل و آزمون فرضیه',
      meta: 'سینا · اسلایدهای ۲۰ تا ۳۳',
      accent: 'var(--sand)',
    },
  ];

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: '1.03fr 0.97fr',
        gap: '38px',
        height: '100%',
        alignItems: 'center',
      }}
      className="slide-grid-2col"
    >
      {/* Right editorial column (first in RTL grid) — cohesive center-aligned narrative stack */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          gap: '26px',
          height: '100%',
        }}
      >
        <div className="anim-enter" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '12px',
              fontSize: '20px',
              color: 'var(--sand)',
              fontWeight: 600,
              letterSpacing: '0.01em',
            }}
          >
            <span
              style={{
                display: 'inline-block',
                width: '32px',
                height: '2px',
                background: 'var(--sand)',
              }}
              aria-hidden="true"
            />
            <span>پژوهش بیوفیزیک پرتو و پیری سلولی</span>
          </div>

          <h1
            style={{
              margin: 0,
              fontSize: '54px',
              lineHeight: 1.28,
              fontWeight: 800,
              color: 'var(--ink)',
            }}
          >
            بررسی و مدل‌سازی اثر تابش‌های فضایی
            <br />
            بر آسیب <Bdi>DNA</Bdi>، ترمیم
            <br />
            و القای پیری سلولی
          </h1>
        </div>

        {/* Research question pull-quote directly beneath title */}
        <div
          className="anim-stagger-1"
          style={{
            fontSize: '26px',
            lineHeight: 1.48,
            fontWeight: 600,
            color: 'var(--sand)',
            borderInlineStart: '3px solid var(--sand)',
            background: 'var(--sand-soft)',
            padding: '16px 22px',
            borderRadius: '0 var(--radius-card) var(--radius-card) 0',
          }}
        >
          آیا تاریخچه ترمیم می‌تواند پیش‌بینی پاسخ پیری را بهتر کند؟
        </div>

        {/* 3 interactive chapter jump cards */}
        <div
          className="anim-stagger-2"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
            gap: '14px',
          }}
        >
          {chapters.map((ch) => (
            <button
              key={ch.target}
              type="button"
              className="cover-chapter-card"
              style={{
                borderTop: `3px solid ${ch.accent}`,
                ['--card-accent' as string]: ch.accent,
              }}
              onClick={() => onGoToSlide(ch.target, 0)}
              onMouseEnter={() => setHoveredChapter(ch.num)}
              onMouseLeave={() => setHoveredChapter(null)}
              onFocus={() => setHoveredChapter(ch.num)}
              onBlur={() => setHoveredChapter(null)}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
                <span
                  style={{
                    fontSize: '15px',
                    fontWeight: 700,
                    color: ch.accent,
                    background: ch.num === 2 ? 'var(--sage-soft)' : 'var(--sand-soft)',
                    padding: '2px 8px',
                    borderRadius: '3px',
                    fontVariantNumeric: 'tabular-nums',
                  }}
                >
                  فصل {ch.faNum}
                </span>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  className="cover-chapter-chevron"
                  style={{ color: ch.accent }}
                  aria-hidden="true"
                >
                  <polyline
                    points="10,3 5,8 10,13"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <div style={{ fontSize: '20px', fontWeight: 700, color: 'var(--ink)', lineHeight: 1.35 }}>
                {ch.title}
              </div>
              <div style={{ fontSize: '17px', color: 'var(--ink-2)' }}>{ch.meta}</div>
            </button>
          ))}
        </div>

        {/* Attribution footer */}
        <div
          className="anim-stagger-3"
          style={{
            borderTop: '1px solid var(--rule-quiet)',
            paddingTop: '16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '16px',
          }}
        >
          <span style={{ fontSize: '24px', fontWeight: 700, color: 'var(--ink)' }}>{DECK_SPEAKERS_LINE_FA}</span>
          <span style={{ fontSize: '19px', color: 'var(--ink-2)' }}>پروژه بیوفیزیک · ۳۳ اسلاید تعاملی</span>
        </div>
      </div>

      {/* Left column: Interactive Live Multi-Scale Biophysical Instrument summarizing the whole project */}
      <div
        className="anim-stagger-2"
        style={{
          height: '100%',
          minHeight: 0,
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
          justifyContent: 'center',
        }}
      >
        {/* Top instrument selector bar */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '10px',
            flexWrap: 'wrap',
            padding: '8px 14px',
            borderRadius: 'var(--radius-card)',
            border: '1px solid var(--rule-quiet)',
            background: 'var(--surface)',
            boxShadow: 'var(--card-highlight)',
          }}
        >
          <span style={{ fontSize: '17px', color: 'var(--ink-2)', fontWeight: 600 }}>
            خلاصه زنده پروژه در دوز <Bdi>1 Gy</Bdi> (<Bdi>IMR-90</Bdi>):
          </span>
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
            {PARTICLE_ORDER.map((p) => {
              const isSel = p === activeParticle;
              const pMeta = PARTICLE_META[p];
              return (
                <button
                  key={p}
                  type="button"
                  className="chrome-btn"
                  aria-pressed={isSel}
                  onClick={() => setActiveParticle(p)}
                  style={{
                    fontSize: '16px',
                    padding: '4px 10px',
                    borderColor: isSel ? pMeta.accent : 'var(--rule-quiet)',
                    color: isSel ? pMeta.accent : 'var(--ink-2)',
                    fontWeight: isSel ? 700 : 500,
                  }}
                >
                  {pMeta.btnLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Multi-scale synchronized SVG apparatus */}
        <div style={{ flex: 1, minHeight: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <svg
            viewBox="0 0 840 770"
            width="100%"
            height="100%"
            preserveAspectRatio="xMidYMid meet"
            role="img"
            aria-label="مقیاس‌نمای زنده پژوهش: از میدان تابش فضایی و شکست دو‌رشته‌ای DNA تا منحنی ترمیم N(t)، بار تجمعی B و آزمون سه مدل A، B و C"
          >
            <defs>
              <radialGradient id="coverStageGlow" cx="48%" cy="46%" r="48%">
                <stop offset="0%" stopColor="var(--sand)" stopOpacity="0.11" />
                <stop offset="58%" stopColor="var(--sage)" stopOpacity="0.06" />
                <stop offset="100%" stopColor="var(--bg)" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="coverBurdenGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={meta.accent} stopOpacity="0.34" />
                <stop offset="100%" stopColor={meta.accent} stopOpacity="0.03" />
              </linearGradient>
            </defs>

            {/* Subtle laboratory plate backing (softly rounded, dark surface tint) */}
            <rect
              x="8"
              y="8"
              width="824"
              height="754"
              rx="8"
              fill="var(--surface)"
              fillOpacity="0.34"
              stroke="var(--rule-quiet)"
              strokeWidth="1.2"
            />
            <circle cx="405" cy="366" r="245" fill="url(#coverStageGlow)" />

            {/* Right-edge logarithmic scale vernier linking all 3 chapters */}
            <g opacity={hoveredChapter ? 0.95 : 0.78}>
              <line x1="822" y1="36" x2="822" y2="730" stroke="var(--rule-strong)" strokeWidth="1.2" />
              {[42, 118, 194, 270, 366, 462, 538, 614, 712].map((y, idx) => (
                <line
                  key={y}
                  x1={idx % 2 === 0 ? 812 : 816}
                  y1={y}
                  x2="822"
                  y2={y}
                  stroke="var(--rule-strong)"
                  strokeWidth="1.2"
                />
              ))}
              {/* Vernier markers for Chapters 1, 2, 3 */}
              <g>
                <circle cx="822" cy="80" r={hoveredChapter === 1 ? 6 : 4} fill="var(--sand)" />
                <SvgTextLtr x="808" y="85" fill="var(--ink-2)" fontSize="13" textAnchor="end">10⁷ m</SvgTextLtr>
              </g>
              <g>
                <circle cx="822" cy="366" r={hoveredChapter === 2 ? 6 : 4} fill="var(--sage)" />
                <SvgTextLtr x="808" y="371" fill="var(--ink-2)" fontSize="13" textAnchor="end">2 nm</SvgTextLtr>
              </g>
              <g>
                <circle cx="822" cy="642" r={hoveredChapter === 3 ? 6 : 4} fill="var(--sand)" />
                <SvgTextLtr x="808" y="647" fill="var(--ink-2)" fontSize="13" textAnchor="end">336 h</SvgTextLtr>
              </g>
            </g>

            {/* Connecting golden-sand narrative spine routed cleanly along x ~ 756 (never crossing text) */}
            <path
              d="M 744 98 C 760 210, 760 430, 744 542"
              fill="none"
              stroke="var(--sand)"
              strokeWidth="1.4"
              strokeDasharray="5 5"
              opacity="0.65"
            />

            {/* ================================================================= */}
            {/* STAGE 1: SPACE RADIATION & MAGNETOSPHERE (y: 16..196)             */}
            {/* ================================================================= */}
            <g opacity={hoveredChapter && hoveredChapter !== 1 ? 0.52 : 1}>
              {/* Earth limb & magnetosphere shells in upper-left */}
              <path d="M 24 196 A 210 210 0 0 1 228 24" fill="none" stroke="var(--rule-strong)" strokeWidth="2.2" />
              <path
                d="M 24 252 A 272 272 0 0 1 286 24"
                fill="none"
                stroke="var(--sage)"
                strokeWidth="1.6"
                strokeDasharray="7 6"
                className="anim-track-flow"
              />
              <path
                d="M 24 148 A 152 152 0 0 1 168 24"
                fill="var(--surface)"
                fillOpacity="0.6"
                stroke="var(--rule-quiet)"
                strokeWidth="1.4"
              />

              {/* Incoming ionizing beam (changes physics by activeParticle!) */}
              {activeParticle === 'gamma' ? (
                <path
                  d="M 62 66 Q 86 46, 110 66 T 158 66 T 206 66 T 254 66 T 302 66 T 350 66 L 405 366"
                  fill="none"
                  stroke={meta.accent}
                  strokeWidth="2.4"
                  strokeDasharray="6 4"
                  className="anim-track-flow"
                />
              ) : (
                <>
                  <line
                    x1="72"
                    y1="66"
                    x2="405"
                    y2="366"
                    stroke={meta.accent}
                    strokeWidth={activeParticle === 'Fe' ? 3.2 : activeParticle === 'Si' ? 2.6 : 2.1}
                    strokeDasharray={activeParticle === 'H' ? '10 8' : '12 5'}
                    className="anim-track-flow"
                  />
                  {/* Secondary delta-ray electron spurs branching off high-LET tracks */}
                  {deltaSpurs.map((s, idx) => (
                    <g key={idx}>
                      <line x1={s.bx} y1={s.by} x2={s.ex} y2={s.ey} stroke="var(--error)" strokeWidth="1.5" opacity="0.82" />
                      <circle cx={s.ex} cy={s.ey} r="2.6" fill="var(--error)" className="anim-pulse" />
                    </g>
                  ))}
                  {/* Ionization beads along track */}
                  {[0.28, 0.44, 0.6, 0.76].map((f) => (
                    <circle
                      key={f}
                      cx={72 + (405 - 72) * f}
                      cy={66 + (366 - 66) * f}
                      r={activeParticle === 'Fe' ? 4.2 : 3.2}
                      fill={meta.accent}
                      className="anim-pulse"
                    />
                  ))}
                </>
              )}

              {/* Stage 1 non-overlapping header pill + live N0 readout in open upper-right */}
              <rect
                x="284"
                y="26"
                width="468"
                height="74"
                rx="6"
                fill="var(--bg)"
                fillOpacity="0.92"
                stroke={hoveredChapter === 1 ? 'var(--sand)' : 'var(--rule-strong)'}
                strokeWidth="1.4"
              />
              <SvgTextFa x="736" y="54" fill="var(--sand)" fontSize="19" fontWeight="700" textAnchor="start">
                ۱. فیزیک تابش و شکست اولیه
              </SvgTextFa>
              <SvgTextFa x="736" y="84" fill="var(--ink)" fontSize="16" textAnchor="start">
                {meta.trackLabelFa} · <SvgLtr fontWeight="700">N₀ = {activeRow.n0_dsb_per_cell.toFixed(1)}</SvgLtr>
              </SvgTextFa>
            </g>

            {/* ================================================================= */}
            {/* STAGE 2: OPTICAL RETICLE & DOUBLE HELIX (y: 204..486)             */}
            {/* ================================================================= */}
            <g opacity={hoveredChapter && hoveredChapter !== 2 ? 0.52 : 1}>
              {/* Stage 2 pill cleanly ABOVE the outer ellipse (y=202..234, zero overlap!) */}
              <rect
                x="235"
                y="198"
                width="340"
                height="36"
                rx="6"
                fill="var(--bg)"
                fillOpacity="0.92"
                stroke={hoveredChapter === 2 ? 'var(--sage)' : 'var(--sage)'}
                strokeWidth="1.4"
              />
              <SvgTextFa x="405" y="222" fill="var(--sage)" fontSize="19" fontWeight="700" textAnchor="middle">
                ۲. آسیب <SvgLtr>DNA</SvgLtr>، پاسخ <SvgLtr>DDR</SvgLtr> و تصمیم سلول
              </SvgTextFa>

              {/* Outer breathing cellular membrane ellipse (top at y=254 => 20px clear of pill!) */}
              <ellipse
                cx="405"
                cy="366"
                rx="184"
                ry="112"
                fill="var(--bg)"
                fillOpacity="0.52"
                stroke="var(--sage)"
                strokeWidth="1.8"
                className="anim-breathe"
              />

              {/* Optical microscope graduated reticle ring */}
              <circle
                cx="405"
                cy="366"
                r="114"
                fill="var(--surface)"
                fillOpacity="0.55"
                stroke="var(--rule-strong)"
                strokeWidth="1.2"
                strokeDasharray="4 4"
              />
              {reticleTicks.map((t, i) => (
                <line
                  key={i}
                  x1={t.x1}
                  y1={t.y1}
                  x2={t.x2}
                  y2={t.y2}
                  stroke="var(--rule-strong)"
                  strokeWidth={t.major ? '1.6' : '0.9'}
                  opacity="0.7"
                />
              ))}

              {/* Mathematically smooth sinusoidal DNA double helix inside reticle */}
              {HELIX.rungs.map((r, i) => (
                <line
                  key={i}
                  x1={r.x}
                  y1={r.y1}
                  x2={r.x}
                  y2={r.y2}
                  stroke={r.broken ? 'var(--error)' : 'var(--rule-strong)'}
                  strokeWidth={r.broken ? '1.6' : '2.2'}
                  strokeDasharray={r.broken ? '3 3' : undefined}
                  opacity={r.broken ? 0.85 : 0.8}
                />
              ))}
              <path d={HELIX.strandBD} fill="none" stroke="var(--sage)" strokeWidth="3.4" strokeLinecap="round" opacity="0.88" />
              <path d={HELIX.strandAD} fill="none" stroke="var(--ink)" strokeWidth="3.4" strokeLinecap="round" />

              {/* Particle-dependent DSB repair-focus halo at x=405, y=366 */}
              {meta.isHighLet ? (
                <>
                  <circle
                    cx="405"
                    cy="366"
                    r="28"
                    fill="none"
                    stroke="var(--error)"
                    strokeWidth="2.2"
                    strokeDasharray="5 4"
                    className="anim-pulse"
                  />
                  <circle
                    cx="405"
                    cy="366"
                    r="15"
                    fill="var(--error-soft)"
                    stroke="var(--sand)"
                    strokeWidth="2"
                    className="anim-pulse"
                  />
                  <circle cx="399" cy="363" r="4" fill="var(--error)" />
                  <circle cx="411" cy="369" r="4" fill="var(--error)" />
                </>
              ) : (
                <>
                  <circle
                    cx="405"
                    cy="366"
                    r="18"
                    fill="none"
                    stroke="var(--sand)"
                    strokeWidth="1.8"
                    strokeDasharray="4 4"
                    className="anim-pulse"
                  />
                  <circle cx="405" cy="366" r="4.5" fill="var(--error)" />
                </>
              )}

              {/* Flanking cellular gate badges cleanly OUTSIDE the membrane */}
              <g>
                <rect x="602" y="320" width="150" height="90" rx="6" fill="var(--bg)" stroke="var(--rule-strong)" strokeWidth="1.3" />
                <SvgTextFa x="677" y="352" fill="var(--sage)" fontSize="17" fontWeight="700" textAnchor="middle">
                  دروازه توقف چرخه
                </SvgTextFa>
                <SvgTextLtr x="677" y="382" fill="var(--ink-2)" fontSize="15" textAnchor="middle">
                  p53/p21 · p16/RB
                </SvgTextLtr>
                <line x1="589" y1="366" x2="602" y2="366" stroke="var(--sage)" strokeWidth="1.8" strokeDasharray="3 3" />
              </g>

              <g>
                <rect x="24" y="320" width="172" height="90" rx="6" fill="var(--bg)" stroke="var(--rule-strong)" strokeWidth="1.3" />
                <SvgTextFa x="110" y="352" fill="var(--sand)" fontSize="17" fontWeight="700" textAnchor="middle">
                  پاسخ پیری سلولی
                </SvgTextFa>
                <SvgTextFa x="110" y="382" fill="var(--ink-2)" fontSize="15" textAnchor="middle">
                  <SvgLtr>SA-β-Gal+</SvgLtr> · روز ۱۴
                </SvgTextFa>
                <line x1="196" y1="366" x2="221" y2="366" stroke="var(--sand)" strokeWidth="1.8" strokeDasharray="3 3" />
              </g>
            </g>

            {/* ================================================================= */}
            {/* STAGE 3: MODEL KINETICS + HILL SATURATION + 3-MODEL VERDICT       */}
            {/* ================================================================= */}
            <g opacity={hoveredChapter && hoveredChapter !== 3 ? 0.52 : 1}>
              {/* Stage 3 header pill */}
              <rect
                x="418"
                y="498"
                width="334"
                height="34"
                rx="6"
                fill="var(--bg)"
                stroke={hoveredChapter === 3 ? 'var(--sand)' : 'var(--sand)'}
                strokeWidth="1.4"
              />
              <SvgTextFa x="585" y="521" fill="var(--sand)" fontSize="18" fontWeight="700" textAnchor="middle">
                ۳. مدل ریاضی، بار تجمعی و آزمون فرضیه
              </SvgTextFa>

              {/* Right Chamber: Live N(t) Repair Curve & Shaded Burden Integral B(t) */}
              <g>
                <rect
                  x="418"
                  y="542"
                  width="334"
                  height="204"
                  rx="6"
                  fill="var(--bg)"
                  stroke={hoveredChapter === 3 ? 'var(--sand)' : 'var(--rule-strong)'}
                  strokeWidth="1.4"
                />
                <SvgTextFa x="738" y="566" fill="var(--ink)" fontSize="16" fontWeight="700" textAnchor="start">
                  سینتیک <SvgLtr>N(t)</SvgLtr> و سطح بار تجمعی <SvgLtr>B</SvgLtr>
                </SvgTextFa>

                {/* Axes */}
                <line x1="440" y1="696" x2="736" y2="696" stroke="var(--rule-strong)" strokeWidth="1.3" />
                <line x1="440" y1="572" x2="440" y2="696" stroke="var(--rule-strong)" strokeWidth="1.3" />

                {/* Shaded integral area + curve */}
                {kineticsAreaD ? <path d={kineticsAreaD} fill="url(#coverBurdenGrad)" /> : null}
                {kineticsCurveD ? (
                  <path
                    d={kineticsCurveD}
                    fill="none"
                    stroke={meta.accent}
                    strokeWidth="2.8"
                    pathLength={100}
                    className="anim-draw"
                  />
                ) : null}

                {/* Calm sweeping time-cursor */}
                <line
                  x1="485"
                  y1="578"
                  x2="485"
                  y2="696"
                  stroke="var(--ink-2)"
                  strokeWidth="1.4"
                  strokeDasharray="4 4"
                  className="anim-sweep"
                />

                {/* Bottom locked numeric readout */}
                <SvgTextLtr x="440" y="728" fill="var(--ink-2)" fontSize="15" textAnchor="start">
                  H<tspan dy="3" fontSize="11">z</tspan><tspan dy="-3"> = {activeRow.h_residence_time_h.toFixed(2)} h</tspan>
                </SvgTextLtr>
                <SvgTextLtr x="736" y="728" fill={meta.accent} fontSize="15" fontWeight="700" textAnchor="end">
                  B = {activeRow.burden_dsb_h_per_cell.toFixed(1)} DSB·h
                </SvgTextLtr>
              </g>

              {/* Left Chamber: Hill Response Curve + 3-Model RMSE Verdict */}
              <g>
                <rect
                  x="24"
                  y="542"
                  width="374"
                  height="204"
                  rx="6"
                  fill="var(--bg)"
                  stroke={hoveredChapter === 3 ? 'var(--sand)' : 'var(--rule-strong)'}
                  strokeWidth="1.4"
                />
                <SvgTextFa x="384" y="566" fill="var(--ink)" fontSize="16" fontWeight="700" textAnchor="start">
                  پاسخ <SvgLtr>S<sub>C</sub></SvgLtr> و مقایسه خطای مدل‌ها (<SvgLtr>RMSE</SvgLtr>)
                </SvgTextFa>

                {/* Upper Mini-Plot: Hill curve */}
                <line x1="52" y1="648" x2="372" y2="648" stroke="var(--rule-strong)" strokeWidth="1.2" />
                <line x1="52" y1="564" x2="52" y2="648" stroke="var(--rule-strong)" strokeWidth="1.2" />
                {hillCurveD ? (
                  <path d={hillCurveD} fill="none" stroke="var(--ink)" strokeWidth="2.4" pathLength={100} className="anim-draw" />
                ) : null}

                {/* All 4 particles as quiet guide dots */}
                {pipeline.map((row) => (
                  <circle
                    key={row.particle}
                    cx={mapHillX(row.burden_dsb_h_per_cell)}
                    cy={mapHillY(row.s_c_imr90_percent)}
                    r={row.particle === activeParticle ? 6 : 3.5}
                    fill={row.particle === activeParticle ? meta.accent : 'var(--rule-strong)'}
                    stroke={row.particle === activeParticle ? 'var(--ink)' : 'none'}
                    strokeWidth="1.5"
                  />
                ))}
                <line
                  x1={activeHillX}
                  y1={activeHillY}
                  x2={activeHillX}
                  y2="648"
                  stroke={meta.accent}
                  strokeWidth="1.4"
                  strokeDasharray="3 3"
                />
                <SvgTextLtr x="372" y="592" fill={meta.accent} fontSize="15" fontWeight="700" textAnchor="end">
                  S = {activeRow.s_c_imr90_percent.toFixed(1)}%
                </SvgTextLtr>

                {/* Lower Mini-Meter: Exact 3-Model E05 Verdict (A vs B vs C) */}
                <line x1="42" y1="660" x2="380" y2="660" stroke="var(--rule-quiet)" strokeWidth="1" />
                {overallMetrics.map((m, idx) => {
                  const y = 674 + idx * 22;
                  const barW = (m.rmse_pp / 28) * 185;
                  const isBest = m.model_id === 'B';
                  const color = m.model_id === 'B' ? 'var(--sage)' : m.model_id === 'C' ? 'var(--sand)' : 'var(--ink-2)';
                  return (
                    <g key={m.model_id}>
                      <SvgTextFa x="380" y={y + 13} fill={color} fontSize="14" fontWeight="700" textAnchor="start">
                        مدل <SvgLtr>{m.model_id}</SvgLtr>
                      </SvgTextFa>
                      <rect x="116" y={y + 2} width="190" height="12" rx="2" fill="var(--surface)" />
                      <rect
                        x={116 + (190 - barW)}
                        y={y + 2}
                        width={barW}
                        height="12"
                        rx="2"
                        fill={color}
                        opacity={isBest ? 0.95 : 0.78}
                        className="anim-bar-x-rtl"
                      />
                      <SvgTextLtr x="108" y={y + 13} fill={color} fontSize="14" fontWeight={isBest ? '700' : '500'} textAnchor="end">
                        {m.rmse_pp.toFixed(1)} pp{isBest ? ' ★' : ''}
                      </SvgTextLtr>
                    </g>
                  );
                })}
              </g>
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}
