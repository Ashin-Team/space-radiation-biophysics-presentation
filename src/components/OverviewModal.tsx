import { useEffect, useRef, useState } from 'react';
import { ASSET_MANIFEST } from '../data/assetManifest';
import { CHAPTER_META, SLIDES } from '../data/slides';
import type { ChapterId, SlideDefinition } from '../data/slides';
import { formatSlideNumber, resolveAssetUrl } from '../utils/formatFa';
import { Bdi } from './Bdi';

interface OverviewModalProps {
  open: boolean;
  currentSlideIndex: number;
  theme: 'dark' | 'light';
  reducedMotion: boolean;
  onToggleTheme: () => void;
  onToggleReducedMotion: () => void;
  onSelectSlide: (index: number) => void;
  onClose: () => void;
}

const CHAPTER_ORDER: ChapterId[] = ['opening', 'anita', 'fatemeh', 'sina'];

const ASSET_BY_ID = new Map(ASSET_MANIFEST.map((a) => [a.id, a]));

function SlideCardPreview({ slide }: { slide: SlideDefinition }) {
  const accent =
    slide.chapter === 'anita'
      ? 'var(--sand)'
      : slide.chapter === 'fatemeh'
        ? 'var(--sage)'
        : slide.chapter === 'sina'
          ? 'var(--sand)'
          : 'var(--ink)';

  const imageAsset = slide.assetIds
    .map((id) => ASSET_BY_ID.get(id))
    .find((a) => a && a.path.startsWith('assets/'));

  if (imageAsset) {
    const isPaper = imageAsset.path.includes('papers/');
    return (
      <div
        className="overview-thumb"
        style={{
          background: isPaper ? 'var(--paper)' : '#FFFFFF',
          borderInlineStart: `3px solid ${accent}`,
          padding: '4px',
        }}
      >
        <img
          src={resolveAssetUrl(imageAsset.path)}
          alt={slide.title}
          loading="lazy"
          style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block' }}
        />
      </div>
    );
  }

  const kindBadge = slide.usesThree
    ? 'صحنه سه‌بعدی تعاملی'
    : slide.chapter === 'sina'
      ? 'چارچوب مدل ریاضی'
      : 'طرح‌واره تحلیلی';

  return (
    <div
      className="overview-thumb"
      style={{
        borderInlineStart: `3px solid ${accent}`,
        padding: '8px 12px',
        justifyContent: 'space-between',
        background: 'var(--surface)',
      }}
    >
      <span style={{ fontSize: '13px', color: accent, fontWeight: 600 }}>{kindBadge}</span>
      <span
        style={{
          fontSize: '20px',
          fontWeight: 700,
          color: 'var(--rule-strong)',
          fontVariantNumeric: 'tabular-nums',
        }}
      >
        {formatSlideNumber(slide.index)}
      </span>
    </div>
  );
}

export function OverviewModal({
  open,
  currentSlideIndex,
  theme,
  reducedMotion,
  onToggleTheme,
  onToggleReducedMotion,
  onSelectSlide,
  onClose,
}: OverviewModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    if (open) closeBtnRef.current?.focus();
  }, [open]);

  if (!open) return null;

  const copyLink = async (slideId: string) => {
    const url = `${window.location.origin}${window.location.pathname}#/slide/${slideId}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopiedId(slideId);
      window.setTimeout(() => setCopiedId((prev) => (prev === slideId ? null : prev)), 1800);
    } catch {
      window.location.hash = `#/slide/${slideId}`;
    }
  };

  return (
    <div
      className="overlay-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="overview-panel" role="dialog" aria-modal="true" aria-label="فهرست و کنترل‌های ارائه">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '16px',
            flexWrap: 'wrap',
            borderBottom: '1px solid var(--rule-quiet)',
            paddingBottom: '14px',
          }}
        >
          <div>
            <div style={{ fontSize: '15px', color: 'var(--sand)', fontWeight: 600 }}>
              فهرست ۳۳ صحنه — نمای یکپارچه گروه
            </div>
            <div style={{ fontSize: '15px', color: 'var(--ink-2)', marginTop: '4px' }}>
              بعدی: <Bdi>← / Space / PageDown</Bdi> | قبلی: <Bdi>→ / PageUp</Bdi> | ابتدا/انتها:{' '}
              <Bdi>Home / End</Bdi> | منابع: <Bdi>S</Bdi> | فهرست: <Bdi>G</Bdi> | بازنشانی: <Bdi>R</Bdi> | تمام‌صفحه:{' '}
              <Bdi>F</Bdi>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
            <button type="button" className="chrome-btn" onClick={onToggleTheme} aria-pressed={theme === 'light'}>
              {theme === 'dark' ? 'حالت روشن پروژکتور' : 'حالت تیره زغالی'}
            </button>
            <button type="button" className="chrome-btn" onClick={onToggleReducedMotion} aria-pressed={reducedMotion}>
              {reducedMotion ? 'انیمیشن محدود: فعال' : 'انیمیشن محدود: غیرفعال'}
            </button>
            <button ref={closeBtnRef} type="button" className="chrome-btn" onClick={onClose}>
              بستن (Esc)
            </button>
          </div>
        </div>

        {CHAPTER_ORDER.map((ch) => {
          const meta = CHAPTER_META[ch];
          const groupSlides = SLIDES.filter((s) => s.chapter === ch);
          return (
            <section key={ch} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <h3 style={{ margin: 0, fontSize: '20px', color: 'var(--sand)' }}>{meta.label}</h3>
                <span style={{ fontSize: '15px', color: 'var(--ink-2)' }}>
                  ارائه‌دهنده: {meta.speaker} |{' '}
                  {groupSlides.length === 1 ? `اسلاید ${meta.range}` : `اسلایدهای ${meta.range}`}
                </span>
              </div>
              <div className="overview-grid">
                {groupSlides.map((s) => {
                  const isCurrent = s.index === currentSlideIndex;
                  return (
                    <div
                      key={s.id}
                      className={`overview-card ${isCurrent ? 'current' : ''}`}
                      onClick={() => {
                        onSelectSlide(s.index);
                        onClose();
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          onSelectSlide(s.index);
                          onClose();
                        }
                      }}
                      role="button"
                      tabIndex={0}
                      aria-current={isCurrent ? 'page' : undefined}
                    >
                      <SlideCardPreview slide={s} />
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '6px' }}>
                        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                          <span style={{ fontSize: '14px', color: 'var(--sand)', fontWeight: 700 }}>
                            {formatSlideNumber(s.index)}
                          </span>
                          {isCurrent ? (
                            <span
                              style={{
                                fontSize: '12px',
                                fontWeight: 700,
                                color: 'var(--bg)',
                                background: 'var(--sand)',
                                padding: '1px 7px',
                                borderRadius: '3px',
                              }}
                            >
                              اسلاید فعلی
                            </span>
                          ) : null}
                        </div>
                        <button
                          type="button"
                          className="chrome-btn"
                          style={{ fontSize: '12px', padding: '2px 7px' }}
                          onClick={(e) => {
                            e.stopPropagation();
                            copyLink(s.id);
                          }}
                        >
                          {copiedId === s.id ? 'کپی شد' : 'لینک'}
                        </button>
                      </div>
                      <div style={{ fontSize: '16px', fontWeight: 600, lineHeight: 1.4 }}>{s.title}</div>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
