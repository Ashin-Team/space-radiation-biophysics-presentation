import { useEffect, useState } from 'react';
import { Bdi } from '../components/Bdi';
import { EpistemicTag } from '../components/EpistemicTag';
import { MathBlock } from '../components/MathBlock';
import { SvgLtr, SvgTextFa, SvgTextLtr } from '../components/SvgText';
import { RESEARCH_DATA } from '../data/generated/researchData';
import { getTimeCourse } from '../data/researchSelectors';
import type { SlideProps } from './types';

export function Slide25IntegralTheater({ resetToken }: SlideProps) {
  const allRows = getTimeCourse('IMR-90', 'Fe');
  const [windowMode, setWindowMode] = useState<'48h' | '336h'>('48h');
  const [rowIdx, setRowIdx] = useState<number>(() => {
    const idx12 = allRows.findIndex((r) => r.time_h === 12);
    return idx12 >= 0 ? idx12 : 0;
  });

  useEffect(() => {
    setWindowMode('48h');
    const idx12 = allRows.findIndex((r) => r.time_h === 12);
    setRowIdx(idx12 >= 0 ? idx12 : 0);
  }, [resetToken, allRows]);

  const activeRow = allRows[rowIdx] ?? allRows[0];
  const maxTime = windowMode === '48h' ? 48 : 336;
  const visibleRows = allRows.filter((r) => r.time_h <= maxTime);

  const mapX = (t: number) => 85 + (t / maxTime) * 760;
  const mapY = (n: number) => 275 - (n / 100) * 230;

  const curvePath = visibleRows
    .map((r, i) => `${i === 0 ? 'M' : 'L'} ${mapX(r.time_h).toFixed(1)} ${mapY(r.n_remaining_dsb_per_cell).toFixed(1)}`)
    .join(' ');

  const clampedTime = Math.min(activeRow.time_h, maxTime);
  const shadedRows = visibleRows.filter((r) => r.time_h <= clampedTime);
  const areaPath =
    shadedRows.length > 0
      ? `${shadedRows.map((r, i) => `${i === 0 ? 'M' : 'L'} ${mapX(r.time_h).toFixed(1)} ${mapY(r.n_remaining_dsb_per_cell).toFixed(1)}`).join(' ')} L ${mapX(shadedRows[shadedRows.length - 1].time_h).toFixed(1)} 275 L ${mapX(0).toFixed(1)} 275 Z`
      : '';

  const hInf = RESEARCH_DATA.e05ResidenceSaturation.find((r) => r.particle === 'Fe')?.h_infinity_h ?? 10.5631428565;

  const jumpToTime = (targetT: number) => {
    const idx = allRows.findIndex((r) => r.time_h === targetT);
    if (idx >= 0) {
      setRowIdx(idx);
      setWindowMode(targetT > 48 ? '336h' : '48h');
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between', gap: '10px' }}>
      <div className="slide-header anim-enter" style={{ marginBottom: '2px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
          <EpistemicTag kind="model-prediction" detail="انتگرال زمانی بار آسیب (Fe 1 Gy، رده IMR-90)" />
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
            <button type="button" className="chrome-btn" aria-pressed={windowMode === '48h'} onClick={() => setWindowMode('48h')}>
              پنجره جزئیات <Bdi>0–48 h</Bdi>
            </button>
            <button type="button" className="chrome-btn" aria-pressed={windowMode === '336h'} onClick={() => setWindowMode('336h')}>
              نمای کل <Bdi>0–336 h</Bdi>
            </button>
            {[0, 12, 48, 336].map((t) => (
              <button key={t} type="button" className="chrome-btn" aria-pressed={activeRow.time_h === t} onClick={() => jumpToTime(t)}>
                <Bdi>{t}h</Bdi>
              </button>
            ))}
          </div>
        </div>
        <h1 className="slide-title">بار تجمعی آسیب: مساحت زیر منحنی</h1>
      </div>

      <div
        style={{
          flex: 1,
          minHeight: 0,
          display: 'grid',
          gridTemplateColumns: '1.22fr 0.78fr',
          gap: '26px',
          alignItems: 'stretch',
        }}
        className="slide-grid-2col"
      >
        {/* Main Integral Plot from CSV rows */}
        <div
          className="anim-stagger-1"
          style={{
            border: '1px solid var(--rule-strong)',
            background: 'var(--bg)',
            padding: '18px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '12px',
          }}
        >
          <svg viewBox="0 0 880 325" width="100%" style={{ flex: 1, minHeight: 0 }} role="img" aria-label="منحنی N(t) و سطح زیر منحنی B(t) تا زمان انتخاب‌شده">
            <line x1="85" y1="275" x2="845" y2="275" stroke="var(--rule-strong)" strokeWidth="1.5" />
            <line x1="85" y1="35" x2="85" y2="275" stroke="var(--rule-strong)" strokeWidth="1.5" />

            {[0, 25, 50, 75, 100].map((v) => (
              <g key={v}>
                <line x1="79" y1={mapY(v)} x2="845" y2={mapY(v)} stroke="var(--chart-grid)" />
                <SvgTextLtr x="72" y={mapY(v) + 5} fill="var(--ink-2)" fontSize="15" textAnchor="end">{v}</SvgTextLtr>
              </g>
            ))}

            {(windowMode === '48h' ? [0, 12, 24, 36, 48] : [0, 84, 168, 252, 336]).map((t) => (
              <g key={t}>
                <line x1={mapX(t)} y1="275" x2={mapX(t)} y2="282" stroke="var(--ink-2)" />
                <SvgTextLtr x={mapX(t)} y="305" fill="var(--ink-2)" fontSize="16" textAnchor="middle">{t} h</SvgTextLtr>
              </g>
            ))}

            <SvgTextLtr x="20" y="155" fill="var(--ink-2)" fontSize="15" transform="rotate(-90 20 155)" textAnchor="middle">
              N(t) (DSB/cell)
            </SvgTextLtr>

            {areaPath ? <path d={areaPath} fill="var(--sand-soft)" /> : null}
            <path d={curvePath} fill="none" stroke="var(--ink)" strokeWidth="3.2" pathLength={100} className="anim-draw" />

            {activeRow.time_h <= maxTime ? (
              <>
                <line x1={mapX(activeRow.time_h)} y1="40" x2={mapX(activeRow.time_h)} y2="275" stroke="var(--sand)" strokeWidth="2" strokeDasharray="5 4" />
                <circle cx={mapX(activeRow.time_h)} cy={mapY(activeRow.n_remaining_dsb_per_cell)} r="7" fill="var(--sand)" />
              </>
            ) : (
              <SvgTextFa x="835" y="64" fill="var(--sand)" fontSize="16" textAnchor="start">
                زمان انتخابی (<SvgLtr>{activeRow.time_h} h</SvgLtr>) بیرون از پنجره جزئیات ۴۸ ساعته است
              </SvgTextFa>
            )}

            <SvgTextFa x="490" y="88" fill="var(--sand)" fontSize="20" fontWeight="700" textAnchor="middle">
              مساحت زیر منحنی = تعداد شکست × زمان حضور
            </SvgTextFa>
          </svg>

          {/* Snapped slider across actual CSV rows */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', borderTop: '1px solid var(--rule-quiet)', paddingTop: '10px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
              <label htmlFor="e03-time-scrub" style={{ fontSize: '18px', color: 'var(--ink-2)', whiteSpace: 'nowrap' }}>
                ردیف ثبت‌شده زمان:
              </label>
              <input
                id="e03-time-scrub"
                type="range"
                min={0}
                max={allRows.length - 1}
                step={1}
                value={rowIdx}
                onChange={(e) => {
                  const idx = Number(e.target.value);
                  setRowIdx(idx);
                  if (allRows[idx].time_h > 48) setWindowMode('336h');
                }}
                style={{ flex: 1, accentColor: 'var(--sand)' }}
              />
              <span className="num-tabular" style={{ fontSize: '20px', fontWeight: 700, color: 'var(--sand)', minWidth: '88px', textAlign: 'left' }}>
                <Bdi>{activeRow.time_h} h</Bdi>
              </span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '10px', fontSize: '18px' }} className="slide-grid-3col">
              <div style={{ background: 'var(--surface)', padding: '8px 12px', border: '1px solid var(--rule-quiet)' }}>
                <span style={{ color: 'var(--ink-2)' }}>آسیب لحظه‌ای <Bdi>N</Bdi>: </span>
                <strong className="num-tabular">
                  <Bdi>
                    {activeRow.n_remaining_dsb_per_cell < 1e-4 && activeRow.n_remaining_dsb_per_cell > 0
                      ? activeRow.n_remaining_dsb_per_cell.toExponential(2)
                      : activeRow.n_remaining_dsb_per_cell.toFixed(2)}
                  </Bdi>
                </strong>
              </div>
              <div style={{ background: 'var(--surface)', padding: '8px 12px', border: '1px solid var(--rule-quiet)' }}>
                <span style={{ color: 'var(--ink-2)' }}>زمان ماندگاری <Bdi>H<sub>z</sub></Bdi>: </span>
                <strong className="num-tabular"><Bdi>{activeRow.h_residence_time_h.toFixed(3)} h</Bdi></strong>
              </div>
              <div style={{ background: 'var(--surface)', padding: '8px 12px', border: '1px solid var(--sand)' }}>
                <span style={{ color: 'var(--sand)' }}>بار تجمعی <Bdi>B</Bdi>: </span>
                <strong className="num-tabular"><Bdi>{activeRow.burden_dsb_h_per_cell.toFixed(2)} DSB·h/cell</Bdi></strong>
              </div>
            </div>
          </div>
        </div>

        {/* Right column: Closed integral math + BiDi-clean equal-area rectangle comparison */}
        <div className="anim-stagger-2" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '12px' }}>
          <div style={{ border: '1px solid var(--rule-strong)', borderRadius: 'var(--radius-card)', background: 'var(--surface)', boxShadow: 'var(--card-highlight)', padding: '18px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ fontSize: '20px', fontWeight: 700, color: 'var(--sand)' }}>رابطه بسته انتگرال بار آسیب</div>
            <MathBlock size="lg" tex={String.raw`B(t) = \int_0^t N(u)\,du = N_0 H_z(t)`} display />
            <MathBlock size="md" tex={String.raw`H_z(t) = \frac{f(1-e^{-k_f t})}{k_f} + \frac{(1-f)(1-e^{-k_s t})}{k_s}`} display />
            <div style={{ borderTop: '1px solid var(--rule-quiet)', paddingTop: '10px', fontSize: '18px', color: 'var(--ink-2)', lineHeight: 1.65 }}>
              حد مجانبی برابر{' '}
              <MathBlock size="inline" tex={String.raw`H_\infty = f/k_f + (1-f)/k_s \approx ${hInf.toFixed(2)}\,\mathrm{h}`} />{' '}
              است؛ به همین دلیل حتی وقتی <Bdi>N(336 h) ≈ 4.09×10⁻⁹</Bdi> ناچیز می‌شود، بار تجمعی تاریخچه (<Bdi>1015.88</Bdi>) حفظ می‌ماند.
            </div>
          </div>

          {/* Equal-area rectangle comparison with isolated BiDi equations */}
          <div
            style={{
              border: '1px solid var(--rule-quiet)',
              borderRadius: 'var(--radius-card)',
              background: 'var(--bg)',
              padding: '14px 18px',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
            }}
          >
            <div style={{ fontSize: '19px', fontWeight: 700, color: 'var(--sage)' }}>
              مقایسه مفهومی: انتگرال یکسان (<Bdi>10 DSB·h/cell</Bdi>)
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', alignItems: 'end' }}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
                <svg viewBox="0 0 240 76" width="100%" height="74" aria-hidden="true">
                  <line x1="12" y1="64" x2="228" y2="64" stroke="var(--rule-strong)" strokeWidth="1.2" />
                  <rect x="16" y="34" width="208" height="28" fill="var(--sand-soft)" stroke="var(--sand)" strokeWidth="2" />
                  <SvgTextLtr x="120" y="53" fill="var(--sand)" fontSize="14" fontWeight="700" textAnchor="middle">10 h × 1</SvgTextLtr>
                </svg>
                <div style={{ fontSize: '17px', color: 'var(--ink-2)', textAlign: 'center' }}>
                  ۱ شکست × ۱۰ ساعت (<Bdi>1 × 10 = 10</Bdi>)
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
                <svg viewBox="0 0 240 76" width="100%" height="74" aria-hidden="true">
                  <line x1="12" y1="64" x2="228" y2="64" stroke="var(--rule-strong)" strokeWidth="1.2" />
                  <rect x="90" y="6" width="60" height="56" fill="var(--sage-soft)" stroke="var(--sage)" strokeWidth="2" />
                  <SvgTextLtr x="120" y="39" fill="var(--sage)" fontSize="14" fontWeight="700" textAnchor="middle">1 h × 10</SvgTextLtr>
                </svg>
                <div style={{ fontSize: '17px', color: 'var(--ink-2)', textAlign: 'center' }}>
                  ۱۰ شکست × ۱ ساعت (<Bdi>10 × 1 = 10</Bdi>)
                </div>
              </div>
            </div>

            <div style={{ fontSize: '17px', color: 'var(--error)' }}>
              یکسان فرض کردن اثر زیستی این دو تاریخچه یک فرضیه مدل‌سازی است، نه اثبات زیست‌شناختی.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
