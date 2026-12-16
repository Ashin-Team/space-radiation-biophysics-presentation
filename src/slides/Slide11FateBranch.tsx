import { Bdi } from '../components/Bdi';
import { EpistemicTag } from '../components/EpistemicTag';
import type { SlideProps } from './types';

export function Slide11FateBranch({ cue }: SlideProps) {
  const opRecovery = cue === 0 ? 0.85 : cue === 1 ? 1 : 0.28;
  const opDeath = cue === 0 ? 0.85 : cue === 1 ? 1 : 0.28;
  const opDivideDamaged = cue === 0 ? 0.85 : cue === 2 ? 1 : 0.28;
  const opArrest = cue === 0 ? 0.85 : cue === 3 ? 1 : 0.35;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between' }}>
      <div className="slide-header">
        <EpistemicTag kind="educational-schematic" detail="بخش ۲.۱ گزارش — پیامدهای متفاوت پاسخ سلولی به آسیب" />
        <h1 className="slide-title">همه سلول‌های آسیب‌دیده یک سرنوشت ندارند</h1>
      </div>

      <div style={{ flex: 1, minHeight: 0, display: 'flex', alignItems: 'center' }}>
        <svg viewBox="0 0 1740 580" width="100%" height="100%" role="img" aria-label="انشعاب چهار سرنوشت ممکن پس از آسیب DNA">
          {/* Origin damaged cell on the right (RTL origin) */}
          <g transform="translate(1480, 290)">
            <circle cx="0" cy="0" r="112" fill="var(--surface)" stroke="var(--sand)" strokeWidth="2.5" />
            <circle cx="0" cy="0" r="54" fill="var(--bg)" stroke="var(--ink)" strokeWidth="2" />
            {/* Persistent DDR foci inside nucleus */}
            <circle cx="-16" cy="-10" r="7" fill="var(--error)" />
            <circle cx="18" cy="12" r="7" fill="var(--error)" />
            <text x="0" y="152" fill="var(--sand)" fontSize="24" fontWeight="700" textAnchor="middle">
              سلول دارای آسیب و پیام DDR
            </text>
          </g>

          {/* Four equal-semantic-weight branching curves moving left */}
          {/* Branch 1: Recovery & division */}
          <g opacity={opRecovery}>
            <path d="M 1368 250 C 1140 250, 1020 90, 740 90" fill="none" stroke="var(--sage)" strokeWidth="3" />
            <g transform="translate(560, 90)">
              <circle cx="-36" cy="0" r="36" fill="var(--surface)" stroke="var(--sage)" strokeWidth="2.2" />
              <circle cx="-36" cy="0" r="14" fill="none" stroke="var(--ink-2)" strokeWidth="1.5" />
              <circle cx="38" cy="0" r="36" fill="var(--surface)" stroke="var(--sage)" strokeWidth="2.2" />
              <circle cx="38" cy="0" r="14" fill="none" stroke="var(--ink-2)" strokeWidth="1.5" />
            </g>
            <text x="465" y="84" direction="rtl" fill="var(--sage)" fontSize="25" fontWeight="700" textAnchor="start">
              ۱. بازگشت به تکثیر پس از ترمیم
            </text>
            <text x="465" y="118" direction="rtl" fill="var(--ink-2)" fontSize="19" textAnchor="start">
              رفع هشدار وارسی و تقسیم عادی به دو سلول دختری
            </text>
          </g>

          {/* Branch 2: Cell death */}
          <g opacity={opDeath}>
            <path d="M 1368 278 C 1130 278, 1020 225, 740 225" fill="none" stroke="var(--ink-2)" strokeWidth="3" />
            <g transform="translate(560, 225)">
              <path
                d="M -40 -22 L -12 -32 L 18 -20 L 38 -28 L 28 14 L 4 28 L -28 22 Z"
                fill="none"
                stroke="var(--ink-2)"
                strokeWidth="2"
                strokeDasharray="6 4"
              />
              <line x1="-18" y1="-12" x2="18" y2="12" stroke="var(--ink-2)" strokeWidth="2" />
            </g>
            <text x="465" y="218" direction="rtl" fill="var(--ink)" fontSize="25" fontWeight="700" textAnchor="start">
              ۲. مرگ سلولی
            </text>
            <text x="465" y="252" direction="rtl" fill="var(--ink-2)" fontSize="19" textAnchor="start">
              از دست رفتن ساختار زنده و حذف سلول از جمعیت
            </text>
          </g>

          {/* Branch 3: Division with residual damage */}
          <g opacity={opDivideDamaged}>
            <path d="M 1368 308 C 1130 308, 1020 365, 740 365" fill="none" stroke="var(--error)" strokeWidth="3" />
            <g transform="translate(560, 365)">
              <circle cx="-36" cy="0" r="36" fill="var(--surface)" stroke="var(--error)" strokeWidth="2.2" />
              <circle cx="-36" cy="0" r="14" fill="none" stroke="var(--ink-2)" strokeWidth="1.5" />
              <polygon points="-42,-6 -30,-6 -36,6" fill="var(--error)" />
              <circle cx="38" cy="0" r="36" fill="var(--surface)" stroke="var(--error)" strokeWidth="2.2" />
              <circle cx="38" cy="0" r="14" fill="none" stroke="var(--ink-2)" strokeWidth="1.5" />
              <polygon points="32,-6 44,-6 38,6" fill="var(--error)" />
            </g>
            <text x="465" y="358" direction="rtl" fill="var(--error)" fontSize="25" fontWeight="700" textAnchor="start">
              ۳. ورود به تقسیم با آسیب باقی‌مانده
            </text>
            <text x="465" y="392" direction="rtl" fill="var(--ink-2)" fontSize="19" textAnchor="start">
              عبور از نقطه وارسی G2/M پیش از ترمیم کامل (اسلاید ۱۲)
            </text>
          </g>

          {/* Branch 4: Stable proliferative arrest / senescence */}
          <g opacity={opArrest}>
            <path d="M 1368 336 C 1140 336, 1020 500, 740 500" fill="none" stroke="var(--sand)" strokeWidth="3" />
            <g transform="translate(560, 500)">
              <ellipse cx="0" cy="0" rx="68" ry="42" fill="var(--sand-soft)" stroke="var(--sand)" strokeWidth="2.5" />
              <circle cx="0" cy="0" r="18" fill="var(--bg)" stroke="var(--sand)" strokeWidth="1.8" />
              {/* Ongoing metabolic/secretory motif (small outward dashes, alive!) */}
              <circle cx="-46" cy="-16" r="4" fill="var(--sage)" />
              <circle cx="44" cy="14" r="4" fill="var(--sage)" />
              <circle cx="32" cy="-22" r="3.5" fill="var(--sand)" />
            </g>
            <text x="465" y="492" direction="rtl" fill="var(--sand)" fontSize="26" fontWeight="700" textAnchor="start">
              ۴. توقف پایدار تکثیر (پیری سلولی)
            </text>
            <text x="465" y="526" direction="rtl" fill="var(--ink-2)" fontSize="19" textAnchor="start">
              سلول زنده و فعال بدون ورود به تقسیم عادی (اسلایدهای ۱۳–۱۶)
            </text>
          </g>
        </svg>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '24px' }}>
        <div className="caveat-line">
          چهار مسیر بالا پیامدهای جایگزین‌اند؛ <Bdi>V4</Bdi> احتمال عددی هر چهار سرنوشت یا مرگ و تکثیر را محاسبه نمی‌کند.
        </div>
        <span style={{ fontSize: '19px', color: 'var(--ink-2)', whiteSpace: 'nowrap' }}>
          سرنوشت‌های ممکن؛ بدون احتمال عددی
        </span>
      </div>
    </div>
  );
}
