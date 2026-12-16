import { Bdi } from '../components/Bdi';
import { EvidencePlate, type RoiBox } from '../components/EvidencePlate';
import type { SlideProps } from './types';

export function Slide09ArchivePlate({ cue }: SlideProps) {
  let roi: RoiBox | null = null;
  if (cue === 1) {
    roi = {
      leftPct: 60,
      topPct: 71,
      widthPct: 39,
      heightPct: 15,
      labelFa: 'Fe (1 Gy)، ۳۰ دقیقه — Merge و Venn',
      zoomScale: 1.85,
    };
  } else if (cue === 2) {
    roi = {
      leftPct: 60,
      topPct: 31,
      widthPct: 39,
      heightPct: 15,
      labelFa: 'Si (1 Gy)، ۳۰ دقیقه — Merge و Venn',
      zoomScale: 1.85,
    };
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between' }}>
      <div className="slide-header" style={{ marginBottom: '12px' }}>
        <h1 className="slide-title">شواهد تجربی آسیب خوشه‌ای</h1>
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
          sourceLabelFa="شکل ۱ گزارش (صفحه ۳) — Asaithamby et al., 2011 (شکل S1A)"
          roi={roi}
          captionFa="HT1080 پس از ۱ Gy؛ ردیف‌های Mock، ۱۰ دقیقه، ۳۰ دقیقه و ۲۴ ساعت برای Si و Fe."
        />

        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '14px' }}>
          {/* Fluorescence channel key */}
          <div style={{ border: '1px solid var(--rule-quiet)', background: 'var(--surface)', padding: '16px 18px' }}>
            <div style={{ fontSize: '21px', fontWeight: 700, color: 'var(--sand)', marginBottom: '10px' }}>
              نشانگرهای غیرمستقیم تصویر
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '20px' }}>
              <div><span style={{ color: '#D96EDB', fontWeight: 700 }}>■</span> <Bdi>53BP1</Bdi> (ارغوانی): پاسخ <Bdi>DSB</Bdi></div>
              <div><span style={{ color: '#52C46B', fontWeight: 700 }}>■</span> <Bdi>EGFP-XRCC1</Bdi> (سبز): ترمیم <Bdi>SSB</Bdi></div>
              <div><span style={{ color: '#E35B5B', fontWeight: 700 }}>■</span> <Bdi>hOGG1</Bdi> (قرمز): باز اکسیدشده</div>
            </div>
          </div>

          {/* Cue-focused scientific interpretation */}
          <div style={{ borderInlineStart: '3px solid var(--sand)', paddingInlineStart: '16px', fontSize: '22px', lineHeight: 1.6 }}>
            {cue === 0 ? (
              <span>
                ستون <Bdi>Merge</Bdi> و نمودارهای ون، هم‌پوشانی فضایی سه پاسخ پروتئینی را در یک کانون نشان می‌دهند.
              </span>
            ) : cue === 1 ? (
              <span>
                در <Bdi>Fe 30 min</Bdi>، هم‌مکانی سه‌گانه در کانون‌های سنجیده‌شده برجسته‌تر از <Bdi>Si</Bdi> است.
              </span>
            ) : cue === 2 ? (
              <span>
                در <Bdi>Si 30 min</Bdi> با همان ضریب بزرگ‌نمایی، سهم هم‌مکانی سه‌گانه کمتر از آهن دیده می‌شود.
              </span>
            ) : (
              <span>
                در <Bdi>24 h</Bdi> نیز کانون‌های هم‌مکان آهن ماندگاری بیشتری دارند که با دشواری ترمیم سازگار است.
              </span>
            )}
          </div>

          <div className="caveat-line">
            درصدهای نمودار ون بر پایه شمارش کانون‌های مرجع مقاله‌اند؛ نه درصد کل سلول‌های آسیب‌دیده و نه نسبت <Bdi>C_z</Bdi> در مدل ریاضی <Bdi>F03</Bdi>.
          </div>
        </div>
      </div>
    </div>
  );
}
