import { EpistemicTag } from '../components/EpistemicTag';
import { SvgLtr, SvgTextFa } from '../components/SvgText';
import type { SlideProps } from './types';

export function Slide11FateBranch(_props: SlideProps) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between', gap: '12px' }}>
      <div className="slide-header anim-enter" style={{ marginBottom: '4px' }}>
        <EpistemicTag kind="educational-schematic" detail="پیامدهای متفاوت پاسخ سلولی به آسیب DNA" />
        <h1 className="slide-title">همه سلول‌های آسیب‌دیده یک سرنوشت ندارند</h1>
      </div>

      <div className="anim-stagger-1" style={{ flex: 1, minHeight: 0, display: 'flex', alignItems: 'center' }}>
        <svg viewBox="0 0 1740 580" width="100%" height="100%" role="img" aria-label="انشعاب چهار سرنوشت ممکن پس از آسیب DNA">
          {/* Origin damaged cell on the right */}
          <g transform="translate(1480, 290)">
            <circle cx="0" cy="0" r="112" fill="var(--surface)" stroke="var(--sand)" strokeWidth="2.5" />
            <circle cx="0" cy="0" r="54" fill="var(--bg)" stroke="var(--ink)" strokeWidth="2" />
            <circle cx="-16" cy="-10" r="7" fill="var(--error)" className="anim-pulse" />
            <circle cx="18" cy="12" r="7" fill="var(--error)" className="anim-pulse" />
            <SvgTextFa x="0" y="154" fill="var(--sand)" fontSize="24" fontWeight="700" textAnchor="middle">
              سلول دارای آسیب و پیام <SvgLtr>DDR</SvgLtr>
            </SvgTextFa>
          </g>

          {/* Branch 1: Recovery & division */}
          <g>
            <path d="M 1368 250 C 1150 250, 1030 90, 775 90" fill="none" stroke="var(--sage)" strokeWidth="3" pathLength={100} className="anim-draw" />
            <g transform="translate(610, 90)">
              <circle cx="-36" cy="0" r="36" fill="var(--surface)" stroke="var(--sage)" strokeWidth="2.2" />
              <circle cx="-36" cy="0" r="14" fill="none" stroke="var(--ink-2)" strokeWidth="1.5" />
              <circle cx="38" cy="0" r="36" fill="var(--surface)" stroke="var(--sage)" strokeWidth="2.2" />
              <circle cx="38" cy="0" r="14" fill="none" stroke="var(--ink-2)" strokeWidth="1.5" />
            </g>
            <SvgTextFa x="515" y="84" fill="var(--sage)" fontSize="25" fontWeight="700" textAnchor="start">
              ۱. بازگشت به تکثیر پس از ترمیم
            </SvgTextFa>
            <SvgTextFa x="515" y="118" fill="var(--ink-2)" fontSize="18" textAnchor="start">
              رفع هشدار وارسی و تقسیم عادی به دو سلول دختری
            </SvgTextFa>
          </g>

          {/* Branch 2: Cell death */}
          <g>
            <path d="M 1368 278 C 1140 278, 1030 225, 775 225" fill="none" stroke="var(--ink-2)" strokeWidth="3" pathLength={100} className="anim-draw" />
            <g transform="translate(610, 225)">
              <path
                d="M -40 -22 L -12 -32 L 18 -20 L 38 -28 L 28 14 L 4 28 L -28 22 Z"
                fill="none"
                stroke="var(--ink-2)"
                strokeWidth="2"
                strokeDasharray="6 4"
              />
              <line x1="-18" y1="-12" x2="18" y2="12" stroke="var(--ink-2)" strokeWidth="2" />
            </g>
            <SvgTextFa x="515" y="218" fill="var(--ink)" fontSize="25" fontWeight="700" textAnchor="start">
              ۲. مرگ سلولی
            </SvgTextFa>
            <SvgTextFa x="515" y="252" fill="var(--ink-2)" fontSize="18" textAnchor="start">
              از دست رفتن ساختار زنده و حذف سلول از جمعیت
            </SvgTextFa>
          </g>

          {/* Branch 3: Division with residual damage */}
          <g>
            <path d="M 1368 308 C 1140 308, 1030 365, 775 365" fill="none" stroke="var(--error)" strokeWidth="3" pathLength={100} className="anim-draw" />
            <g transform="translate(610, 365)">
              <circle cx="-36" cy="0" r="36" fill="var(--surface)" stroke="var(--error)" strokeWidth="2.2" />
              <circle cx="-36" cy="0" r="14" fill="none" stroke="var(--ink-2)" strokeWidth="1.5" />
              <polygon points="-42,-6 -30,-6 -36,6" fill="var(--error)" />
              <circle cx="38" cy="0" r="36" fill="var(--surface)" stroke="var(--error)" strokeWidth="2.2" />
              <circle cx="38" cy="0" r="14" fill="none" stroke="var(--ink-2)" strokeWidth="1.5" />
              <polygon points="32,-6 44,-6 38,6" fill="var(--error)" />
            </g>
            <SvgTextFa x="515" y="358" fill="var(--error)" fontSize="25" fontWeight="700" textAnchor="start">
              ۳. ورود به تقسیم با آسیب باقی‌مانده
            </SvgTextFa>
            <SvgTextFa x="515" y="392" fill="var(--ink-2)" fontSize="18" textAnchor="start">
              عبور از نقطه وارسی <SvgLtr>G2/M</SvgLtr> پیش از ترمیم کامل (اسلاید ۱۲)
            </SvgTextFa>
          </g>

          {/* Branch 4: Stable proliferative arrest / senescence */}
          <g>
            <path d="M 1368 336 C 1150 336, 1030 500, 775 500" fill="none" stroke="var(--sand)" strokeWidth="3" pathLength={100} className="anim-draw" />
            <g transform="translate(610, 500)">
              <ellipse cx="0" cy="0" rx="68" ry="42" fill="var(--sand-soft)" stroke="var(--sand)" strokeWidth="2.5" />
              <circle cx="0" cy="0" r="18" fill="var(--bg)" stroke="var(--sand)" strokeWidth="1.8" />
              <circle cx="-46" cy="-16" r="4" fill="var(--sage)" className="anim-pulse" />
              <circle cx="44" cy="14" r="4" fill="var(--sage)" className="anim-pulse" />
              <circle cx="32" cy="-22" r="3.5" fill="var(--sand)" className="anim-pulse" />
            </g>
            <SvgTextFa x="545" y="492" fill="var(--sand)" fontSize="26" fontWeight="700" textAnchor="start">
              ۴. توقف پایدار تکثیر (پیری سلولی)
            </SvgTextFa>
            <SvgTextFa x="545" y="526" fill="var(--ink-2)" fontSize="18" textAnchor="start">
              سلول زنده و فعال بدون تقسیم عادی (اسلایدهای ۱۳ تا ۱۶)
            </SvgTextFa>
          </g>
        </svg>
      </div>

      <div className="anim-stagger-2" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '24px' }}>
        <div className="caveat-line">
          چهار مسیر بالا پیامدهای جایگزین‌اند؛ مدل پژوهش احتمال عددی هر چهار سرنوشت یا مرگ و تکثیر را پیش‌بینی نمی‌کند.
        </div>
        <span style={{ fontSize: '19px', color: 'var(--ink-2)', whiteSpace: 'nowrap' }}>
          سرنوشت‌های ممکن؛ بدون وزن احتمالی برابر
        </span>
      </div>
    </div>
  );
}
