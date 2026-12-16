import { useEffect, useState } from 'react';
import { Bdi } from '../components/Bdi';
import { EpistemicTag } from '../components/EpistemicTag';
import { getDoseKeyObservations, getDoseSweep, PARTICLE_STYLE, type ParticleId } from '../data/researchSelectors';
import { resolveAssetUrl } from '../utils/formatFa';
import type { SlideProps } from './types';

const PARTICLES: ParticleId[] = ['gamma', 'H', 'Si', 'Fe'];

function DosePanel({
  cell,
  selectedDose,
}: {
  cell: 'IMR-90' | 'HDF';
  selectedDose: number;
}) {
  const mapX = (d: number) => 62 + (d / 4) * 510;
  const mapY = (s: number) => 270 - (s / 82) * 235;
  const obs = getDoseKeyObservations(cell);

  return (
    <div style={{ border: '1px solid var(--rule-strong)', background: 'var(--bg)', padding: '14px 16px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
        <strong style={{ fontSize: '23px', color: 'var(--ink)' }}><Bdi>{cell}</Bdi></strong>
        <span style={{ fontSize: '16px', color: 'var(--ink-2)' }}>روز ۱۴ (<Bdi>336 h</Bdi>)</span>
      </div>
      <svg viewBox="0 0 610 310" width="100%" height="260" role="img" aria-label={`منحنی دوز پاسخ مدل C و مشاهدات Pitcher برای ${cell}`}>
        <line x1="62" y1="270" x2="572" y2="270" stroke="var(--rule-strong)" strokeWidth="1.5" />
        <line x1="62" y1="30" x2="62" y2="270" stroke="var(--rule-strong)" strokeWidth="1.5" />

        {[0, 20, 40, 60, 80].map((y) => (
          <g key={y}>
            <line x1="56" y1={mapY(y)} x2="572" y2={mapY(y)} stroke="var(--chart-grid)" />
            <text x="48" y={mapY(y) + 5} fill="var(--ink-2)" fontSize="14" textAnchor="end">{y}%</text>
          </g>
        ))}
        {[0, 0.5, 1, 2, 3, 4].map((d) => (
          <g key={d}>
            <line x1={mapX(d)} y1="270" x2={mapX(d)} y2="276" stroke="var(--ink-2)" />
            <text x={mapX(d)} y="296" fill="var(--ink-2)" fontSize="14" textAnchor="middle">{d}</text>
          </g>
        ))}
        <text x="315" y="308" fill="var(--ink-2)" fontSize="14" textAnchor="middle">دوز جذب‌شده (Gy)</text>

        {/* Linked vertical dose ruler */}
        <line x1={mapX(selectedDose)} y1="32" x2={mapX(selectedDose)} y2="270" stroke="var(--sand)" strokeWidth="1.8" strokeDasharray="5 4" />

        {/* Model C curves from e01DoseSweep (never fit, pure CSV) */}
        {PARTICLES.map((p) => {
          const rows = getDoseSweep(cell, p);
          const st = PARTICLE_STYLE[p];
          const path = rows.map((r, i) => `${i === 0 ? 'M' : 'L'} ${mapX(r.dose_gy).toFixed(1)} ${mapY(r.s_c_percent).toFixed(1)}`).join(' ');
          const selRow = rows.find((r) => Math.abs(r.dose_gy - selectedDose) < 1e-6);
          return (
            <g key={p}>
              <path d={path} fill="none" stroke={st.color} strokeWidth="2.6" strokeDasharray={st.dash} />
              {selRow ? <circle cx={mapX(selRow.dose_gy)} cy={mapY(selRow.s_c_percent)} r="4.5" fill={st.color} /> : null}
            </g>
          );
        })}

        {/* Discrete Pitcher observations (hollow markers, never connected) */}
        {obs.map((r, idx) => {
          const st = PARTICLE_STYLE[r.particle as ParticleId];
          const cx = mapX(r.dose_gy);
          const cy = mapY((r.observation_fraction ?? 0) * 100);
          return (
            <circle
              key={`${r.particle}-${r.dose_gy}-${idx}`}
              cx={cx}
              cy={cy}
              r="5.5"
              fill="var(--bg)"
              stroke={st.color}
              strokeWidth="2.5"
            />
          );
        })}
      </svg>
    </div>
  );
}

export function Slide28E01DoseAtlas({ cue, resetToken }: SlideProps) {
  const [selectedDose, setSelectedDose] = useState<number>(0.5);
  const [showPhysicalInset, setShowPhysicalInset] = useState(false);

  useEffect(() => {
    setShowPhysicalInset(false);
    if (cue === 1) setSelectedDose(0.5);
    else if (cue === 2) setSelectedDose(1.0);
    else if (cue >= 3) setSelectedDose(4.0);
  }, [cue, resetToken]);

  const sweepAtDose = PARTICLES.map((p) => {
    const imr = getDoseSweep('IMR-90', p).find((r) => Math.abs(r.dose_gy - selectedDose) < 1e-6)!;
    const hdf = getDoseSweep('HDF', p).find((r) => Math.abs(r.dose_gy - selectedDose) < 1e-6)!;
    return { p, imr, hdf };
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between', gap: '10px' }}>
      <div className="slide-header" style={{ marginBottom: '2px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
          <EpistemicTag kind="model-prediction" detail="E01 (شکل ۷ گزارش) — منحنی: پیش‌بینی مدل C | دایره توخالی: داده تقریبی Pitcher" />
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            {[0.5, 1.0, 2.0, 4.0].map((d) => (
              <button key={d} type="button" className="chrome-btn" aria-pressed={selectedDose === d} onClick={() => setSelectedDose(d)}>
                <Bdi>{d} Gy</Bdi>
              </button>
            ))}
            <button type="button" className="chrome-btn" aria-pressed={showPhysicalInset} onClick={() => setShowPhysicalInset((v) => !v)}>
              {showPhysicalInset ? 'بازگشت به منحنی پاسخ' : 'مرحله فیزیکی خطی (fig01)'}
            </button>
          </div>
        </div>
        <h1 className="slide-title">آزمایش ۱: دوز چگونه پاسخ را تغییر می‌دهد؟</h1>
      </div>

      {showPhysicalInset ? (
        <div style={{ flex: 1, minHeight: 0, display: 'grid', gridTemplateColumns: '1.35fr 0.65fr', gap: '24px', alignItems: 'center' }} className="slide-grid-2col">
          <div className="evidence-frame" style={{ height: '100%' }}>
            <img src={resolveAssetUrl('assets/research/fig01_e01_dose_physical_stage.svg')} alt="خطی‌بودن N0 و B نسبت به دوز در E01" />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', fontSize: '21px', lineHeight: 1.6 }}>
            <strong style={{ color: 'var(--sand)', fontSize: '24px' }}>چرا منحنی پاسخ غیرخطی است؟</strong>
            <span>در مرحله فیزیکی، <Bdi>N₀</Bdi> و <Bdi>B(336 h)</Bdi> دقیقاً خطی با دوز رشد می‌کنند. غیرخطی و اشباع‌شونده شدن <Bdi>S_C</Bdi> صرفاً پیامد ساختار تابع <Bdi>Hill (F07)</Bdi> است، نه یک پدیده خطی/غیرخطی جداگانه در داده‌ها.</span>
          </div>
        </div>
      ) : (
        <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '10px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }} className="slide-grid-2col">
            <DosePanel cell="IMR-90" selectedDose={selectedDose} />
            <DosePanel cell="HDF" selectedDose={selectedDose} />
          </div>

          {/* Linked dose readout strip */}
          <div style={{ border: '1px solid var(--rule-strong)', background: 'var(--surface)', padding: '10px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
            <div style={{ fontSize: '19px', fontWeight: 700, color: selectedDose === 1.0 || selectedDose === 2.0 ? 'var(--error)' : 'var(--sand)' }}>
              <Bdi>D = {selectedDose} Gy</Bdi>:{' '}
              {selectedDose === 1.0 || selectedDose === 2.0
                ? 'پیش‌بینی؛ نقطه تجربی وجود ندارد'
                : 'مقایسه با نقاط گسسته Pitcher'}
            </div>
            <div style={{ display: 'flex', gap: '18px', fontSize: '18px', flexWrap: 'wrap' }} className="num-tabular">
              {sweepAtDose.map(({ p, imr, hdf }) => (
                <Bdi key={p}>
                  <span style={{ color: PARTICLE_STYLE[p].color }}>
                    <strong>{p}</strong>: IMR {imr.s_c_percent.toFixed(2)}% / HDF {hdf.s_c_percent.toFixed(2)}%
                  </span>
                </Bdi>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="takeaway-line" style={{ fontSize: '21px' }}>
        آسیب اولیه و بار تجمعی با دوز خطی‌اند؛ پاسخ مدل اشباع‌شونده است (برای <Bdi>Fe IMR-90</Bdi>: از <Bdi>21.52%</Bdi> در <Bdi>0.5 Gy</Bdi> به <Bdi>61.92%</Bdi> در <Bdi>4 Gy</Bdi>).
      </div>
    </div>
  );
}
