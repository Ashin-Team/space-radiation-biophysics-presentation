import { Bdi } from '../components/Bdi';
import { EpistemicTag } from '../components/EpistemicTag';
import type { SlideProps } from './types';

export function Slide08SignalNotLesion({ cue }: SlideProps) {
  const showOpticalMerge = cue >= 1;
  const showFadeCaveat = cue >= 2;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between' }}>
      <div className="slide-header">
        <EpistemicTag kind="educational-schematic" detail="بخش ۱.۴ گزارش — پاسخ DDR و محدودیت تفکیک نوری" />
        <h1 className="slide-title">سلول چگونه آسیب را شناسایی می‌کند؟</h1>
      </div>

      {/* Registration Plate: Molecular break (right) <-> Optical observation layer (left) */}
      <div
        style={{
          flex: 1,
          minHeight: 0,
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '32px',
          alignItems: 'stretch',
        }}
        className="slide-grid-2col"
      >
        {/* Right plate: Molecular DDR cascade */}
        <div
          style={{
            border: '1px solid var(--rule-strong)',
            background: 'var(--surface)',
            padding: '24px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ fontSize: '23px', fontWeight: 700, color: 'var(--sand)' }}>
            لایه مولکولی: از شکست <Bdi>DNA</Bdi> تا فراخوانی پروتئین
          </div>

          <svg viewBox="0 0 740 380" width="100%" height="340" role="img" aria-label="آبشار MRN و ATM و فسفریلاسیون H2AX به gamma-H2AX و فراخوانی 53BP1">
            {/* Two closely spaced DSBs in nanometer neighborhood */}
            <line x1="60" y1="88" x2="290" y2="88" stroke="var(--ink)" strokeWidth="4" />
            <line x1="316" y1="88" x2="405" y2="88" stroke="var(--ink)" strokeWidth="4" />
            <line x1="431" y1="88" x2="680" y2="88" stroke="var(--ink)" strokeWidth="4" />
            <line x1="60" y1="126" x2="294" y2="126" stroke="var(--ink)" strokeWidth="4" />
            <line x1="320" y1="126" x2="409" y2="126" stroke="var(--ink)" strokeWidth="4" />
            <line x1="435" y1="126" x2="680" y2="126" stroke="var(--ink)" strokeWidth="4" />
            <rect x="288" y="72" width="152" height="72" fill="none" stroke="var(--error)" strokeWidth="2" strokeDasharray="4 3" />
            <text x="364" y="54" fill="var(--error)" fontSize="20" fontWeight="700" textAnchor="middle">
              دو شکست نزدیک در مقیاس نانومتری
            </text>

            {/* MRN sensor -> ATM */}
            <line x1="364" y1="146" x2="364" y2="188" stroke="var(--sand)" strokeWidth="2.5" />
            <rect x="130" y="190" width="180" height="58" fill="var(--bg)" stroke="var(--sage)" strokeWidth="2" />
            <text x="220" y="226" fill="var(--ink)" fontSize="22" fontWeight="700" textAnchor="middle">
              MRN ← ATM
            </text>
            <text x="220" y="272" fill="var(--sage)" fontSize="19" textAnchor="middle">
              حسگر آسیب
            </text>

            <line x1="312" y1="219" x2="412" y2="219" stroke="var(--sand)" strokeWidth="2.5" />
            <polygon points="424,219 406,210 406,228" fill="var(--sand)" />

            <rect x="426" y="190" width="230" height="58" fill="var(--bg)" stroke="var(--sand)" strokeWidth="2" />
            <text x="541" y="226" fill="var(--ink)" fontSize="22" fontWeight="700" textAnchor="middle">
              γ-H2AX + 53BP1
            </text>
            <text x="541" y="272" fill="var(--sand)" fontSize="19" textAnchor="middle">
              پیام‌رسانی DDR
            </text>

            <text x="370" y="344" fill="var(--ink-2)" fontSize="20" textAnchor="middle">
              تجمع هزاران مولکول پروتئین اطراف ناحیه شکست
            </text>
          </svg>
        </div>

        {/* Left plate: Optical microscope observation layer */}
        <div
          style={{
            border: '1px solid var(--rule-strong)',
            background: 'var(--bg)',
            padding: '24px',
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

          <svg viewBox="0 0 740 340" width="100%" height="300" role="img" aria-label="تجمیع چند شکست نزدیک در یک کانون فلورسنت تفکیک‌نشده">
            {/* Schematic nucleus outline */}
            <ellipse cx="290" cy="170" rx="190" ry="132" fill="var(--surface)" stroke="var(--rule-strong)" strokeWidth="2" />
            <text x="290" y="64" fill="var(--ink-2)" fontSize="19" textAnchor="middle">
              هسته سلول در میکروسکوپ
            </text>

            {/* Unresolved single large focus enclosing two breaks */}
            <circle
              cx="290"
              cy="170"
              r={showOpticalMerge ? 42 : 16}
              fill="none"
              stroke={showFadeCaveat ? 'var(--ink-2)' : '#D96EDB'}
              strokeWidth="3"
              strokeDasharray={showFadeCaveat ? '6 5' : undefined}
            />
            {showOpticalMerge ? (
              <>
                <circle cx="282" cy="166" r="5" fill="var(--error)" />
                <circle cx="298" cy="174" r="5" fill="var(--error)" />
                <text x="290" y="236" fill="var(--sand)" fontSize="21" fontWeight="700" textAnchor="middle">
                  هر کانون الزاماً یک DSB نیست
                </text>
              </>
            ) : null}

            {/* Small key preparing slide 9 fluorescence colors */}
            <g transform="translate(520, 74)">
              <rect x="0" y="0" width="200" height="140" fill="var(--surface)" stroke="var(--rule-quiet)" strokeWidth="1.2" />
              <text x="100" y="28" fill="var(--ink-2)" fontSize="17" textAnchor="middle">راهنمای رنگ اسلاید بعد</text>
              <circle cx="26" cy="58" r="7" fill="#D96EDB" />
              <text x="44" y="64" fill="var(--ink)" fontSize="18">53BP1 (DSB)</text>
              <circle cx="26" cy="90" r="7" fill="#52C46B" />
              <text x="44" y="96" fill="var(--ink)" fontSize="18">XRCC1 (SSB)</text>
              <circle cx="26" cy="122" r="7" fill="#E35B5B" />
              <text x="44" y="128" fill="var(--ink)" fontSize="18">hOGG1 (باز)</text>
            </g>

            {showFadeCaveat ? (
              <text x="370" y="324" fill="var(--error)" fontSize="22" fontWeight="700" textAnchor="middle">
                ناپدید شدن کانون، اثبات ترمیم صحیح نیست
              </text>
            ) : null}
          </svg>
        </div>
      </div>

      <div className="caveat-line">
        قدرت تفکیک میکروسکوپ از ابعاد چندنانومتری ضایعات بزرگ‌تر است؛ کانون‌های <Bdi>53BP1</Bdi> و <Bdi>γ-H2AX</Bdi> شاخص غیرمستقیم‌اند و محو شدن آن‌ها به‌تنهایی ترمیم بی‌خطا را اثبات نمی‌کند.
      </div>
    </div>
  );
}
