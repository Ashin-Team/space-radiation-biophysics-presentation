import { Bdi } from '../components/Bdi';
import { EpistemicTag } from '../components/EpistemicTag';
import type { SlideProps } from './types';

export function Slide14GateP53({ cue, reducedMotion }: SlideProps) {
  const step1 = reducedMotion || cue >= 1;
  const step2 = reducedMotion || cue >= 2;
  const step3 = reducedMotion || cue >= 3;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between' }}>
      <div className="slide-header">
        <EpistemicTag kind="educational-schematic" detail="بخش ۲.۳ گزارش — منطق کیفی مسیر p53/p21 (بدون سینتیک غلظت)" />
        <h1 className="slide-title">از پیام آسیب تا توقف چرخه: <Bdi>p53/p21</Bdi></h1>
      </div>

      {/* Horizontal mechanism drawing with large cycle gate arc occupying the left third */}
      <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '16px' }}>
        <svg viewBox="0 0 1740 470" width="100%" height="100%" role="img" aria-label="مسیر DDR به p53 و p21، مهار Cyclin E-CDK2 و مهار E2F توسط RB">
          {/* Baseline normal S-phase inset (top-left) */}
          <g transform="translate(50, 18)">
            <rect x="0" y="0" width="490" height="96" fill="var(--surface)" stroke="var(--rule-quiet)" strokeWidth="1.5" />
            <text x="470" y="34" fill="var(--ink-2)" fontSize="19" fontWeight="700" textAnchor="end">
              وضعیت عادی چرخه (بدون مهار):
            </text>
            <text x="470" y="70" fill="var(--sage)" fontSize="19" textAnchor="end">
              فسفریلاسیون RB ← رهایی E2F ← ورود به فاز S
            </text>
          </g>

          {/* Left third: Large G1 -> S cycle arc & gate */}
          <g transform="translate(275, 290)">
            <path
              d="M 140 -115 A 165 165 0 1 0 140 115"
              fill="none"
              stroke="var(--rule-strong)"
              strokeWidth="4"
            />
            <text x="-15" y="-135" fill="var(--ink-2)" fontSize="24" fontWeight="700" textAnchor="middle">
              G1
            </text>
            <text x="-15" y="158" fill={step3 ? 'var(--error)' : 'var(--sage)'} fontSize="24" fontWeight="700" textAnchor="middle">
              فاز S و همانندسازی DNA
            </text>
            {/* Passage gate */}
            <line
              x1="-15"
              y1="-50"
              x2="-15"
              y2="52"
              stroke={step3 ? 'var(--error)' : 'var(--sage)'}
              strokeWidth="5"
            />
            {step3 ? (
              <line x1="-58" y1="0" x2="28" y2="0" stroke="var(--error)" strokeWidth="6" />
            ) : null}
            <text x="0" y="8" fill={step3 ? 'var(--error)' : 'var(--sage)'} fontSize="21" fontWeight="700" textAnchor="start" dx="40">
              {step3 ? 'گذار G1→S محدود شد' : 'گذار G1→S'}
            </text>
          </g>

          {/* Right two-thirds: Pathway chain (RTL flow: right -> left) */}
          {/* Node 1: Persistent DDR */}
          <g transform="translate(1490, 210)" opacity={step1 ? 1 : 0.45}>
            <rect x="-110" y="-44" width="220" height="88" fill="var(--surface)" stroke="var(--sand)" strokeWidth="2.2" />
            <text x="0" y="-4" fill="var(--sand)" fontSize="24" fontWeight="700" textAnchor="middle">پیام DDR</text>
            <text x="0" y="28" fill="var(--ink-2)" fontSize="18" textAnchor="middle">آسیب پایدار DNA</text>
          </g>

          {/* Activation arrow: DDR -> p53 */}
          <g opacity={step1 ? 1 : 0.3}>
            <line x1="1380" y1="210" x2="1302" y2="210" stroke="var(--sand)" strokeWidth="3" />
            <polygon points="1288,210 1308,200 1308,220" fill="var(--sand)" />
          </g>

          {/* Node 2: p53 */}
          <g transform="translate(1195, 210)" opacity={step1 ? 1 : 0.45}>
            <rect x="-90" y="-44" width="180" height="88" fill="var(--surface)" stroke="var(--sand)" strokeWidth="2.2" />
            <text x="0" y="-4" fill="var(--ink)" fontSize="26" fontWeight="700" textAnchor="middle">p53</text>
            <text x="0" y="28" fill="var(--ink-2)" fontSize="18" textAnchor="middle">فعال و پایدار</text>
          </g>

          {/* Activation arrow: p53 -> p21 */}
          <g opacity={step1 ? 1 : 0.3}>
            <line x1="1105" y1="210" x2="1032" y2="210" stroke="var(--sand)" strokeWidth="3" />
            <polygon points="1018,210 1038,200 1038,220" fill="var(--sand)" />
          </g>

          {/* Node 3: p21 */}
          <g transform="translate(925, 210)" opacity={step1 ? 1 : 0.45}>
            <rect x="-90" y="-44" width="180" height="88" fill="var(--surface)" stroke="var(--sand)" strokeWidth="2.2" />
            <text x="0" y="-4" fill="var(--sand)" fontSize="26" fontWeight="700" textAnchor="middle">p21</text>
            <text x="0" y="28" fill="var(--ink-2)" fontSize="18" textAnchor="middle">افزایش بیان</text>
          </g>

          {/* Inhibitory T-bar: p21 -| Cyclin E–CDK2 */}
          <g opacity={step2 ? 1 : 0.25}>
            <line x1="835" y1="210" x2="770" y2="210" stroke="var(--error)" strokeWidth="3.5" />
            <line x1="770" y1="190" x2="770" y2="230" stroke="var(--error)" strokeWidth="5" />
          </g>

          {/* Node 4: Cyclin E–CDK2 */}
          <g transform="translate(650, 210)" opacity={step2 ? 1 : 0.45}>
            <rect
              x="-110"
              y="-44"
              width="220"
              height="88"
              fill="var(--surface)"
              stroke={step2 ? 'var(--error)' : 'var(--rule-strong)'}
              strokeWidth="2.2"
              strokeDasharray={step2 ? '6 4' : undefined}
            />
            <text x="0" y="-4" fill="var(--ink)" fontSize="23" fontWeight="700" textAnchor="middle">Cyclin E–CDK2</text>
            <text x="0" y="28" fill="var(--error)" fontSize="18" textAnchor="middle">
              {step2 ? 'مهار‌شده (نمونه CDK)' : 'کمپلکس کینازی فعال'}
            </text>
          </g>

          {/* Downstream RB & E2F (same coordinates reused in Slide 15!) */}
          <g transform="translate(650, 365)" opacity={step3 ? 1 : 0.45}>
            <line x1="0" y1="-110" x2="0" y2="-52" stroke="var(--rule-strong)" strokeWidth="2" strokeDasharray="4 4" />
            <rect x="-110" y="-44" width="220" height="88" fill="var(--surface)" stroke="var(--sage)" strokeWidth="2.5" />
            <text x="0" y="-4" fill="var(--sage)" fontSize="25" fontWeight="700" textAnchor="middle">RB فعال</text>
            <text x="0" y="28" fill="var(--ink-2)" fontSize="18" textAnchor="middle">کم‌فسفریله</text>
          </g>

          {/* Inhibitory T-bar: RB -| E2F */}
          <g opacity={step3 ? 1 : 0.3}>
            <line x1="540" y1="365" x2="466" y2="365" stroke="var(--error)" strokeWidth="3.5" />
            <line x1="466" y1="345" x2="466" y2="385" stroke="var(--error)" strokeWidth="5" />
          </g>

          {/* Legend for arrow vs T-bar */}
          <g transform="translate(1190, 395)">
            <line x1="260" y1="0" x2="210" y2="0" stroke="var(--sand)" strokeWidth="3" />
            <polygon points="198,0 214,-7 214,7" fill="var(--sand)" />
            <text x="184" y="6" fill="var(--ink-2)" fontSize="19" textAnchor="end">فعال‌سازی</text>

            <line x1="40" y1="0" x2="-10" y2="0" stroke="var(--error)" strokeWidth="3.5" />
            <line x1="-10" y1="-12" x2="-10" y2="12" stroke="var(--error)" strokeWidth="4.5" />
            <text x="-26" y="6" fill="var(--ink-2)" fontSize="19" textAnchor="end">مهار (جلوگیری از فعالیت)</text>
          </g>
        </svg>
      </div>

      <div className="caveat-line">
        این مسیر می‌تواند ابتدا توقف موقت ایجاد کند؛ تداوم پیام ممکن است به تثبیت پیری کمک کند. مقدار <Bdi>p21</Bdi> به‌تنهایی پیری پایدار همه سلول‌ها را تضمین نمی‌کند.
      </div>
    </div>
  );
}
