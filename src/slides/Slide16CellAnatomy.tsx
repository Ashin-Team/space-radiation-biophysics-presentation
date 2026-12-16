import { Bdi } from '../components/Bdi';
import { EvidencePlate, type RoiBox } from '../components/EvidencePlate';
import type { SlideProps } from './types';

export function Slide16CellAnatomy({ cue }: SlideProps) {
  let roi: RoiBox | null = null;
  if (cue === 1) {
    roi = { leftPct: 54, topPct: 24, widthPct: 44, heightPct: 38, labelFa: 'بخش توقف چرخه (p16/p21/RB)', zoomScale: 1.65 };
  } else if (cue === 2) {
    roi = { leftPct: 14, topPct: 54, widthPct: 48, heightPct: 40, labelFa: 'لیزوزوم، SA-β-Gal و Lamin B1', zoomScale: 1.65 };
  } else if (cue === 3) {
    roi = { leftPct: 3, topPct: 25, widthPct: 36, heightPct: 42, labelFa: 'فنوتیپ ترشحی (SASP)', zoomScale: 1.65 };
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between', gap: '12px' }}>
      <div className="slide-header" style={{ marginBottom: '4px' }}>
        <h1 className="slide-title">پیری سلولی یک نشانه منفرد نیست</h1>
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
          sourceLabelFa="شکل ۴ گزارش (صفحه ۷) — González-Gualda et al., 2021 شکل ۱ (شماتیک مروری، نه داده تجربی)"
          roi={roi}
          captionFa="حضور همه ویژگی‌ها در هر سلول الزامی نیست؛ این تصویر نمای مروری است نه داده خام."
        />

        {/* Editorial annotation column with numbered leader categories from Table 2 */}
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '16px' }}>
          <div style={{ fontSize: '21px', color: 'var(--ink-2)', lineHeight: 1.5 }}>
            راهنمای <Bdi>González-Gualda</Bdi> (جدول ۲ گزارش) ارزیابی هم‌زمان سه دسته شواهد مکمل را پیشنهاد می‌کند:
          </div>

          {[
            {
              num: '۱',
              active: cue === 1,
              title: 'توقف چرخه و کاهش تکثیر',
              ex: 'کاهش Ki-67 یا ورود EdU/BrdU، تغییر p21 و p16',
              note: 'تضمین پایدار بودن توقف در مقایسه با سلول تکثیرشونده',
            },
            {
              num: '۲',
              active: cue === 2,
              title: 'تغییرات ساختاری و لیزوزومی',
              ex: 'افزایش SA-β-Gal، تغییر شکل یا کاهش Lamin B1',
              note: 'Lamin B1 نشانگر ساختاری غشای هسته است، نه سنجش مستقیم تکثیر مانند Ki-67',
            },
            {
              num: '۳',
              active: cue === 3,
              title: 'نشانگرهای وابسته به زمینه',
              ex: 'DDR (γ-H2AX / 53BP1)، ROS یا SASP متناسب با زمینه',
              note: 'پاسخ به آسیب و تغییر محیط سلول متناسب با عامل القاکننده',
            },
          ].map((cat) => (
            <div
              key={cat.num}
              style={{
                borderInlineStart: `3px solid ${cat.active ? 'var(--sand)' : 'var(--rule-strong)'}`,
                background: cat.active ? 'var(--sand-soft)' : 'var(--surface)',
                padding: '14px 18px',
                transition: 'all 260ms var(--ease-calm)',
              }}
            >
              <div style={{ fontSize: '23px', fontWeight: 700, color: cat.active ? 'var(--sand)' : 'var(--ink)' }}>
                {cat.num}. {cat.title}
              </div>
              <div style={{ fontSize: '19px', color: 'var(--ink)', marginTop: '4px' }}>{cat.ex}</div>
              <div style={{ fontSize: '17px', color: 'var(--ink-2)', marginTop: '4px' }}>{cat.note}</div>
            </div>
          ))}

          <div className="takeaway-line" style={{ fontSize: '23px' }}>
            هیچ نشانگر واحدی برای تمام انواع پیری کافی نیست.
          </div>
        </div>
      </div>
    </div>
  );
}
