import { useEffect, useState } from 'react';
import { Bdi } from '../components/Bdi';
import { EpistemicTag } from '../components/EpistemicTag';
import { MathBlock } from '../components/MathBlock';
import { SvgLtr, SvgTextFa, SvgTextLtr } from '../components/SvgText';
import { RESEARCH_DATA } from '../data/generated/researchData';
import { getE05Cases, getE05OverallMetrics } from '../data/researchSelectors';
import type { SlideProps } from './types';

export function Slide32E05ResidualStage({ resetToken }: SlideProps) {
  const cases = getE05Cases();
  const overall = getE05OverallMetrics();
  const defaultIdx = cases.findIndex((c) => c.cell_type === 'HDF' && c.particle === 'Fe' && c.dose_gy === 0.5);
  const [selectedIdx, setSelectedIdx] = useState<number>(defaultIdx >= 0 ? defaultIdx : 0);

  useEffect(() => {
    setSelectedIdx(defaultIdx >= 0 ? defaultIdx : 0);
  }, [resetToken, defaultIdx]);

  const active = cases[selectedIdx] ?? cases[0];
  const isTop3Outlier = (c: (typeof cases)[number]) => c.residual_c_pp < -30;

  // Equal-axis square scatter 0..85%
  const mapScatter = (v: number) => 65 + (v / 85) * 365;
  const mapScatterY = (v: number) => 410 - (v / 85) * 365;

  // Residual horizontal bar coordinate (-45 .. +12 pp)
  const mapResX = (e: number) => 380 + (e / 48) * 185;
  const resZeroX = mapResX(0);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between', gap: '10px' }}>
      <div className="slide-header anim-enter" style={{ marginBottom: '2px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
          <EpistemicTag kind="model-prediction" detail="ارزیابی بر ۱۲ شرط یونی (داده‌های گاما در خطای آزمون وارد نشده‌اند)" />
          {/* Explicit color + shape legend for Models A, B, C */}
          <div style={{ display: 'flex', gap: '18px', fontSize: '18px', alignItems: 'center', flexWrap: 'wrap' }}>
            <span style={{ color: 'var(--ink-2)', fontWeight: 600 }}>● مدل <Bdi>A</Bdi></span>
            <span style={{ color: 'var(--sage)', fontWeight: 700 }}>■ مدل <Bdi>B</Bdi></span>
            <span style={{ color: 'var(--sand)', fontWeight: 700 }}>▲ مدل <Bdi>C</Bdi></span>
            <span style={{ color: 'var(--error)', fontWeight: 700 }}>
              ▲ کم‌برآورد بزرگ مدل <Bdi>C</Bdi> <Bdi>(e &lt; -30 pp)</Bdi>
            </span>
          </div>
        </div>
        <h1 className="slide-title">آزمایش ۵: پیش‌بینی در برابر مشاهده</h1>
      </div>

      <div
        style={{
          flex: 1,
          minHeight: 0,
          display: 'grid',
          gridTemplateColumns: '0.88fr 1.12fr',
          gap: '22px',
          alignItems: 'stretch',
        }}
        className="slide-grid-2col"
      >
        {/* Left: Square Equal-Axis Observed vs Predicted Scatter */}
        <div
          className="anim-stagger-1"
          style={{
            border: '1px solid var(--rule-strong)',
            background: 'var(--bg)',
            padding: '12px 14px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            minHeight: 0,
          }}
        >
          <svg viewBox="0 0 470 480" width="100%" style={{ flex: 1, minHeight: 0 }} role="img" aria-label="نمودار مربع پیش‌بینی در برابر مشاهده روی ۱۲ شرط یونی با خط y=x">
            <line x1="65" y1="410" x2="430" y2="410" stroke="var(--rule-strong)" strokeWidth="1.5" />
            <line x1="65" y1="45" x2="65" y2="410" stroke="var(--rule-strong)" strokeWidth="1.5" />
            {[0, 20, 40, 60, 80].map((v) => (
              <g key={v}>
                <line x1="60" y1={mapScatterY(v)} x2="430" y2={mapScatterY(v)} stroke="var(--chart-grid)" />
                <line x1={mapScatter(v)} y1="45" x2={mapScatter(v)} y2="415" stroke="var(--chart-grid)" />
                <SvgTextLtr x="52" y={mapScatterY(v) + 5} fill="var(--ink-2)" fontSize="15" textAnchor="end">{v}</SvgTextLtr>
                <SvgTextLtr x={mapScatter(v)} y="434" fill="var(--ink-2)" fontSize="15" textAnchor="middle">{v}</SvgTextLtr>
              </g>
            ))}
            <SvgTextFa x="248" y="466" fill="var(--ink-2)" fontSize="16" textAnchor="middle">
              مشاهده تقریبی <SvgLtr>Pitcher (%)</SvgLtr>
            </SvgTextFa>
            <SvgTextFa x="18" y="228" fill="var(--ink-2)" fontSize="16" transform="rotate(-90 18 228)" textAnchor="middle">
              پیش‌بینی مدل (<SvgLtr>%</SvgLtr>)
            </SvgTextFa>

            {/* y = x ideal diagonal */}
            <line x1={mapScatter(0)} y1={mapScatterY(0)} x2={mapScatter(85)} y2={mapScatterY(85)} stroke="var(--sand)" strokeWidth="1.6" strokeDasharray="6 4" />

            {/* Vertical signed residual links for selected condition */}
            <line x1={mapScatter(active.observed_percent)} y1={mapScatterY(active.observed_percent)} x2={mapScatter(active.observed_percent)} y2={mapScatterY(active.pred_a_percent)} stroke="var(--ink-2)" strokeWidth="1.5" strokeDasharray="3 3" />
            <line x1={mapScatter(active.observed_percent)} y1={mapScatterY(active.observed_percent)} x2={mapScatter(active.observed_percent)} y2={mapScatterY(active.pred_b_percent)} stroke="var(--sage)" strokeWidth="2" />
            <line x1={mapScatter(active.observed_percent)} y1={mapScatterY(active.observed_percent)} x2={mapScatter(active.observed_percent)} y2={mapScatterY(active.pred_c_percent)} stroke="var(--error)" strokeWidth="2.2" />

            {cases.map((c, idx) => {
              const x = mapScatter(c.observed_percent);
              const isSel = idx === selectedIdx;
              const isOut = isTop3Outlier(c);
              const op = isSel || isOut ? 1 : 0.72;
              const yA = mapScatterY(c.pred_a_percent);
              const yB = mapScatterY(c.pred_b_percent);
              const yC = mapScatterY(c.pred_c_percent);
              return (
                <g key={idx} style={{ cursor: 'pointer' }} opacity={op} onClick={() => setSelectedIdx(idx)}>
                  <circle cx={x} cy={yA} r={isSel ? 5.5 : 4} fill="var(--ink-2)" />
                  <rect x={x - (isSel ? 5 : 4)} y={yB - (isSel ? 5 : 4)} width={isSel ? 10 : 8} height={isSel ? 10 : 8} fill="var(--sage)" />
                  <polygon
                    points={`${x},${yC - (isSel ? 7 : 5.5)} ${x - (isSel ? 6 : 4.5)},${yC + (isSel ? 5 : 4)} ${x + (isSel ? 6 : 4.5)},${yC + (isSel ? 5 : 4)}`}
                    fill={isOut ? 'var(--error)' : 'var(--sand)'}
                  />
                </g>
              );
            })}
          </svg>

          {/* Linked readout card */}
          <div style={{ borderTop: '1px solid var(--rule-quiet)', paddingTop: '8px', fontSize: '17px', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
            <strong style={{ color: 'var(--sand)' }}>
              <Bdi>{active.cell_type} | {active.particle} {active.dose_gy} Gy</Bdi>
            </strong>
            <span className="num-tabular">
              مشاهده: <Bdi>{active.observed_percent.toFixed(1)}%</Bdi> |{' '}
              <Bdi>
                A: {active.pred_a_percent.toFixed(2)}% ({active.residual_a_pp.toFixed(2)}) | B: {active.pred_b_percent.toFixed(2)}% ({active.residual_b_pp.toFixed(2)}) | C: {active.pred_c_percent.toFixed(2)}% ({active.residual_c_pp.toFixed(2)})
              </Bdi>
            </span>
          </div>
        </div>

        {/* Right: Linked Horizontal Signed Residuals + Aggregate Metrics */}
        <div className="anim-stagger-2" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '8px', minHeight: 0 }}>
          <div style={{ border: '1px solid var(--rule-strong)', background: 'var(--bg)', padding: '10px 14px', flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px', gap: '8px', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '18px', fontWeight: 700, color: 'var(--sand)' }}>
                باقی‌مانده‌های علامت‌دار ۱۲ شرط (<Bdi>S<sub>pred</sub> − S<sub>obs</sub></Bdi>؛ <Bdi>pp</Bdi>)
              </span>
              <span style={{ fontSize: '14px', color: 'var(--ink-2)' }}>ترتیب میله‌ها از بالا: A (خاکستری)، B (سبز)، C (شنی/قرمز)</span>
            </div>
            <svg viewBox="0 0 490 296" width="100%" style={{ flex: 1, minHeight: 0, maxHeight: '355px' }} role="img" aria-label="نمودار باقی‌مانده علامت‌دار مدل‌های A، B و C برای هر ۱۲ شرط">
              <line x1={resZeroX} y1="6" x2={resZeroX} y2="278" stroke="var(--ink)" strokeWidth="1.5" />
              {[-40, -20, 0, 10].map((v) => (
                <g key={v}>
                  <line x1={mapResX(v)} y1="6" x2={mapResX(v)} y2="278" stroke={v === 0 ? 'var(--ink)' : 'var(--chart-grid)'} />
                  <SvgTextLtr x={mapResX(v)} y="292" fill="var(--ink-2)" fontSize="12" textAnchor="middle">{v}</SvgTextLtr>
                </g>
              ))}

              {cases.map((c, idx) => {
                const y = 12 + idx * 22;
                const isSel = idx === selectedIdx;
                const isOut = isTop3Outlier(c);
                const drawBar = (val: number, dy: number, color: string) => {
                  const xVal = mapResX(val);
                  const x = Math.min(xVal, resZeroX);
                  const w = Math.abs(xVal - resZeroX);
                  return <rect x={x} y={y + dy} width={Math.max(w, 1.5)} height="4.5" fill={color} />;
                };
                return (
                  <g key={idx} style={{ cursor: 'pointer' }} onClick={() => setSelectedIdx(idx)}>
                    <rect x="4" y={y - 2} width="480" height="20" fill={isSel ? 'var(--sand-soft)' : 'transparent'} />
                    <SvgTextLtr x="172" y={y + 12} fill={isOut ? 'var(--error)' : isSel ? 'var(--sand)' : 'var(--ink-2)'} fontSize="12" fontWeight={isSel || isOut ? '700' : '400'} textAnchor="end">
                      {c.cell_type} {c.particle} {c.dose_gy}Gy
                    </SvgTextLtr>
                    {drawBar(c.residual_a_pp, 1, 'var(--ink-2)')}
                    {drawBar(c.residual_b_pp, 6.5, 'var(--sage)')}
                    {drawBar(c.residual_c_pp, 12, isOut ? 'var(--error)' : 'var(--sand)')}
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Aggregate MAE / RMSE table */}
          <div
            style={{
              border: '1px solid var(--rule-strong)',
              background: 'var(--surface)',
              padding: '10px 14px',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px', fontSize: '17px' }}>
              <MathBlock size="md" tex={String.raw`e_i = 100(S_{\mathrm{pred},i} - S_{\mathrm{obs},i}),\quad \mathrm{MAE}=\frac{1}{n}\sum |e_i|,\quad \mathrm{RMSE}=\sqrt{\frac{1}{n}\sum e_i^2}`} />
            </div>
            <table className="data-table" style={{ fontSize: '17px' }}>
              <thead>
                <tr>
                  <th style={{ padding: '6px 10px', fontSize: '17px' }}>مدل</th>
                  <th style={{ padding: '6px 10px', fontSize: '17px' }}><Bdi>RMSE (pp)</Bdi></th>
                  <th style={{ padding: '6px 10px', fontSize: '17px' }}><Bdi>MAE (pp)</Bdi></th>
                  <th style={{ padding: '6px 10px', fontSize: '17px' }}>سوگیری</th>
                  <th style={{ padding: '6px 10px', fontSize: '17px' }}>نکته زیرگروه‌ها</th>
                </tr>
              </thead>
              <tbody>
                {overall.map((m) => (
                  <tr key={m.model_id} className={m.model_id === 'B' ? 'row-highlight' : undefined}>
                    <td style={{ padding: '6px 10px', fontSize: '18px' }}><strong>مدل <Bdi>{m.model_id}</Bdi></strong></td>
                    <td className="num-tabular" style={{ padding: '6px 10px', fontSize: '18px' }}><Bdi>{m.rmse_pp.toFixed(2)}</Bdi></td>
                    <td className="num-tabular" style={{ padding: '6px 10px', fontSize: '18px' }}><Bdi>{m.mae_pp.toFixed(2)}</Bdi></td>
                    <td className="num-tabular" style={{ padding: '6px 10px', fontSize: '18px' }}><Bdi>{m.mean_signed_bias_pp.toFixed(2)}</Bdi></td>
                    <td style={{ padding: '6px 10px', fontSize: '16px', color: 'var(--ink-2)' }}>
                      {m.model_id === 'B'
                        ? (
                          <>
                            کمترین خطای کل (پروتون: <Bdi>{RESEARCH_DATA.e05MetricsSummary.find((r) => r.group_value === 'H' && r.model_id === 'B')!.rmse_pp.toFixed(2)}</Bdi>)
                          </>
                        )
                        : m.model_id === 'C'
                          ? (
                            <>
                              در <Bdi>Fe</Bdi>: <Bdi>21.39</Bdi> (بهتر از <Bdi>B</Bdi>)؛ در <Bdi>H</Bdi>: <Bdi>26.83</Bdi> (بدتر از <Bdi>B</Bdi>)
                            </>
                          )
                          : 'وابسته به دوز تنها'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="takeaway-line anim-stagger-3" style={{ fontSize: '21px' }}>
        <Bdi>C</Bdi> از <Bdi>A</Bdi> کم‌خطاتر است (حدود <Bdi>16.5%</Bdi> کاهش <Bdi>RMSE</Bdi>)، اما <Bdi>B</Bdi> در کل داده‌ها عملکرد بهتری دارد (<Bdi>C</Bdi> حدود <Bdi>8.1%</Bdi> خطای بیشتری از <Bdi>B</Bdi> دارد).
      </div>
    </div>
  );
}
