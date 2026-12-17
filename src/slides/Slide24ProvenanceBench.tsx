import { useEffect, useState } from 'react';
import { Bdi } from '../components/Bdi';
import { EpistemicTag } from '../components/EpistemicTag';
import { MathBlock } from '../components/MathBlock';
import { SvgLtr, SvgTextFa, SvgTextLtr } from '../components/SvgText';
import { getOizumiDiagnostics } from '../data/researchSelectors';
import type { SlideProps } from './types';

function TransferArrow() {
  return (
    <svg width="26" height="12" viewBox="0 0 26 12" style={{ verticalAlign: 'middle', marginInline: '6px' }} aria-hidden="true">
      <line x1="6" y1="6" x2="24" y2="6" stroke="var(--sand)" strokeWidth="2" strokeDasharray="3 2" />
      <polygon points="1,6 7,2 7,10" fill="var(--sand)" />
    </svg>
  );
}

type OizumiViewMode = 'fit' | 'raw' | 'norm';

export function Slide24ProvenanceBench({ resetToken }: SlideProps) {
  const hRows = getOizumiDiagnostics('H');
  const [viewMode, setViewMode] = useState<OizumiViewMode>('fit');

  useEffect(() => {
    setViewMode('fit');
  }, [resetToken]);

  const mapX = (t: number) => 85 + ((t - 1) / 11) * 580;
  const maxY = viewMode === 'raw' ? 16 : 1.1;
  const mapY = (v: number) => 250 - (v / maxY) * 205;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between', gap: '12px' }}>
      <div className="slide-header anim-enter" style={{ marginBottom: '2px' }}>
        <EpistemicTag kind="model-prediction" detail="تبارشناسی پارامترهای ترمیم و منشأ انتقالی آن‌ها" />
        <h1 className="slide-title">ضرایب ترمیم از کجا آمده‌اند؟</h1>
      </div>

      <div
        style={{
          flex: 1,
          minHeight: 0,
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '26px',
          alignItems: 'stretch',
        }}
        className="slide-grid-2col"
      >
        {/* Right: Reference Parameter Provenance */}
        <div
          className="anim-stagger-1"
          style={{
            border: '1px solid var(--rule-strong)',
            background: 'var(--surface)',
            padding: '18px 20px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ fontSize: '21px', fontWeight: 700, color: 'var(--sand)' }}>
            پارامترهای مؤثر ترمیم در مدل و منشأ انتقالی آن‌ها
          </div>

          <table className="data-table">
            <thead>
              <tr>
                <th>تابش</th>
                <th><Bdi>f</Bdi> (در <Bdi>t = 0</Bdi>)</th>
                <th><Bdi>k<sub>f</sub> (h⁻¹)</Bdi></th>
                <th><Bdi>k<sub>s</sub> (h⁻¹)</Bdi></th>
                <th>منشأ و وضعیت انتقال</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>گاما</strong></td>
                <td><Bdi>0.470</Bdi></td>
                <td><Bdi>0.54</Bdi></td>
                <td><Bdi>0.08</Bdi></td>
                <td style={{ fontSize: '17px', color: 'var(--ink-2)' }}>برازش فوتونی کلی <Bdi>Radstake [6]</Bdi></td>
              </tr>
              <tr className="row-highlight">
                <td><strong><Bdi>H</Bdi></strong></td>
                <td><Bdi>0.8062</Bdi></td>
                <td><Bdi>0.50</Bdi></td>
                <td><Bdi>0.07</Bdi></td>
                <td style={{ fontSize: '17px' }}>برازش <Bdi>Oizumi</Bdi>؛ نرخ‌های مشترک <Bdi>Radstake</Bdi></td>
              </tr>
              <tr>
                <td><strong><Bdi>Si</Bdi></strong></td>
                <td><Bdi>0.7316</Bdi></td>
                <td><Bdi>0.50</Bdi></td>
                <td><Bdi>0.07</Bdi></td>
                <td style={{ fontSize: '17px', color: 'var(--ink-2)' }}><Bdi>Asaithamby [1]</Bdi>؛ نرخ‌های مشترک یونی</td>
              </tr>
              <tr>
                <td><strong><Bdi>Fe</Bdi></strong></td>
                <td><Bdi>0.3030</Bdi></td>
                <td><Bdi>0.50</Bdi></td>
                <td><Bdi>0.07</Bdi></td>
                <td style={{ fontSize: '17px', color: 'var(--ink-2)' }}><Bdi>Asaithamby [1]</Bdi>؛ نرخ‌های مشترک یونی</td>
              </tr>
            </tbody>
          </table>

          {/* Explicit source-to-target dashed transfer comparison (RTL arrow: source right -> target left) */}
          <div style={{ border: '1px dashed var(--sand)', borderRadius: 'var(--radius-ctrl)', background: 'var(--bg)', padding: '12px 16px', fontSize: '18px', lineHeight: 1.7 }}>
            <div style={{ color: 'var(--sand)', fontWeight: 700, marginBottom: '4px' }}>انتقال تقریبی پارامتر (نه تساوی آزمایشگاهی)</div>
            <div>
              • یون <Bdi>H</Bdi>{':\u200F'} سلول <Bdi>TIG-3-20</Bdi> در <Bdi>LET = 2.73 keV/µm</Bdi>
              <TransferArrow />
              هدف <Bdi>Pitcher (LET = 0.5 keV/µm)</Bdi>
            </div>
            <div>
              • یون‌های <Bdi>Si, Fe</Bdi>{':\u200F'} کانون‌های سه‌نشانگری در <Bdi>HT1080 (1 GeV/u)</Bdi>
              <TransferArrow />
              فیبروبلاست‌های <Bdi>Pitcher</Bdi>
            </div>
          </div>
        </div>

        {/* Left: Interactive 3-step Oizumi H data reduction */}
        <div
          className="anim-stagger-2"
          style={{
            border: '1px solid var(--rule-strong)',
            background: 'var(--bg)',
            padding: '18px 20px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '10px',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '20px', fontWeight: 700, color: 'var(--sand)' }}>
              {viewMode === 'raw'
                ? 'گام ۱: خوانش خام کانون‌های 53BP1 برای H'
                : viewMode === 'norm'
                  ? 'گام ۲: نرمال‌سازی پس از کسر کنترل (ساعت ۱ = ۱)'
                  : 'گام ۳: برازش مقید Oizumi و تمایز f₁ با f₀'}
            </span>
            <div style={{ display: 'flex', gap: '6px' }}>
              {(
                [
                  ['fit', 'برازش نهایی'],
                  ['raw', 'داده خام'],
                  ['norm', 'نرمال‌شده'],
                ] as Array<[OizumiViewMode, string]>
              ).map(([m, label]) => (
                <button
                  key={m}
                  type="button"
                  className="chrome-btn"
                  aria-pressed={viewMode === m}
                  onClick={() => setViewMode(m)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div style={{ flex: 1, minHeight: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg viewBox="0 0 720 320" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" role="img" aria-label="فرآیند کاهش داده Oizumi برای پروتون در ساعت‌های ۱ تا ۱۲">
              <line x1="85" y1="250" x2="675" y2="250" stroke="var(--rule-strong)" strokeWidth="1.5" />
              <line x1="85" y1="35" x2="85" y2="250" stroke="var(--rule-strong)" strokeWidth="1.5" />

              {[1, 2, 4, 8, 12].map((t) => (
                <g key={t}>
                  <line x1={mapX(t)} y1="250" x2={mapX(t)} y2="256" stroke="var(--ink-2)" />
                  <SvgTextLtr x={mapX(t)} y="276" fill="var(--ink-2)" fontSize="16" textAnchor="middle">{t}h</SvgTextLtr>
                </g>
              ))}
              <SvgTextFa x="380" y="306" fill="var(--ink-2)" fontSize="16" textAnchor="middle">
                زمان پس از پرتودهی (<SvgLtr>h</SvgLtr>)
              </SvgTextFa>

              {(viewMode === 'raw' ? [0, 5, 10, 15] : [0, 0.5, 1.0]).map((v) => (
                <g key={v}>
                  <line x1="79" y1={mapY(v)} x2="675" y2={mapY(v)} stroke="var(--chart-grid)" />
                  <SvgTextLtr x="72" y={mapY(v) + 5} fill="var(--ink-2)" fontSize="16" textAnchor="end">{v}</SvgTextLtr>
                </g>
              ))}

              <SvgTextLtr x="22" y="145" fill="var(--ink-2)" fontSize="16" transform="rotate(-90 22 145)" textAnchor="middle">
                {viewMode === 'raw' ? '53BP1 foci/cell' : 'Normalized foci'}
              </SvgTextLtr>

              {viewMode === 'fit' ? (
                <path
                  d={hRows.map((r, i) => `${i === 0 ? 'M' : 'L'} ${mapX(r.time_h).toFixed(1)} ${mapY(r.normalized_foci_fit).toFixed(1)}`).join(' ')}
                  fill="none"
                  stroke="var(--sand)"
                  strokeWidth="3"
                  pathLength={100}
                  className="anim-draw"
                />
              ) : null}

              {hRows.map((r) => {
                const val = viewMode === 'raw' ? r.foci_per_cell : r.normalized_foci_obs;
                return (
                  <g key={r.time_h}>
                    <circle cx={mapX(r.time_h)} cy={mapY(val)} r="6.5" fill="var(--sage)" stroke="var(--bg)" strokeWidth="1.5" />
                    <SvgTextLtr x={mapX(r.time_h) + 8} y={mapY(val) - 10} fill="var(--ink)" fontSize="15" textAnchor="start">
                      {viewMode === 'raw' ? val.toFixed(1) : val.toFixed(2)}
                    </SvgTextLtr>
                  </g>
                );
              })}
            </svg>
          </div>

          <div style={{ borderTop: '1px solid var(--rule-quiet)', paddingTop: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
            <div style={{ fontSize: '19px' }}>
              سهم شرطی ساعت اول <Bdi>f₁ ≈ 0.7302</Bdi> ≠ سهم زمان صفر <Bdi style={{ color: 'var(--sand)', fontWeight: 700 }}>f₀ ≈ 0.8062</Bdi>
            </div>
            <MathBlock size="inline" tex={String.raw`\mathrm{RMSE}_{>1\mathrm{h}} \approx 0.0234`} />
          </div>
        </div>
      </div>

      <div className="caveat-line anim-stagger-3">
        نرخ‌های ثابت برای تک‌تک پرتوها جداگانه برازش نشده‌اند؛ برازش‌های تشخیصی <Bdi>He</Bdi> و کربن <Bdi>Oizumi</Bdi> در آزمایش سوم (اسلاید ۳۰) بررسی می‌شوند.
      </div>
    </div>
  );
}
