import { Bdi } from '../components/Bdi';
import { EpistemicTag } from '../components/EpistemicTag';
import { SvgLtr, SvgTextFa, SvgTextLtr } from '../components/SvgText';
import type { SlideProps } from './types';

export function Slide14GateP53(_props: SlideProps) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between', gap: '12px' }}>
      <div className="slide-header anim-enter" style={{ marginBottom: '4px' }}>
        <EpistemicTag kind="educational-schematic" detail="منطق کیفی مسیر p53/p21 (بدون سینتیک غلظت)" />
        <h1 className="slide-title">از پیام آسیب تا توقف چرخه: <Bdi>p53/p21</Bdi></h1>
      </div>

      {/* Horizontal mechanism drawing with large cycle gate arc occupying the left third */}
      <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <svg viewBox="0 0 1740 505" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" role="img" aria-label="مسیر DDR به p53 و p21، مهار Cyclin E-CDK2 و مهار E2F توسط RB" className="anim-stagger-1">
          {/* Baseline normal S-phase inset (top-left) */}
          <g transform="translate(50, 12)">
            <rect x="0" y="0" width="510" height="92" rx="4" fill="var(--surface)" stroke="var(--rule-quiet)" strokeWidth="1.5" />
            <SvgTextFa x="490" y="34" fill="var(--ink-2)" fontSize="19" fontWeight="700" textAnchor="start">
              وضعیت عادی چرخه (بدون مهار):
            </SvgTextFa>
            <SvgTextFa x="490" y="68" fill="var(--sage)" fontSize="19" textAnchor="start">
              فسفریلاسیون <SvgLtr>RB</SvgLtr> ← رهایی <SvgLtr>E2F</SvgLtr> ← ورود به فاز <SvgLtr>S</SvgLtr>
            </SvgTextFa>
          </g>

          {/* Left third: Large G1 -> S cycle arc & gate (top arc at y=-165, bottom arc at y=+165) */}
          <g transform="translate(275, 292)">
            <path
              d="M 140 -115 A 165 165 0 1 0 140 115"
              fill="none"
              stroke="var(--rule-strong)"
              strokeWidth="4"
            />
            <SvgTextLtr x="-15" y="-122" fill="var(--ink-2)" fontSize="24" fontWeight="700" textAnchor="middle">
              G1
            </SvgTextLtr>
            <SvgTextFa x="-15" y="198" fill="var(--error)" fontSize="23" fontWeight="700" textAnchor="middle">
              فاز <SvgLtr>S</SvgLtr> و همانندسازی <SvgLtr>DNA</SvgLtr>
            </SvgTextFa>
            {/* Blocked gate */}
            <line x1="-15" y1="-50" x2="-15" y2="52" stroke="var(--error)" strokeWidth="5" />
            <line x1="-58" y1="0" x2="28" y2="0" stroke="var(--error)" strokeWidth="6" className="anim-pulse" />
            <SvgTextFa x="44" y="8" fill="var(--error)" fontSize="21" fontWeight="700" textAnchor="end">
              گذار <SvgLtr>G1→S</SvgLtr> محدود شد
            </SvgTextFa>
          </g>

          {/* Pathway chain (RTL flow: right -> left) */}
          <g transform="translate(1490, 205)">
            <rect x="-110" y="-44" width="220" height="88" fill="var(--surface)" stroke="var(--sand)" strokeWidth="2.2" />
            <SvgTextFa x="0" y="-4" fill="var(--sand)" fontSize="24" fontWeight="700" textAnchor="middle">
              پیام <SvgLtr>DDR</SvgLtr>
            </SvgTextFa>
            <SvgTextFa x="0" y="28" fill="var(--ink-2)" fontSize="18" textAnchor="middle">
              آسیب پایدار <SvgLtr>DNA</SvgLtr>
            </SvgTextFa>
          </g>

          <g>
            <line x1="1380" y1="205" x2="1302" y2="205" stroke="var(--sand)" strokeWidth="3" pathLength={100} className="anim-draw" />
            <polygon points="1288,205 1308,195 1308,215" fill="var(--sand)" />
          </g>

          <g transform="translate(1195, 205)">
            <rect x="-90" y="-44" width="180" height="88" fill="var(--surface)" stroke="var(--sand)" strokeWidth="2.2" />
            <SvgTextLtr x="0" y="-4" fill="var(--ink)" fontSize="26" fontWeight="700" textAnchor="middle">p53</SvgTextLtr>
            <SvgTextFa x="0" y="28" fill="var(--ink-2)" fontSize="18" textAnchor="middle">فعال و پایدار</SvgTextFa>
          </g>

          <g>
            <line x1="1105" y1="205" x2="1032" y2="205" stroke="var(--sand)" strokeWidth="3" pathLength={100} className="anim-draw" />
            <polygon points="1018,205 1038,195 1038,215" fill="var(--sand)" />
          </g>

          <g transform="translate(925, 205)">
            <rect x="-90" y="-44" width="180" height="88" fill="var(--surface)" stroke="var(--sand)" strokeWidth="2.2" />
            <SvgTextLtr x="0" y="-4" fill="var(--sand)" fontSize="26" fontWeight="700" textAnchor="middle">p21</SvgTextLtr>
            <SvgTextFa x="0" y="28" fill="var(--ink-2)" fontSize="18" textAnchor="middle">افزایش بیان</SvgTextFa>
          </g>

          {/* Inhibitory T-bar: p21 -| Cyclin E–CDK2 */}
          <g>
            <line x1="835" y1="205" x2="770" y2="205" stroke="var(--error)" strokeWidth="3.5" pathLength={100} className="anim-draw" />
            <line x1="770" y1="185" x2="770" y2="225" stroke="var(--error)" strokeWidth="5" />
          </g>

          <g transform="translate(650, 205)">
            <rect x="-112" y="-44" width="224" height="88" fill="var(--surface)" stroke="var(--error)" strokeWidth="2.2" strokeDasharray="6 4" />
            <SvgTextLtr x="0" y="-4" fill="var(--ink)" fontSize="23" fontWeight="700" textAnchor="middle">Cyclin E–CDK2</SvgTextLtr>
            <SvgTextFa x="0" y="28" fill="var(--error)" fontSize="18" textAnchor="middle">
              مهار‌شده (نمونه <SvgLtr>CDK</SvgLtr>)
            </SvgTextFa>
          </g>

          {/* Downstream RB & E2F */}
          <g transform="translate(650, 360)">
            <line x1="0" y1="-110" x2="0" y2="-52" stroke="var(--rule-strong)" strokeWidth="2" strokeDasharray="4 4" />
            <rect x="-110" y="-44" width="220" height="88" fill="var(--surface)" stroke="var(--sage)" strokeWidth="2.5" />
            <SvgTextFa x="0" y="-4" fill="var(--sage)" fontSize="25" fontWeight="700" textAnchor="middle">
              <SvgLtr>RB</SvgLtr> فعال
            </SvgTextFa>
            <SvgTextFa x="0" y="28" fill="var(--ink-2)" fontSize="18" textAnchor="middle">کم‌فسفریله (مهار <SvgLtr>E2F</SvgLtr>)</SvgTextFa>
          </g>

          {/* Inhibitory T-bar: RB -| E2F */}
          <g>
            <line x1="540" y1="360" x2="466" y2="360" stroke="var(--error)" strokeWidth="3.5" pathLength={100} className="anim-draw" />
            <line x1="466" y1="340" x2="466" y2="380" stroke="var(--error)" strokeWidth="5" />
          </g>

          {/* Legend for arrow vs T-bar */}
          <g transform="translate(1190, 395)">
            <line x1="260" y1="0" x2="210" y2="0" stroke="var(--sand)" strokeWidth="3" />
            <polygon points="198,0 214,-7 214,7" fill="var(--sand)" />
            <SvgTextFa x="184" y="6" fill="var(--ink-2)" fontSize="19" textAnchor="start">فعال‌سازی</SvgTextFa>

            <line x1="40" y1="0" x2="-10" y2="0" stroke="var(--error)" strokeWidth="3.5" />
            <line x1="-10" y1="-12" x2="-10" y2="12" stroke="var(--error)" strokeWidth="4.5" />
            <SvgTextFa x="-26" y="6" fill="var(--ink-2)" fontSize="19" textAnchor="start">مهار (جلوگیری از فعالیت)</SvgTextFa>
          </g>
        </svg>
      </div>

      <div className="caveat-line anim-stagger-2">
        این مسیر می‌تواند ابتدا توقف موقت ایجاد کند؛ تداوم پیام ممکن است به تثبیت پیری کمک کند. مقدار <Bdi>p21</Bdi> به‌تنهایی پیری پایدار همه سلول‌ها را تضمین نمی‌کند.
      </div>
    </div>
  );
}
