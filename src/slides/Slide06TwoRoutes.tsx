import { Bdi } from '../components/Bdi';
import { EpistemicTag } from '../components/EpistemicTag';
import { SvgLtr, SvgTextFa } from '../components/SvgText';
import type { SlideProps } from './types';

export function Slide06TwoRoutes(_props: SlideProps) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between', gap: '12px' }}>
      <div
        className="slide-header anim-enter"
        style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '6px' }}
      >
        <div>
          <EpistemicTag kind="educational-schematic" detail="سازوکارهای تشکیل ضایعه در محیط سلولی" />
          <h1 className="slide-title">آسیب مستقیم و غیرمستقیم</h1>
        </div>
        <div style={{ fontSize: '24px', color: 'var(--sand)', fontWeight: 600 }}>
          هر دو مسیر هم‌زمان رخ می‌دهند؛ سهم آن‌ها به کیفیت تابش وابسته است
        </div>
      </div>

      {/* Middle-band continuous diagram */}
      <div className="anim-stagger-1" style={{ flex: 1, minHeight: 0, display: 'flex', alignItems: 'center' }}>
        <svg viewBox="0 0 1740 560" width="100%" height="100%" role="img" aria-label="مسیر مستقیم و غیرمستقیم آسیب به DNA در محیط آبی">
          <rect x="60" y="42" width="1620" height="472" fill="var(--surface)" stroke="var(--rule-quiet)" strokeWidth="1.5" />
          <SvgTextFa x="1645" y="86" fill="var(--ink-2)" fontSize="22" textAnchor="start">
            محیط سلولی سرشار از آب (شماتیک)
          </SvgTextFa>

          {/* Sparse water molecules H2O */}
          {[
            [260, 140], [470, 392], [660, 126], [920, 412], [1180, 144], [1420, 392],
          ].map(([wx, wy], i) => (
            <g key={i} opacity={i === 3 ? 1 : 0.52}>
              <circle cx={wx} cy={wy} r="14" fill="none" stroke="var(--sage)" strokeWidth="1.6" />
              <circle cx={wx - 18} cy={wy + 10} r="6" fill="none" stroke="var(--sage)" strokeWidth="1.2" />
              <circle cx={wx + 18} cy={wy + 10} r="6" fill="none" stroke="var(--sage)" strokeWidth="1.2" />
              <SvgTextFa x={wx} y={wy + 38} fill="var(--ink-2)" fontSize="16" textAnchor="middle">
                <SvgLtr>
                  H<tspan dy="3" fontSize="12">2</tspan>
                  <tspan dy="-3">O</tspan>
                </SvgLtr>
              </SvgTextFa>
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

          {/* Direct pathway */}
          <g>
            <line
              x1="360"
              y1="70"
              x2="594"
              y2="232"
              stroke="var(--sand)"
              strokeWidth="3.5"
              pathLength={100}
              className="anim-draw"
            />
            <polygon points="604,239 583,233 593,218" fill="var(--sand)" />
            <circle cx="600" cy="242" r="14" fill="var(--bg)" stroke="var(--error)" strokeWidth="3" className="anim-pulse" />
            <SvgTextFa x="1285" y="132" fill="var(--sand)" fontSize="25" fontWeight="700" textAnchor="start">
              مسیر مستقیم: یونش یا برانگیختگی مستقیم در <SvgLtr>DNA</SvgLtr>
            </SvgTextFa>
          </g>

          {/* Indirect pathway */}
          <g>
            <line
              x1="760"
              y1="485"
              x2="905"
              y2="422"
              stroke="var(--sage)"
              strokeWidth="3.5"
              pathLength={100}
              className="anim-draw"
            />
            <polygon points="916,417 894,417 902,433" fill="var(--sage)" />
            <circle cx="920" cy="412" r="30" fill="var(--sage-soft)" stroke="var(--sage)" strokeWidth="2" strokeDasharray="4 3" className="anim-pulse" />
            <circle cx="920" cy="412" r="42" fill="none" stroke="var(--sage)" strokeWidth="1.5" className="anim-ripple" />
            <circle cx="998" cy="366" r="22" fill="none" stroke="var(--sand)" strokeWidth="1.5" className="anim-ripple" />
            <path
              d="M 940 392 Q 995 360, 1040 326"
              fill="none"
              stroke="var(--sand)"
              strokeWidth="2.8"
              strokeDasharray="6 4"
              pathLength={100}
              className="anim-draw-slow"
            />
            <polygon points="1048,320 1028,325 1038,339" fill="var(--sand)" />
            <circle cx="998" cy="366" r="11" fill="var(--bg)" stroke="var(--sand)" strokeWidth="2" className="anim-pulse" />
            <SvgTextFa x="1038" y="382" fill="var(--sand)" fontSize="23" fontWeight="700" textAnchor="end">
              رادیکال هیدروکسیل (<SvgLtr>•OH</SvgLtr>)
            </SvgTextFa>
            <polygon points="1056,268 1068,280 1056,292 1044,280" fill="var(--error)" />
            <circle cx="1056" cy="318" r="11" fill="var(--bg)" stroke="var(--error)" strokeWidth="2.5" className="anim-pulse" />
            <SvgTextFa x="1635" y="458" fill="var(--sage)" fontSize="24" fontWeight="700" textAnchor="start">
              مسیر غیرمستقیم: رادیولیز آب ← گونه‌های فعال اکسیژن (<SvgLtr>ROS</SvgLtr>)
            </SvgTextFa>
          </g>
        </svg>
      </div>

      <div className="caveat-line anim-stagger-2">
        هر دو مسیر در انواع تابش رخ می‌دهند؛ تولید <Bdi>ROS</Bdi> الزاماً <Bdi>DSB</Bdi> نمی‌سازد و تابش با <Bdi>LET</Bdi> بالا نیز صرفاً مستقیم عمل نمی‌کند.
      </div>
    </div>
  );
}
