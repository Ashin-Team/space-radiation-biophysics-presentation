import { Bdi } from '../components/Bdi';
import { EpistemicTag } from '../components/EpistemicTag';
import type { SlideProps } from './types';

export function Slide15SecondLockP16({ cue, reducedMotion }: SlideProps) {
  const showP16 = reducedMotion || cue >= 1;
  const showQualification = reducedMotion || cue >= 2;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between' }}>
      <div className="slide-header">
        <EpistemicTag kind="educational-schematic" detail="بخش ۲.۳ گزارش — همگرایی بر مهار RB/E2F (صفحه مقابل اسلاید ۱۴)" />
        <h1 className="slide-title">تثبیت توقف؛ نقش مسیر <Bdi>p16/RB</Bdi></h1>
      </div>

      {/* Exact same endpoint geometry as Slide 14 for facing-page transparency */}
      <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '16px' }}>
        <svg viewBox="0 0 1740 470" width="100%" height="100%" role="img" aria-label="همگرایی مسیر p16 بر Cyclin D-CDK4/6 و مسیر p53/p21 روی RB و E2F">
          {/* Left third: IDENTICAL G1 -> S cycle arc & gate */}
          <g transform="translate(275, 290)">
            <path d="M 140 -115 A 165 165 0 1 0 140 115" fill="none" stroke="var(--rule-strong)" strokeWidth="4" />
            <text x="-15" y="-135" fill="var(--ink-2)" fontSize="24" fontWeight="700" textAnchor="middle">G1</text>
            <text x="-15" y="158" fill="var(--error)" fontSize="24" fontWeight="700" textAnchor="middle">فاز S و همانندسازی DNA</text>
            <line x1="-15" y1="-50" x2="-15" y2="52" stroke="var(--error)" strokeWidth="5" />
            <line x1="-58" y1="0" x2="28" y2="0" stroke="var(--error)" strokeWidth="6" />
            <text x="0" y="8" fill="var(--error)" fontSize="21" fontWeight="700" textAnchor="start" dx="40">
              توقف گذار G1→S
            </text>
          </g>

          {/* Faint contextual p53/p21 route from Slide 14 */}
          <g opacity="0.32">
            <rect x="1380" y="60" width="220" height="70" fill="var(--surface)" stroke="var(--rule-strong)" strokeWidth="1.5" />
            <text x="1490" y="102" fill="var(--ink-2)" fontSize="21" textAnchor="middle">DDR ← p53 ← p21</text>
            <line x1="1380" y1="95" x2="770" y2="95" stroke="var(--ink-2)" strokeWidth="2" />
            <line x1="770" y1="80" x2="770" y2="110" stroke="var(--ink-2)" strokeWidth="3.5" />
            <rect x="540" y="60" width="220" height="70" fill="var(--surface)" stroke="var(--rule-strong)" strokeWidth="1.5" />
            <text x="650" y="102" fill="var(--ink-2)" fontSize="21" textAnchor="middle">Cyclin E–CDK2</text>
          </g>

          {/* Active second upstream lock: p16 (CDKN2A) -> Cyclin D-CDK4/6 */}
          <g opacity={showP16 ? 1 : 0.3}>
            <g transform="translate(1150, 225)">
              <rect x="-125" y="-44" width="250" height="88" fill="var(--surface)" stroke="var(--sand)" strokeWidth="2.5" />
              <text x="0" y="-4" fill="var(--sand)" fontSize="26" fontWeight="700" textAnchor="middle">p16</text>
              <text x="0" y="28" fill="var(--ink-2)" fontSize="18" textAnchor="middle">محصول ژن CDKN2A</text>
            </g>

            {/* Inhibitory T-bar */}
            <line x1="1025" y1="225" x2="776" y2="225" stroke="var(--error)" strokeWidth="3.5" />
            <line x1="776" y1="205" x2="776" y2="245" stroke="var(--error)" strokeWidth="5" />

            <g transform="translate(650, 225)">
              <rect
                x="-118"
                y="-44"
                width="236"
                height="88"
                fill="var(--surface)"
                stroke="var(--sage)"
                strokeWidth="2.5"
                strokeDasharray="6 4"
              />
              <text x="0" y="-4" fill="var(--ink)" fontSize="22" fontWeight="700" textAnchor="middle">Cyclin D–CDK4/6</text>
              <text x="0" y="28" fill="var(--error)" fontSize="18" textAnchor="middle">مهار‌شده توسط p16</text>
            </g>
          </g>

          {/* Shared endpoint RB -> E2F at IDENTICAL position (650, 365) */}
          <g transform="translate(650, 365)">
            <line x1="0" y1="-96" x2="0" y2="-48" stroke="var(--sage)" strokeWidth="2.5" strokeDasharray="4 4" />
            <rect x="-110" y="-44" width="220" height="88" fill="var(--surface)" stroke="var(--sage)" strokeWidth="2.5" />
            <text x="0" y="-4" fill="var(--sage)" fontSize="25" fontWeight="700" textAnchor="middle">RB فعال</text>
            <text x="0" y="28" fill="var(--ink-2)" fontSize="18" textAnchor="middle">همگرایی دو مسیر بالادست</text>
          </g>
          <line x1="540" y1="365" x2="466" y2="365" stroke="var(--error)" strokeWidth="3.5" />
          <line x1="466" y1="345" x2="466" y2="385" stroke="var(--error)" strokeWidth="5" />

          {/* Qualification block beside convergence */}
          {showQualification ? (
            <g transform="translate(1020, 322)">
              <rect x="0" y="0" width="600" height="114" fill="var(--surface)" stroke="var(--sand)" strokeWidth="1.5" />
              <text x="580" y="38" fill="var(--sand)" fontSize="21" fontWeight="700" textAnchor="end">
                نکته زیست‌شناختی:
              </text>
              <text x="580" y="72" fill="var(--ink)" fontSize="19" textAnchor="end">
                در بسیاری از انواع پیری، p16/RB به حفظ توقف کمک می‌کند؛
              </text>
              <text x="580" y="100" fill="var(--ink)" fontSize="19" textAnchor="end">
                در همه انواع پیری ناشی از آسیب DNA الزاماً فعال نیست.
              </text>
            </g>
          ) : null}
        </svg>
      </div>

      <div className="caveat-line">
        دو مسیر <Bdi>p53/p21</Bdi> و <Bdi>p16/RB</Bdi> در همه سلول‌ها با ترتیب یا شدت یکسان عمل نمی‌کنند؛ تداوم <Bdi>DDR</Bdi> مبنای طرح فرضیه است نه اثبات علّی یک آزمایش واحد.
      </div>
    </div>
  );
}
