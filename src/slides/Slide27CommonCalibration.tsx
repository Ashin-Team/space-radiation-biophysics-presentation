import { Bdi } from '../components/Bdi';
import { EpistemicTag } from '../components/EpistemicTag';
import { MathBlock } from '../components/MathBlock';
import { SvgLtr, SvgTextFa, SvgTextLtr } from '../components/SvgText';
import { RESEARCH_DATA } from '../data/generated/researchData';
import { getDoseSweep } from '../data/researchSelectors';
import type { SlideProps } from './types';

function CalibrationMiniPlot({
  cell,
  d50,
  b50,
  s0,
}: {
  cell: 'IMR-90' | 'HDF';
  d50: number;
  b50: number;
  s0: number;
}) {
  const sweep = getDoseSweep(cell, 'gamma');
  const fitRows = RESEARCH_DATA.e05GammaCalibrationRows.filter((r) => r.cell_type === cell);
  const mapX = (d: number) => 60 + (d / 4.2) * 380;
  const mapY = (s: number) => 178 - (s / 45) * 148;
  const curve = sweep.map((r, i) => `${i === 0 ? 'M' : 'L'} ${mapX(r.dose_gy).toFixed(1)} ${mapY(r.s_c_percent).toFixed(1)}`).join(' ');

  return (
    <div style={{ border: '1px solid var(--rule-strong)', background: 'var(--bg)', padding: '14px 18px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '6px', gap: '10px', flexWrap: 'wrap' }}>
        <strong style={{ fontSize: '21px', color: 'var(--sand)' }}><Bdi>{cell}</Bdi> — برازش گاما</strong>
        <span style={{ fontSize: '16px', color: 'var(--ink-2)' }}>
          <Bdi>s₀ = {(s0 * 100).toFixed(1)}% | D₅₀ = {d50.toFixed(3)} Gy | B₅₀ = {b50.toFixed(2)}</Bdi>
        </span>
      </div>
      <svg viewBox="0 0 470 255" width="100%" height="238" role="img" aria-label={`نمودار کالیبراسیون گاما برای ${cell}`}>
        <line x1="60" y1="178" x2="440" y2="178" stroke="var(--rule-strong)" />
        <line x1="60" y1="24" x2="60" y2="178" stroke="var(--rule-strong)" />
        {[0, 15, 30, 45].map((y) => (
          <g key={y}>
            <line x1="55" y1={mapY(y)} x2="440" y2={mapY(y)} stroke="var(--chart-grid)" />
            <SvgTextLtr x="50" y={mapY(y) + 5} fill="var(--ink-2)" fontSize="15" textAnchor="end">{y}%</SvgTextLtr>
          </g>
        ))}
        {[0, 0.5, 2, 4].map((d) => (
          <g key={d}>
            <line x1={mapX(d)} y1="178" x2={mapX(d)} y2="184" stroke="var(--ink-2)" />
            <SvgTextLtr x={mapX(d)} y="206" fill="var(--ink-2)" fontSize="16" textAnchor="middle">{d}</SvgTextLtr>
          </g>
        ))}
        <SvgTextFa x="250" y="242" fill="var(--ink-2)" fontSize="16" textAnchor="middle">
          دوز (<SvgLtr>Gy</SvgLtr>)
        </SvgTextFa>

        {/* Fitted gamma curve */}
        <path d={curve} fill="none" stroke="var(--ink)" strokeWidth="2.6" pathLength={100} className="anim-draw" />

        {/* Control point at 0 Gy */}
        <circle cx={mapX(0)} cy={mapY(s0 * 100)} r="5" fill="var(--sage)" />

        {/* 0.5 and 4 Gy calibration points + residual */}
        {fitRows.map((row) => (
          <g key={row.dose_gy}>
            <line
              x1={mapX(row.dose_gy)}
              y1={mapY(row.observed_percent)}
              x2={mapX(row.dose_gy)}
              y2={mapY(row.pred_gamma_abc_percent)}
              stroke="var(--error)"
              strokeWidth="2.5"
            />
            <circle cx={mapX(row.dose_gy)} cy={mapY(row.observed_percent)} r="5.5" fill="var(--sand)" />
            {cell === 'IMR-90' && row.dose_gy === 0.5 ? (
              <g>
                <rect
                  x={mapX(row.dose_gy) + 6}
                  y={mapY(row.observed_percent) - 42}
                  width="126"
                  height="26"
                  rx="4"
                  fill="var(--bg)"
                  fillOpacity="0.92"
                  stroke="var(--error)"
                  strokeWidth="1"
                />
                <SvgTextFa x={mapX(row.dose_gy) + 69} y={mapY(row.observed_percent) - 24} fill="var(--error)" fontSize="15" fontWeight="700" textAnchor="middle">
                  خطا: <SvgLtr>{row.residual_pp.toFixed(2)} pp</SvgLtr>
                </SvgTextFa>
              </g>
            ) : null}
          </g>
        ))}
      </svg>
    </div>
  );
}

export function Slide27CommonCalibration(_props: SlideProps) {
  const cal = RESEARCH_DATA.summary.calibrations;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between', gap: '12px' }}>
      <div className="slide-header anim-enter" style={{ marginBottom: '2px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
          <EpistemicTag kind="model-prediction" detail="کالیبراسیون مشترک مدل‌ها فقط با داده‌های گاما" />
          <div style={{ display: 'flex', gap: '16px', fontSize: '19px', fontWeight: 700 }}>
            <span style={{ color: 'var(--sage)' }}>کالیبراسیون: فقط گاما</span>
            <span style={{ color: 'var(--sand)' }}>ارزیابی: ۱۲ شرط یونی</span>
          </div>
        </div>
        <h1 className="slide-title">سه فرضیه، یک کالیبراسیون مشترک</h1>
      </div>

      {/* Upper band: Two paired gamma calibration plots */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '22px' }} className="slide-grid-2col anim-stagger-1">
        <CalibrationMiniPlot
          cell="IMR-90"
          d50={cal['IMR-90'].d50_gy}
          b50={cal['IMR-90'].b50_dsb_h_per_cell}
          s0={cal['IMR-90'].s0_fraction}
        />
        <CalibrationMiniPlot
          cell="HDF"
          d50={cal['HDF'].d50_gy}
          b50={cal['HDF'].b50_dsb_h_per_cell}
          s0={cal['HDF'].s0_fraction}
        />
      </div>

      {/* Lower band: Common input socket converting A, B, C into one S(x) function */}
      <div
        className="slide-grid-2col anim-stagger-2"
        style={{
          flex: 1,
          minHeight: 0,
          border: '1px solid var(--rule-strong)',
          background: 'var(--surface)',
          padding: '18px 24px',
          display: 'grid',
          gridTemplateColumns: '1.1fr 0.9fr',
          gap: '24px',
          alignItems: 'center',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div style={{ fontSize: '20px', fontWeight: 700, color: 'var(--sand)' }}>
            تبدیل دوز معادل <Bdi>x (Gy)</Bdi> در روز چهاردهم (<Bdi>T = 336 h</Bdi>):
          </div>
          {[
            { name: 'مدل A (فقط دوز)', tex: String.raw`x_A = D` },
            { name: 'مدل B (شکست اولیه)', tex: String.raw`x_B = D \cdot \frac{Y_z}{Y_\gamma}` },
            { name: 'مدل C (بار تجمعی آسیب)', tex: String.raw`x_C = D \cdot \frac{Y_z H_z(T)}{Y_\gamma H_\gamma(T)}` },
          ].map((m) => (
            <div
              key={m.name}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                border: '1px solid var(--rule-quiet)',
                background: 'var(--bg)',
                padding: '10px 14px',
              }}
            >
              <span style={{ fontSize: '19px', fontWeight: 600 }}>{m.name}</span>
              <MathBlock size="md" tex={m.tex} />
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', borderInlineStart: '2px solid var(--sand)', paddingInlineStart: '20px' }}>
          <div style={{ fontSize: '20px', fontWeight: 700, color: 'var(--ink)' }}>
            تابع پاسخ مشترک هر سه مدل:
          </div>
          <MathBlock size="lg" tex={String.raw`S = s_0 + (1 - s_0)\frac{x}{D_{50} + x}`} display />
          <MathBlock size="lg" tex={String.raw`B_{50} = D_{50}\,G\,Y_\gamma\,H_\gamma(336\mathrm{h})`} display />
          <div style={{ fontSize: '18px', color: 'var(--ink-2)', lineHeight: 1.6 }}>
            نرمال‌سازی گاما باعث می‌شود هر سه مدل برای گاما خروجی یکسان بدهند؛ تفاوت فقط روی ۱۲ شرط یونی ظاهر می‌شود (ارزیابی نگهداری‌شده است، نه اعتبارسنجی مستقل کور؛ مقادیر{' '}
            <Bdi>D₅₀</Bdi> برون‌یابی از دو دوز غیرصفرند).
          </div>
        </div>
      </div>

      <div className="caveat-line anim-stagger-3" style={{ fontSize: '18px' }}>
        برازش کمترین مربعات بدون وزن بر دو نقطه تقریبی انجام شده و برای محاسبه فاصله اطمینان آماری کافی نیست.
      </div>
    </div>
  );
}
