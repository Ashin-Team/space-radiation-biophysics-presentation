import { useEffect, useState } from 'react';
import { Bdi } from '../components/Bdi';
import { EvidencePlate, type RoiBox } from '../components/EvidencePlate';
import { SvgTextFa } from '../components/SvgText';
import type { SlideProps } from './types';

export function Slide12ChromosomeEvidence({ resetToken }: SlideProps) {
  const [highlightZero, setHighlightZero] = useState(false);

  useEffect(() => {
    setHighlightZero(false);
  }, [resetToken]);

  const roi: RoiBox | null = highlightZero
    ? {
        leftPct: 24,
        topPct: 68,
        widthPct: 11,
        heightPct: 24,
        labelFa: 'ستون صفر ناهنجاری آهن (~۲۲٪)',
        zoomScale: 1.75,
      }
    : null;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between', gap: '12px' }}>
      <div className="slide-header anim-enter" style={{ marginBottom: '4px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
          <h1 className="slide-title">ورود به تقسیم با آسیب باقی‌مانده</h1>
          <button
            type="button"
            className="stage-action-btn"
            aria-pressed={highlightZero}
            onClick={() => setHighlightZero((v) => !v)}
            style={{ fontSize: '17px', padding: '6px 14px' }}
          >
            {highlightZero ? 'نمای کامل هیستوگرام' : 'برجسته‌سازی ستون صفر آهن (~۲۲٪)'}
          </button>
        </div>
      </div>

      <div
        style={{
          flex: 1,
          minHeight: 0,
          display: 'grid',
          gridTemplateColumns: '1.25fr 0.75fr',
          gap: '28px',
          alignItems: 'stretch',
        }}
        className="slide-grid-2col"
      >
        <EvidencePlate
          assetPath="assets/papers/fig03_asaithamby_2011_s3c_aberrations.png"
          altFa="هیستوگرام درصد سلول‌های میتوزی بر حسب تعداد ناهنجاری کروموزومی در Asaithamby شکل S3C"
          epistemicKind="empirical"
          sourceLabelFa="Asaithamby et al., 2011 شکل S3C — فقط سلول‌های میتوزی"
          roi={roi}
          captionFa="مخرج کسر: سلول‌های متافازی واردشده به میتوز پس از ۱ Gy (نه کل جمعیت سلول‌های پرتودیده)."
          className="anim-stagger-1"
        />

        <div className="anim-stagger-2" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '14px' }}>
          <div style={{ borderInlineStart: '3px solid var(--sage)', paddingInlineStart: '16px', fontSize: '21px', lineHeight: 1.55 }}>
            در آهن (<Bdi>1 Gy</Bdi>) به طور متوسط حدود <Bdi>۲</Bdi> ناهنجاری در هر سلول میتوزی مشاهده شد، در حالی که برای گاما، اکسیژن و سیلیکون حدود <Bdi>۰٫۵</Bdi> بود.
          </div>

          {/* Zero-bin complement argument */}
          <div
            style={{
              border: '1px solid var(--sand)',
              background: 'var(--surface)',
              padding: '16px 18px',
            }}
          >
            <div style={{ fontSize: '20px', fontWeight: 700, color: 'var(--sand)', marginBottom: '10px' }}>
              خوانش متمم از میله صفر ناهنجاری در نمونه میتوزی آهن
            </div>
            <div style={{ display: 'flex', height: '36px', border: '1px solid var(--rule-strong)', overflow: 'hidden' }}>
              <div
                style={{
                  width: '22%',
                  background: 'var(--sage-soft)',
                  borderInlineEnd: '2px solid var(--sand)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '16px',
                  fontWeight: 700,
                }}
              >
                ~۲۲٪ (۰)
              </div>
              <div
                style={{
                  width: '78%',
                  background: 'var(--error-soft)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '17px',
                  fontWeight: 700,
                  color: 'var(--error)',
                }}
              >
                حدود ۷۸٪ دارای دست‌کم یک ناهنجاری
              </div>
            </div>
            <div style={{ fontSize: '16px', color: 'var(--ink-2)', marginTop: '8px' }}>
              مخرج مشترک هر دو بخش: نمونه میتوزی بررسی‌شده (نزدیک به ۸۰٪ در داده‌های مقاله).
            </div>
          </div>

          {/* Structural chromosome aberration schematic */}
          <div
            style={{
              border: '1px solid var(--rule-quiet)',
              borderRadius: 'var(--radius-card)',
              background: 'var(--bg)',
              padding: '14px 16px',
            }}
          >
            <svg viewBox="0 0 540 138" width="100%" height="130" role="img" aria-label="شماتیک شکست، کروموزوم دی‌سنتریک و حلقوی">
              {/* Normal */}
              <line x1="40" y1="18" x2="78" y2="76" stroke="var(--ink-2)" strokeWidth="4.5" strokeLinecap="round" />
              <line x1="78" y1="18" x2="40" y2="76" stroke="var(--ink-2)" strokeWidth="4.5" strokeLinecap="round" />
              <circle cx="59" cy="47" r="5" fill="var(--ink)" />
              <SvgTextFa x="59" y="114" fill="var(--ink-2)" fontSize="18" fontWeight="600" textAnchor="middle">طبیعی</SvgTextFa>

              {/* Break */}
              <line x1="158" y1="18" x2="196" y2="76" stroke="var(--sand)" strokeWidth="4.5" strokeLinecap="round" />
              <line x1="196" y1="18" x2="180" y2="43" stroke="var(--sand)" strokeWidth="4.5" strokeLinecap="round" />
              <line x1="170" y1="58" x2="158" y2="76" stroke="var(--error)" strokeWidth="4.5" strokeLinecap="round" />
              <circle cx="177" cy="47" r="5" fill="var(--ink)" />
              <SvgTextFa x="177" y="114" fill="var(--sand)" fontSize="18" fontWeight="600" textAnchor="middle">شکست</SvgTextFa>

              {/* Dicentric */}
              <line x1="278" y1="47" x2="376" y2="47" stroke="var(--error)" strokeWidth="5" strokeLinecap="round" />
              <circle cx="304" cy="47" r="6.5" fill="var(--ink)" />
              <circle cx="350" cy="47" r="6.5" fill="var(--ink)" />
              <SvgTextFa x="327" y="114" fill="var(--error)" fontSize="18" fontWeight="600" textAnchor="middle">دی‌سنتریک</SvgTextFa>

              {/* Ring */}
              <circle cx="468" cy="47" r="26" fill="none" stroke="var(--error)" strokeWidth="4.5" />
              <circle cx="442" cy="47" r="5.5" fill="var(--ink)" />
              <SvgTextFa x="468" y="114" fill="var(--error)" fontSize="18" fontWeight="600" textAnchor="middle">حلقوی</SvgTextFa>
            </svg>
          </div>

          <div className="takeaway-line" style={{ fontSize: '21px' }}>
            ناهنجاری ساختاری کروموزوم با جهش نقطه‌ای یک ژن یکی نیست؛ تقسیم با آسیب نیز با پیری یکی نیست.
          </div>
        </div>
      </div>
    </div>
  );
}
