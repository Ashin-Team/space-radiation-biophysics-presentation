import { Bdi } from '../components/Bdi';
import { SvgLtr, SvgTextFa } from '../components/SvgText';
import { DECK_SPEAKERS_LINE_FA } from '../data/slides';
import type { SlideProps } from './types';

export function Slide01Threshold({ onGoToSlide }: SlideProps) {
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
          height: '92%',
          paddingBlock: '14px',
        }}
      >
        <div>
          <div
            className="anim-enter"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '12px',
              marginBottom: '22px',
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
            className="anim-stagger-1"
            style={{
              margin: 0,
              fontSize: '56px',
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

          {/* Clickable chapter navigation cards */}
          <div
            className="anim-stagger-2"
            style={{
              marginTop: '36px',
              display: 'grid',
              gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
              gap: '16px',
            }}
          >
            {[
              { target: 2, label: '۱. تابش و آسیب', sub: 'فصل اول — آنیتا', accent: 'var(--sand)' },
              { target: 11, label: '۲. پاسخ زیستی و پیری', sub: 'فصل دوم — فاطمه', accent: 'var(--sage)' },
              { target: 20, label: '۳. مدل و آزمون فرضیه', sub: 'فصل سوم — سینا', accent: 'var(--sand)' },
            ].map((w) => (
              <button
                key={w.target}
                type="button"
                className="stage-action-btn"
                onClick={() => onGoToSlide(w.target, 0)}
                style={{
                  textAlign: 'right',
                  background: 'var(--surface)',
                  border: '1px solid var(--rule-quiet)',
                  borderTop: `3px solid ${w.accent}`,
                  padding: '14px 16px',
                  borderRadius: '3px',
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '4px',
                }}
              >
                <div style={{ fontSize: '21px', fontWeight: 700, color: w.accent }}>{w.label}</div>
                <div style={{ fontSize: '17px', color: 'var(--ink-2)' }}>{w.sub}</div>
              </button>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div
            className="anim-stagger-3"
            style={{
              fontSize: '29px',
              lineHeight: 1.5,
              fontWeight: 600,
              color: 'var(--sand)',
              borderInlineStart: '3px solid var(--sand)',
              background: 'var(--sand-soft)',
              padding: '14px 20px',
              borderRadius: '2px',
            }}
          >
            آیا تاریخچه ترمیم می‌تواند پیش‌بینی پاسخ پیری را بهتر کند؟
          </div>

          <div
            className="anim-stagger-4"
            style={{
              borderTop: '1px solid var(--rule-quiet)',
              paddingTop: '18px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              fontSize: '25px',
            }}
          >
            <span style={{ fontWeight: 700, color: 'var(--ink)' }}>{DECK_SPEAKERS_LINE_FA}</span>
            <span style={{ fontSize: '20px', color: 'var(--ink-2)' }}>۳۳ صحنه علمی یکپارچه</span>
          </div>
        </div>
      </div>

      {/* Left scientific engraving motif: Magnetosphere -> Nucleus & Helix DSB -> Senescence Response Curve */}
      <div
        className="anim-stagger-2"
        style={{ width: '100%', height: '92%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
      >
        <svg
          viewBox="0 0 780 760"
          width="100%"
          height="100%"
          role="img"
          aria-label="نمودار مفهومی پیوند تابش فضایی، آسیب دو‌رشته‌ای DNA و مدل پاسخ پیری"
        >
          <defs>
            <radialGradient id="coverNucleusGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="var(--sand)" stopOpacity="0.16" />
              <stop offset="100%" stopColor="var(--bg)" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Architectural frame & subtle coordinate ticks */}
          <rect x="24" y="24" width="732" height="712" fill="var(--surface)" fillOpacity="0.35" stroke="var(--rule-quiet)" strokeWidth="1.2" />
          {[140, 260, 380, 500, 620].map((y) => (
            <line key={y} x1="24" y1={y} x2="36" y2={y} stroke="var(--rule-strong)" strokeWidth="1" />
          ))}

          {/* Window 1: Earth Magnetosphere limb */}
          <g>
            <path d="M 24 236 A 256 256 0 0 1 256 24" fill="none" stroke="var(--rule-strong)" strokeWidth="1.8" />
            <path d="M 24 294 A 318 318 0 0 1 318 24" fill="none" stroke="var(--sage)" strokeWidth="1.4" strokeDasharray="6 6" />
            <circle cx="58" cy="58" r="18" fill="none" stroke="var(--rule-strong)" strokeWidth="1.5" />
            <SvgTextFa x="94" y="72" fill="var(--ink-2)" fontSize="20" fontWeight="600" textAnchor="end">
              فیزیک تابش فضایی
            </SvgTextFa>
          </g>

          {/* Window 2: Cellular nucleus & clean helical cut */}
          <g>
            <circle cx="395" cy="365" r="160" fill="url(#coverNucleusGlow)" />
            <ellipse cx="395" cy="365" rx="225" ry="152" fill="none" stroke="var(--sage)" strokeWidth="1.8" />
            <circle cx="395" cy="365" r="88" fill="var(--bg)" fillOpacity="0.55" stroke="var(--rule-strong)" strokeWidth="1.4" strokeDasharray="5 5" />

            {/* Clean DNA wave with crisp DSB gap */}
            <path d="M 326 348 Q 352 325, 382 350" fill="none" stroke="var(--ink)" strokeWidth="3" />
            <path d="M 408 352 Q 438 378, 464 352" fill="none" stroke="var(--ink)" strokeWidth="3" />
            <path d="M 326 380 Q 352 404, 382 378" fill="none" stroke="var(--sage)" strokeWidth="3" />
            <path d="M 408 376 Q 438 350, 464 378" fill="none" stroke="var(--sage)" strokeWidth="3" />
            <line x1="348" y1="342" x2="348" y2="386" stroke="var(--rule-strong)" strokeWidth="2" />
            <line x1="366" y1="340" x2="366" y2="388" stroke="var(--rule-strong)" strokeWidth="2" />
            <line x1="424" y1="358" x2="424" y2="370" stroke="var(--rule-strong)" strokeWidth="2" />
            <line x1="444" y1="360" x2="444" y2="368" stroke="var(--rule-strong)" strokeWidth="2" />

            {/* Lesion break burst */}
            <line x1="395" y1="334" x2="395" y2="396" stroke="var(--error)" strokeWidth="2" strokeDasharray="4 3" className="anim-pulse" />
            <circle cx="395" cy="365" r="7" fill="var(--error)" className="anim-pulse" />

            <SvgTextFa x="545" y="232" fill="var(--sage)" fontSize="20" fontWeight="600" textAnchor="start">
              آسیب <SvgLtr>DNA</SvgLtr> و تصمیم سلول
            </SvgTextFa>
          </g>

          {/* Animated ionizing particle track traversing from upper-left through DNA */}
          <line
            x1="82"
            y1="138"
            x2="395"
            y2="365"
            stroke="var(--sand)"
            strokeWidth="2.8"
            strokeDasharray="10 6"
            className="anim-track-flow"
          />
          {[145, 208, 272, 336].map((tx, idx) => {
            const ty = 138 + ((tx - 82) / (395 - 82)) * (365 - 138);
            return (
              <circle
                key={idx}
                cx={tx}
                cy={ty}
                r="4"
                fill="var(--sand)"
                className="anim-pulse"
              />
            );
          })}

          {/* Window 3: Quantitative repair/senescence curve at lower-right */}
          <g>
            <line x1="415" y1="668" x2="715" y2="668" stroke="var(--rule-strong)" strokeWidth="1.6" />
            <line x1="415" y1="528" x2="415" y2="668" stroke="var(--rule-strong)" strokeWidth="1.6" />
            <path
              d="M 418 656 C 468 575, 558 556, 704 544"
              fill="none"
              stroke="var(--ink)"
              strokeWidth="2.8"
              pathLength={100}
              className="anim-draw"
            />
            <line x1="418" y1="662" x2="704" y2="532" stroke="var(--rule-strong)" strokeWidth="1.2" strokeDasharray="4 4" />
            <circle cx="520" cy="576" r="5" fill="var(--sand)" />
            <circle cx="635" cy="552" r="5" fill="var(--sage)" />
            <SvgTextFa x="708" y="514" fill="var(--sand)" fontSize="20" fontWeight="600" textAnchor="start">
              مدل‌سازی ریاضی و آزمون فرضیه
            </SvgTextFa>
          </g>

          {/* Dashed trajectory linking biology to model readout */}
          <path
            d="M 395 365 C 436 435, 444 505, 470 594"
            fill="none"
            stroke="var(--sand)"
            strokeWidth="1.5"
            strokeDasharray="5 5"
            pathLength={100}
            className="anim-draw-slow"
          />
        </svg>
      </div>
    </div>
  );
}
