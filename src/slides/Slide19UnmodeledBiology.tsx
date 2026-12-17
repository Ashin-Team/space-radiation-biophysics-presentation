import { Bdi } from '../components/Bdi';
import { EvidencePlate } from '../components/EvidencePlate';
import { SvgLtr, SvgTextFa } from '../components/SvgText';
import type { SlideProps } from './types';

export function Slide19UnmodeledBiology(_props: SlideProps) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between', gap: '12px' }}>
      <div className="slide-header anim-enter" style={{ marginBottom: '2px' }}>
        <h1 className="slide-title">چرا پاسخ پیری فقط به <Bdi>DSB</Bdi> محدود نیست؟</h1>
      </div>

      <div
        style={{
          flex: 1,
          minHeight: 0,
          display: 'grid',
          gridTemplateColumns: '0.88fr 1.12fr',
          gap: '26px',
          alignItems: 'stretch',
        }}
        className="slide-grid-2col"
      >
        {/* Right: Restrained conceptual 4-element schematic */}
        <div
          className="anim-stagger-1"
          style={{
            border: '1px solid var(--rule-strong)',
            borderRadius: 'var(--radius-card)',
            background: 'var(--bg)',
            padding: '20px',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            minHeight: 0,
          }}
        >
          <div style={{ fontSize: '19px', color: 'var(--ink-2)' }}>
            شماتیک مفهومی فرآیندهای هم‌زمان (خط‌چین: خارج از دامنه صریح مدل کمی کنونی)
          </div>

          <div style={{ flex: 1, minHeight: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg viewBox="0 0 740 430" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" role="img" aria-label="شماتیک فرآیندهای آسیب DNA، استرس اکسیداتیو، ISR و ترشح SASP">
            <ellipse cx="425" cy="215" rx="258" ry="175" fill="var(--surface)" stroke="var(--rule-strong)" strokeWidth="2" />
            <SvgTextFa x="425" y="64" fill="var(--ink-2)" fontSize="20" textAnchor="middle">سلول پرتودیده</SvgTextFa>

            {/* 1. DNA damage / DDR (modeled) */}
            <g>
              <rect x="330" y="96" width="190" height="74" fill="var(--bg)" stroke="var(--sand)" strokeWidth="2.5" />
              <SvgTextFa x="425" y="130" fill="var(--sand)" fontSize="21" fontWeight="700" textAnchor="middle">
                آسیب <SvgLtr>DNA / DDR</SvgLtr>
              </SvgTextFa>
              <SvgTextFa x="425" y="156" fill="var(--ink)" fontSize="16" textAnchor="middle">
                وارد مدل کمی می‌شود
              </SvgTextFa>
            </g>

            {/* 2. Oxidative & metabolic stress (unmodeled) */}
            <g>
              <rect x="466" y="218" width="192" height="76" fill="var(--bg)" stroke="var(--sage)" strokeWidth="2" strokeDasharray="6 4" />
              <SvgTextFa x="562" y="250" fill="var(--sage)" fontSize="19" fontWeight="700" textAnchor="middle">
                استرس اکسیداتیو
              </SvgTextFa>
              <SvgTextFa x="562" y="278" fill="var(--ink-2)" fontSize="16" textAnchor="middle">
                متابولیسم و <SvgLtr>NADPH</SvgLtr>
              </SvgTextFa>
            </g>

            {/* 3. Integrated Stress Response (ISR, unmodeled) */}
            <g>
              <rect x="200" y="218" width="218" height="76" fill="var(--bg)" stroke="var(--error)" strokeWidth="2" strokeDasharray="6 4" />
              <SvgTextFa x="309" y="250" fill="var(--error)" fontSize="19" fontWeight="700" textAnchor="middle">
                پاسخ استرس یکپارچه
              </SvgTextFa>
              <SvgTextFa x="309" y="278" fill="var(--ink-2)" fontSize="16" textAnchor="middle">
                تنظیم ترجمه (<SvgLtr>ISR</SvgLtr>)
              </SvgTextFa>
            </g>

            {/* 4. SASP secretion */}
            <g>
              <circle cx="84" cy="215" r="56" fill="var(--surface)" stroke="var(--sage)" strokeWidth="2" strokeDasharray="6 4" />
              <SvgTextFa x="84" y="220" fill="var(--ink)" fontSize="19" fontWeight="700" textAnchor="middle">سلول مجاور</SvgTextFa>
              <line x1="168" y1="205" x2="144" y2="205" stroke="var(--sand)" strokeWidth="2.5" strokeDasharray="4 3" />
              <line x1="168" y1="225" x2="144" y2="225" stroke="var(--sand)" strokeWidth="2.5" strokeDasharray="4 3" />
              <SvgTextFa x="155" y="146" fill="var(--sand)" fontSize="18" fontWeight="700" textAnchor="middle">
                ترشح <SvgLtr>SASP</SvgLtr>
              </SvgTextFa>
            </g>
            </svg>
          </div>

          <div style={{ fontSize: '20px', fontWeight: 700, color: 'var(--error)', borderInlineStart: '3px solid var(--error)', paddingInlineStart: '12px' }}>
            مسیرهای مکمل بالا در مدل کمی کنونی به‌طور صریح شبیه‌سازی نشده‌اند.
          </div>
        </div>

        {/* Left: Actual Pitcher ISR heatmap + balanced compact cards + caveat */}
        <div className="anim-stagger-2" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '14px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', flex: '1 1 auto', minHeight: 0, justifyContent: 'center' }}>
            <EvidencePlate
              assetPath="assets/papers/fig06_pitcher_2025_fig2f_isr_heatmap.png"
              altFa="نقشه حرارتی پاسخ استرس یکپارچه ISR در HDF پس از ۴ Gy از Pitcher شکل 2f"
              epistemicKind="empirical"
              sourceLabelFa="Pitcher et al., 2025 شکل 2f — HDF توده‌ای (4 Gy)"
              captionFa="قرمز: افزایش و آبی: کاهش Log2(FC vs Mock)؛ بیان ژن سنجش مستقیم غلظت ROS یا فعالیت مسیر نیست."
            />
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '14px',
              flex: '0 0 auto',
            }}
            className="slide-grid-2col"
          >
            <div style={{ border: '1px solid var(--rule-quiet)', background: 'var(--surface)', padding: '14px 16px', fontSize: '19px', lineHeight: 1.6 }}>
              <strong style={{ color: 'var(--sage)' }}>تفکیک دو بافتار <Bdi>RNA-seq</Bdi>:</strong> در تک‌سلولی <Bdi>IMR-90</Bdi> (<Bdi>4 Gy</Bdi>)،{' '}
              <Bdi>23</Bdi> خوشه رونویسی متمایز دیده شد (نه ۲۳ نوع قطعی پیری)، در حالی که نقشه حرارتی بالا داده توده‌ای <Bdi>HDF</Bdi> است.
            </div>
            <div style={{ border: '1px solid var(--rule-quiet)', background: 'var(--surface)', padding: '14px 16px', fontSize: '19px', lineHeight: 1.6 }}>
              <strong style={{ color: 'var(--sand)' }}>متابولیسم، <Bdi>NADPH</Bdi> و <Bdi>SASP</Bdi>:</strong> غنی‌شدن مسیرهای <Bdi>NADPH</Bdi> می‌تواند پاسخ سازشی آنتی‌اکسیدانی باشد؛ پاسخ به محیط ترشحی و داروهای هدف‌گیرنده نیز به نوع تابش و سلول وابسته بود.
            </div>
          </div>

          <div className="takeaway-line" style={{ fontSize: '23px' }}>
            آیا تعداد شکست‌های دو‌رشته‌ای و تاریخچه ترمیم برای تخمین این شاخص کافی است؟
          </div>
        </div>
      </div>
    </div>
  );
}
