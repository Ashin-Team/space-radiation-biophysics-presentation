import { useEffect, useState } from 'react';
import { Bdi } from '../components/Bdi';
import { EpistemicTag } from '../components/EpistemicTag';
import { SvgTextLtr } from '../components/SvgText';
import { getE02Pipeline1Gy, PARTICLE_STYLE, type ParticleId } from '../data/researchSelectors';
import { resolveAssetUrl } from '../utils/formatFa';
import type { SlideProps } from './types';

export function Slide29E02EqualDose({ resetToken }: SlideProps) {
  const rows = getE02Pipeline1Gy();
  const [showOriginalSvg, setShowOriginalSvg] = useState(false);

  useEffect(() => {
    setShowOriginalSvg(false);
  }, [resetToken]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between', gap: '12px' }}>
      <div className="slide-header anim-enter" style={{ marginBottom: '2px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
          <EpistemicTag kind="model-prediction" detail="مقایسه همدوز ۱ Gy در ۳۳۶ ساعت (۱۴ روز)" />
          <button type="button" className="chrome-btn" aria-pressed={showOriginalSvg} onClick={() => setShowOriginalSvg((v) => !v)}>
            {showOriginalSvg ? 'بازگشت به ریل‌های مقایسه‌ای' : 'مشاهده نمودار مرجع خط لوله'}
          </button>
        </div>
        <h1 className="slide-title">آزمایش ۲: دوز یکسان، بار آسیب متفاوت</h1>
      </div>

      {showOriginalSvg ? (
        <div className="evidence-frame anim-stagger-1" style={{ flex: 1, minHeight: 0 }}>
          <img src={resolveAssetUrl('assets/research/fig03_e02_particle_pipeline_1gy.svg')} alt="شکل مرجع خط لوله فیزیکی در ۱ گری" />
        </div>
      ) : (
        <div className="anim-stagger-1" style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '16px' }}>
          {/* 4-column measurement rails + IMR-90 S */}
          <div style={{ border: '1px solid var(--rule-strong)', background: 'var(--surface)', padding: '16px 20px' }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>تابش (<Bdi>1 Gy</Bdi>)</th>
                  <th><Bdi>N₀ (DSB/cell)</Bdi></th>
                  <th style={{ borderInlineEnd: '2px dashed var(--rule-strong)' }}>
                    <Bdi>C<sub>z</sub> (%)</Bdi> (خروجی فرعی)
                  </th>
                  <th><Bdi>H<sub>z</sub> (h)</Bdi></th>
                  <th><Bdi>B = N₀·H<sub>z</sub> (DSB·h/cell)</Bdi></th>
                  <th><Bdi>S<sub>C</sub> IMR-90 (%)</Bdi></th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => {
                  const st = PARTICLE_STYLE[r.particle as ParticleId];
                  return (
                    <tr key={r.particle} className={r.particle === 'Fe' || r.particle === 'H' ? 'row-highlight' : undefined}>
                      <td style={{ fontWeight: 700, color: st.color }}><Bdi>{st.labelFa}</Bdi></td>
                      <td className="num-tabular"><Bdi>{r.n0_dsb_per_cell.toFixed(2)}</Bdi></td>
                      <td className="num-tabular" style={{ borderInlineEnd: '2px dashed var(--rule-strong)', color: r.cluster_yield_ratio === null ? 'var(--error)' : 'var(--ink)' }}>
                        {r.cluster_yield_ratio === null ? 'ناموجود' : <Bdi>{(r.cluster_yield_ratio * 100).toFixed(2)}%</Bdi>}
                      </td>
                      <td className="num-tabular"><Bdi>{r.h_residence_time_h.toFixed(2)}</Bdi></td>
                      <td className="num-tabular" style={{ fontWeight: 700, color: 'var(--sand)' }}><Bdi>{r.burden_dsb_h_per_cell.toFixed(2)}</Bdi></td>
                      <td className="num-tabular"><Bdi>{r.s_c_imr90_percent.toFixed(2)}%</Bdi></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Lower insights: Fe/gamma factorization rectangle + H vs gamma ordering reversal */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', flex: 1 }} className="slide-grid-2col anim-stagger-2">
            <div
              style={{
                border: '1px solid var(--sand)',
                background: 'var(--bg)',
                padding: '16px 20px',
                display: 'flex',
                alignItems: 'center',
                gap: '20px',
              }}
            >
              <svg viewBox="0 0 340 190" width="320" height="180" role="img" aria-label="مستطیل ضرب عامل‌های آهن به گاما">
                <rect x="18" y="82" width="76" height="52" fill="var(--sage-soft)" stroke="var(--sage)" strokeWidth="2" />
                <SvgTextLtr x="56" y="113" fill="var(--ink)" fontSize="16" fontWeight="600" textAnchor="middle">γ (1×1)</SvgTextLtr>
                <rect x="18" y="30" width="206" height="104" fill="none" stroke="var(--sand)" strokeWidth="2.5" pathLength={100} className="anim-draw" />
                <SvgTextLtr x="150" y="72" fill="var(--sand)" fontSize="18" fontWeight="700" textAnchor="middle">Fe: 3.87× B</SvgTextLtr>
                <SvgTextLtr x="121" y="164" fill="var(--sand)" fontSize="16" fontWeight="600" textAnchor="middle">N₀: 2.75×</SvgTextLtr>
                <SvgTextLtr x="236" y="88" fill="var(--sand)" fontSize="16" fontWeight="600" textAnchor="start">
                  H<tspan dy="3" fontSize="12">z</tspan><tspan dy="-3">: 1.41×</tspan>
                </SvgTextLtr>
              </svg>
              <div style={{ fontSize: '19px', lineHeight: 1.65 }}>
                <strong style={{ color: 'var(--sand)' }}>تجزیه ضربی <Bdi>Fe / γ</Bdi>{':\u200F'}</strong>
                <div>افزایش <Bdi>2.75×</Bdi> در شکست اولیه ضرب در افزایش <Bdi>1.41×</Bdi> در ماندگاری مؤثر، بار تجمعی را حدود <Bdi>3.87×</Bdi> می‌کند.</div>
              </div>
            </div>

            <div
              style={{
                border: '1px solid var(--sage)',
                background: 'var(--bg)',
                padding: '16px 20px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                gap: '8px',
              }}
            >
              <strong style={{ fontSize: '21px', color: 'var(--sage)' }}>وارونگی ترتیب <Bdi>H</Bdi> در برابر گاما</strong>
              <div style={{ fontSize: '19px', lineHeight: 1.65 }}>
                پروتون (<Bdi>42.89</Bdi>) شکست اولیه بیشتری از گاما (<Bdi>35.00</Bdi>) دارد، اما به‌دلیل{' '}
                <Bdi>H<sub>H</sub> = 4.38 h</Bdi> کوچک‌تر از <Bdi>H<sub>γ</sub> = 7.50 h</Bdi>، بار تجمعی کمتری (<Bdi>187.89</Bdi> در برابر <Bdi>262.35</Bdi>) پیش‌بینی می‌شود.
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="caveat-line anim-stagger-3" style={{ fontSize: '19px' }}>
        مقایسه نظری در ۱ گری؛ داده مستقیم آزمایش زیستی نیست. همچنین این پیش‌بینی حکم کلی درباره خطر واقعی پروتون نیست.
      </div>
    </div>
  );
}
