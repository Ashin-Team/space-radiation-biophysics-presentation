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
            background: 'var(--surface)',
            padding: '22px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ fontSize: '23px', fontWeight: 700, color: 'var(--sand)' }}>
            لایه مولکولی: از شکست <Bdi>DNA</Bdi> تا فراخوانی پروتئین
          </div>

          <svg
            viewBox="0 0 740 380"
            width="100%"
            height="100%"
            style={{ maxHeight: '360px' }}
            role="img"
            aria-label="آبشار MRN به ATM و فسفریلاسیون H2AX به gamma-H2AX و فراخوانی 53BP1"
          >
            {/* Two closely spaced DSBs */}
            <line x1="60" y1="88" x2="290" y2="88" stroke="var(--ink)" strokeWidth="4" />
            <line x1="316" y1="88" x2="405" y2="88" stroke="var(--ink)" strokeWidth="4" />
            <line x1="431" y1="88" x2="680" y2="88" stroke="var(--ink)" strokeWidth="4" />
            <line x1="60" y1="126" x2="294" y2="126" stroke="var(--ink)" strokeWidth="4" />
            <line x1="320" y1="126" x2="409" y2="126" stroke="var(--ink)" strokeWidth="4" />
            <line x1="435" y1="126" x2="680" y2="126" stroke="var(--ink)" strokeWidth="4" />
            <rect x="288" y="72" width="152" height="72" fill="none" stroke="var(--error)" strokeWidth="2" strokeDasharray="4 3" className="anim-pulse" />
            <SvgTextFa x="364" y="52" fill="var(--error)" fontSize="20" fontWeight="700" textAnchor="middle">
              دو شکست نزدیک در مقیاس نانومتری
            </SvgTextFa>

            {/* MRN sensor -> ATM */}
            <line x1="364" y1="146" x2="364" y2="188" stroke="var(--sand)" strokeWidth="2.5" pathLength={100} className="anim-draw" />
            <rect x="115" y="190" width="205" height="58" fill="var(--bg)" stroke="var(--sage)" strokeWidth="2" />
            <SvgTextLtr x="217" y="226" fill="var(--ink)" fontSize="22" fontWeight="700" textAnchor="middle">
              MRN → ATM
            </SvgTextLtr>
            <SvgTextFa x="217" y="274" fill="var(--sage)" fontSize="19" textAnchor="middle">
              حسگر آسیب و کیناز فعال‌شونده
            </SvgTextFa>

            <line x1="322" y1="219" x2="408" y2="219" stroke="var(--sand)" strokeWidth="2.5" pathLength={100} className="anim-draw" />
            <polygon points="420,219 402,210 402,228" fill="var(--sand)" />

            <rect x="422" y="190" width="235" height="58" fill="var(--bg)" stroke="var(--sand)" strokeWidth="2" />
            <SvgTextLtr x="540" y="226" fill="var(--ink)" fontSize="22" fontWeight="700" textAnchor="middle">
              γ-H2AX + 53BP1
            </SvgTextLtr>
            <SvgTextFa x="540" y="274" fill="var(--sand)" fontSize="19" textAnchor="middle">
              پیام‌رسانی و نشان‌دار شدن <SvgLtr>DDR</SvgLtr>
            </SvgTextFa>

            <SvgTextFa x="370" y="344" fill="var(--ink-2)" fontSize="20" textAnchor="middle">
              تجمع هزاران مولکول پروتئین اطراف ناحیه شکست
            </SvgTextFa>
          </svg>
        </div>

        {/* Left plate: Optical microscope observation layer */}
        <div
          className="anim-stagger-2"
          style={{
            border: '1px solid var(--rule-strong)',
            background: 'var(--bg)',
            padding: '22px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '23px', fontWeight: 700, color: 'var(--sage)' }}>
              لایه مشاهده نوری: کانون فلورسنت
            </span>
            <span style={{ fontSize: '18px', color: 'var(--ink-2)' }}>ثبت مختصات هم‌تراز</span>
          </div>

          <svg
            viewBox="0 0 740 350"
            width="100%"
            height="100%"
            style={{ maxHeight: '340px' }}
            role="img"
            aria-label="تجمیع چند شکست نزدیک در یک کانون فلورسنت تفکیک‌نشده"
          >
            {/* Schematic nucleus outline */}
            <ellipse cx="275" cy="168" rx="188" ry="128" fill="var(--surface)" stroke="var(--rule-strong)" strokeWidth="2" />
            <SvgTextFa x="275" y="64" fill="var(--ink-2)" fontSize="19" textAnchor="middle">
              هسته سلول زیر میکروسکوپ
            </SvgTextFa>

            {/* Unresolved single large focus enclosing two breaks */}
            <circle
              cx="275"
              cy="168"
              r="42"
              fill="none"
              stroke="var(--ch-53bp1)"
              strokeWidth="3.2"
              strokeDasharray="6 4"
              className="anim-pulse"
            />
            <circle cx="266" cy="164" r="5.5" fill="var(--error)" />
            <circle cx="284" cy="172" r="5.5" fill="var(--error)" />
            <SvgTextFa x="275" y="236" fill="var(--sand)" fontSize="21" fontWeight="700" textAnchor="middle">
              هر کانون الزاماً یک <SvgLtr>DSB</SvgLtr> نیست
            </SvgTextFa>

            {/* Theme-aware channel legend preparing Slide 9 */}
            <g transform="translate(486, 68)">
              <rect x="0" y="0" width="232" height="148" fill="var(--surface)" stroke="var(--rule-quiet)" strokeWidth="1.2" />
              <SvgTextFa x="116" y="30" fill="var(--ink-2)" fontSize="17" fontWeight="600" textAnchor="middle">
                راهنمای نشانگرهای اسلاید بعد
              </SvgTextFa>
              <circle cx="24" cy="60" r="7" fill="var(--ch-53bp1)" />
              <SvgTextLtr x="42" y="66" fill="var(--ink)" fontSize="18">53BP1 (DSB)</SvgTextLtr>
              <circle cx="24" cy="94" r="7" fill="var(--ch-xrcc1)" />
              <SvgTextLtr x="42" y="100" fill="var(--ink)" fontSize="18">XRCC1 (SSB)</SvgTextLtr>
              <circle cx="24" cy="128" r="7" fill="var(--ch-hogg1)" />
              <SvgTextLtr x="42" y="134" fill="var(--ink)" fontSize="18" textAnchor="start">
                hOGG1 (<tspan direction="rtl">آسیب باز</tspan>)
              </SvgTextLtr>
            </g>

            <SvgTextFa x="370" y="330" fill="var(--error)" fontSize="21" fontWeight="700" textAnchor="middle">
              ناپدید شدن کانون، به‌تنهایی اثبات ترمیم صحیح نیست
            </SvgTextFa>
          </svg>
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
