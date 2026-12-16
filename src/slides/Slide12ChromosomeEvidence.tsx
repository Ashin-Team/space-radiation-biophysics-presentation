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
              background: 'var(--bg)',
              padding: '14px 16px',
            }}
          >
            <svg viewBox="0 0 540 88" width="100%" height="80" role="img" aria-label="شماتیک شکست، کروموزوم دی‌سنتریک و حلقوی">
              <line x1="40" y1="14" x2="72" y2="54" stroke="var(--ink-2)" strokeWidth="4" />
              <line x1="72" y1="14" x2="40" y2="54" stroke="var(--ink-2)" strokeWidth="4" />
              <SvgTextFa x="56" y="78" fill="var(--ink-2)" fontSize="16" textAnchor="middle">طبیعی</SvgTextFa>

              <line x1="160" y1="14" x2="192" y2="54" stroke="var(--sand)" strokeWidth="4" />
              <line x1="192" y1="14" x2="177" y2="33" stroke="var(--sand)" strokeWidth="4" />
              <line x1="169" y1="43" x2="160" y2="54" stroke="var(--error)" strokeWidth="4" />
              <SvgTextFa x="176" y="78" fill="var(--sand)" fontSize="16" textAnchor="middle">شکست</SvgTextFa>

              <line x1="290" y1="28" x2="365" y2="28" stroke="var(--error)" strokeWidth="4.5" />
              <circle cx="308" cy="28" r="5" fill="var(--ink)" />
              <circle cx="347" cy="28" r="5" fill="var(--ink)" />
              <SvgTextFa x="328" y="78" fill="var(--error)" fontSize="16" textAnchor="middle">دی‌سنتریک</SvgTextFa>

              <circle cx="468" cy="32" r="18" fill="none" stroke="var(--error)" strokeWidth="4" />
              <circle cx="450" cy="32" r="4" fill="var(--ink)" />
              <SvgTextFa x="468" y="78" fill="var(--error)" fontSize="16" textAnchor="middle">حلقوی</SvgTextFa>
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
