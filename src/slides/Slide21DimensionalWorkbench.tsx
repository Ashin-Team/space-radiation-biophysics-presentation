import { Bdi } from '../components/Bdi';
import { EpistemicTag } from '../components/EpistemicTag';
import { MathBlock } from '../components/MathBlock';
import { SvgLtr, SvgTextFa, SvgTextLtr } from '../components/SvgText';
import { getFeYieldBrackets } from '../data/researchSelectors';
import type { SlideProps } from './types';

export function Slide21DimensionalWorkbench(_props: SlideProps) {
  const { e1, e2, target } = getFeYieldBrackets();

  const lnMin = Math.log(460);
  const lnMax = Math.log(1100);
  const mapX = (e: number) => 110 + ((Math.log(e) - lnMin) / (lnMax - lnMin)) * 560;
  const mapY = (y: number) => 270 - ((y - 15.35) / (15.95 - 15.35)) * 210;

  const x1 = mapX(e1.energy_mev_u!);
  const y1 = mapY(e1.y_dsb_per_gy_gbp);
  const x2 = mapX(e2.energy_mev_u!);
  const y2 = mapY(e2.y_dsb_per_gy_gbp);
  const xT = mapX(target.energy_mev_u!);
  const yT = mapY(target.y_dsb_per_gy_gbp);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between', gap: '12px' }}>
      <div className="slide-header anim-enter" style={{ marginBottom: '2px' }}>
        <EpistemicTag kind="model-prediction" detail="تبدیل دوز جذب‌شده به تعداد شکست اولیه" />
        <h1 className="slide-title">از انرژی جذب‌شده تا تعداد شکست اولیه</h1>
      </div>

      <div
        style={{
          flex: 1,
          minHeight: 0,
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '28px',
          alignItems: 'stretch',
        }}
        className="slide-grid-2col"
      >
        {/* Right: Dimensional workbench */}
        <div
          className="anim-stagger-1"
          style={{
            border: '1px solid var(--rule-strong)',
            borderRadius: 'var(--radius-card)',
            background: 'var(--surface)',
            boxShadow: 'var(--card-highlight)',
            padding: '22px',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
            minHeight: 0,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '21px', fontWeight: 700, color: 'var(--sand)' }}>تحلیل ابعادی معادله شکست اولیه</span>
            <MathBlock size="md" tex={String.raw`D = \frac{E_{\mathrm{abs}}}{m_{\mathrm{target}}},\quad L \simeq -\frac{dE}{dx}`} />
          </div>

          <div style={{ textAlign: 'center', paddingBlock: '12px', borderBlock: '1px solid var(--rule-quiet)' }}>
            <MathBlock size="lg" tex={String.raw`N_0 = G \cdot D \cdot Y_z(E)`} display />
          </div>

          {/* 3-column aligned dimensional cancellation — slashes hit dead-center on Gbp and Gy */}
          <div style={{ flex: 1, minHeight: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg viewBox="0 0 740 220" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" role="img" aria-label="ساده‌سازی ابعادی واحدها: Gbp/cell ضربدر Gy ضربدر DSB/(Gy·Gbp) برابر DSB/cell">
              {/* Term 1: G = 6.1 Gbp / cell */}
              <g transform="translate(30, 38)">
                <SvgTextLtr x="75" y="28" fill="var(--sage)" fontSize="24" fontWeight="700" textAnchor="middle">G = 6.1</SvgTextLtr>
                <SvgTextLtr x="40" y="76" fill="var(--ink)" fontSize="23" fontFamily="var(--font-mono)" textAnchor="middle">Gbp</SvgTextLtr>
                <SvgTextLtr x="75" y="76" fill="var(--ink-2)" fontSize="23" fontFamily="var(--font-mono)" textAnchor="middle">/</SvgTextLtr>
                <SvgTextLtr x="115" y="76" fill="var(--ink)" fontSize="23" fontFamily="var(--font-mono)" textAnchor="middle">cell</SvgTextLtr>
                <line x1="16" y1="84" x2="64" y2="54" stroke="var(--error)" strokeWidth="2.8" strokeLinecap="round" />
                <SvgTextFa x="75" y="132" fill="var(--ink-2)" fontSize="18" textAnchor="middle">ژنوم دیپلوئید مرجع</SvgTextFa>
              </g>

              <SvgTextLtr x="206" y="114" fill="var(--ink-2)" fontSize="28" textAnchor="middle">×</SvgTextLtr>

              {/* Term 2: D (Gy) */}
              <g transform="translate(226, 38)">
                <SvgTextLtr x="46" y="28" fill="var(--ink)" fontSize="24" fontWeight="700" textAnchor="middle">D</SvgTextLtr>
                <SvgTextLtr x="46" y="76" fill="var(--ink)" fontSize="23" fontFamily="var(--font-mono)" textAnchor="middle">Gy</SvgTextLtr>
                <line x1="28" y1="84" x2="64" y2="54" stroke="var(--error)" strokeWidth="2.8" strokeLinecap="round" />
                <SvgTextFa x="46" y="132" fill="var(--ink-2)" fontSize="18" textAnchor="middle">دوز جذب‌شده</SvgTextFa>
              </g>

              <SvgTextLtr x="328" y="114" fill="var(--ink-2)" fontSize="28" textAnchor="middle">×</SvgTextLtr>

              {/* Term 3: Y_z(E) DSB / (Gy·Gbp) */}
              <g transform="translate(348, 38)">
                <SvgTextLtr x="116" y="28" fill="var(--sand)" fontSize="24" fontWeight="700" textAnchor="middle">
                  Y<tspan dy="4" fontSize="17">z</tspan>
                  <tspan dy="-4">(E)</tspan>
                </SvgTextLtr>
                <SvgTextLtr x="28" y="76" fill="var(--ink)" fontSize="23" fontFamily="var(--font-mono)" textAnchor="middle">DSB</SvgTextLtr>
                <SvgTextLtr x="66" y="76" fill="var(--ink-2)" fontSize="23" fontFamily="var(--font-mono)" textAnchor="middle">/</SvgTextLtr>
                <SvgTextLtr x="84" y="76" fill="var(--ink-2)" fontSize="23" fontFamily="var(--font-mono)" textAnchor="middle">(</SvgTextLtr>
                <SvgTextLtr x="110" y="76" fill="var(--ink)" fontSize="23" fontFamily="var(--font-mono)" textAnchor="middle">Gy</SvgTextLtr>
                <SvgTextLtr x="136" y="76" fill="var(--ink-2)" fontSize="23" fontFamily="var(--font-mono)" textAnchor="middle">·</SvgTextLtr>
                <SvgTextLtr x="172" y="76" fill="var(--ink)" fontSize="23" fontFamily="var(--font-mono)" textAnchor="middle">Gbp</SvgTextLtr>
                <SvgTextLtr x="206" y="76" fill="var(--ink-2)" fontSize="23" fontFamily="var(--font-mono)" textAnchor="middle">)</SvgTextLtr>
                <line x1="92" y1="84" x2="128" y2="54" stroke="var(--error)" strokeWidth="2.8" strokeLinecap="round" />
                <line x1="148" y1="84" x2="196" y2="54" stroke="var(--error)" strokeWidth="2.8" strokeLinecap="round" />
                <SvgTextFa x="116" y="132" fill="var(--ink-2)" fontSize="18" textAnchor="middle">بازده شکست</SvgTextFa>
              </g>

              <SvgTextLtr x="590" y="114" fill="var(--sand)" fontSize="28" fontWeight="700" textAnchor="middle">=</SvgTextLtr>
              <SvgTextLtr x="670" y="114" fill="var(--sand)" fontSize="24" fontWeight="700" fontFamily="var(--font-mono)" textAnchor="middle">
                DSB/cell
              </SvgTextLtr>
            </svg>
          </div>

          <div className="takeaway-line" style={{ fontSize: '20px' }}>
            <Bdi>N₀</Bdi> تعداد مورد انتظار شکست در هر سلول است؛ اعشاری بودن آن (<Bdi>96.17</Bdi>) طبیعی است.
          </div>
        </div>

        {/* Left: Log-energy interpolation plot for Fe (512 -> 600 -> 1000 MeV/u) */}
        <div
          className="anim-stagger-2"
          style={{
            border: '1px solid var(--rule-strong)',
            borderRadius: 'var(--radius-card)',
            background: 'var(--bg)',
            padding: '22px',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            minHeight: 0,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '21px', fontWeight: 700, color: 'var(--sand)' }}>
              درون‌یابی لگاریتمی انرژی برای آهن (<Bdi>Fe</Bdi>)
            </span>
            <MathBlock size="md" tex={String.raw`w = \frac{\ln(E/E_1)}{\ln(E_2/E_1)} \approx 0.23693`} />
          </div>

          <div style={{ flex: 1, minHeight: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg viewBox="0 0 740 355" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" role="img" aria-label="نمودار درون‌یابی لگاریتمی برای آهن بین ۵۱۲ و ۱۰۰۰ MeV/u در انرژی ۶۰۰">
              <line x1="90" y1="270" x2="700" y2="270" stroke="var(--rule-strong)" strokeWidth="1.5" />
              <line x1="90" y1="35" x2="90" y2="270" stroke="var(--rule-strong)" strokeWidth="1.5" />

              {[512, 600, 1000].map((en) => {
                const x = mapX(en);
                return (
                  <g key={en}>
                    <line x1={x} y1="270" x2={x} y2="278" stroke="var(--ink-2)" strokeWidth="1.5" />
                    <line x1={x} y1="40" x2={x} y2="270" stroke="var(--chart-grid)" strokeWidth="1" />
                    <SvgTextLtr x={x} y="298" fill={en === 600 ? 'var(--sand)' : 'var(--ink-2)'} fontSize="18" fontWeight={en === 600 ? '700' : '400'} textAnchor="middle">
                      {en}
                    </SvgTextLtr>
                  </g>
                );
              })}
              <SvgTextFa x="395" y="340" fill="var(--ink-2)" fontSize="18" textAnchor="middle">
                محور لگاریتمی <SvgLtr>E (MeV/u)</SvgLtr>
              </SvgTextFa>
              <SvgTextLtr x="24" y="155" fill="var(--ink-2)" fontSize="17" transform="rotate(-90 24 155)" textAnchor="middle">
                Y (DSB/Gy/Gbp)
              </SvgTextLtr>

              <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--sage)" strokeWidth="3" pathLength={100} className="anim-draw" />
              <circle cx={x1} cy={y1} r="7" fill="var(--sage)" />
              <SvgTextLtr x={x1} y={y1 - 16} fill="var(--sage)" fontSize="18" textAnchor="middle">
                E₁=512: {e1.y_dsb_per_gy_gbp.toFixed(3)}
              </SvgTextLtr>

              <circle cx={x2} cy={y2} r="7" fill="var(--sage)" />
              <SvgTextLtr x={x2 + 12} y={y2 + 26} fill="var(--sage)" fontSize="18" textAnchor="end">
                E₂=1000: {e2.y_dsb_per_gy_gbp.toFixed(3)}
              </SvgTextLtr>

              <line x1={xT} y1={yT} x2={xT} y2="270" stroke="var(--sand)" strokeWidth="1.5" strokeDasharray="4 4" />
              <circle cx={xT} cy={yT} r="8" fill="var(--sand)" className="anim-pulse" />
              <SvgTextLtr x={xT + 14} y={yT - 10} fill="var(--sand)" fontSize="19" fontWeight="700" textAnchor="start">
                E=600 → Y≈{target.y_dsb_per_gy_gbp.toFixed(3)}
              </SvgTextLtr>
            </svg>
          </div>

          <div
            style={{
              border: '1px solid var(--sand)',
              borderRadius: 'var(--radius-ctrl)',
              background: 'var(--surface)',
              padding: '10px 16px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <span style={{ fontSize: '20px', fontWeight: 700, color: 'var(--sand)' }}>مرجع <Bdi>Fe 1 Gy</Bdi>{':\u200F'}</span>
            <Bdi className="num-tabular">
              <span style={{ fontSize: '21px' }}>6.1 × 1 × 15.766 ≈ <strong>96.17 DSB/cell</strong></span>
            </Bdi>
          </div>
        </div>
      </div>

      <div className="caveat-line anim-stagger-3">
        بازده فوتونی (<Bdi>5.738</Bdi>) تقریب <Bdi>X-ray</Bdi> از <Bdi>McMahon [5]</Bdi> و بازده یون‌ها از شبیه‌سازی <Bdi>PARTRAC</Bdi> مقاله <Bdi>Huang [7]</Bdi> هستند (نه شمارش مستقیم <Bdi>DSB</Bdi> در فیبروبلاست‌های <Bdi>Pitcher</Bdi>).
      </div>
    </div>
  );
}
