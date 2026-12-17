import { Bdi } from '../components/Bdi';
import { EpistemicTag } from '../components/EpistemicTag';
import { MathBlock } from '../components/MathBlock';
import { SvgLtr, SvgTextFa, SvgTextLtr } from '../components/SvgText';
import { RESEARCH_DATA } from '../data/generated/researchData';
import type { SlideProps } from './types';

export function Slide26ResponseHinge(_props: SlideProps) {
  const imr90Points = [...RESEARCH_DATA.e01DoseSweep]
    .filter((r) => r.cell_type === 'IMR-90')
    .sort((a, b) => a.burden_dsb_h_per_cell - b.burden_dsb_h_per_cell);

  const curvePts = imr90Points.filter(
    (r, idx, arr) => idx === 0 || r.burden_dsb_h_per_cell - arr[idx - 1].burden_dsb_h_per_cell > 25
  );

  const b50 = RESEARCH_DATA.summary.calibrations['IMR-90'].b50_dsb_h_per_cell;
  const s0Pct = RESEARCH_DATA.summary.calibrations['IMR-90'].s0_fraction * 100;
  const sAtB50 = ((1 + RESEARCH_DATA.summary.calibrations['IMR-90'].s0_fraction) / 2) * 100;
  const bench = RESEARCH_DATA.summary.e03_time_and_repair.fe_1gy_imr90_benchmark;

  const mapX = (b: number) => 85 + (b / 4200) * 760;
  const mapY = (s: number) => 285 - (s / 100) * 245;

  const pathD = curvePts
    .map((r, i) => `${i === 0 ? 'M' : 'L'} ${mapX(r.burden_dsb_h_per_cell).toFixed(1)} ${mapY(r.s_c_percent).toFixed(1)}`)
    .join(' ');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between', gap: '10px' }}>
      <div className="slide-header anim-enter" style={{ marginBottom: '2px' }}>
        <EpistemicTag kind="model-prediction" detail="تابع پاسخ پیری از روی بار تجمعی آسیب (IMR-90)" />
        <h1 className="slide-title">از بار آسیب تا سهم سلول‌های مثبت</h1>
      </div>

      {/* Main B vs S plot + side explanation */}
      <div
        style={{
          flex: 1,
          minHeight: 0,
          display: 'grid',
          gridTemplateColumns: '1.24fr 0.76fr',
          gap: '24px',
          alignItems: 'stretch',
        }}
        className="slide-grid-2col"
      >
        <div
          className="anim-stagger-1"
          style={{
            border: '1px solid var(--rule-strong)',
            background: 'var(--bg)',
            padding: '16px',
            display: 'flex',
            alignItems: 'center',
          }}
        >
          <svg viewBox="0 0 890 370" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" role="img" aria-label="تابع اشباع‌شونده پاسخ Hill از بار آسیب B به سهم تخمینی S در IMR-90">
            <line x1="85" y1="285" x2="845" y2="285" stroke="var(--rule-strong)" strokeWidth="1.5" />
            <line x1="85" y1="35" x2="85" y2="285" stroke="var(--rule-strong)" strokeWidth="1.5" />

            {[0, 25, 50, 75, 100].map((s) => (
              <g key={s}>
                <line x1="79" y1={mapY(s)} x2="845" y2={mapY(s)} stroke={s === 100 ? 'var(--rule-strong)' : 'var(--chart-grid)'} strokeDasharray={s === 100 ? '6 4' : undefined} />
                <SvgTextLtr x="72" y={mapY(s) + 5} fill="var(--ink-2)" fontSize="16" textAnchor="end">{s}%</SvgTextLtr>
              </g>
            ))}

            {[0, 1000, 2000, 3000, 4000].map((b) => (
              <g key={b}>
                <line x1={mapX(b)} y1="285" x2={mapX(b)} y2="292" stroke="var(--ink-2)" />
                <SvgTextLtr x={mapX(b)} y="314" fill="var(--ink-2)" fontSize="16" textAnchor="middle">{b}</SvgTextLtr>
              </g>
            ))}
            <SvgTextLtr x="465" y="354" fill="var(--ink-2)" fontSize="17" textAnchor="middle">B (DSB·h/cell)</SvgTextLtr>

            {/* Baseline s0 = 7.5% */}
            <line x1="85" y1={mapY(s0Pct)} x2="845" y2={mapY(s0Pct)} stroke="var(--sage)" strokeWidth="1.5" strokeDasharray="4 4" />
            <SvgTextFa x="835" y={mapY(s0Pct) - 10} fill="var(--sage)" fontSize="16" textAnchor="start">
              پایه کنترل روز ۱۴: <SvgLtr>s₀ = 7.5%</SvgLtr>
            </SvgTextFa>

            {/* B50 half-added response marker (2-line pill cleanly inside right edge) */}
            <g>
              <line x1={mapX(b50)} y1={mapY(sAtB50)} x2={mapX(b50)} y2="285" stroke="var(--sage)" strokeWidth="1.6" strokeDasharray="5 4" />
              <line x1="85" y1={mapY(sAtB50)} x2={mapX(b50)} y2={mapY(sAtB50)} stroke="var(--sage)" strokeWidth="1.6" strokeDasharray="5 4" />
              <circle cx={mapX(b50)} cy={mapY(sAtB50)} r="6.5" fill="var(--sage)" />
              <rect x="618" y={mapY(sAtB50) + 12} width="224" height="52" rx="4" fill="var(--bg)" fillOpacity="0.92" stroke="var(--sage)" strokeWidth="1" />
              <SvgTextLtr x="832" y={mapY(sAtB50) + 33} fill="var(--sage)" fontSize="16" fontWeight="700" textAnchor="end">
                B = B₅₀ = 2842.85
              </SvgTextLtr>
              <SvgTextLtr x="832" y={mapY(sAtB50) + 55} fill="var(--sage)" fontSize="16" fontWeight="700" textAnchor="end">
                S = (1+s₀)/2 = 53.75%
              </SvgTextLtr>
            </g>

            {/* Stored Hill response curve */}
            <path d={pathD} fill="none" stroke="var(--ink)" strokeWidth="3.2" pathLength={100} className="anim-draw" />

            {/* Fe 1 Gy Day-14 guide point — pill in open upper-left with thin leader line */}
            <g>
              <line x1={mapX(bench['336'].burden)} y1={mapY(bench['336'].s_c_percent)} x2={mapX(bench['336'].burden)} y2="285" stroke="var(--sand)" strokeWidth="2" />
              <line x1="85" y1={mapY(bench['336'].s_c_percent)} x2={mapX(bench['336'].burden)} y2={mapY(bench['336'].s_c_percent)} stroke="var(--sand)" strokeWidth="2" />
              <line x1="268" y1="156" x2={mapX(bench['336'].burden)} y2={mapY(bench['336'].s_c_percent)} stroke="var(--sand)" strokeWidth="1.5" strokeDasharray="3 3" />
              <circle cx={mapX(bench['336'].burden)} cy={mapY(bench['336'].s_c_percent)} r="7.5" fill="var(--sand)" className="anim-pulse" />
              <rect x="115" y="94" width="305" height="62" rx="4" fill="var(--bg)" fillOpacity="0.94" stroke="var(--sand)" strokeWidth="1.4" />
              <SvgTextFa x="268" y="119" fill="var(--sand)" fontSize="18" fontWeight="700" textAnchor="middle">
                <SvgLtr>Fe 1 Gy</SvgLtr> (روز ۱۴)
              </SvgTextFa>
              <SvgTextLtr x="268" y="145" fill="var(--sand)" fontSize="17" fontWeight="700" textAnchor="middle">
                B = 1015.88 → S = 31.85%
              </SvgTextLtr>
            </g>
          </svg>
        </div>

        <div className="anim-stagger-2" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '12px' }}>
          <div style={{ border: '1px solid var(--rule-strong)', borderRadius: 'var(--radius-card)', background: 'var(--surface)', boxShadow: 'var(--card-highlight)', padding: '18px', display: 'flex', flexDirection: 'column', gap: '12px', flex: 1, justifyContent: 'center' }}>
            <div style={{ fontSize: '20px', fontWeight: 700, color: 'var(--sand)' }}>تابع پاسخ پیری (مدل اشباع <Bdi>Hill</Bdi>)</div>
            <MathBlock size="lg" tex={String.raw`S_c(t) = s_{0,c} + (1 - s_{0,c})\frac{B(t)}{B_{50,c} + B(t)}`} display />
            <div style={{ fontSize: '18px', lineHeight: 1.65, color: 'var(--ink-2)' }}>
              • تابع از <Bdi>s₀</Bdi> شروع می‌شود، یکنوا صعودی است و در حد نظری به <Bdi>1</Bdi> میل می‌کند (پیری قطعی یا شبیه‌سازی تک‌سلولی نیست).
              <br />• در <Bdi>B = B₅₀</Bdi>، پاسخ برابر <Bdi>(1+s₀)/2 = 53.75%</Bdi> است، نه لزوماً <Bdi>50%</Bdi> کل سلول‌ها.
              <br />• شکل <Bdi>Hill</Bdi> یک انتخاب ریاضی مناسب است، نه اثبات قوانین زیستی.
            </div>
          </div>

          <div className="caveat-line" style={{ fontSize: '18px' }}>
            مدل سهم مورد انتظار جمعیت دارای نشانگر <Bdi>SA-β-Gal</Bdi> را تخمین می‌زند؛ داده‌های <Bdi>Pitcher</Bdi> اندازه‌گیری <Bdi>1 Gy</Bdi> یا سری زمانی در <Bdi>12 h</Bdi> ندارند.
          </div>
        </div>
      </div>

      {/* Horizontal calculation ledger for Fe 1 Gy IMR-90 */}
      <div
        className="slide-grid-3col anim-stagger-3"
        style={{
          border: '1px solid var(--rule-strong)',
          background: 'var(--surface)',
          padding: '12px 20px',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr 1fr 1fr',
          gap: '16px',
        }}
      >
        <div>
          <div style={{ fontSize: '17px', color: 'var(--sand)', fontWeight: 700 }}>نمونه مرجع — <Bdi>Fe 1 Gy, IMR-90</Bdi></div>
          <div style={{ fontSize: '18px' }}><Bdi>N₀ = {bench['0'].n0.toFixed(2)} DSB/cell</Bdi></div>
        </div>
        <div>
          <div style={{ fontSize: '17px', color: 'var(--ink-2)' }}><Bdi>t = 0 h</Bdi> (فرض پایه کنترل روز ۱۴)</div>
          <div style={{ fontSize: '18px' }}><Bdi>N = 96.17 | B = 0 | S = 7.50%</Bdi></div>
        </div>
        <div>
          <div style={{ fontSize: '17px', color: 'var(--ink-2)' }}><Bdi>t = 12 h</Bdi> (خروجی نظری؛ سنجش تجربی نیست)</div>
          <div style={{ fontSize: '18px' }}><Bdi>N = 29.01 | B = 602.33 | S = 23.67%</Bdi></div>
        </div>
        <div>
          <div style={{ fontSize: '17px', color: 'var(--sand)' }}><Bdi>t = 336 h</Bdi> (روز ۱۴)</div>
          <div style={{ fontSize: '18px' }}><Bdi>N ≈ 4.09×10⁻⁹ | B = 1015.88 | S = 31.85%</Bdi></div>
        </div>
      </div>
    </div>
  );
}
