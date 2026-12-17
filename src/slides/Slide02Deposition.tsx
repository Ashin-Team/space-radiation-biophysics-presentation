import { Bdi } from '../components/Bdi';
import { EpistemicTag } from '../components/EpistemicTag';
import { SvgLtr, SvgTextFa } from '../components/SvgText';
import type { SlideProps } from './types';

export function Slide02Deposition(_props: SlideProps) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between', gap: '12px' }}>
      <div className="slide-header anim-enter" style={{ marginBottom: '6px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <EpistemicTag kind="educational-schematic" detail="برهم‌کنش تابش یون‌ساز با ماده" />
        </div>
        <h1 className="slide-title">تابش یون‌ساز چگونه به ماده آسیب می‌زند؟</h1>
        <p className="slide-subtitle">
          انتقال انرژی می‌تواند یونش، برانگیختگی و تغییر پیوندهای شیمیایی ایجاد کند.
        </p>
      </div>

      {/* Lower two-thirds horizontal cross-section */}
      <div className="anim-stagger-2" style={{ flex: 1, minHeight: 0, display: 'flex', alignItems: 'center' }}>
        <svg viewBox="0 0 1740 600" width="100%" height="100%" role="img" aria-label="مقطع ماده و مقایسه تابش الکترومغناطیسی و ذره‌ای">
          {/* Material slab */}
          <rect x="60" y="96" width="1620" height="456" fill="var(--surface)" stroke="var(--rule-strong)" strokeWidth="1.5" />
          <SvgTextFa x="1645" y="138" fill="var(--ink-2)" fontSize="22" textAnchor="start">
            بستر ماده و مولکول‌های سلولی (شماتیک؛ هم‌مقیاس نیست)
          </SvgTextFa>

          {/* Sparse array of neutral atoms */}
          {[
            [360, 250], [560, 222], [770, 270], [990, 215], [1220, 255], [1460, 230],
            [420, 420], [640, 440], [880, 405], [1120, 435], [1360, 400],
          ].map(([cx, cy], idx) => (
            <g key={idx} opacity={idx === 2 ? 1 : 0.65}>
              <circle cx={cx} cy={cy} r="36" fill="var(--sage-soft)" stroke="var(--sage)" strokeWidth="1.2" strokeDasharray="4 4" />
              <circle cx={cx} cy={cy} r="7" fill="var(--ink-2)" />
            </g>
          ))}

          {/* Electromagnetic wave incoming path (upper band) */}
          <g>
            <g className="anim-wave">
              <path
                d="M 110 195 Q 150 165, 190 195 T 270 195 T 350 195 T 430 195 T 510 195 T 590 195"
                fill="none"
                stroke="var(--sage)"
                strokeWidth="3.2"
                pathLength={100}
                className="anim-draw"
              />
            </g>
            <polygon points="604,195 586,186 586,204" fill="var(--sage)" />
            <SvgTextFa x="115" y="152" fill="var(--sage)" fontSize="24" fontWeight="700" textAnchor="end">
              تابش الکترومغناطیسی (مانند ایکس و گاما)
            </SvgTextFa>
          </g>

          {/* Charged particle continuous track (middle band) */}
          <g>
            <line
              x1="110"
              y1="335"
              x2="1520"
              y2="290"
              stroke="var(--sand)"
              strokeWidth="3.5"
              strokeDasharray="14 6"
              className="anim-track-flow"
            />
            {[260, 480, 770, 1080, 1340].map((tx, idx) => {
              const ty = 335 + ((tx - 110) / (1520 - 110)) * (290 - 335);
              return <circle key={idx} cx={tx} cy={ty} r="5.5" fill="var(--sand)" className="anim-pulse" />;
            })}
            <polygon points="1540,289 1516,280 1517,299" fill="var(--sand)" />
            <SvgTextFa x="115" y="382" fill="var(--sand)" fontSize="24" fontWeight="700" textAnchor="end">
              تابش ذره‌ای باردار (پروتون، الکترون، هسته‌های سنگین)
            </SvgTextFa>
          </g>

          {/* Ionization focus point at atom [770, 270] */}
          <g>
            <circle cx="770" cy="270" r="64" fill="none" stroke="var(--sand)" strokeWidth="2.5" className="anim-pulse" />
            <path
              d="M 795 252 Q 845 210, 888 172"
              fill="none"
              stroke="var(--error)"
              strokeWidth="2.8"
              strokeDasharray="6 4"
              pathLength={100}
              className="anim-draw"
            />
            <circle cx="892" cy="168" r="8" fill="var(--error)" className="anim-pulse" />
            <SvgTextFa x="770" y="190" fill="var(--ink)" fontSize="23" fontWeight="700" textAnchor="middle">
              انتقال انرژی ← یونش
            </SvgTextFa>
            <SvgTextFa x="915" y="174" fill="var(--error)" fontSize="22" fontWeight="600" textAnchor="end">
              الکترون جداشده
            </SvgTextFa>
          </g>

          {/* Chemical bond change & DNA target implication */}
          <g>
            <rect x="990" y="340" width="630" height="175" rx="6" fill="var(--bg)" stroke="var(--sand)" strokeWidth="1.6" />
            <circle cx="1065" cy="422" r="22" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2" />
            <circle cx="1170" cy="422" r="22" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2" />
            <line x1="1089" y1="422" x2="1112" y2="422" stroke="var(--ink)" strokeWidth="3" />
            <line x1="1125" y1="422" x2="1146" y2="422" stroke="var(--ink)" strokeWidth="3" />
            <line x1="1118" y1="396" x2="1118" y2="448" stroke="var(--error)" strokeWidth="3" strokeDasharray="4 4" className="anim-pulse" />
            <SvgTextFa x="1410" y="405" fill="var(--ink)" fontSize="23" fontWeight="700" textAnchor="middle">
              تغییر آرایش و گسست پیوند شیمیایی
            </SvgTextFa>
            <SvgTextFa x="1410" y="450" fill="var(--sand)" fontSize="21" fontWeight="600" textAnchor="middle">
              مولکول <SvgLtr>DNA</SvgLtr> هدف حساس اطلاعات ژنتیکی است
            </SvgTextFa>
          </g>
        </svg>
      </div>

      <div className="caveat-line anim-stagger-3">
        همه تابش‌ها یون‌ساز نیستند؛ در تابش یون‌ساز، کفایت انرژی برای جدا کردن الکترون (<Bdi>Ionization</Bdi>) منشأ تغییر شیمیایی در مولکول‌های زیستی است.
      </div>
    </div>
  );
}
