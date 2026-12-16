import { Bdi } from '../components/Bdi';
import { EvidencePlate, type RoiBox } from '../components/EvidencePlate';
import type { SlideProps } from './types';

export function Slide18ExperimentMatrix({ cue }: SlideProps) {
  let roi: RoiBox | null = null;
  if (cue === 1) {
    roi = { leftPct: 16, topPct: 48, widthPct: 19, heightPct: 45, labelFa: 'IMR-90: 0.5 Si کمتر از 0.5 γ', zoomScale: 1.65 };
  } else if (cue === 2) {
    roi = { leftPct: 64, topPct: 40, widthPct: 24, heightPct: 54, labelFa: 'HDF: پاسخ بالای Fe و H و کنترل غیرصفر', zoomScale: 1.55 };
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between', gap: '12px' }}>
      <div className="slide-header" style={{ marginBottom: '2px' }}>
        <h1 className="slide-title"><Bdi>Pitcher</Bdi>: از پرتودهی تا اندازه‌گیری روز چهاردهم</h1>
      </div>

      {/* Upper band: Compact Experimental Design Matrix */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1.2fr 1fr 1fr',
          gap: '14px',
          border: '1px solid var(--rule-strong)',
          background: 'var(--surface)',
          padding: '12px 18px',
          fontSize: '19px',
        }}
        className="slide-grid-3col"
      >
        <div>
          <div style={{ color: 'var(--sand)', fontWeight: 700 }}>دو رده فیبروبلاست</div>
          <div><Bdi>IMR-90</Bdi> (ریه جنینی) و <Bdi>HDF</Bdi> (اولیه پوست)</div>
        </div>
        <div>
          <div style={{ color: 'var(--sand)', fontWeight: 700 }}>کنترل و چهار نوع تابش</div>
          <div><Bdi>Mock</Bdi> + گاما، <Bdi>H</Bdi>، <Bdi>Si</Bdi> و <Bdi>Fe</Bdi> در <Bdi>0.5</Bdi> و <Bdi>4 Gy</Bdi></div>
        </div>
        <div>
          <div style={{ color: 'var(--sand)', fontWeight: 700 }}>پرتودهی حاد → روز ۱۴</div>
          <div>پایش ۱۴ روزه پس از پرتودهی (نه تابش پیوسته ۱۴ روزه)</div>
        </div>
        <div>
          <div style={{ color: 'var(--sand)', fontWeight: 700 }}>تکرار و خطا</div>
          <div><Bdi>N = 2</Bdi> آزمایش مستقل؛ خطاها <Bdi>SEM</Bdi></div>
        </div>
      </div>

      {/* Lower plate: Unmodified Pitcher Fig 1f and 1g */}
      <div
        style={{
          flex: 1,
          minHeight: 0,
          display: 'grid',
          gridTemplateColumns: '1.35fr 0.65fr',
          gap: '24px',
          alignItems: 'stretch',
        }}
        className="slide-grid-2col"
      >
        <EvidencePlate
          assetPath="assets/papers/fig05_pitcher_2025_fig1fg_sagal.png"
          altFa="پنل‌های f و g شکل ۱ مقاله Pitcher: درصد سلول‌های SA-beta-Gal مثبت در IMR-90 و HDF در روز ۱۴"
          epistemicKind="empirical"
          sourceLabelFa="شکل ۵ گزارش (صفحه ۸) — Pitcher et al., 2025 شکل‌های 1f و 1g (CC BY-NC-ND 4.0)"
          roi={roi}
          captionFa="مخرج: همه هسته‌های شمارش‌شده (Hoechst)؛ داده‌های ورودی مدل از روی میله‌ها به‌صورت تقریبی خوانده شده‌اند."
        />

        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '12px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '20px', lineHeight: 1.55 }}>
            <div style={{ borderInlineStart: `3px solid ${cue === 1 ? 'var(--sand)' : 'var(--rule-quiet)'}`, paddingInlineStart: '14px' }}>
              <strong style={{ color: 'var(--sand)' }}>استثنای <Bdi>Si</Bdi> در دوز <Bdi>0.5 Gy</Bdi>:</strong> در هر دو رده سلولی، پاسخ مثبت سیلیکون در <Bdi>0.5 Gy</Bdi> از گاما کمتر است (برخلاف این تصور ساده که هر یونی همیشه بالاتر است).
            </div>
            <div style={{ borderInlineStart: `3px solid ${cue === 2 ? 'var(--sand)' : 'var(--rule-quiet)'}`, paddingInlineStart: '14px' }}>
              <strong style={{ color: 'var(--sage)' }}>پاسخ <Bdi>H</Bdi> و <Bdi>Fe</Bdi> و کنترل غیرصفر:</strong> در <Bdi>HDF</Bdi> خط پایه <Bdi>Mock ≈ 19%</Bdi> و <Bdi>Fe 0.5 Gy ≈ 62.5%</Bdi> بسیار برجسته است.
            </div>
            <div style={{ fontSize: '18px', color: 'var(--ink-2)' }}>
              شواهد همراه مقاله: کاهش توان پاساژ، تغییر شکل سلول و افزایش بقایای سلولی (محدودیت <Bdi>N = 2</Bdi>؛ دوزهای <Bdi>0.5</Bdi> و <Bdi>4 Gy</Bdi> معادل حدود مواجهه فضا نیستند).
            </div>
          </div>

          <div className="takeaway-line" style={{ fontSize: '22px' }}>
            همین شاخص در روز ۱۴، مبنای کالیبراسیون و ارزیابی مدل است.
          </div>
        </div>
      </div>
    </div>
  );
}
