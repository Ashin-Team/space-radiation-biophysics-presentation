import { EpistemicTag } from '../components/EpistemicTag';
import type { SlideProps } from './types';

export function Slide02Deposition({ cue }: SlideProps) {
  const showZoom = cue >= 1;
  const showBreak = cue >= 2;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between' }}>
      <div className="slide-header">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <EpistemicTag kind="educational-schematic" detail="بخش ۱.۱ گزارش — برهم‌کنش تابش با ماده" />
        </div>
        <h1 className="slide-title">تابش یون‌ساز چگونه به ماده آسیب می‌زند؟</h1>
        <p className="slide-subtitle">
          انتقال انرژی می‌تواند یونش، برانگیختگی و تغییر پیوندهای شیمیایی ایجاد کند.
        </p>
      </div>

      {/* Lower two-thirds horizontal cross-section */}
      <div style={{ flex: 1, minHeight: 0, display: 'flex', alignItems: 'center' }}>
        <svg viewBox="0 0 1740 620" width="100%" height="100%" role="img" aria-label="مقطع ماده و مقایسه تابش الکترومغناطیسی و ذره‌ای">
          {/* Material slab */}
          <rect x="60" y="130" width="1620" height="430" fill="var(--surface)" stroke="var(--rule-strong)" strokeWidth="1.5" />
          <text x="1645" y="168" fill="var(--ink-2)" fontSize="22" textAnchor="end">
            بستر ماده و مولکول‌های سلولی (شماتیک؛ هم‌مقیاس نیست)
          </text>

          {/* Sparse array of neutral atoms (electron-cloud outlines, NOT planetary orbits) */}
          {[
            [360, 270], [560, 240], [770, 290], [990, 235], [1220, 275], [1460, 250],
            [420, 440], [640, 460], [880, 425], [1120, 455], [1360, 420],
          ].map(([cx, cy], idx) => (
            <g key={idx} opacity={idx === 2 ? 1 : 0.55}>
              <circle cx={cx} cy={cy} r="36" fill="var(--sage-soft)" stroke="var(--sage)" strokeWidth="1.2" strokeDasharray="4 4" />
              <circle cx={cx} cy={cy} r="7" fill="var(--ink-2)" />
            </g>
          ))}

          {/* Electromagnetic wave incoming path (upper band) */}
          <g>
            <path
              d="M 110 215 Q 150 185, 190 215 T 270 215 T 350 215 T 430 215 T 510 215 T 590 215"
              fill="none"
              stroke="var(--sage)"
              strokeWidth="3"
            />
            <polygon points="602,215 584,206 584,224" fill="var(--sage)" />
            <text x="120" y="176" fill="var(--sage)" fontSize="25" fontWeight="700" textAnchor="start">
              تابش الکترومغناطیسی (مانند ایکس و گاما)
            </text>
          </g>

          {/* Charged particle continuous track (middle band) */}
          <g>
            <line x1="110" y1="355" x2="1520" y2="310" stroke="var(--sand)" strokeWidth="3.5" />
            <polygon points="1540,309 1516,300 1517,319" fill="var(--sand)" />
            <text x="120" y="398" fill="var(--sand)" fontSize="25" fontWeight="700" textAnchor="start">
              تابش ذره‌ای باردار (پروتون، الکترون، هسته‌های سنگین)
            </text>
          </g>

          {/* Ionization focus point at atom [770, 290] */}
          <g opacity={showZoom ? 1 : 0.35}>
            <circle cx="770" cy="290" r="64" fill="none" stroke="var(--sand)" strokeWidth="2.5" />
            {/* Ejected electron leaving bound cloud */}
            <path d="M 795 272 Q 845 230, 888 192" fill="none" stroke="var(--error)" strokeWidth="2.5" strokeDasharray="6 4" />
            <circle cx="892" cy="188" r="8" fill="var(--error)" />
            <text x="770" y="210" fill="var(--ink)" fontSize="23" fontWeight="700" textAnchor="middle">
              انتقال انرژی ← یونش
            </text>
            <text x="915" y="194" fill="var(--error)" fontSize="22" fontWeight="600" textAnchor="start">
              الکترون جداشده
            </text>
          </g>

          {/* Cue 2: Chemical bond change & DNA target implication */}
          <g opacity={showBreak ? 1 : 0.15}>
            <rect x="1060" y="340" width="540" height="175" fill="var(--bg)" stroke="var(--sand)" strokeWidth="1.5" />
            {/* Simple molecular bond schematic breaking */}
            <circle cx="1140" cy="415" r="22" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2" />
            <circle cx="1245" cy="415" r="22" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2" />
            <line x1="1164" y1="415" x2="1188" y2="415" stroke="var(--ink)" strokeWidth="3" />
            <line x1="1200" y1="415" x2="1221" y2="415" stroke="var(--ink)" strokeWidth="3" />
            <line x1="1194" y1="392" x2="1194" y2="438" stroke="var(--error)" strokeWidth="3" strokeDasharray="4 4" />
            <text x="1300" y="405" fill="var(--ink)" fontSize="24" fontWeight="700" textAnchor="start">
              تغییر آرایش و گسست پیوند
            </text>
            <text x="1300" y="445" fill="var(--sand)" fontSize="21" textAnchor="start">
              DNA هدف حساس اطلاعات ژنتیکی است
            </text>
          </g>
        </svg>
      </div>

      <div className="caveat-line">
        همه تابش‌ها یون‌ساز نیستند؛ در تابش یون‌ساز، کفایت انرژی برای جدا کردن الکترون منشأ تغییر شیمیایی در مولکول‌های زیستی است.
      </div>
    </div>
  );
}
