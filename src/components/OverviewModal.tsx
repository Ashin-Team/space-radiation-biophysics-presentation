import { useEffect, useRef, useState } from 'react';
import { CHAPTER_META, SLIDES } from '../data/slides';
import type { ChapterId, SlideDefinition } from '../data/slides';
import { formatSlideNumber } from '../utils/formatFa';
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

function MiniComposition({ slide }: { slide: SlideDefinition }) {
  const accent =
    slide.chapter === 'anita'
      ? 'var(--sand)'
      : slide.chapter === 'fatemeh'
        ? 'var(--sage)'
        : slide.chapter === 'sina'
          ? 'var(--sand)'
          : 'var(--ink)';

  if (slide.assetIds.some((id) => id.startsWith('paper-'))) {
    return (
      <svg viewBox="0 0 160 64" width="100%" height="100%" aria-hidden="true">
        <rect x="14" y="10" width="76" height="44" fill="var(--paper)" stroke="var(--rule-strong)" strokeWidth="1" />
        <rect x="20" y="18" width="12" height="28" fill="var(--sage)" opacity="0.7" />
        <rect x="36" y="26" width="12" height="20" fill={accent} opacity="0.85" />
        <rect x="52" y="14" width="12" height="32" fill="var(--paper-ink)" opacity="0.75" />
        <line x1="102" y1="20" x2="146" y2="20" stroke={accent} strokeWidth="2" />
        <line x1="102" y1="30" x2="138" y2="30" stroke="var(--ink-2)" strokeWidth="1.5" />
        <line x1="102" y1="40" x2="130" y2="40" stroke="var(--rule-strong)" strokeWidth="1.5" />
      </svg>
    );
  }
  if (slide.index >= 25 && slide.index <= 33) {
    return (
      <svg viewBox="0 0 160 64" width="100%" height="100%" aria-hidden="true">
        <line x1="18" y1="50" x2="142" y2="50" stroke="var(--rule-strong)" strokeWidth="1.2" />
        <line x1="18" y1="12" x2="18" y2="50" stroke="var(--rule-strong)" strokeWidth="1.2" />
        <path
          d={
            slide.index === 32
              ? 'M 22 48 L 136 14'
              : 'M 20 46 C 48 16, 92 18, 138 14'
          }
          fill="none"
          stroke={accent}
          strokeWidth="2"
        />
        <circle cx="62" cy="28" r="3" fill="var(--sage)" />
        <circle cx="102" cy="20" r="3" fill="var(--error)" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 160 64" width="100%" height="100%" aria-hidden="true">
      <circle cx="44" cy="32" r="16" fill="none" stroke="var(--sage)" strokeWidth="1.5" />
      <path d="M 22 42 Q 62 24 138 20" fill="none" stroke={accent} strokeWidth="2" />
      <line x1="78" y1="36" x2="138" y2="36" stroke="var(--rule-strong)" strokeWidth="1.5" />
      <line x1="78" y1="44" x2="120" y2="44" stroke="var(--rule-quiet)" strokeWidth="1.5" />
    </svg>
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
              کلیدها: <Bdi>← / →</Bdi> یا <Bdi>Space / PageDown</Bdi> (گام و اسلاید)،{' '}
              <Bdi>Shift+←/→</Bdi> (پرش اسلاید)، <Bdi>S</Bdi> (منابع)، <Bdi>G</Bdi> (فهرست)،{' '}
              <Bdi>R</Bdi> (بازنشانی)، <Bdi>F</Bdi> (تمام‌صفحه)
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
                  ارائه‌دهنده: {meta.speaker} | اسلایدهای {meta.range}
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
                      <div className="overview-thumb">
                        <MiniComposition slide={s} />
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontSize: '14px', color: 'var(--sand)', fontWeight: 700 }}>
                          {formatSlideNumber(s.index)}
                        </span>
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
