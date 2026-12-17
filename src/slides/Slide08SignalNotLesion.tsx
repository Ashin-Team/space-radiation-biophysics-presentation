import { Bdi } from '../components/Bdi';
import { EpistemicTag } from '../components/EpistemicTag';
import { SvgLtr, SvgTextFa, SvgTextLtr } from '../components/SvgText';
import type { SlideProps } from './types';

export function Slide08SignalNotLesion(_props: SlideProps) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between', gap: '14px' }}>
      <div className="slide-header anim-enter" style={{ marginBottom: '4px' }}>
        <EpistemicTag kind="educational-schematic" detail="پاسخ پروتئینی DDR و محدودیت تفکیک نوری" />
        <h1 className="slide-title">سلول چگونه آسیب را شناسایی می‌کند؟</h1>
      </div>

      {/* Registration Plate: Molecular break (right) <-> Optical observation layer (left) */}
      <div
        style={{
          flex: 1,
          minHeight: 0,
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '28px',
          alignItems: 'stretch',
        }}
        className="slide-grid-2col"
      >
        {/* Right plate: Molecular DDR cascade */}
        <div
          className="anim-stagger-1"
          style={{
            border: '1px solid var(--rule-strong)',
            borderRadius: 'var(--radius-card)',
            background: 'var(--surface)',
            boxShadow: 'var(--card-highlight)',
            padding: '22px',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            minHeight: 0,
          }}
        >
          <div style={{ fontSize: '23px', fontWeight: 700, color: 'var(--sand)' }}>
            لایه مولکولی: از شکست <Bdi>DNA</Bdi> تا فراخوانی پروتئین
          </div>

          <div style={{ flex: 1, minHeight: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg
              viewBox="0 0 740 460"
              width="100%"
              height="100%"
              preserveAspectRatio="xMidYMid meet"
              role="img"
              aria-label="آبشار MRN به ATM و فسفریلاسیون H2AX به gamma-H2AX و فراخوانی 53BP1"
            >
              {/* Two closely spaced DSBs */}
              <line x1="50" y1="110" x2="288" y2="110" stroke="var(--ink)" strokeWidth="4.5" />
              <line x1="316" y1="110" x2="405" y2="110" stroke="var(--ink)" strokeWidth="4.5" />
              <line x1="433" y1="110" x2="690" y2="110" stroke="var(--ink)" strokeWidth="4.5" />
              <line x1="50" y1="154" x2="292" y2="154" stroke="var(--ink)" strokeWidth="4.5" />
              <line x1="320" y1="154" x2="409" y2="154" stroke="var(--ink)" strokeWidth="4.5" />
              <line x1="437" y1="154" x2="690" y2="154" stroke="var(--ink)" strokeWidth="4.5" />
              <rect x="284" y="88" width="160" height="88" rx="4" fill="none" stroke="var(--error)" strokeWidth="2.2" strokeDasharray="5 4" className="anim-pulse" />
              <SvgTextFa x="364" y="64" fill="var(--error)" fontSize="22" fontWeight="700" textAnchor="middle">
                دو شکست نزدیک در مقیاس نانومتری
              </SvgTextFa>

              {/* MRN sensor -> ATM */}
              <line x1="364" y1="178" x2="364" y2="236" stroke="var(--sand)" strokeWidth="2.8" pathLength={100} className="anim-draw" />
              <rect x="92" y="238" width="225" height="68" rx="4" fill="var(--bg)" stroke="var(--sage)" strokeWidth="2.2" />
              <SvgTextLtr x="204" y="280" fill="var(--ink)" fontSize="24" fontWeight="700" textAnchor="middle">
                MRN → ATM
              </SvgTextLtr>
              <SvgTextFa x="204" y="336" fill="var(--sage)" fontSize="20" textAnchor="middle">
                حسگر آسیب و کیناز فعال‌شونده
              </SvgTextFa>

              <line x1="320" y1="272" x2="410" y2="272" stroke="var(--sand)" strokeWidth="2.8" pathLength={100} className="anim-draw" />
              <polygon points="424,272 404,262 404,282" fill="var(--sand)" />

              <rect x="426" y="238" width="248" height="68" rx="4" fill="var(--bg)" stroke="var(--sand)" strokeWidth="2.2" />
              <SvgTextLtr x="550" y="280" fill="var(--ink)" fontSize="24" fontWeight="700" textAnchor="middle">
                γ-H2AX + 53BP1
              </SvgTextLtr>
              <SvgTextFa x="550" y="336" fill="var(--sand)" fontSize="20" textAnchor="middle">
                پیام‌رسانی و نشان‌دار شدن <SvgLtr>DDR</SvgLtr>
              </SvgTextFa>

              <SvgTextFa x="370" y="416" fill="var(--ink-2)" fontSize="22" fontWeight="600" textAnchor="middle">
                تجمع هزاران مولکول پروتئین اطراف ناحیه شکست
              </SvgTextFa>
            </svg>
          </div>
        </div>

        {/* Left plate: Optical microscope observation layer */}
        <div
          className="anim-stagger-2"
          style={{
            border: '1px solid var(--rule-strong)',
            borderRadius: 'var(--radius-card)',
            background: 'var(--bg)',
            padding: '22px',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            minHeight: 0,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '23px', fontWeight: 700, color: 'var(--sage)' }}>
              لایه مشاهده نوری: کانون فلورسنت
            </span>
            <span style={{ fontSize: '18px', color: 'var(--ink-2)' }}>ثبت مختصات هم‌تراز</span>
          </div>

          <div style={{ flex: 1, minHeight: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg
              viewBox="0 0 740 460"
              width="100%"
              height="100%"
              preserveAspectRatio="xMidYMid meet"
              role="img"
              aria-label="تجمیع چند شکست نزدیک در یک کانون فلورسنت تفکیک‌نشده"
            >
              {/* Nucleus label strictly ABOVE the outer ellipse (>= 28px clearance!) */}
              <SvgTextFa x="268" y="60" fill="var(--ink-2)" fontSize="21" fontWeight="600" textAnchor="middle">
                هسته سلول زیر میکروسکوپ
              </SvgTextFa>

              {/* Schematic nucleus outline (top at y = 224 - 134 = 90) */}
              <ellipse cx="268" cy="224" rx="196" ry="134" fill="var(--surface)" stroke="var(--rule-strong)" strokeWidth="2.2" />

              {/* Unresolved single large focus enclosing two breaks */}
              <circle
                cx="268"
                cy="214"
                r="48"
                fill="none"
                stroke="var(--ch-53bp1)"
                strokeWidth="3.4"
                strokeDasharray="6 4"
                className="anim-pulse"
              />
              <circle cx="258" cy="210" r="6.5" fill="var(--error)" />
              <circle cx="278" cy="218" r="6.5" fill="var(--error)" />
              <SvgTextFa x="268" y="294" fill="var(--sand)" fontSize="22" fontWeight="700" textAnchor="middle">
                هر کانون الزاماً یک <SvgLtr>DSB</SvgLtr> نیست
              </SvgTextFa>

              {/* Theme-aware channel legend preparing Slide 9 */}
              <g transform="translate(486, 138)">
                <rect x="0" y="0" width="234" height="164" rx="4" fill="var(--surface)" stroke="var(--rule-quiet)" strokeWidth="1.4" />
                <SvgTextFa x="117" y="34" fill="var(--ink-2)" fontSize="18" fontWeight="600" textAnchor="middle">
                  راهنمای نشانگرهای اسلاید بعد
                </SvgTextFa>
                <circle cx="26" cy="68" r="7.5" fill="var(--ch-53bp1)" />
                <SvgTextLtr x="44" y="74" fill="var(--ink)" fontSize="19">53BP1 (DSB)</SvgTextLtr>
                <circle cx="26" cy="104" r="7.5" fill="var(--ch-xrcc1)" />
                <SvgTextLtr x="44" y="110" fill="var(--ink)" fontSize="19">XRCC1 (SSB)</SvgTextLtr>
                <circle cx="26" cy="140" r="7.5" fill="var(--ch-hogg1)" />
                <SvgTextLtr x="44" y="146" fill="var(--ink)" fontSize="19" textAnchor="start">
                  hOGG1 (<tspan direction="rtl">آسیب باز</tspan>)
                </SvgTextLtr>
              </g>

              <SvgTextFa x="370" y="422" fill="var(--error)" fontSize="22" fontWeight="700" textAnchor="middle">
                ناپدید شدن کانون، به‌تنهایی اثبات ترمیم صحیح نیست
              </SvgTextFa>
            </svg>
          </div>
        </div>
      </div>

      {/* Bottom 3-step summary bar eliminating vertical whitespace */}
      <div
        className="slide-grid-3col anim-stagger-3"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
          gap: '16px',
          borderTop: '1px solid var(--rule-quiet)',
          paddingTop: '12px',
        }}
      >
        <div style={{ fontSize: '19px', color: 'var(--ink-2)' }}>
          <strong style={{ color: 'var(--sand)' }}>۱. ابعاد شکست:</strong>{' '}
          <Bdi>~1–10 nm</Bdi> (چند نانومتری؛ هم‌اندازه دور مارپیچ)
        </div>
        <div style={{ fontSize: '19px', color: 'var(--ink-2)' }}>
          <strong style={{ color: 'var(--sage)' }}>۲. حد تفکیک نوری:</strong>{' '}
          <Bdi>~200–300 nm</Bdi> (ادغام چند ضایعه نزدیک در یک کانون)
        </div>
        <div style={{ fontSize: '19px', color: 'var(--ink-2)' }}>
          <strong style={{ color: 'var(--error)' }}>۳. پیامد تحلیلی:</strong>{' '}
          کانون‌ها شاخص غیرمستقیم پاسخ پروتئینی‌اند، نه شمارش مستقیم شکست
        </div>
      </div>
    </div>
  );
}
