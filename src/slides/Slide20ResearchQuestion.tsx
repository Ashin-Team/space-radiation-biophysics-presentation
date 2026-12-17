import { Bdi } from '../components/Bdi';
import { EpistemicTag } from '../components/EpistemicTag';
import { SvgLtr, SvgTextFa, SvgTextLtr } from '../components/SvgText';
import type { SlideProps } from './types';

export function Slide20ResearchQuestion(_props: SlideProps) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between', gap: '14px' }}>
      <div className="slide-header anim-enter" style={{ marginBottom: '2px' }}>
        <EpistemicTag kind="model-prediction" detail="معماری فرضیه و مرز دامنه مدل کمی" />
        <h1 className="slide-title">آیا تاریخچه ترمیم، پیش‌بینی پاسخ پیری را بهتر می‌کند؟</h1>
      </div>

      {/* Main causal-computational spine */}
      <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div style={{ flex: 1, minHeight: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <svg viewBox="0 0 1740 430" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" role="img" aria-label="ستون فقرات محاسباتی مدل: تابش و دوز به N0، به N(t)، به B(t) و به S(t)" className="anim-stagger-1">
          <rect
            x="40"
            y="24"
            width="1660"
            height="270"
            fill="var(--surface)"
            stroke="var(--rule-strong)"
            strokeWidth="1.5"
            strokeDasharray="8 6"
          />
          <SvgTextFa x="1675" y="54" fill="var(--ink-2)" fontSize="19" textAnchor="start">
            محدوده مدل‌سازی کمی (مسیرهای غیر-<SvgLtr>DSB</SvgLtr> مانند <SvgLtr>ISR</SvgLtr> و <SvgLtr>SASP</SvgLtr> بیرون این مرز می‌مانند)
          </SvgTextFa>

          {/* Node 1: Beam / E, D */}
          <g transform="translate(1510, 155)">
            <rect x="-135" y="-65" width="270" height="130" fill="var(--bg)" stroke="var(--rule-strong)" strokeWidth="1.8" />
            <SvgTextLtr x="0" y="-34" fill="var(--sand)" fontSize="22" fontWeight="700" textAnchor="middle">Beam / E, D</SvgTextLtr>
            <line x1="-80" y1="0" x2="80" y2="0" stroke="var(--sand)" strokeWidth="2.5" />
            <circle cx="-20" cy="0" r="4" fill="var(--ink)" />
            <circle cx="20" cy="0" r="4" fill="var(--ink)" />
            <SvgTextFa x="0" y="42" fill="var(--ink-2)" fontSize="18" textAnchor="middle">نوع و انرژی تابش و دوز</SvgTextFa>
          </g>

          <line x1="1375" y1="155" x2="1325" y2="155" stroke="var(--sand)" strokeWidth="2.5" pathLength={100} className="anim-draw" />
          <polygon points="1313,155 1331,147 1331,163" fill="var(--sand)" />

          {/* Node 2: N0 */}
          <g transform="translate(1175, 155)">
            <rect x="-135" y="-65" width="270" height="130" fill="var(--bg)" stroke="var(--rule-strong)" strokeWidth="1.8" />
            <SvgTextLtr x="0" y="-34" fill="var(--sand)" fontSize="24" fontWeight="700" textAnchor="middle">
              N<tspan dy="4" fontSize="17">0</tspan>
            </SvgTextLtr>
            <line x1="-60" y1="-4" x2="60" y2="-4" stroke="var(--ink)" strokeWidth="3" />
            <line x1="-60" y1="12" x2="-12" y2="12" stroke="var(--ink)" strokeWidth="3" />
            <line x1="12" y1="12" x2="60" y2="12" stroke="var(--ink)" strokeWidth="3" />
            <SvgTextFa x="0" y="45" fill="var(--ink-2)" fontSize="18" textAnchor="middle">تعداد شکست اولیه</SvgTextFa>
          </g>

          <line x1="1040" y1="155" x2="990" y2="155" stroke="var(--sand)" strokeWidth="2.5" pathLength={100} className="anim-draw" />
          <polygon points="978,155 996,147 996,163" fill="var(--sand)" />

          {/* Node 3: N(t) */}
          <g transform="translate(840, 155)">
            <rect x="-135" y="-65" width="270" height="130" fill="var(--bg)" stroke="var(--rule-strong)" strokeWidth="1.8" />
            <SvgTextLtr x="0" y="-34" fill="var(--sand)" fontSize="24" fontWeight="700" textAnchor="middle">N(t)</SvgTextLtr>
            <path d="M -75 -10 Q -25 18, 75 20" fill="none" stroke="var(--sage)" strokeWidth="2.8" pathLength={100} className="anim-draw" />
            <SvgTextFa x="0" y="45" fill="var(--ink-2)" fontSize="18" textAnchor="middle">آسیب باقی‌مانده در زمان</SvgTextFa>
          </g>

          <line x1="705" y1="155" x2="655" y2="155" stroke="var(--sand)" strokeWidth="2.5" pathLength={100} className="anim-draw" />
          <polygon points="643,155 661,147 661,163" fill="var(--sand)" />

          {/* Node 4: B(t) */}
          <g transform="translate(505, 155)">
            <rect x="-135" y="-65" width="270" height="130" fill="var(--bg)" stroke="var(--rule-strong)" strokeWidth="1.8" />
            <SvgTextLtr x="0" y="-34" fill="var(--sand)" fontSize="24" fontWeight="700" textAnchor="middle">B(t)</SvgTextLtr>
            <path d="M -75 20 L -75 -10 Q -25 16, 75 20 Z" fill="var(--sand-soft)" stroke="var(--sand)" strokeWidth="2" />
            <SvgTextFa x="0" y="45" fill="var(--ink-2)" fontSize="18" textAnchor="middle">بار تجمعی آسیب (انتگرال)</SvgTextFa>
          </g>

          <line x1="370" y1="155" x2="320" y2="155" stroke="var(--sand)" strokeWidth="2.5" pathLength={100} className="anim-draw" />
          <polygon points="308,155 326,147 326,163" fill="var(--sand)" />

          {/* Node 5: S(t) */}
          <g transform="translate(175, 155)">
            <rect x="-125" y="-65" width="250" height="130" fill="var(--bg)" stroke="var(--sand)" strokeWidth="2.2" />
            <SvgTextLtr x="0" y="-34" fill="var(--sand)" fontSize="24" fontWeight="700" textAnchor="middle">S(t)</SvgTextLtr>
            <path d="M -70 20 C -35 -6, 15 -10, 70 -12" fill="none" stroke="var(--ink)" strokeWidth="2.8" pathLength={100} className="anim-draw" />
            <SvgTextFa x="0" y="45" fill="var(--ink)" fontSize="18" textAnchor="middle">
              سهم تخمینی <SvgLtr>SA-β-Gal+</SvgLtr>
            </SvgTextFa>
          </g>

          {/* Terminating side branches */}
          <g>
            <line x1="1175" y1="220" x2="1175" y2="326" stroke="var(--ink-2)" strokeWidth="2" strokeDasharray="5 4" />
            <line x1="1158" y1="326" x2="1192" y2="326" stroke="var(--error)" strokeWidth="3" />
            <SvgTextFa x="1175" y="360" fill="var(--ink)" fontSize="20" fontWeight="700" textAnchor="middle">
              خروجی فرعی{' '}
              <SvgLtr>
                C<tspan dy="4" fontSize="15">z</tspan>
              </SvgLtr>{' '}
              (شاخص خوشه‌ای)
            </SvgTextFa>
            <SvgTextFa x="1175" y="392" fill="var(--ink-2)" fontSize="17" textAnchor="middle">
              وارد تابع <SvgLtr>S</SvgLtr> نمی‌شود
            </SvgTextFa>

            <line x1="840" y1="220" x2="840" y2="326" stroke="var(--ink-2)" strokeWidth="2" strokeDasharray="5 4" />
            <line x1="823" y1="326" x2="857" y2="326" stroke="var(--error)" strokeWidth="3" />
            <SvgTextFa x="840" y="360" fill="var(--ink)" fontSize="20" fontWeight="700" textAnchor="middle">
              خروجی فرعی <SvgLtr>M = mQ</SvgLtr> (ترمیم اشتباه)
            </SvgTextFa>
            <SvgTextFa x="840" y="392" fill="var(--ink-2)" fontSize="17" textAnchor="middle">
              <SvgLtr>m</SvgLtr> مجهول است؛ وارد تابع <SvgLtr>S</SvgLtr> نمی‌شود
            </SvgTextFa>
          </g>
          </svg>
        </div>

        {/* Three competing models */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr 1fr',
            gap: '16px',
          }}
          className="slide-grid-3col anim-stagger-2"
        >
          <div style={{ border: '1px solid var(--rule-strong)', background: 'var(--surface)', padding: '14px 18px' }}>
            <div style={{ fontSize: '23px', fontWeight: 700, color: 'var(--ink)' }}>مدل <Bdi>A</Bdi> (دوزمحور)</div>
            <div style={{ fontSize: '19px', color: 'var(--ink-2)', marginTop: '4px' }}>تنها دوز جذب‌شده <Bdi>D</Bdi></div>
          </div>
          <div style={{ border: '1px solid var(--rule-strong)', background: 'var(--surface)', padding: '14px 18px' }}>
            <div style={{ fontSize: '23px', fontWeight: 700, color: 'var(--sage)' }}>مدل <Bdi>B</Bdi> (تعداد اولیه شکست)</div>
            <div style={{ fontSize: '19px', color: 'var(--ink-2)', marginTop: '4px' }}>
              دوز + بازده شکست <Bdi>Y<sub>z</sub></Bdi>
            </div>
          </div>
          <div style={{ border: '1px solid var(--sand)', background: 'var(--surface)', padding: '14px 18px' }}>
            <div style={{ fontSize: '23px', fontWeight: 700, color: 'var(--sand)' }}>مدل <Bdi>C</Bdi> (تاریخچه کامل)</div>
            <div style={{ fontSize: '19px', color: 'var(--ink-2)', marginTop: '4px' }}>
              بازده <Bdi>Y<sub>z</sub></Bdi> + تاریخچه ترمیم <Bdi>H<sub>z</sub>(T)</Bdi>
            </div>
          </div>
        </div>
      </div>

      <div
        className="anim-stagger-3"
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '24px',
          fontSize: '19px',
        }}
      >
        <div className="caveat-line">
          <strong>دامنه نظری:</strong> تابش حاد تک‌گونه (<Bdi>γ, H, Si, Fe</Bdi>)، <Bdi>IMR-90 / HDF</Bdi>، <Bdi>0–4 Gy</Bdi>، <Bdi>0–336 h</Bdi> (بدون مرگ، تکثیر و طیف مختلط).
        </div>
        <div style={{ color: 'var(--sand)', fontWeight: 700, whiteSpace: 'nowrap' }}>
          مشاهده تجربی: فقط ۰٫۵ و ۴ Gy در روز ۱۴
        </div>
      </div>
    </div>
  );
}
