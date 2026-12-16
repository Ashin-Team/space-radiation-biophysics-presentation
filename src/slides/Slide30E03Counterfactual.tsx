import { useEffect, useState } from 'react';
import { Bdi } from '../components/Bdi';
import { EpistemicTag } from '../components/EpistemicTag';
import { RESEARCH_DATA } from '../data/generated/researchData';
import { getOizumiDiagnostics, getSameN0SweepF, getTimeCourse } from '../data/researchSelectors';
import type { SlideProps } from './types';

export function Slide30E03Counterfactual({ cue, resetToken, onSetCue }: SlideProps) {
  const synthRows = getSameN0SweepF();
  const [selectedF, setSelectedF] = useState<number>(0.5);

  useEffect(() => {
    setSelectedF(0.5);
  }, [resetToken]);

  const activeSynth = synthRows.find((r) => Math.abs(r.f_t0 - selectedF) < 1e-6) ?? synthRows[2];
  const fe48 = getTimeCourse('IMR-90', 'Fe').filter((r) => r.time_h <= 48);
  const fe336 = getTimeCourse('IMR-90', 'Fe');

  const hDiag = getOizumiDiagnostics('H');
  const heDiag = getOizumiDiagnostics('He');
  const cDiag = getOizumiDiagnostics('C');
  const oizSummary = RESEARCH_DATA.summary.e03_time_and_repair.oizumi_summary;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between', gap: '10px' }}>
      <div className="slide-header" style={{ marginBottom: '2px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
          <EpistemicTag
            kind={cue === 1 ? 'synthetic-scenario' : 'model-prediction'}
            detail={
              cue === 0
                ? 'E03 بخش اول (شکل ۹) — سینتیک Fe 1 Gy IMR-90'
                : cue === 1
                  ? 'سناریوی مصنوعی با N₀ ثابت (شکل ۱۰ گزارش)'
                  : 'تشخیص برازش اویزومی (شکل ۱۱ گزارش)'
            }
          />
          <div style={{ display: 'flex', gap: '8px' }}>
            {[
              { idx: 0, label: '۱. تاریخچه Fe 1 Gy' },
              { idx: 1, label: '۲. سناریوی N₀=100 ثابت' },
              { idx: 2, label: '۳. تشخیص اویزومی (H, He, C)' },
            ].map((tab) => (
              <button
                key={tab.idx}
                type="button"
                className="chrome-btn"
                aria-pressed={cue === tab.idx}
                onClick={() => onSetCue(tab.idx)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
        <h1 className="slide-title">آزمایش ۳: اگر تعداد شکست اولیه یکسان باشد چه می‌شود؟</h1>
      </div>

      {/* State 0: Fe 1 Gy IMR-90 reference time course (0-48h N vs 0-336h B & S) */}
      {cue === 0 ? (
        <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '14px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '18px', flex: 1 }} className="slide-grid-3col">
            {/* Panel 1: 0-48h N */}
            <div style={{ border: '1px solid var(--rule-strong)', background: 'var(--bg)', padding: '14px' }}>
              <div style={{ fontSize: '18px', fontWeight: 700, color: 'var(--sand)', marginBottom: '6px' }}>
                ترمیم اولیه <Bdi>N(t)</Bdi> (<Bdi>0–48 h</Bdi>)
              </div>
              <svg viewBox="0 0 420 230" width="100%" height="205">
                <line x1="50" y1="195" x2="395" y2="195" stroke="var(--rule-strong)" />
                <line x1="50" y1="20" x2="50" y2="195" stroke="var(--rule-strong)" />
                <path
                  d={fe48.map((r, i) => `${i === 0 ? 'M' : 'L'} ${(50 + (r.time_h / 48) * 340).toFixed(1)} ${(195 - (r.n_remaining_dsb_per_cell / 100) * 165).toFixed(1)}`).join(' ')}
                  fill="none" stroke="var(--ink)" strokeWidth="2.8"
                />
                <path
                  d={fe48.map((r, i) => `${i === 0 ? 'M' : 'L'} ${(50 + (r.time_h / 48) * 340).toFixed(1)} ${(195 - (r.n_slow_dsb_per_cell / 100) * 165).toFixed(1)}`).join(' ')}
                  fill="none" stroke="var(--sand)" strokeWidth="2.2" strokeDasharray="3 4"
                />
                <text x="220" y="220" fill="var(--ink-2)" fontSize="14" textAnchor="middle">زمان (0 تا 48 h)</text>
              </svg>
            </div>

            {/* Panel 2: 0-336h B(t) */}
            <div style={{ border: '1px solid var(--rule-strong)', background: 'var(--bg)', padding: '14px' }}>
              <div style={{ fontSize: '18px', fontWeight: 700, color: 'var(--sage)', marginBottom: '6px' }}>
                بار تجمعی <Bdi>B(t)</Bdi> (<Bdi>0–336 h</Bdi>)
              </div>
              <svg viewBox="0 0 420 230" width="100%" height="205">
                <line x1="50" y1="195" x2="395" y2="195" stroke="var(--rule-strong)" />
                <line x1="50" y1="20" x2="50" y2="195" stroke="var(--rule-strong)" />
                <path
                  d={fe336.map((r, i) => `${i === 0 ? 'M' : 'L'} ${(50 + (r.time_h / 336) * 340).toFixed(1)} ${(195 - (r.burden_dsb_h_per_cell / 1100) * 165).toFixed(1)}`).join(' ')}
                  fill="none" stroke="var(--sage)" strokeWidth="2.8"
                />
                <text x="220" y="220" fill="var(--ink-2)" fontSize="14" textAnchor="middle">زمان (0 تا 336 h)</text>
              </svg>
            </div>

            {/* Panel 3: 0-336h S(t) */}
            <div style={{ border: '1px solid var(--rule-strong)', background: 'var(--bg)', padding: '14px' }}>
              <div style={{ fontSize: '18px', fontWeight: 700, color: 'var(--error)', marginBottom: '6px' }}>
                پاسخ فرضی <Bdi>S_C(t)</Bdi> (<Bdi>0–336 h</Bdi>)
              </div>
              <svg viewBox="0 0 420 230" width="100%" height="205">
                <line x1="50" y1="195" x2="395" y2="195" stroke="var(--rule-strong)" />
                <line x1="50" y1="20" x2="50" y2="195" stroke="var(--rule-strong)" />
                <path
                  d={fe336.map((r, i) => `${i === 0 ? 'M' : 'L'} ${(50 + (r.time_h / 336) * 340).toFixed(1)} ${(195 - (r.s_c_percent / 35) * 165).toFixed(1)}`).join(' ')}
                  fill="none" stroke="var(--error)" strokeWidth="2.8"
                />
                <text x="220" y="220" fill="var(--ink-2)" fontSize="14" textAnchor="middle">زمان (منحنی اولیه سنجش تجربی نیست)</text>
              </svg>
            </div>
          </div>

          <div className="takeaway-line" style={{ fontSize: '21px' }}>
            در <Bdi>Fe 1 Gy</Bdi>، مؤلفه آهسته <Bdi>69.7%</Bdi> شکست اولیه را دارد، اما <Bdi>94.26%</Bdi> بار تجمعی مجانبی را می‌سازد (پیامد تحلیلی نرخ‌ها و ترکیب <Bdi>f</Bdi>).
          </div>
        </div>
      ) : null}

      {/* State 1: Controlled counterfactual N0=100 fixed */}
      {cue === 1 ? (
        <div style={{ flex: 1, minHeight: 0, display: 'grid', gridTemplateColumns: '1.15fr 0.85fr', gap: '24px', alignItems: 'stretch' }} className="slide-grid-2col">
          <div style={{ border: '1px solid var(--error)', background: 'var(--bg)', padding: '18px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '20px', fontWeight: 700, color: 'var(--error)' }}>
                سناریوی مصنوعی با <Bdi>N₀ = 100 DSB/cell</Bdi> ثابت (<Bdi>IMR-90, 336 h</Bdi>)
              </span>
              <span style={{ fontSize: '17px', color: 'var(--ink-2)' }}>نرخ‌های یونی ثابت</span>
            </div>

            <svg viewBox="0 0 740 310" width="100%" height="260" role="img" aria-label="مقایسه مدل B ثابت روی ۲۶٫۸۰ درصد و مدل C متغیر با f">
              <line x1="80" y1="265" x2="690" y2="265" stroke="var(--rule-strong)" />
              <line x1="80" y1="30" x2="80" y2="265" stroke="var(--rule-strong)" />
              {[0, 15, 30, 45].map((y) => {
                const py = 265 - (y / 45) * 225;
                return (
                  <g key={y}>
                    <line x1="74" y1={py} x2="690" y2={py} stroke="var(--chart-grid)" />
                    <text x="66" y={py + 5} fill="var(--ink-2)" fontSize="15" textAnchor="end">{y}%</text>
                  </g>
                );
              })}
              {synthRows.map((r) => {
                const px = 80 + r.f_t0 * 590;
                return (
                  <text key={r.f_t0} x={px} y="290" fill="var(--ink-2)" fontSize="15" textAnchor="middle">
                    {r.f_t0.toFixed(2)}
                  </text>
                );
              })}
              <text x="690" y="305" fill="var(--ink-2)" fontSize="14" textAnchor="end">سهم ترمیم سریع f</text>

              {/* Model B constant 26.80% */}
              <line
                x1="80"
                y1={265 - (26.7998 / 45) * 225}
                x2="670"
                y2={265 - (26.7998 / 45) * 225}
                stroke="var(--sage)"
                strokeWidth="2.8"
                strokeDasharray="8 5"
              />
              <text x="670" y={265 - (26.7998 / 45) * 225 - 10} fill="var(--sage)" fontSize="16" fontWeight="700" textAnchor="end">
                مدل B ثابت: 26.80%
              </text>

              {/* Model C curve from CSV */}
              <path
                d={synthRows.map((r, i) => `${i === 0 ? 'M' : 'L'} ${(80 + r.f_t0 * 590).toFixed(1)} ${(265 - (r.s_c_percent / 45) * 225).toFixed(1)}`).join(' ')}
                fill="none"
                stroke="var(--sand)"
                strokeWidth="3.2"
              />
              {synthRows.map((r) => {
                const px = 80 + r.f_t0 * 590;
                const py = 265 - (r.s_c_percent / 45) * 225;
                const isSel = Math.abs(r.f_t0 - activeSynth.f_t0) < 1e-6;
                return (
                  <circle
                    key={r.f_t0}
                    cx={px}
                    cy={py}
                    r={isSel ? 8 : 5}
                    fill={isSel ? 'var(--sand)' : 'var(--bg)'}
                    stroke="var(--sand)"
                    strokeWidth="2"
                  />
                );
              })}
            </svg>

            <div style={{ display: 'flex', gap: '8px', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '18px' }}>انتخاب ردیف ثبت‌شده <Bdi>f</Bdi>:</span>
              <div style={{ display: 'flex', gap: '6px' }}>
                {synthRows.map((r) => (
                  <button key={r.f_t0} type="button" className="chrome-btn" aria-pressed={Math.abs(r.f_t0 - activeSynth.f_t0) < 1e-6} onClick={() => setSelectedF(r.f_t0)}>
                    <Bdi>{r.f_t0.toFixed(2)}</Bdi>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div style={{ border: '1px solid var(--rule-strong)', background: 'var(--surface)', padding: '20px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontSize: '21px', fontWeight: 700, color: 'var(--sand)', marginBottom: '12px' }}>
                جداسازی تاریخچه از شمارش اولیه (<Bdi>N₀ = 100</Bdi> قفل‌شده)
              </div>
              <div style={{ fontSize: '20px', lineHeight: 1.7 }}>
                • مدل <Bdi>B</Bdi> (مبتنی بر شمارش اولیه): ثابت روی <Bdi>26.80%</Bdi> (توجه: نام «مدل B» را با بار آسیب <Bdi>B(t)</Bdi> اشتباه نگیرید).
                <br />• مدل <Bdi>C</Bdi>: از <Bdi>38.44%</Bdi> در <Bdi>f = 0</Bdi> تا <Bdi>13.58%</Bdi> در <Bdi>f = 1</Bdi> تغییر می‌کند.
              </div>
            </div>

            <div style={{ border: '1px solid var(--sand)', background: 'var(--bg)', padding: '14px 16px', fontSize: '20px' }}>
              در ردیف انتخابی <Bdi>f = {activeSynth.f_t0.toFixed(2)}</Bdi>:
              <br />
              <Bdi>B(336h) = {activeSynth.burden_dsb_h_per_cell.toFixed(1)} DSB·h/cell | S_C = {activeSynth.s_c_percent.toFixed(2)}% | S_B = {activeSynth.s_b_endpoint_constant_percent.toFixed(2)}%</Bdi>
            </div>

            <div className="caveat-line" style={{ fontSize: '18px' }}>
              این آزمایش تمایز ساختاری دو مدل را نشان می‌دهد، نه برتری تجربی مدل <Bdi>C</Bdi>.
            </div>
          </div>
        </div>
      ) : null}

      {/* State 2: Oizumi H, He, C diagnostic fits */}
      {cue >= 2 ? (
        <div style={{ flex: 1, minHeight: 0, display: 'grid', gridTemplateColumns: '1.22fr 0.78fr', gap: '24px', alignItems: 'stretch' }} className="slide-grid-2col">
          <div style={{ border: '1px solid var(--rule-strong)', background: 'var(--bg)', padding: '18px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div style={{ fontSize: '20px', fontWeight: 700, color: 'var(--sand)' }}>
              برازش مقید <Bdi>Oizumi</Bdi> برای <Bdi>H</Bdi>، <Bdi>He</Bdi> و <Bdi>C</Bdi> (فقط تشخیص ترمیم؛ نرخ‌های ثابت یونی)
            </div>
            <svg viewBox="0 0 740 310" width="100%" height="265" role="img" aria-label="برازش تشخیصی اویزومی برای پروتون، هلیوم و کربن">
              <line x1="80" y1="265" x2="690" y2="265" stroke="var(--rule-strong)" />
              <line x1="80" y1="30" x2="80" y2="265" stroke="var(--rule-strong)" />
              {[0, 0.5, 1.0].map((v) => {
                const py = 265 - (v / 1.08) * 225;
                return (
                  <g key={v}>
                    <line x1="74" y1={py} x2="690" y2={py} stroke="var(--chart-grid)" />
                    <text x="66" y={py + 5} fill="var(--ink-2)" fontSize="15" textAnchor="end">{v.toFixed(1)}</text>
                  </g>
                );
              })}
              {[1, 2, 4, 8, 12].map((t) => {
                const px = 80 + ((t - 1) / 11) * 590;
                return <text key={t} x={px} y="290" fill="var(--ink-2)" fontSize="15" textAnchor="middle">{t} h</text>;
              })}

              {[
                { rows: hDiag, color: '#7AA6B8', name: 'H' },
                { rows: heDiag, color: '#9DAE9A', name: 'He' },
                { rows: cDiag, color: '#D79D8B', name: 'C' },
              ].map((series) => (
                <g key={series.name}>
                  <path
                    d={series.rows.map((r, i) => `${i === 0 ? 'M' : 'L'} ${(80 + ((r.time_h - 1) / 11) * 590).toFixed(1)} ${(265 - (r.normalized_foci_fit / 1.08) * 225).toFixed(1)}`).join(' ')}
                    fill="none"
                    stroke={series.color}
                    strokeWidth="2.8"
                  />
                  {series.rows.map((r) => (
                    <circle
                      key={`${series.name}-${r.time_h}`}
                      cx={80 + ((r.time_h - 1) / 11) * 590}
                      cy={265 - (r.normalized_foci_obs / 1.08) * 225}
                      r="5.5"
                      fill="var(--bg)"
                      stroke={series.color}
                      strokeWidth="2.2"
                    />
                  ))}
                </g>
              ))}
            </svg>
          </div>

          <div style={{ border: '1px solid var(--rule-strong)', background: 'var(--surface)', padding: '20px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div style={{ fontSize: '21px', fontWeight: 700, color: 'var(--sand)' }}>خلاصه خطای نرمال‌شده (بی‌بعد، پس از ۱ ساعت)</div>
            <table className="data-table">
              <thead>
                <tr>
                  <th>یون</th>
                  <th><Bdi>f₀</Bdi></th>
                  <th><Bdi>RMSE</Bdi></th>
                  <th>وضعیت</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><Bdi>H</Bdi></td>
                  <td className="num-tabular"><Bdi>{oizSummary.H.f_t0.toFixed(4)}</Bdi></td>
                  <td className="num-tabular"><Bdi>{oizSummary.H.rmse_post_1h.toFixed(4)}</Bdi></td>
                  <td>منتقل به <Bdi>V4</Bdi></td>
                </tr>
                <tr>
                  <td><Bdi>He</Bdi></td>
                  <td className="num-tabular"><Bdi>{oizSummary.He.f_t0.toFixed(4)}</Bdi></td>
                  <td className="num-tabular"><Bdi>{oizSummary.He.rmse_post_1h.toFixed(4)}</Bdi></td>
                  <td>فقط تشخیص</td>
                </tr>
                <tr className="row-error">
                  <td><Bdi>C</Bdi></td>
                  <td className="num-tabular"><Bdi>0.0000</Bdi></td>
                  <td className="num-tabular"><Bdi>{oizSummary.C.rmse_post_1h.toFixed(4)}</Bdi></td>
                  <td>قید مرز (<Bdi>f=0</Bdi>)</td>
                </tr>
              </tbody>
            </table>
            <div className="caveat-line" style={{ fontSize: '18px' }}>
              چسبیدن کربن به مرز <Bdi>f = 0</Bdi> محدودیت برازش مقید با نرخ‌های ثابت است، نه اثبات نبود ترمیم سریع. <Bdi>He</Bdi> و <Bdi>C</Bdi> وارد مدل پیری نمی‌شوند.
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
