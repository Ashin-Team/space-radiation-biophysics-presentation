import { useEffect, useState } from 'react';
import { Bdi } from '../components/Bdi';
import { EpistemicTag } from '../components/EpistemicTag';
import { getOfatExtremaImr90_4Gy, getPostHocFMinus20Scenario } from '../data/researchSelectors';
import type { SlideProps } from './types';

const PARAM_META: Record<string, { labelFa: string; stepLabel: string; noteFa: string }> = {
  f_t0: { labelFa: 'f (±0.10 مطلق)', stepLabel: '±0.10', noteFa: 'تغییر مستقیم سهم مؤلفه آهسته (1−f) بر ماندگاری بلندمدت اثر می‌گذارد.' },
  y_dsb: { labelFa: 'Y (±20% نسبی)', stepLabel: '±20%', noteFa: 'بازده شکست به‌صورت خطی مقیاس اولیه N₀ و بار B را تغییر می‌دهد.' },
  b50: { labelFa: 'B₅₀ (±20% نسبی)', stepLabel: '±20%', noteFa: 'تغییر مقیاس نیم‌پاسخ افزوده، شیب و حساسیت تابع Hill را جابه‌جا می‌کند.' },
  k_slow: { labelFa: 'k_s (±20% نسبی)', stepLabel: '±20%', noteFa: 'نرخ آهسته (0.07 h⁻¹) بخش عمده انتگرال بار تجمعی را تعیین می‌کند.' },
  k_fast: { labelFa: 'k_f (±20% نسبی)', stepLabel: '±20%', noteFa: 'تغییر نرخ سریع (0.50 h⁻¹) کمترین اثر را دارد زیرا دم سریع زود محو می‌شود.' },
};

