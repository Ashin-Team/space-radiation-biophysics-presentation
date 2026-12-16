import { EpistemicTag } from '../components/EpistemicTag';
import type { SlideProps } from './types';

export function Slide13LivingPause({ cue }: SlideProps) {
  const showHistory = cue >= 1;
  const showDistinction = cue >= 2;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between' }}>
      <div className="slide-header">
        <EpistemicTag kind="educational-schematic" detail="بخش ۲.۲ گزارش — مرور González-Gualda (مقیاس زمانی مفهومی)" />
        <h1 className="slide-title">پیری سلولی: زنده، اما با توقف پایدار تکثیر</h1>
      </div>

      {/* Three parallel schematic timelines sharing an initial cell silhouette */}
      <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '18px' }}>
        <svg viewBox="0 0 1740 430" width="100%" height="100%" role="img" aria-label="مقایسه خط زمانی مفهومی توقف موقت، پیری سلولی و مرگ سلولی">
          {/* Common time axis direction (RTL: right is t0, left is later) */}
          <line x1="1640" y1="395" x2="120" y2="395" stroke="var(--rule-strong)" strokeWidth="1.5" />
          <polygon points="106,395 126,388 126,402" fill="var(--rule-strong)" />
          <text x="1690" y="422" fill="var(--ink-2)" fontSize="19" textAnchor="end">وضعیت اولیه پس از استرس / آسیب</text>
          <text x="115" y="422" fill="var(--ink-2)" fontSize="19" textAnchor="start">گذر زمان مفهومی (چند روز تا چند هفته در استرس)</text>

          {/* Row 1: Temporary checkpoint pause -> recovery */}
          <g transform="translate(0, 72)">
            <text x="1690" y="8" fill="var(--sage)" fontSize="24" fontWeight="700" textAnchor="end">
              توقف موقت چرخه
            </text>
            <circle cx="1430" cy="0" r="24" fill="var(--surface)" stroke="var(--sage)" strokeWidth="2.2" />
            <line x1="1400" y1="0" x2="860" y2="0" stroke="var(--sage)" strokeWidth="2.5" strokeDasharray={showHistory ? '8 6' : '2 6'} />
            {showHistory ? (
              <>
                <rect x="1080" y="-22" width="160" height="44" fill="var(--bg)" stroke="var(--sage)" strokeWidth="1.5" />
                <text x="1160" y="7" fill="var(--sage)" fontSize="19" textAnchor="middle">ترمیم و رفع هشدار</text>
                <line x1="860" y1="0" x2="540" y2="0" stroke="var(--sage)" strokeWidth="3" />
                <circle cx="480" cy="-16" r="18" fill="var(--surface)" stroke="var(--sage)" strokeWidth="2" />
                <circle cx="480" cy="18" r="18" fill="var(--surface)" stroke="var(--sage)" strokeWidth="2" />
                <text x="435" y="8" fill="var(--ink)" fontSize="21" textAnchor="end">
                  توقف موقت ممکن است برگشت‌پذیر باشد
                </text>
              </>
            ) : null}
          </g>

          {/* Row 2: Cellular senescence (stable arrest, alive, metabolically/secretory active) */}
          <g transform="translate(0, 198)">
            <text x="1690" y="8" fill="var(--sand)" fontSize="25" fontWeight="700" textAnchor="end">
              پیری سلولی
            </text>
            <circle cx="1430" cy="0" r="24" fill="var(--surface)" stroke="var(--sand)" strokeWidth="2.5" />
            <line x1="1400" y1="0" x2="560" y2="0" stroke="var(--sand)" strokeWidth="3.5" />
            {showHistory ? (
              <>
                <ellipse cx="480" cy="0" rx="52" ry="30" fill="var(--sand-soft)" stroke="var(--sand)" strokeWidth="2.5" />
                <circle cx="480" cy="0" r="12" fill="var(--bg)" stroke="var(--sand)" strokeWidth="1.8" />
                {/* Active metabolic/secretory markers */}
                <path d="M 455 -36 L 442 -50 M 480 -38 L 480 -56 M 505 -36 L 518 -50" stroke="var(--sage)" strokeWidth="2" />
                <text x="412" y="-6" fill="var(--sand)" fontSize="22" fontWeight="700" textAnchor="end">
                  پیری با توقف پایدار و تغییرات دیگر همراه است
                </text>
                <text x="412" y="24" fill="var(--ink-2)" fontSize="19" textAnchor="end">
                  زنده، بدون تقسیم عادی، فعال از نظر متابولیکی و ترشحی
                </text>
              </>
            ) : null}
          </g>

          {/* Row 3: Cell death */}
          <g transform="translate(0, 322)">
            <text x="1690" y="8" fill="var(--ink-2)" fontSize="24" fontWeight="700" textAnchor="end">
              مرگ سلولی
            </text>
            <circle cx="1430" cy="0" r="24" fill="var(--surface)" stroke="var(--ink-2)" strokeWidth="2" />
            <line x1="1400" y1="0" x2="880" y2="0" stroke="var(--ink-2)" strokeWidth="2" />
            {showHistory ? (
              <>
                <line x1="880" y1="-22" x2="880" y2="22" stroke="var(--error)" strokeWidth="3.5" />
                <line x1="864" y1="-14" x2="896" y2="14" stroke="var(--error)" strokeWidth="2.5" />
                <text x="840" y="8" fill="var(--ink-2)" fontSize="21" textAnchor="end">
                  پایان فعالیت زیستی سلول (برخلاف سلول پیرِ زنده)
                </text>
              </>
            ) : null}
          </g>
        </svg>

        {/* Bottom context row: triggers, organismal distinction & dual role */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.15fr 0.85fr',
            gap: '24px',
            borderTop: '1px solid var(--rule-quiet)',
            paddingTop: '14px',
            opacity: showDistinction ? 1 : 0.3,
          }}
          className="slide-grid-2col"
        >
          <div className="takeaway-line" style={{ fontSize: '22px' }}>
            پیری سلولی در اثر استرس می‌تواند طی چند روز یا چند هفته القا شود؛ با پیر شدن کل بدن یکسان نیست.
          </div>
          <div style={{ fontSize: '19px', lineHeight: 1.55, color: 'var(--ink-2)' }}>
            <strong style={{ color: 'var(--ink)' }}>محرک‌ها:</strong> کوتاه شدن تلومرها، استرس اکسیداتیو، فعال شدن نابجای انکوژن‌ها و آسیب DNA.{' '}
            <strong style={{ color: 'var(--sage)' }}>نقش دوگانه:</strong> مهار تکثیر سلول آسیب‌دیده در کوتاه‌مدت مفید است، اما ماندگاری طولانی می‌تواند التهاب و اختلال بافت را افزایش دهد.
          </div>
        </div>
      </div>
    </div>
  );
}
