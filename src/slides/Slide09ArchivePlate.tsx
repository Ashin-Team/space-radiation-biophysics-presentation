import { useEffect, useState } from 'react';
import { Bdi } from '../components/Bdi';
import { EvidencePlate, type RoiBox } from '../components/EvidencePlate';
import type { SlideProps } from './types';

type RoiKey = 'full' | 'fe30' | 'si30' | 'fe24';

const ROI_PRESETS: Record<RoiKey, { label: string; roi: RoiBox | null; note: string }> = {
  full: {
    label: 'نمای کامل',
    roi: null,
    note: 'ستون Merge و نمودارهای ون، هم‌پوشانی فضایی سه پاسخ پروتئینی را در ردیف‌های کنترل و زمان‌های ۱۰ دقیقه، ۳۰ دقیقه و ۲۴ ساعت مقایسه می‌کنند.',
  },
  fe30: {
    label: 'آهن (Fe) · ۳۰ دقیقه',
    roi: {
      leftPct: 60,
      topPct: 71,
      widthPct: 39,
      heightPct: 14,
      labelFa: 'Fe (1 Gy)، ۳۰ دقیقه — Merge و Venn',
      zoomScale: 1.85,
    },
    note: 'در Fe (1 Gy) در ۳۰ دقیقه، هم‌مکانی سه‌گانه در کانون‌های سنجیده‌شده برجسته‌تر از سیلیکون دیده می‌شود.',
  },
  si30: {
    label: 'سیلیسیم (Si) · ۳۰ دقیقه',
    roi: {
      leftPct: 60,
      topPct: 29,
      widthPct: 39,
      heightPct: 14,
      labelFa: 'Si (1 Gy)، ۳۰ دقیقه — Merge و Venn',
      zoomScale: 1.85,
    },
    note: 'در Si (1 Gy) در ۳۰ دقیقه، سهم کانون‌های سه‌نشانگری مشترک نسبت به آهن کمتر است.',
  },
  fe24: {
    label: 'آهن (Fe) · ۲۴ ساعت',
    roi: {
      leftPct: 60,
      topPct: 86,
      widthPct: 39,
      heightPct: 14,
      labelFa: 'Fe (1 Gy)، ۲۴ ساعت — ماندگاری دیرتر',
      zoomScale: 1.85,
    },
    note: 'در ۲۴ ساعت نیز کانون‌های هم‌مکان آهن ماندگاری بیشتری نسبت به سیلیکون دارند که با دشواری ترمیم سازگار است.',
  },
};

export function Slide09ArchivePlate({ resetToken }: SlideProps) {
  const [roiKey, setRoiKey] = useState<RoiKey>('full');

  useEffect(() => {
    setRoiKey('full');
  }, [resetToken]);

  const current = ROI_PRESETS[roiKey];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between', gap: '10px' }}>
      <div className="slide-header anim-enter" style={{ marginBottom: '4px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
          <h1 className="slide-title">شواهد تجربی آسیب خوشه‌ای</h1>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {(Object.keys(ROI_PRESETS) as RoiKey[]).map((k) => (
              <button
                key={k}
                type="button"
                className="stage-action-btn"
                aria-pressed={roiKey === k}
                onClick={() => setRoiKey(k)}
                style={{ fontSize: '17px', padding: '6px 12px' }}
              >
                {ROI_PRESETS[k].label}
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
          gridTemplateColumns: '1.35fr 0.65fr',
          gap: '28px',
          alignItems: 'stretch',
        }}
        className="slide-grid-2col"
      >
        <EvidencePlate
          assetPath="assets/papers/fig01_asaithamby_2011_s1a_colocalization.png"
          altFa="تصویر هم‌مکانی سه‌نشانگر 53BP1 و EGFP-XRCC1 و hOGG1 در HT1080 پس از ۱ Gy برای Si و Fe"
          epistemicKind="empirical"
          sourceLabelFa="Asaithamby et al., 2011 — پنل هم‌مکانی S1A (HT1080، 1 Gy)"
          roi={current.roi}
          captionFa={
            <>
              <Bdi>HT1080</Bdi> پس از <Bdi>1 Gy</Bdi>؛ ردیف‌های <Bdi>Mock</Bdi>، ۱۰ دقیقه، ۳۰ دقیقه و ۲۴ ساعت برای{' '}
              <Bdi>Si</Bdi> و <Bdi>Fe</Bdi>.
            </>
          }
          className="anim-stagger-1"
        />

        <div className="anim-stagger-2" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '14px' }}>
          {/* Fluorescence channel key */}
          <div style={{ border: '1px solid var(--rule-quiet)', background: 'var(--surface)', padding: '16px 18px' }}>
            <div style={{ fontSize: '21px', fontWeight: 700, color: 'var(--sand)', marginBottom: '10px' }}>
              نشانگرهای غیرمستقیم تصویر
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '20px' }}>
              <div>
                <span style={{ color: 'var(--ch-53bp1)', fontWeight: 700 }}>■</span>{' '}
                <Bdi>53BP1</Bdi> (ارغوانی): پاسخ <Bdi>DSB</Bdi>
              </div>
              <div>
                <span style={{ color: 'var(--ch-xrcc1)', fontWeight: 700 }}>■</span>{' '}
                <Bdi>EGFP-XRCC1</Bdi> (سبز): ترمیم <Bdi>SSB</Bdi>
              </div>
              <div>
                <span style={{ color: 'var(--ch-hogg1)', fontWeight: 700 }}>■</span>{' '}
                <Bdi>hOGG1</Bdi> (قرمز): باز اکسیدشده
              </div>
            </div>
          </div>

          <div style={{ borderInlineStart: '3px solid var(--sand)', paddingInlineStart: '16px', fontSize: '22px', lineHeight: 1.65 }}>
            {current.note}
          </div>

          <div className="caveat-line">
            درصدهای نمودار ون بر پایه شمارش کانون‌های مرجع مقاله‌اند؛ معادل درصد کل سلول‌های آسیب‌دیده یا نسبت خوشه‌ای{' '}
            <Bdi>
              C<sub>z</sub>
            </Bdi>{' '}
            در مدل ریاضی نیستند.
          </div>
        </div>
      </div>
    </div>
  );
}
