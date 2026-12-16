import { Bdi } from '../components/Bdi';
import { EpistemicTag } from '../components/EpistemicTag';
import { DECK_SPEAKERS_LINE_FA } from '../data/slides';
import type { SlideProps } from './types';

export function Slide01Threshold({ cue, reducedMotion, onSetCue }: SlideProps) {
  const showWindows = reducedMotion || cue >= 1;
  const showQuestion = reducedMotion || cue >= 2;

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: '1.14fr 0.86fr',
        gap: '48px',
        height: '100%',
        alignItems: 'center',
      }}
      className="slide-grid-2col"
    >
      {/* Right editorial typography column (first in RTL grid) */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          height: '86%',
          paddingBlock: '12px',
        }}
      >
        <div>
          <div style={{ marginBottom: '26px' }}>
            <EpistemicTag kind="educational-schematic" detail="ارائه پژوهش گروهی | مدل مرجع V4 Rev. 2" />
          </div>
          <h1
            style={{
              margin: 0,
              fontSize: '58px',
              lineHeight: 1.32,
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

          {/* Three chapter windows revealed on cue 1 */}
          <div
            style={{
              marginTop: '38px',
              display: 'flex',
              gap: '18px',
              flexWrap: 'wrap',
              opacity: showWindows ? 1 : 0.22,
              transition: 'opacity 320ms var(--ease-calm)',
            }}
          >
            {[
              { label: '۱. تابش و آسیب', sub: 'فصل اول — آنیتا', active: cue === 1 },
              { label: '۲. پاسخ زیستی و پیری', sub: 'فصل دوم — فاطمه', active: cue === 1 },
              { label: '۳. مدل و آزمون فرضیه', sub: 'فصل سوم — سینا', active: cue >= 1 },
            ].map((w, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => onSetCue(idx === 2 ? 2 : 1)}
                style={{
                  textAlign: 'right',
                  background: w.active ? 'var(--sand-soft)' : 'transparent',
                  border: `1px solid ${w.active ? 'var(--sand)' : 'var(--rule-quiet)'}`,
                  padding: '10px 18px',
                  borderRadius: '2px',
                  cursor: 'pointer',
                }}
              >
                <div style={{ fontSize: '23px', fontWeight: 700, color: 'var(--sand)' }}>{w.label}</div>
                <div style={{ fontSize: '18px', color: 'var(--ink-2)', marginTop: '2px' }}>{w.sub}</div>
              </button>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div
            style={{
              opacity: showQuestion ? 1 : 0,
              transform: showQuestion ? 'translateY(0)' : 'translateY(8px)',
              transition: 'opacity 360ms var(--ease-calm), transform 360ms var(--ease-calm)',
              fontSize: '30px',
              fontWeight: 600,
              color: 'var(--sand)',
              borderInlineStart: '3px solid var(--sand)',
              paddingInlineStart: '18px',
            }}
          >
            آیا تاریخچه ترمیم می‌تواند پیش‌بینی پاسخ پیری را بهتر کند؟
          </div>

          <div
            style={{
              borderTop: '1px solid var(--rule-quiet)',
              paddingTop: '18px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              fontSize: '26px',
            }}
          >
            <span style={{ fontWeight: 700, color: 'var(--ink)' }}>{DECK_SPEAKERS_LINE_FA}</span>
            <span style={{ fontSize: '21px', color: 'var(--ink-2)' }}>پروژه درس بیوفیزیک</span>
          </div>
        </div>
      </div>

      {/* Left scientific engraving plate: Earth contour -> cell boundary -> DNA cut -> coordinate trace */}
      <div style={{ width: '100%', height: '88%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <svg viewBox="0 0 780 760" width="100%" height="100%" role="img" aria-label="حکاکی مفهومی مسیر تابش از سپر زمین تا برش DNA و منحنی مدل">
          {/* Quiet measurement frame */}
          <rect x="24" y="24" width="732" height="712" fill="none" stroke="var(--rule-quiet)" strokeWidth="1" />

          {/* Window 1: Partial Earth & magnetosphere contour at top-left edge */}
          <g opacity={cue === 0 || showWindows ? 1 : 0.4}>
            <path d="M 24 240 A 260 260 0 0 1 260 24" fill="none" stroke="var(--rule-strong)" strokeWidth="1.5" />
            <path d="M 24 290 A 320 320 0 0 1 320 24" fill="none" stroke="var(--sage)" strokeWidth="1" strokeDasharray="6 6" />
            <text x="64" y="88" fill="var(--ink-2)" fontSize="20" textAnchor="start">
              {showWindows ? 'تابش و آسیب' : ''}
            </text>
          </g>

          {/* Window 2: Schematic cellular & nuclear boundary */}
          <g opacity={cue === 0 || showWindows ? 1 : 0.45}>
            <ellipse cx="385" cy="375" rx="210" ry="155" fill="none" stroke="var(--sage)" strokeWidth="1.5" />
            <circle cx="405" cy="375" r="78" fill="none" stroke="var(--rule-strong)" strokeWidth="1.2" strokeDasharray="4 4" />
            {/* Tiny DNA double rail inside nucleus with a clear cut */}
            <path d="M 342 355 C 365 340, 385 370, 396 365" fill="none" stroke="var(--ink)" strokeWidth="2.5" />
            <path d="M 414 365 C 430 360, 448 388, 470 375" fill="none" stroke="var(--ink)" strokeWidth="2.5" />
            <path d="M 342 385 C 365 370, 385 400, 396 395" fill="none" stroke="var(--ink)" strokeWidth="2.5" />
            <path d="M 414 395 C 430 390, 448 418, 470 405" fill="none" stroke="var(--ink)" strokeWidth="2.5" />
            <line x1="405" y1="354" x2="405" y2="404" stroke="var(--error)" strokeWidth="1.5" strokeDasharray="3 3" />
            {showWindows ? (
              <text x="530" y="246" fill="var(--sage)" fontSize="20" textAnchor="end">
                پاسخ زیستی و پیری
              </text>
            ) : null}
          </g>

          {/* Window 3: Coordinate trace at lower-right */}
          <g opacity={cue === 0 || showWindows ? 1 : 0.45}>
            <line x1="410" y1="650" x2="710" y2="650" stroke="var(--rule-strong)" strokeWidth="1.5" />
            <line x1="410" y1="510" x2="410" y2="650" stroke="var(--rule-strong)" strokeWidth="1.5" />
            <path
              d="M 412 638 C 460 555, 550 538, 696 530"
              fill="none"
              stroke="var(--ink)"
              strokeWidth="2.4"
            />
            <line x1="412" y1="646" x2="696" y2="516" stroke="var(--rule-strong)" strokeWidth="1" strokeDasharray="4 4" />
            {showWindows ? (
              <text x="696" y="492" fill="var(--sand)" fontSize="20" textAnchor="end">
                مدل و آزمون فرضیه
              </text>
            ) : null}
          </g>

          {/* Focus sand trace linking the three scales conceptually */}
          <path
            d="M 92 146 L 405 375"
            fill="none"
            stroke="var(--sand)"
            strokeWidth={cue === 1 ? '2.8' : '1.8'}
          />
          <circle cx="405" cy="375" r="5" fill="var(--sand)" />
          <path
            d="M 405 375 C 445 430, 440 480, 465 555"
            fill="none"
            stroke="var(--sand)"
            strokeWidth="1.2"
            strokeDasharray="5 5"
          />
        </svg>
      </div>
    </div>
  );
}
