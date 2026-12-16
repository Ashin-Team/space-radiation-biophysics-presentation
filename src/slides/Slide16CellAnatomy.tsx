import { useEffect, useState } from 'react';
import { Bdi } from '../components/Bdi';
import { EvidencePlate, type RoiBox } from '../components/EvidencePlate';
import type { SlideProps } from './types';

type CatKey = 'all' | 'cycle' | 'lyso' | 'context';

const CAT_ROIS: Record<CatKey, { label: string; roi: RoiBox | null }> = {
  all: { label: 'نمای کامل', roi: null },
  cycle: {
    label: '۱. توقف چرخه',
    roi: { leftPct: 54, topPct: 24, widthPct: 44, heightPct: 38, labelFa: 'توقف چرخه (p16/p21/RB)', zoomScale: 1.65 },
  },
  lyso: {
    label: '۲. لیزوزوم و Lamin B1',
    roi: { leftPct: 14, topPct: 54, widthPct: 48, heightPct: 40, labelFa: 'لیزوزوم، SA-β-Gal و Lamin B1', zoomScale: 1.65 },
  },
  context: {
    label: '۳. فنوتیپ ترشحی و DDR',
    roi: { leftPct: 3, topPct: 25, widthPct: 36, heightPct: 42, labelFa: 'فنوتیپ ترشحی (SASP)', zoomScale: 1.65 },
  },
};

export function Slide16CellAnatomy({ resetToken }: SlideProps) {
  const [selected, setSelected] = useState<CatKey>('all');

  useEffect(() => {
    setSelected('all');
  }, [resetToken]);

  const categories: Array<{
    key: Exclude<CatKey, 'all'>;
    num: string;
    title: string;
    ex: string;
    note: string;
  }> = [
    {
      key: 'cycle',
      num: '۱',
      title: 'توقف چرخه و کاهش تکثیر',
      ex: 'کاهش Ki-67 یا ورود EdU/BrdU، تغییر p21 و p16',
      note: 'تضمین پایدار بودن توقف در مقایسه با سلول تکثیرشونده',
    },
    {
      key: 'lyso',
      num: '۲',
      title: 'تغییرات ساختاری و لیزوزومی',
      ex: 'افزایش SA-β-Gal، تغییر شکل یا کاهش Lamin B1',
      note: 'Lamin B1 نشانگر ساختاری غشای هسته است، نه سنجش مستقیم تکثیر مانند Ki-67',
    },
    {
      key: 'context',
      num: '۳',
      title: 'نشانگرهای وابسته به زمینه',
      ex: 'DDR (γ-H2AX / 53BP1)، ROS یا SASP متناسب با زمینه',
      note: 'پاسخ به آسیب و تغییر محیط سلول متناسب با عامل القاکننده',
    },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between', gap: '12px' }}>
      <div className="slide-header anim-enter" style={{ marginBottom: '4px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
          <h1 className="slide-title">پیری سلولی یک نشانه منفرد نیست</h1>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {(Object.keys(CAT_ROIS) as CatKey[]).map((k) => (
              <button
                key={k}
                type="button"
                className="stage-action-btn"
                aria-pressed={selected === k}
                onClick={() => setSelected(k)}
                style={{ fontSize: '17px', padding: '6px 12px' }}
              >
                {CAT_ROIS[k].label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div
        style={{
          flex: 1,
          minHeight: 0,
          display: 'grid',
          gridTemplateColumns: '1.15fr 0.85fr',
          gap: '32px',
          alignItems: 'stretch',
        }}
        className="slide-grid-2col"
      >
        <EvidencePlate
          assetPath="assets/papers/fig04_gonzalez_gualda_2021_fig1_senescence.png"
          altFa="شماتیک مروری González-Gualda شکل ۱ برای ویژگی‌های چندگانه پیری سلولی"
          epistemicKind="review-schematic"
          sourceLabelFa="González-Gualda et al., 2021 شکل ۱ — شماتیک مروری (نه داده تجربی)"
          roi={CAT_ROIS[selected].roi}
          captionFa="حضور همه ویژگی‌ها در هر سلول الزامی نیست؛ این تصویر نمای مروری است نه داده خام."
          className="anim-stagger-1"
        />

        <div className="anim-stagger-2" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '14px' }}>
          <div style={{ fontSize: '21px', color: 'var(--ink-2)', lineHeight: 1.5 }}>
            چارچوب <Bdi>González-Gualda</Bdi> ارزیابی هم‌زمان سه دسته شواهد مکمل را پیشنهاد می‌کند:
          </div>

          {categories.map((cat) => {
            const active = selected === cat.key;
            return (
              <button
                key={cat.num}
                type="button"
                onClick={() => setSelected((prev) => (prev === cat.key ? 'all' : cat.key))}
                style={{
                  textAlign: 'right',
                  border: 'none',
                  borderInlineStart: `3px solid ${active ? 'var(--sand)' : 'var(--rule-strong)'}`,
                  background: active ? 'var(--sand-soft)' : 'var(--surface)',
                  padding: '14px 18px',
                  cursor: 'pointer',
                  transition: 'all 220ms var(--ease-calm)',
                }}
              >
                <div style={{ fontSize: '22px', fontWeight: 700, color: active ? 'var(--sand)' : 'var(--ink)' }}>
                  {cat.num}. {cat.title}
                </div>
                <div style={{ fontSize: '19px', color: 'var(--ink)', marginTop: '4px' }}>{cat.ex}</div>
                <div style={{ fontSize: '17px', color: 'var(--ink-2)', marginTop: '4px' }}>{cat.note}</div>
              </button>
            );
          })}

          <div className="takeaway-line" style={{ fontSize: '22px' }}>
            هیچ نشانگر واحدی برای تمام انواع پیری سلولی کافی نیست.
          </div>
        </div>
      </div>
    </div>
  );
}
