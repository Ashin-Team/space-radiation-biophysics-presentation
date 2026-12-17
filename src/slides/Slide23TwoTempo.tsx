import { useEffect, useState } from 'react';
import { Bdi } from '../components/Bdi';
import { EpistemicTag } from '../components/EpistemicTag';
import { MathBlock } from '../components/MathBlock';
import { SvgLtr, SvgTextFa, SvgTextLtr } from '../components/SvgText';
import { getTimeCourse } from '../data/researchSelectors';
import type { SlideProps } from './types';

export function Slide23TwoTempo({ resetToken }: SlideProps) {
  const rows = getTimeCourse('IMR-90', 'Fe').filter((r) => r.time_h <= 48);
  const presetTimes = [0, 4, 12, 24, 48];
  const [selectedTime, setSelectedTime] = useState<number>(12);

  useEffect(() => {
    setSelectedTime(12);
  }, [resetToken]);

  const activeRow = rows.reduce((best, r) =>
    Math.abs(r.time_h - selectedTime) < Math.abs(best.time_h - selectedTime) ? r : best
  , rows[0]);

  const mapX = (t: number) => 85 + (t / 48) * 630;
  const mapY = (n: number) => 280 - (n / 100) * 235;

  const pathTotal = rows.map((r, i) => `${i === 0 ? 'M' : 'L'} ${mapX(r.time_h).toFixed(1)} ${mapY(r.n_remaining_dsb_per_cell).toFixed(1)}`).join(' ');
  const pathFast = rows.map((r, i) => `${i === 0 ? 'M' : 'L'} ${mapX(r.time_h).toFixed(1)} ${mapY(r.n_fast_dsb_per_cell).toFixed(1)}`).join(' ');
  const pathSlow = rows.map((r, i) => `${i === 0 ? 'M' : 'L'} ${mapX(r.time_h).toFixed(1)} ${mapY(r.n_slow_dsb_per_cell).toFixed(1)}`).join(' ');

  const selX = mapX(activeRow.time_h);
  const selY = mapY(activeRow.n_remaining_dsb_per_cell);
  const n0Y = mapY(activeRow.n0_dsb_per_cell);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between', gap: '10px' }}>
      <div className="slide-header anim-enter" style={{ marginBottom: '2px' }}>
        <EpistemicTag kind="model-prediction" detail="مدل سینتیک دوآهنگی ترمیم و داده ثبت‌شده Fe 1 Gy (IMR-90)" />
        <h1 className="slide-title">دو نرخ ترمیم، یک تاریخچه آسیب</h1>
      </div>

      <div
        style={{
          flex: 1,
          minHeight: 0,
          display: 'grid',
          gridTemplateColumns: '0.92fr 1.08fr',
          gap: '26px',
          alignItems: 'stretch',
        }}
        className="slide-grid-2col"
      >
        {/* Right: Staged kinetic derivation + misrepair split */}
        <div className="anim-stagger-1" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '12px' }}>
          <div style={{ border: '1px solid var(--rule-strong)', background: 'var(--surface)', padding: '14px 18px' }}>
            <div style={{ fontSize: '19px', color: 'var(--ink-2)', marginBottom: '8px' }}>
              تفکیک جمعیت اولیه شکست‌ها در <Bdi>Fe (f = 0.3030)</Bdi>:
            </div>
            <div style={{ display: 'flex', height: '30px', border: '1px solid var(--rule-strong)' }}>
              <div style={{ width: '30.3%', background: 'var(--sage-soft)', borderInlineEnd: '2px solid var(--sand)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '16px', fontWeight: 700 }}>
                <Bdi>f·N₀ (30.3%)</Bdi>
              </div>
              <div style={{ width: '69.7%', background: 'var(--sand-soft)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '16px', fontWeight: 700, color: 'var(--sand)' }}>
                <Bdi>(1−f)·N₀ (69.7%)</Bdi>
              </div>
            </div>
          </div>

          <div style={{ border: '1px solid var(--rule-quiet)', borderRadius: 'var(--radius-card)', background: 'var(--bg)', padding: '16px 18px', display: 'flex', flexDirection: 'column', gap: '10px', flex: 1, justifyContent: 'center' }}>
            <MathBlock size="md" tex={String.raw`\frac{dN_f}{dt} = -k_f N_f,\qquad \frac{dN_s}{dt} = -k_s N_s\quad (k_f > k_s > 0)`} display />
            <MathBlock size="md" tex={String.raw`N_f(t) = f N_0 e^{-k_f t},\qquad N_s(t) = (1-f)N_0 e^{-k_s t}`} display />
            <MathBlock size="md" tex={String.raw`N(t) = N_0\bigl[f e^{-k_f t} + (1-f) e^{-k_s t}\bigr] = N_0 R(t)`} display />
            <div style={{ fontSize: '18px', color: 'var(--ink-2)' }}>
              نیمه‌عمر هر مؤلفه جداگانه برای نرخ‌های یونی: <Bdi>1.39 h</Bdi> (سریع) و <Bdi>9.90 h</Bdi> (آهسته) — نه نیمه‌عمر کل مخلوط.
            </div>
          </div>

          {/* Misrepair branch: M = mQ with unknown m */}
          <div
            style={{
              border: '1px solid var(--error)',
              borderRadius: 'var(--radius-card)',
              background: 'var(--surface)',
              padding: '14px 18px',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <strong style={{ fontSize: '19px', color: 'var(--error)' }}>شاخه فرعی ترمیم اشتباه (<Bdi>M = mQ</Bdi>)</strong>
              <span style={{ fontSize: '17px', color: 'var(--error)' }}>مقدار معتبر <Bdi>m</Bdi> در دسترس نیست</span>
            </div>
            <div style={{ marginTop: '6px' }}>
              <MathBlock size="md" tex={String.raw`Q(t) = N_0 - N(t),\quad M = mQ,\quad Q_{\mathrm{correct}} = (1-m)Q`} display />
            </div>
            <div style={{ fontSize: '17px', color: 'var(--ink-2)', marginTop: '4px' }}>
              مجهول بودن <Bdi>m</Bdi> به‌معنای صفر بودن آن نیست؛ <Bdi>M</Bdi> نرخ جهش ژنی نیست و وارد <Bdi>S</Bdi> نمی‌شود.
            </div>
          </div>
        </div>

        {/* Left: Recorded Fe 1 Gy time-course SVG with snapped time ruler */}
        <div
          className="anim-stagger-2"
          style={{
            border: '1px solid var(--rule-strong)',
            background: 'var(--bg)',
            padding: '18px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
            <span style={{ fontSize: '20px', fontWeight: 700, color: 'var(--sand)' }}>
              منحنی زمانی <Bdi>Fe 1 Gy</Bdi> (۰ تا ۴۸ ساعت)
            </span>
            <div style={{ display: 'flex', gap: '6px' }}>
              {presetTimes.map((t) => (
                <button
                  key={t}
                  type="button"
                  className="chrome-btn"
                  aria-pressed={activeRow.time_h === t}
                  onClick={() => setSelectedTime(t)}
                >
                  <Bdi>{t}h</Bdi>
                </button>
              ))}
            </div>
          </div>

          <div style={{ flex: 1, minHeight: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg viewBox="0 0 760 350" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" role="img" aria-label="منحنی کل N(t)، مؤلفه سریع Nf، مؤلفه آهسته Ns و مقدار برطرف‌شده Q">
              <line x1="85" y1="280" x2="715" y2="280" stroke="var(--rule-strong)" strokeWidth="1.5" />
              <line x1="85" y1="35" x2="85" y2="280" stroke="var(--rule-strong)" strokeWidth="1.5" />

              <line x1="85" y1={n0Y} x2="715" y2={n0Y} stroke="var(--rule-quiet)" strokeWidth="1.5" strokeDasharray="5 5" />
              <SvgTextLtr x="108" y={n0Y - 8} fill="var(--ink-2)" fontSize="16" textAnchor="start">
                N₀ = 96.17
              </SvgTextLtr>

              {[0, 12, 24, 36, 48].map((t) => (
                <g key={t}>
                  <line x1={mapX(t)} y1="280" x2={mapX(t)} y2="286" stroke="var(--ink-2)" />
                  <SvgTextLtr x={mapX(t)} y="306" fill="var(--ink-2)" fontSize="16" textAnchor="middle">{t}h</SvgTextLtr>
                </g>
              ))}
              <SvgTextFa x="400" y="336" fill="var(--ink-2)" fontSize="16" textAnchor="middle">
                زمان پس از پرتودهی (<SvgLtr>h</SvgLtr>)
              </SvgTextFa>
              {[0, 25, 50, 75, 100].map((v) => (
                <g key={v}>
                  <line x1="79" y1={mapY(v)} x2="715" y2={mapY(v)} stroke="var(--chart-grid)" />
                  <SvgTextLtr x="72" y={mapY(v) + 5} fill="var(--ink-2)" fontSize="16" textAnchor="end">{v}</SvgTextLtr>
                </g>
              ))}

              <path d={pathFast} fill="none" stroke="var(--sage)" strokeWidth="2.5" strokeDasharray="7 5" />
              <path d={pathSlow} fill="none" stroke="var(--sand)" strokeWidth="2.5" strokeDasharray="3 4" />
              <path d={pathTotal} fill="none" stroke="var(--ink)" strokeWidth="3.2" pathLength={100} className="anim-draw" />

              <line x1={selX} y1="40" x2={selX} y2="280" stroke="var(--sand)" strokeWidth="1.5" strokeDasharray="4 4" />
              <line x1={selX + 10} y1={n0Y} x2={selX + 10} y2={selY} stroke="var(--error)" strokeWidth="2.5" />
              <circle cx={selX} cy={selY} r="6.5" fill="var(--ink)" stroke="var(--sand)" strokeWidth="2" />
              <SvgTextLtr x={Math.min(selX + 18, 560)} y={(n0Y + selY) / 2} fill="var(--error)" fontSize="17" fontWeight="700" textAnchor="start">
                Q = {activeRow.q_removed_dsb_per_cell.toFixed(2)}
              </SvgTextLtr>

              <g transform="translate(496, 56)">
                <line x1="0" y1="0" x2="26" y2="0" stroke="var(--ink)" strokeWidth="3" />
                <SvgTextFa x="34" y="5" fill="var(--ink)" fontSize="17" textAnchor="end">N(t) کل</SvgTextFa>
                <line x1="0" y1="26" x2="26" y2="26" stroke="var(--sage)" strokeWidth="2.5" strokeDasharray="6 4" />
                <SvgTextFa x="34" y="31" fill="var(--sage)" fontSize="17" textAnchor="end">
                  N<tspan dy="3" fontSize="13">f</tspan><tspan dy="-3"> سریع</tspan>
                </SvgTextFa>
                <line x1="0" y1="52" x2="26" y2="52" stroke="var(--sand)" strokeWidth="2.5" strokeDasharray="3 4" />
                <SvgTextFa x="34" y="57" fill="var(--sand)" fontSize="17" textAnchor="end">
                  N<tspan dy="3" fontSize="13">s</tspan><tspan dy="-3"> آهسته</tspan>
                </SvgTextFa>
              </g>
            </svg>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid var(--rule-quiet)', paddingTop: '10px', fontSize: '18px', flexWrap: 'wrap', gap: '8px' }}>
            <span>ردیف ثبت‌شده در <Bdi>t = {activeRow.time_h} h</Bdi>{':\u200F'}</span>
            <Bdi className="num-tabular">
              N = {activeRow.n_remaining_dsb_per_cell.toFixed(2)} | N<sub>f</sub> = {activeRow.n_fast_dsb_per_cell.toFixed(2)} | N<sub>s</sub> = {activeRow.n_slow_dsb_per_cell.toFixed(2)} | Q = {activeRow.q_removed_dsb_per_cell.toFixed(2)}
            </Bdi>
          </div>
        </div>
      </div>
    </div>
  );
}
