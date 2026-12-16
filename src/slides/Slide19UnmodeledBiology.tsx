import { Bdi } from '../components/Bdi';
import { EvidencePlate } from '../components/EvidencePlate';
import type { SlideProps } from './types';

export function Slide19UnmodeledBiology({ cue }: SlideProps) {
  const emphasizeDna = cue === 0;
  const emphasizeStress = cue === 1;
  const emphasizeSasp = cue === 2;
  const declareBoundary = cue >= 3;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between', gap: '12px' }}>
      <div className="slide-header" style={{ marginBottom: '2px' }}>
        <h1 className="slide-title">چرا پاسخ پیری فقط به <Bdi>DSB</Bdi> محدود نیست؟</h1>
      </div>

      <div
        style={{
          flex: 1,
          minHeight: 0,
          display: 'grid',
          gridTemplateColumns: '0.92fr 1.08fr',
          gap: '26px',
          alignItems: 'stretch',
        }}
        className="slide-grid-2col"
      >
        {/* Right: Restrained conceptual 4-element schematic */}
        <div
          style={{
            border: '1px solid var(--rule-strong)',
            background: 'var(--bg)',
            padding: '18px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ fontSize: '19px', color: 'var(--ink-2)' }}>
            شماتیک مفهومی فرآیندهای هم‌زمان (نه شبکه علّی کمّی)
          </div>

          <svg viewBox="0 0 740 430" width="100%" height="360" role="img" aria-label="شماتیک فرآیندهای آسیب DNA، استرس اکسیداتیو، ISR و ترشح SASP">
            {/* Irradiated cell */}
            <ellipse cx="420" cy="215" rx="260" ry="175" fill="var(--surface)" stroke="var(--rule-strong)" strokeWidth="2" />
            <text x="420" y="64" fill="var(--ink-2)" fontSize="20" textAnchor="middle">سلول پرتودیده</text>

            {/* 1. DNA damage / DDR (stays solid in V4!) */}
            <g opacity={declareBoundary || emphasizeDna ? 1 : 0.45}>
              <rect x="330" y="100" width="180" height="72" fill="var(--bg)" stroke="var(--sand)" strokeWidth="2.5" />
              <text x="420" y="132" fill="var(--sand)" fontSize="21" fontWeight="700" textAnchor="middle">آسیب DNA / DDR</text>
              <text x="420" y="158" fill="var(--ink-2)" fontSize="16" textAnchor="middle">در V4 مدل می‌شود</text>
            </g>

            {/* 2. Oxidative & metabolic stress */}
            <g opacity={declareBoundary ? 0.28 : emphasizeStress ? 1 : 0.65}>
              <rect x="470" y="218" width="185" height="74" fill="var(--bg)" stroke="var(--sage)" strokeWidth="2" strokeDasharray={declareBoundary ? '5 4' : undefined} />
              <text x="562" y="250" fill="var(--sage)" fontSize="19" fontWeight="700" textAnchor="middle">استرس اکسیداتیو</text>
              <text x="562" y="276" fill="var(--ink-2)" fontSize="16" textAnchor="middle">متابولیسم و NADPH</text>
            </g>

            {/* 3. Integrated Stress Response (ISR) */}
            <g opacity={declareBoundary ? 0.28 : emphasizeStress ? 1 : 0.65}>
              <rect x="200" y="218" width="215" height="74" fill="var(--bg)" stroke="var(--error)" strokeWidth="2" strokeDasharray={declareBoundary ? '5 4' : undefined} />
              <text x="308" y="250" fill="var(--error)" fontSize="19" fontWeight="700" textAnchor="middle">پاسخ استرس یکپارچه</text>
              <text x="308" y="276" fill="var(--ink-2)" fontSize="16" textAnchor="middle">تنظیم ترجمه (ISR)</text>
            </g>

            {/* 4. SASP secretion to neighboring healthy cell */}
            <g opacity={declareBoundary ? 0.28 : emphasizeSasp ? 1 : 0.65}>
              <circle cx="84" cy="215" r="56" fill="var(--surface)" stroke="var(--sage)" strokeWidth="2" strokeDasharray={declareBoundary ? '5 4' : undefined} />
              <text x="84" y="220" fill="var(--ink)" fontSize="19" fontWeight="700" textAnchor="middle">سلول مجاور</text>
              <line x1="168" y1="205" x2="144" y2="205" stroke="var(--sand)" strokeWidth="2.5" strokeDasharray="4 3" />
              <line x1="168" y1="225" x2="144" y2="225" stroke="var(--sand)" strokeWidth="2.5" strokeDasharray="4 3" />
              <text x="165" y="168" fill="var(--sand)" fontSize="18" fontWeight="700" textAnchor="middle">ترشح SASP</text>
            </g>
          </svg>

          {declareBoundary ? (
            <div style={{ fontSize: '21px', fontWeight: 700, color: 'var(--error)', borderInlineStart: '3px solid var(--error)', paddingInlineStart: '12px' }}>
              مسیرهای مکمل در <Bdi>V4</Bdi> به‌طور صریح مدل نشده‌اند.
            </div>
          ) : (
            <div style={{ fontSize: '18px', color: 'var(--ink-2)' }}>
              غنی‌شدن مسیرهای مرتبط با <Bdi>NADPH</Bdi> می‌تواند بیانگر پاسخ سازشی آنتی‌اکسیدانی باشد، نه الزاماً آسیب بیشتر.
            </div>
          )}
        </div>

        {/* Left: Actual Pitcher ISR heatmap + RNA-seq distinction */}
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '12px' }}>
          <EvidencePlate
            assetPath="assets/papers/fig06_pitcher_2025_fig2f_isr_heatmap.png"
            altFa="نقشه حرارتی پاسخ استرس یکپارچه ISR در HDF پس از ۴ Gy از Pitcher شکل 2f"
            epistemicKind="empirical"
            sourceLabelFa="شکل ۶ گزارش (صفحه ۹) — Pitcher 2025 شکل 2f (HDF، توده‌ای، ۴ Gy)"
            captionFa="قرمز: افزایش و آبی: کاهش Log2(FC vs Mock)؛ بیان ژن سنجش مستقیم غلظت ROS یا فعالیت مسیر نیست."
          />

          <div style={{ border: '1px solid var(--rule-quiet)', background: 'var(--surface)', padding: '12px 16px', fontSize: '19px', lineHeight: 1.55 }}>
            <strong style={{ color: 'var(--sage)' }}>تفکیک دو بافتار <Bdi>RNA-seq</Bdi>:</strong> در تک‌سلولی <Bdi>IMR-90</Bdi> (<Bdi>4 Gy</Bdi>)،{' '}
            <Bdi>23</Bdi> خوشه رونویسی متمایز دیده شد (نه ۲۳ نوع قطعی پیری)، در حالی که نقشه حرارتی بالا داده توده‌ای <Bdi>HDF</Bdi> را نشان می‌دهد. پاسخ به محیط ترشحی و داروهای هدف‌گیرنده پیری نیز به نوع تابش و سلول وابسته بود.
          </div>

          <div className="takeaway-line" style={{ fontSize: '23px' }}>
            آیا تعداد شکست‌های دورشته‌ای و تاریخچه ترمیم برای تخمین این شاخص کافی است؟
          </div>
        </div>
      </div>
    </div>
  );
}
