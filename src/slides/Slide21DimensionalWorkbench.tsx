import { Bdi } from '../components/Bdi';
import { EpistemicTag } from '../components/EpistemicTag';
import { MathBlock } from '../components/MathBlock';
import { getFeYieldBrackets } from '../data/researchSelectors';
import type { SlideProps } from './types';

export function Slide21DimensionalWorkbench({ cue }: SlideProps) {
  const { e1, e2, target } = getFeYieldBrackets();
  const showCancel = cue >= 0;
  const showLogPlot = cue >= 1;
  const showFeResult = cue >= 2;

  // Log-scale horizontal coordinate mapping strictly from stored energies: 512 -> 600 -> 1000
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
      <div className="slide-header" style={{ marginBottom: '2px' }}>
        <EpistemicTag kind="model-prediction" detail="بخش ۳.۲، روابط F01/F02 و جدول ۳ گزارش" />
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
        {/* Right: Dimensional workbench (F01 + F02 + aligned unit cancellation) */}
        <div
          style={{
            border: '1px solid var(--rule-strong)',
            background: 'var(--surface)',
            padding: '22px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '21px', fontWeight: 700, color: 'var(--sand)' }}>میز کار ابعادی (<Bdi>F01, F02</Bdi>)</span>
            <MathBlock tex={String.raw`D = \frac{E_{\mathrm{abs}}}{m_{\mathrm{target}}},\quad L \simeq -\frac{dE}{dx}`} />
          </div>

          <div style={{ textAlign: 'center', paddingBlock: '12px', borderBlock: '1px solid var(--rule-quiet)' }}>
            <div style={{ fontSize: '32px' }}>
              <MathBlock tex={String.raw`N_0 = G \cdot D \cdot Y_z(E)`} display />
            </div>
          </div>

          {/* 3-column aligned dimensional cancellation */}
          <svg viewBox="0 0 740 190" width="100%" height="185" role="img" aria-label="ساده‌سازی ابعادی واحدها: Gbp/cell ضربدر Gy ضربدر DSB/(Gy·Gbp) برابر DSB/cell">
            <g transform="translate(80, 35)">
              <text x="65" y="24" fill="var(--sage)" fontSize="22" fontWeight="700" textAnchor="middle">G = 6.1</text>
              <text x="65" y="64" fill="var(--ink)" fontSize="22" fontFamily="var(--font-mono)" textAnchor="middle">Gbp / cell</text>
              {showCancel ? <line x1="26" y1="50" x2="72" y2="66" stroke="var(--error)" strokeWidth="2.5" /> : null}
              <text x="65" y="106" fill="var(--ink-2)" fontSize="17" textAnchor="middle">ژنوم دیپلوئید مرجع</text>
            </g>

            <text x="220" y="96" fill="var(--ink-2)" fontSize="26" textAnchor="middle">×</text>

            <g transform="translate(245, 35)">
              <text x="70" y="24" fill="var(--ink)" fontSize="22" fontWeight="700" textAnchor="middle">D</text>
              <text x="70" y="64" fill="var(--ink)" fontSize="22" fontFamily="var(--font-mono)" textAnchor="middle">Gy</text>
              {showCancel ? <line x1="50" y1="50" x2="90" y2="68" stroke="var(--error)" strokeWidth="2.5" /> : null}
              <text x="70" y="106" fill="var(--ink-2)" fontSize="17" textAnchor="middle">دوز جذب‌شده</text>
            </g>

            <text x="395" y="96" fill="var(--ink-2)" fontSize="26" textAnchor="middle">×</text>

            <g transform="translate(415, 35)">
              <text x="95" y="24" fill="var(--sand)" fontSize="22" fontWeight="700" textAnchor="middle">Y_z(E)</text>
              <text x="95" y="64" fill="var(--ink)" fontSize="22" fontFamily="var(--font-mono)" textAnchor="middle">DSB / (Gy·Gbp)</text>
              {showCancel ? (
                <>
                  <line x1="78" y1="50" x2="112" y2="68" stroke="var(--error)" strokeWidth="2.5" />
                  <line x1="120" y1="50" x2="165" y2="68" stroke="var(--error)" strokeWidth="2.5" />
                </>
              ) : null}
              <text x="95" y="106" fill="var(--ink-2)" fontSize="17" textAnchor="middle">بازده شکست</text>
            </g>

            <text x="635" y="96" fill="var(--sand)" fontSize="26" fontWeight="700" textAnchor="middle">=</text>
            <text x="695" y="96" fill="var(--sand)" fontSize="23" fontWeight="700" fontFamily="var(--font-mono)" textAnchor="middle">
              DSB/cell
            </text>
          </svg>

          <div className="takeaway-line" style={{ fontSize: '20px' }}>
            <Bdi>N₀</Bdi> تعداد مورد انتظار شکست در هر سلول است؛ اعشاری بودن آن (<Bdi>96.17</Bdi>) طبیعی است.
          </div>
        </div>

        {/* Left: Log-energy interpolation plot for Fe (512 -> 600 -> 1000 MeV/u) */}
        <div
          style={{
            border: '1px solid var(--rule-strong)',
            background: 'var(--bg)',
            padding: '22px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            opacity: showLogPlot ? 1 : 0.3,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '21px', fontWeight: 700, color: 'var(--sand)' }}>
              درون‌یابی لگاریتمی انرژی برای آهن (<Bdi>Fe</Bdi>)
            </span>
            <MathBlock tex={String.raw`w = \frac{\ln(E/E_1)}{\ln(E_2/E_1)} \approx 0.23693`} />
          </div>

          <svg viewBox="0 0 740 315" width="100%" style={{ flex: 1, minHeight: 0 }} role="img" aria-label="نمودار درون‌یابی لگاریتمی برای آهن بین ۵۱۲ و ۱۰۰۰ MeV/u در انرژی ۶۰۰">
            <line x1="90" y1="270" x2="700" y2="270" stroke="var(--rule-strong)" strokeWidth="1.5" />
            <line x1="90" y1="35" x2="90" y2="270" stroke="var(--rule-strong)" strokeWidth="1.5" />

            {/* Log-spaced ticks */}
            {[512, 600, 1000].map((en) => {
              const x = mapX(en);
              return (
                <g key={en}>
                  <line x1={x} y1="270" x2={x} y2="278" stroke="var(--ink-2)" strokeWidth="1.5" />
                  <line x1={x} y1="40" x2={x} y2="270" stroke="var(--chart-grid)" strokeWidth="1" />
                  <text x={x} y="300" fill={en === 600 ? 'var(--sand)' : 'var(--ink-2)'} fontSize="18" fontWeight={en === 600 ? '700' : '400'} textAnchor="middle">
                    {en}
                  </text>
                </g>
              );
            })}
            <text x="695" y="302" fill="var(--ink-2)" fontSize="16" textAnchor="end">E (MeV/u، محور لگاریتمی)</text>
            <text x="22" y="155" fill="var(--ink-2)" fontSize="16" transform="rotate(-90 22 155)" textAnchor="middle">Y (DSB/Gy/Gbp)</text>

            {/* Linear interpolation line in log-E */}
            <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--sage)" strokeWidth="3" />
            <circle cx={x1} cy={y1} r="7" fill="var(--sage)" />
            <text x={x1} y={y1 - 16} fill="var(--sage)" fontSize="17" textAnchor="middle">E₁=512: {e1.y_dsb_per_gy_gbp.toFixed(3)}</text>

            <circle cx={x2} cy={y2} r="7" fill="var(--sage)" />
            <text x={x2 - 12} y={y2 - 16} fill="var(--sage)" fontSize="17" textAnchor="middle">E₂=1000: {e2.y_dsb_per_gy_gbp.toFixed(3)}</text>

            {/* Target Fe 600 MeV/u marker (respects log scale, NOT halfway!) */}
            <line x1={xT} y1={yT} x2={xT} y2="270" stroke="var(--sand)" strokeWidth="1.5" strokeDasharray="4 4" />
            <circle cx={xT} cy={yT} r="8" fill="var(--sand)" />
            <text x={xT + 14} y={yT - 10} fill="var(--sand)" fontSize="18" fontWeight="700" textAnchor="start">
              E=600 → Y≈{target.y_dsb_per_gy_gbp.toFixed(3)}
            </text>
          </svg>

          <div
            style={{
              border: '1px solid var(--sand)',
              background: 'var(--surface)',
              padding: '10px 16px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              opacity: showFeResult ? 1 : 0.3,
            }}
          >
            <span style={{ fontSize: '20px', fontWeight: 700, color: 'var(--sand)' }}>مرجع <Bdi>Fe 1 Gy</Bdi>:</span>
            <Bdi className="num-tabular" >
              <span style={{ fontSize: '21px' }}>6.1 × 1 × 15.766 ≈ <strong>96.17 DSB/cell</strong></span>
            </Bdi>
          </div>
        </div>
      </div>

      <div className="caveat-line">
        بازده فوتونی (<Bdi>5.738</Bdi>) تقریب <Bdi>X-ray</Bdi> از <Bdi>McMahon [5]</Bdi> و بازده یون‌ها از شبیه‌سازی <Bdi>PARTRAC</Bdi> مقاله <Bdi>Huang [7]</Bdi> هستند (نه شمارش مستقیم <Bdi>DSB</Bdi> در فیبروبلاست‌های <Bdi>Pitcher</Bdi>).
      </div>
    </div>
  );
}