export function Slide31E04LeverArm({ cue, resetToken }: SlideProps) {
  const bars = getOfatExtremaImr90_4Gy();
  const postHoc = getPostHocFMinus20Scenario();
  const [selectedParam, setSelectedParam] = useState<string>('f_t0');

  useEffect(() => {
    setSelectedParam('f_t0');
  }, [resetToken]);

  const activeBar = bars.find((b) => b.parameter === selectedParam) ?? bars[0];
  const zeroX = 438;
  const scale = 34; // 1 pp = 34px -> +/-6 pp = +/-204px (neg max -5.51 reaches x=251)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between', gap: '12px' }}>
      <div className="slide-header" style={{ marginBottom: '2px' }}>
        <EpistemicTag kind="model-prediction" detail="E04 (شکل ۱۲ گزارش) — IMR-90، ۴ Gy، روز ۱۴ (بازه کمینه/بیشینه سناریوهای یونی، نه فاصله اطمینان)" />
        <h1 className="slide-title">آزمایش ۴: کدام فرض‌ها بیشترین اثر را دارند؟</h1>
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
        {/* Tornado Plot rendered directly from e04OfatSensitivity */}
        <div style={{ border: '1px solid var(--rule-strong)', background: 'var(--bg)', padding: '18px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '10px' }}>
          <div style={{ fontSize: '19px', color: 'var(--ink-2)' }}>
            تغییر پاسخ پیش‌بینی‌شده نسبت به مرجع (واحد درصد <Bdi>pp</Bdi>؛ با کلیک هر ردیف جزئیات یون‌ها نمایش داده می‌شود)
          </div>

          <svg viewBox="0 0 760 320" width="100%" style={{ flex: 1, minHeight: 0 }} role="img" aria-label="نمودار تورنادوی حساسیت تک‌عاملی در IMR-90 دوز ۴ گری روز ۱۴">
            <line x1={zeroX} y1="24" x2={zeroX} y2="274" stroke="var(--ink)" strokeWidth="2" />
            {[-6, -4, -2, 0, 2, 4, 6].map((v) => {
              const x = zeroX + v * scale;
              return (
                <g key={v}>
                  <line x1={x} y1="24" x2={x} y2="274" stroke={v === 0 ? 'var(--ink)' : 'var(--chart-grid)'} />
                  <text x={x} y="298" fill="var(--ink-2)" fontSize="15" textAnchor="middle">{v > 0 ? `+${v}` : v}</text>
                </g>
              );
            })}
            <text x={zeroX} y="316" fill="var(--ink-2)" fontSize="14" textAnchor="middle">
              تغییر در پاسخ پیش‌بینی‌شده (واحد درصد)
            </text>

            {bars.map((b, idx) => {
              const y = 42 + idx * 46;
              const isSel = b.parameter === activeBar.parameter;
              const meta = PARAM_META[b.parameter];
              const negW = Math.abs(b.minDelta) * scale;
              const posW = Math.abs(b.maxDelta) * scale;
              return (
                <g
                  key={b.parameter}
                  style={{ cursor: 'pointer' }}
                  onClick={() => setSelectedParam(b.parameter)}
                >
                  <rect
                    x="10"
                    y={y - 6}
                    width="740"
                    height="38"
                    fill={isSel ? 'var(--sand-soft)' : 'transparent'}
                  />
                  <text x="190" y={y + 18} direction="rtl" fill={isSel ? 'var(--sand)' : 'var(--ink)'} fontSize="17" fontWeight={isSel ? '700' : '400'} textAnchor="start">
                    {meta.labelFa}
                  </text>
                  {/* Negative bar */}
                  <rect x={zeroX - negW} y={y + 2} width={negW} height="22" fill="var(--error)" opacity={isSel ? 0.95 : 0.72} />
                  <text x={zeroX - negW - 8} y={y + 18} fill="var(--error)" fontSize="14" textAnchor="end">
                    {b.minDelta.toFixed(2)}
                  </text>
                  {/* Positive bar */}
                  <rect x={zeroX} y={y + 2} width={posW} height="22" fill="var(--sage)" opacity={isSel ? 0.95 : 0.72} />
                  <text x={zeroX + posW + 8} y={y + 18} fill="var(--sage)" fontSize="14" textAnchor="start">
                    +{b.maxDelta.toFixed(2)}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Right column: Selected parameter ion breakdown + Post-hoc f-0.20 caveat */}
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '12px' }}>
          <div style={{ border: '1px solid var(--sand)', background: 'var(--surface)', padding: '16px 18px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div style={{ fontSize: '21px', fontWeight: 700, color: 'var(--sand)' }}>
              جزئیات <Bdi>{PARAM_META[activeBar.parameter].labelFa}</Bdi>
            </div>
            <div style={{ fontSize: '18px', color: 'var(--ink-2)', lineHeight: 1.55 }}>
              {PARAM_META[activeBar.parameter].noteFa}
            </div>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {bars.map((b) => (
                <button
                  key={b.parameter}
                  type="button"
                  className="chrome-btn"
                  aria-pressed={b.parameter === activeBar.parameter}
                  onClick={() => setSelectedParam(b.parameter)}
                >
                  <Bdi>{b.parameter}</Bdi>
                </button>
              ))}
            </div>
            <table className="data-table">
              <thead>
                <tr>
                  <th>یون</th>
                  <th>تغییر</th>
                  <th><Bdi>ΔS_C (pp)</Bdi></th>
                </tr>
              </thead>
              <tbody>
                {['H', 'Si', 'Fe'].flatMap((ion) =>
                  activeBar.rows
                    .filter((r) => r.particle === ion && Math.abs(r.perturbation_value) > 0.09)
                    .slice(0, 2)
                    .map((r) => (
                      <tr key={`${ion}-${r.perturbation_label}`}>
                        <td><Bdi>{ion}</Bdi></td>
                        <td><Bdi>{r.perturbation_label}</Bdi></td>
                        <td className="num-tabular" style={{ color: r.delta_s_c_pp < 0 ? 'var(--error)' : 'var(--sage)' }}>
                          <Bdi>{r.delta_s_c_pp > 0 ? `+${r.delta_s_c_pp.toFixed(2)}` : r.delta_s_c_pp.toFixed(2)}</Bdi>
                        </td>
                      </tr>
                    ))
                )}
              </tbody>
            </table>
          </div>

          <div
            style={{
              border: `1px solid ${cue >= 2 ? 'var(--error)' : 'var(--rule-quiet)'}`,
              background: 'var(--bg)',
              padding: '14px 16px',
              opacity: cue >= 2 ? 1 : 0.45,
            }}
          >
            <div style={{ fontSize: '18px', fontWeight: 700, color: 'var(--error)', marginBottom: '4px' }}>
              سناریوی حساسیت پس از مشاهده داده‌ها؛ جایگزین مدل مرجع نیست
            </div>
            <div style={{ fontSize: '18px', lineHeight: 1.55 }}>
              کاهش فرضی <Bdi>f</Bdi> همه یون‌ها به میزان <Bdi>−0.20</Bdi>، <Bdi>RMSE</Bdi> مدل <Bdi>C</Bdi> را از{' '}
              <Bdi>20.29</Bdi> به <Bdi>{postHoc.c_rmse_pooled_pp.toFixed(2)} pp</Bdi> می‌رساند؛ اما این تغییر پس از دیدن خطا انتخاب شده و به دلیل خطر بیش‌برازش جایگزین مرجع نمی‌شود.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
