import { useEffect, useState } from 'react';
import { Bdi } from '../components/Bdi';
import { EvidencePlate, type RoiBox } from '../components/EvidencePlate';
import type { SlideProps } from './types';

type RoiKey = 'full' | 'early' | 'late';

const ROIS: Record<RoiKey, { label: string; roi: RoiBox | null }> = {
  full: { label: 'نمای کامل', roi: null },
  early: {
    label: 'قله ساعت ۱',
    roi: { leftPct: 24, topPct: 12, widthPct: 18, heightPct: 76, labelFa: 'ساعت ۱ — قله اولیه پروتون', zoomScale: 1.6 },
  },
  late: {
    label: 'ماندگاری ۸–۱۲ ساعت',
    roi: { leftPct: 68, topPct: 38, widthPct: 29, heightPct: 52, labelFa: 'ساعت ۸ تا ۱۲ — ماندگاری کربن', zoomScale: 1.6 },
  },
};

export function Slide10KineticScore({ resetToken }: SlideProps) {
  const [roiKey, setRoiKey] = useState<RoiKey>('full');

  useEffect(() => {
    setRoiKey('full');
  }, [resetToken]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between', gap: '12px' }}>
      <div className="slide-header anim-enter" style={{ marginBottom: '2px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
          <h1 className="slide-title">ترمیم؛ همه آسیب‌ها با یک سرعت رفع نمی‌شوند</h1>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {(Object.keys(ROIS) as RoiKey[]).map((k) => (
              <button
                key={k}
                type="button"
                className="stage-action-btn"
                aria-pressed={roiKey === k}
                onClick={() => setRoiKey(k)}
                style={{ fontSize: '17px', padding: '6px 12px' }}
              >
                {ROIS[k].label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Shallow biological repair strip */}
      <div
        className="slide-grid-3col anim-stagger-1"
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr 1fr',
          gap: '16px',
          border: '1px solid var(--rule-quiet)',
          background: 'var(--surface)',
          padding: '12px 18px',
          fontSize: '19px',
          lineHeight: 1.45,
        }}
      >
        <div>
          <strong style={{ color: 'var(--sand)' }}>
            مسیر <Bdi>NHEJ</Bdi>{':\u200F'}
          </strong>{' '}
          اتصال دو انتها بدون الگوی همولوگ؛ در بخش‌های مختلف چرخه فعال و{' '}
          <span style={{ color: 'var(--ink)' }}>همیشه خطادار نیست</span>.
        </div>
        <div>
          <strong style={{ color: 'var(--sage)' }}>
            مسیر <Bdi>HR</Bdi>{':\u200F'}
          </strong>{' '}
          با الگوی کروماتید خواهری عمدتاً در <Bdi>S/G2</Bdi>؛ دقت بالاتر اما{' '}
          <span style={{ color: 'var(--ink)' }}>کاملاً عاری از خطا نیست</span>.
        </div>
        <div>
          <strong style={{ color: 'var(--ink)' }}>سه پیامد مفهومی ضایعه</strong>: ترمیم صحیح، ترمیم اشتباه، آسیب باقی‌مانده (مفاهیمی جدا از مؤلفه سریع/آهسته).
        </div>
      </div>

      {/* Dominant measured time-series plate */}
      <div
        style={{
          flex: 1,
          minHeight: 0,
          display: 'grid',
          gridTemplateColumns: '1.32fr 0.68fr',
          gap: '24px',
          alignItems: 'stretch',
        }}
        className="slide-grid-2col"
      >
        <EvidencePlate
          assetPath="assets/papers/fig02_oizumi_2020_fig3b_53bp1_foci.png"
          altFa="نمودار میله‌ای حذف کانون‌های 53BP1 در Oizumi 2020 شکل 3B پس از ۱ Gy"
          epistemicKind="empirical"
          sourceLabelFa="Oizumi et al., 2020 شکل 3B — کانون‌های 53BP1 (خطا: SD)"
          roi={ROIS[roiKey].roi}
          captionFa="مقایسه میانگین 53BP1 foci/cell در کنترل ۰ Gy و ساعت‌های ۱، ۲، ۴، ۸ و ۱۲ پس از ۱ Gy."
          className="anim-stagger-2"
        />

        <div className="anim-stagger-3" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '12px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div style={{ borderInlineStart: '3px solid var(--sand)', paddingInlineStart: '14px' }}>
              <div style={{ fontSize: '21px', fontWeight: 700, color: 'var(--sand)' }}>دامنه اولیه (ساعت ۱)</div>
              <div style={{ fontSize: '19px', color: 'var(--ink-2)' }}>
                پروتون در ساعت ۱ کانون بیشتری نشان می‌دهد؛ ارتفاع نخستین میله به‌تنهایی پیچیدگی آسیب را تعیین نمی‌کند.
              </div>
            </div>

            <div style={{ borderInlineStart: '3px solid var(--sand)', paddingInlineStart: '14px' }}>
              <div style={{ fontSize: '21px', fontWeight: 700, color: 'var(--sand)' }}>دم زمانی دیرتر (۸ تا ۱۲ ساعت)</div>
              <div style={{ fontSize: '19px', color: 'var(--ink-2)' }}>
                کربن در ساعت‌های دیرتر افت کمتری دارد و کانون‌های بیشتری حفظ می‌کند.
              </div>
            </div>

            <div
              style={{
                border: '1px solid var(--rule-strong)',
                background: 'var(--surface)',
                padding: '12px 14px',
                fontSize: '18px',
                lineHeight: 1.55,
              }}
            >
              <strong style={{ color: 'var(--sage)' }}>
                مشاهده مکمل <Bdi>Asaithamby</Bdi>{':\u200F'}
              </strong>{' '}
              حدود <Bdi>70%</Bdi> کانون‌های سه‌نشانگری <Bdi>Fe</Bdi> و حدود{' '}
              <Bdi>27%</Bdi> نمونه متناظر <Bdi>Si</Bdi> در مؤلفه آهسته برازش قرار گرفتند (مربوط به زیرمجموعه کانون‌های سنجیده‌شده، نه احتمال عمومی هر ضایعه).
            </div>
          </div>

          <div className="takeaway-line" style={{ fontSize: '22px' }}>
            تداوم آسیب و پیام <Bdi>DDR</Bdi> می‌تواند سرنوشت سلول را تغییر دهد.
          </div>
        </div>
      </div>
    </div>
  );
}
