import { Bdi } from '../components/Bdi';
import { EpistemicTag } from '../components/EpistemicTag';
import { SvgLtr, SvgTextFa, SvgTextLtr } from '../components/SvgText';
import type { SlideProps } from './types';

export function Slide15SecondLockP16(_props: SlideProps) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between', gap: '12px' }}>
      <div className="slide-header anim-enter" style={{ marginBottom: '4px' }}>
        <EpistemicTag kind="educational-schematic" detail="همگرایی مسیر p16 بر مهار RB/E2F" />
        <h1 className="slide-title">تثبیت توقف؛ نقش مسیر <Bdi>p16/RB</Bdi></h1>
      </div>

      {/* Exact same endpoint geometry as Slide 14 */}
      <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <svg viewBox="0 0 1740 505" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" role="img" aria-label="همگرایی مسیر p16 بر Cyclin D-CDK4/6 و مسیر p53/p21 روی RB و E2F" className="anim-stagger-1">
          {/* Left third: IDENTICAL G1 -> S cycle arc & gate */}
          <g transform="translate(275, 292)">
            <path d="M 140 -115 A 165 165 0 1 0 140 115" fill="none" stroke="var(--rule-strong)" strokeWidth="4" />
            <SvgTextLtr x="-15" y="-122" fill="var(--ink-2)" fontSize="24" fontWeight="700" textAnchor="middle">G1</SvgTextLtr>
            <SvgTextFa x="-15" y="198" fill="var(--error)" fontSize="23" fontWeight="700" textAnchor="middle">
              فاز <SvgLtr>S</SvgLtr> و همانندسازی <SvgLtr>DNA</SvgLtr>
            </SvgTextFa>
            <line x1="-15" y1="-50" x2="-15" y2="52" stroke="var(--error)" strokeWidth="5" />
            <line x1="-58" y1="0" x2="28" y2="0" stroke="var(--error)" strokeWidth="6" className="anim-pulse" />
            <SvgTextFa x="44" y="8" fill="var(--error)" fontSize="21" fontWeight="700" textAnchor="end">
              توقف گذار <SvgLtr>G1→S</SvgLtr>
            </SvgTextFa>
          </g>

          {/* Contextual p53/p21 route from previous slide — arrow FIXED to DDR -> p53 -> p21 */}
          <g opacity="0.58">
            <rect x="1360" y="54" width="240" height="70" fill="var(--surface)" stroke="var(--rule-strong)" strokeWidth="1.5" />
            <SvgTextLtr x="1480" y="96" fill="var(--ink-2)" fontSize="21" fontWeight="600" textAnchor="middle">
              DDR → p53 → p21
            </SvgTextLtr>
            <line x1="1360" y1="89" x2="774" y2="89" stroke="var(--ink-2)" strokeWidth="2.2" />
            <line x1="774" y1="74" x2="774" y2="104" stroke="var(--ink-2)" strokeWidth="3.5" />
            <rect x="538" y="54" width="224" height="70" fill="var(--surface)" stroke="var(--rule-strong)" strokeWidth="1.5" />
            <SvgTextLtr x="650" y="96" fill="var(--ink-2)" fontSize="21" fontWeight="600" textAnchor="middle">
              Cyclin E–CDK2
            </SvgTextLtr>
          </g>

          {/* Active second upstream lock: p16 (CDKN2A) -| Cyclin D-CDK4/6 */}
          <g>
            <g transform="translate(1150, 222)">
              <rect x="-125" y="-44" width="250" height="88" fill="var(--surface)" stroke="var(--sand)" strokeWidth="2.5" />
              <SvgTextLtr x="0" y="-4" fill="var(--sand)" fontSize="26" fontWeight="700" textAnchor="middle">p16</SvgTextLtr>
              <SvgTextFa x="0" y="28" fill="var(--ink-2)" fontSize="18" textAnchor="middle">
                محصول ژن <SvgLtr>CDKN2A</SvgLtr>
              </SvgTextFa>
            </g>

            <line x1="1025" y1="222" x2="778" y2="222" stroke="var(--error)" strokeWidth="3.5" pathLength={100} className="anim-draw" />
            <line x1="778" y1="202" x2="778" y2="242" stroke="var(--error)" strokeWidth="5" />

            <g transform="translate(650, 222)">
              <rect
                x="-120"
                y="-44"
                width="240"
                height="88"
                fill="var(--surface)"
                stroke="var(--sage)"
                strokeWidth="2.5"
                strokeDasharray="6 4"
              />
              <SvgTextLtr x="0" y="-4" fill="var(--ink)" fontSize="22" fontWeight="700" textAnchor="middle">
                Cyclin D–CDK4/6
              </SvgTextLtr>
              <SvgTextFa x="0" y="28" fill="var(--error)" fontSize="18" textAnchor="middle">
                مهار‌شده توسط <SvgLtr>p16</SvgLtr>
              </SvgTextFa>
            </g>
          </g>

          {/* Shared endpoint RB -> E2F */}
          <g transform="translate(650, 362)">
            <line x1="0" y1="-96" x2="0" y2="-48" stroke="var(--sage)" strokeWidth="2.5" strokeDasharray="4 4" />
            <rect x="-110" y="-44" width="220" height="88" fill="var(--surface)" stroke="var(--sage)" strokeWidth="2.5" />
            <SvgTextFa x="0" y="-4" fill="var(--sage)" fontSize="25" fontWeight="700" textAnchor="middle">
              <SvgLtr>RB</SvgLtr> فعال
            </SvgTextFa>
            <SvgTextFa x="0" y="28" fill="var(--ink-2)" fontSize="18" textAnchor="middle">همگرایی دو مسیر بالادست</SvgTextFa>
          </g>
          <line x1="540" y1="362" x2="466" y2="362" stroke="var(--error)" strokeWidth="3.5" pathLength={100} className="anim-draw" />
          <line x1="466" y1="342" x2="466" y2="382" stroke="var(--error)" strokeWidth="5" />

          {/* Qualification block beside convergence */}
          <g transform="translate(990, 316)">
            <rect x="0" y="0" width="625" height="122" fill="var(--surface)" stroke="var(--sand)" strokeWidth="1.6" />
            <SvgTextFa x="602" y="36" fill="var(--sand)" fontSize="21" fontWeight="700" textAnchor="start">
              نکته زیست‌شناختی:
            </SvgTextFa>
            <SvgTextFa x="602" y="72" fill="var(--ink)" fontSize="19" textAnchor="start">
              در بسیاری از انواع پیری، <SvgLtr>p16/RB</SvgLtr> به حفظ توقف چرخه کمک می‌کند؛
            </SvgTextFa>
            <SvgTextFa x="602" y="104" fill="var(--ink)" fontSize="19" textAnchor="start">
              اما در همه انواع پیری ناشی از آسیب <SvgLtr>DNA</SvgLtr> الزاماً فعال نیست.
            </SvgTextFa>
          </g>
        </svg>
      </div>

      <div className="caveat-line anim-stagger-2">
        دو مسیر <Bdi>p53/p21</Bdi> و <Bdi>p16/RB</Bdi> در همه سلول‌ها با ترتیب یا شدت یکسان عمل نمی‌کنند؛ تداوم <Bdi>DDR</Bdi> مبنای طرح فرضیه است نه اثبات علّی یک آزمایش واحد.
      </div>
    </div>
  );
}
