import { Bdi } from '../components/Bdi';
import { EpistemicTag } from '../components/EpistemicTag';
import type { SlideProps } from './types';

export function Slide06TwoRoutes({ cue }: SlideProps) {
  const showDirect = cue === 0 || cue >= 2;
  const showIndirect = cue >= 1;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between' }}>
      <div className="slide-header" style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <EpistemicTag kind="educational-schematic" detail="بخش ۱.۳ گزارش — سازوکارهای تشکیل ضایعه" />
          <h1 className="slide-title">آسیب مستقیم و غیرمستقیم</h1>
        </div>
        <div style={{ fontSize: '24px', color: 'var(--sand)', fontWeight: 600 }}>
          {cue === 0
            ? 'مسیر ۱: رسوب مستقیم انرژی روی DNA'
            : cue === 1
              ? 'مسیر ۲: رادیولیز آب و واسطه‌های شیمیایی'
              : 'هر دو مسیر ممکن‌اند؛ سهم آن‌ها به کیفیت تابش وابسته است.'}
        </div>
      </div>

      {/* Middle-band continuous diagram */}
      <div style={{ flex: 1, minHeight: 0, display: 'flex', alignItems: 'center' }}>
        <svg viewBox="0 0 1740 560" width="100%" height="100%" role="img" aria-label="مسیر مستقیم و غیرمستقیم آسیب به DNA در محیط آبی">
          {/* Sparse schematic water environment */}
          <rect x="60" y="50" width="1620" height="460" fill="var(--surface)" stroke="var(--rule-quiet)" strokeWidth="1.5" />
          <text x="1645" y="92" fill="var(--ink-2)" fontSize="22" textAnchor="end">
            محیط سلولی سرشار از آب (شماتیک)
          </text>

          {/* Sparse water molecules H2O */}
          {[
            [260, 145], [470, 390], [660, 130], [920, 415], [1180, 150], [1420, 395],
          ].map(([wx, wy], i) => (
            <g key={i} opacity={i === 1 && showIndirect ? 1 : 0.42}>
              <circle cx={wx} cy={wy} r="14" fill="none" stroke="var(--sage)" strokeWidth="1.5" />
              <circle cx={wx - 18} cy={wy + 10} r="6" fill="none" stroke="var(--sage)" strokeWidth="1.2" />
              <circle cx={wx + 18} cy={wy + 10} r="6" fill="none" stroke="var(--sage)" strokeWidth="1.2" />
              <text x={wx} y={wy + 38} fill="var(--ink-2)" fontSize="16" textAnchor="middle">
                H₂O
              </text>
            </g>
          ))}

          {/* Shared central DNA ladder target */}
          <g>
            <line x1="220" y1="242" x2="1520" y2="242" stroke="var(--ink)" strokeWidth="5" />
            <line x1="220" y1="318" x2="1520" y2="318" stroke="var(--ink)" strokeWidth="5" />
            {[280, 360, 440, 520, 600, 680, 760, 840, 920, 1000, 1080, 1160, 1240, 1320, 1400, 1480].map((rx) => (
              <line key={rx} x1={rx} y1="245" x2={rx} y2="315" stroke="var(--rule-strong)" strokeWidth="3" />
            ))}
          </g>

          {/* Direct pathway (upper-right / left-aligned event hitting DNA directly) */}
          <g opacity={showDirect ? 1 : 0.2}>
            <line x1="360" y1="70" x2="600" y2="236" stroke="var(--sand)" strokeWidth="3.5" />
            <polygon points="608,242 587,236 597,221" fill="var(--sand)" />
            {/* Direct lesion symbol on DNA rail */}
            <circle cx="600" cy="242" r="14" fill="var(--bg)" stroke="var(--error)" strokeWidth="3" />
            <text x="615" y="132" fill="var(--sand)" fontSize="25" fontWeight="700" textAnchor="start">
              مسیر مستقیم: یونش یا برانگیختگی مستقیم در DNA
            </text>
          </g>

          {/* Indirect pathway (water radiolysis -> •OH -> DNA) */}
          <g opacity={showIndirect ? 1 : 0.16}>
            {/* Incoming energy hitting water molecule at [470, 390] or [1020, 415] */}
            <line x1="760" y1="485" x2="905" y2="422" stroke="var(--sage)" strokeWidth="3.5" />
            <polygon points="916,417 894,417 902,433" fill="var(--sage)" />
            {/* Radiolysis burst & •OH dotted short arrows */}
            <circle cx="920" cy="415" r="30" fill="var(--sage-soft)" stroke="var(--sage)" strokeWidth="2" strokeDasharray="4 3" />
            <path d="M 940 392 Q 995 360, 1040 326" fill="none" stroke="var(--sand)" strokeWidth="2.6" strokeDasharray="6 4" />
            <polygon points="1048,320 1028,325 1038,339" fill="var(--sand)" />
            <circle cx="998" cy="366" r="11" fill="var(--bg)" stroke="var(--sand)" strokeWidth="2" />
            <text x="1032" y="382" fill="var(--sand)" fontSize="23" fontWeight="700" textAnchor="start">
              رادیکال هیدروکسیل (•OH)
            </text>
            {/* Base/backbone lesion */}
            <polygon points="1056,268 1068,280 1056,292 1044,280" fill="var(--error)" />
            <circle cx="1056" cy="318" r="11" fill="var(--bg)" stroke="var(--error)" strokeWidth="2.5" />
            <text x="1120" y="458" fill="var(--sage)" fontSize="24" fontWeight="700" textAnchor="start">
              مسیر غیرمستقیم: رادیولیز آب ← گونه‌های فعال اکسیژن (ROS)
            </text>
          </g>
        </svg>
      </div>

      <div className="caveat-line">
        هر دو مسیر در انواع تابش رخ می‌دهند؛ سهم نسبی آن‌ها به کیفیت تابش بستگی دارد. تولید <Bdi>ROS</Bdi> الزاماً <Bdi>DSB</Bdi> نمی‌سازد و تابش با <Bdi>LET</Bdi> بالا نیز صرفاً مستقیم عمل نمی‌کند.
      </div>
    </div>
  );
}
