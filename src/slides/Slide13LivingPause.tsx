import { EpistemicTag } from '../components/EpistemicTag';
import { SvgTextFa } from '../components/SvgText';
import type { SlideProps } from './types';

export function Slide13LivingPause(_props: SlideProps) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between', gap: '12px' }}>
      <div className="slide-header anim-enter" style={{ marginBottom: '4px' }}>
        <EpistemicTag kind="educational-schematic" detail="مرور González-Gualda (مقیاس زمانی مفهومی)" />
        <h1 className="slide-title">پیری سلولی: زنده، اما با توقف پایدار تکثیر</h1>
      </div>

      {/* Three parallel schematic timelines sharing an initial cell state */}
      <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <div style={{ flex: 1, minHeight: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <svg viewBox="0 0 1740 440" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" role="img" aria-label="مقایسه خط زمانی مفهومی توقف موقت، پیری سلولی و مرگ سلولی" className="anim-stagger-1">
          {/* Common time axis direction (RTL: right is t0, left is later) */}
          <line x1="1640" y1="388" x2="120" y2="388" stroke="var(--rule-strong)" strokeWidth="1.6" />
          <polygon points="106,388 126,381 126,395" fill="var(--rule-strong)" />
          <SvgTextFa x="1690" y="420" fill="var(--ink-2)" fontSize="19" textAnchor="start">
            وضعیت اولیه پس از استرس / آسیب
          </SvgTextFa>
          <SvgTextFa x="115" y="420" fill="var(--ink-2)" fontSize="19" textAnchor="end">
            گذر زمان مفهومی (چند روز تا چند هفته)
          </SvgTextFa>

          {/* Row 1: Temporary checkpoint pause -> recovery */}
          <g transform="translate(0, 68)">
            <SvgTextFa x="1690" y="8" fill="var(--sage)" fontSize="24" fontWeight="700" textAnchor="start">
              توقف موقت چرخه
            </SvgTextFa>
            <circle cx="1430" cy="0" r="24" fill="var(--surface)" stroke="var(--sage)" strokeWidth="2.2" />
            <circle cx="1430" cy="0" r="8" fill="var(--sage)" />

            <line x1="1400" y1="0" x2="860" y2="0" stroke="var(--sage)" strokeWidth="2.6" strokeDasharray="8 6" pathLength={100} className="anim-draw" />
            <rect x="1060" y="-22" width="190" height="44" fill="var(--bg)" stroke="var(--sage)" strokeWidth="1.6" rx="3" />
            <SvgTextFa x="1155" y="7" fill="var(--sage)" fontSize="19" fontWeight="600" textAnchor="middle">
              ترمیم و رفع هشدار
            </SvgTextFa>

            <line x1="860" y1="0" x2="565" y2="0" stroke="var(--sage)" strokeWidth="3" pathLength={100} className="anim-draw" />
            {/* Clean symmetrical two daughter cells */}
            <g transform="translate(505, 0)">
              <circle cx="0" cy="-21" r="17" fill="var(--surface)" stroke="var(--sage)" strokeWidth="2" />
              <circle cx="0" cy="-21" r="5" fill="var(--sage)" />
              <circle cx="0" cy="21" r="17" fill="var(--surface)" stroke="var(--sage)" strokeWidth="2" />
              <circle cx="0" cy="21" r="5" fill="var(--sage)" />
            </g>
            <SvgTextFa x="460" y="8" fill="var(--ink)" fontSize="21" textAnchor="start">
              توقف موقت برگشت‌پذیر و بازگشت به تقسیم
            </SvgTextFa>
          </g>

          {/* Row 2: Cellular senescence (stable arrest, alive, metabolically/secretory active) */}
          <g transform="translate(0, 194)">
            <SvgTextFa x="1690" y="8" fill="var(--sand)" fontSize="25" fontWeight="700" textAnchor="start">
              پیری سلولی
            </SvgTextFa>
            <circle cx="1430" cy="0" r="24" fill="var(--surface)" stroke="var(--sand)" strokeWidth="2.5" />
            <circle cx="1430" cy="0" r="8" fill="var(--sand)" />

            <line x1="1400" y1="0" x2="570" y2="0" stroke="var(--sand)" strokeWidth="3.5" pathLength={100} className="anim-draw" />
            {/* Crisp symmetrical enlarged senescent cell with radiant secretory vesicles */}
            <g transform="translate(505, 0)">
              <ellipse cx="0" cy="0" rx="52" ry="29" fill="var(--sand-soft)" stroke="var(--sand)" strokeWidth="2.5" />
              <circle cx="0" cy="0" r="12" fill="var(--bg)" stroke="var(--sand)" strokeWidth="1.8" />
              <circle cx="-30" cy="-8" r="3.5" fill="var(--sage)" className="anim-pulse" />
              <circle cx="30" cy="8" r="3.5" fill="var(--sage)" className="anim-pulse" />
              <circle cx="24" cy="-14" r="3.5" fill="var(--sand)" className="anim-pulse" />
              <circle cx="-22" cy="14" r="3.5" fill="var(--sand)" className="anim-pulse" />
            </g>
            <SvgTextFa x="425" y="-6" fill="var(--sand)" fontSize="22" fontWeight="700" textAnchor="start">
              توقف پایدار تکثیر همراه با تغییر فنوتیپ
            </SvgTextFa>
            <SvgTextFa x="425" y="26" fill="var(--ink-2)" fontSize="19" textAnchor="start">
              زنده، فعال از نظر متابولیکی و ترشحی (بدون تقسیم عادی)
            </SvgTextFa>
          </g>

          {/* Row 3: Cell death */}
          <g transform="translate(0, 314)">
            <SvgTextFa x="1690" y="8" fill="var(--ink-2)" fontSize="24" fontWeight="700" textAnchor="start">
              مرگ سلولی
            </SvgTextFa>
            <circle cx="1430" cy="0" r="24" fill="var(--surface)" stroke="var(--ink-2)" strokeWidth="2" />
            <circle cx="1430" cy="0" r="8" fill="var(--ink-2)" />

            <line x1="1400" y1="0" x2="905" y2="0" stroke="var(--ink-2)" strokeWidth="2.2" pathLength={100} className="anim-draw" />
            {/* Clean fragmented membrane ring + symmetric X */}
            <g transform="translate(880, 0)">
              <circle cx="0" cy="0" r="22" fill="none" stroke="var(--error)" strokeWidth="2" strokeDasharray="6 5" />
              <line x1="-11" y1="-11" x2="11" y2="11" stroke="var(--error)" strokeWidth="3" strokeLinecap="round" />
              <line x1="11" y1="-11" x2="-11" y2="11" stroke="var(--error)" strokeWidth="3" strokeLinecap="round" />
            </g>
            <SvgTextFa x="840" y="8" fill="var(--ink-2)" fontSize="21" textAnchor="start">
              پایان فعالیت زیستی و حذف سلول (برخلاف سلول پیرِ زنده)
            </SvgTextFa>
          </g>
          </svg>
        </div>

        {/* Bottom context row */}
        <div
          className="slide-grid-2col anim-stagger-2"
          style={{
            display: 'grid',
            gridTemplateColumns: '1.1fr 0.9fr',
            gap: '24px',
            borderTop: '1px solid var(--rule-quiet)',
            paddingTop: '14px',
          }}
        >
          <div className="takeaway-line" style={{ fontSize: '22px' }}>
            پیری سلولی طی چند روز تا چند هفته القا می‌شود و با پیر شدن کل بدن یکسان نیست.
          </div>
          <div style={{ fontSize: '19px', lineHeight: 1.55, color: 'var(--ink-2)' }}>
            <strong style={{ color: 'var(--ink)' }}>محرک‌ها:</strong> کوتاه شدن تلومرها، استرس اکسیداتیو، انکوژن‌ها و آسیب DNA.{' '}
            <strong style={{ color: 'var(--sage)' }}>نقش دوگانه:</strong> در کوتاه‌مدت مهارکننده تکثیر آسیب‌دیده و در بلندمدت محرک التهاب بافتی است.
          </div>
        </div>
      </div>
    </div>
  );
}
