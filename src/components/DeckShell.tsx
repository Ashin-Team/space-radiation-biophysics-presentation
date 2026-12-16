import { useCallback, useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import type { SlideDefinition } from '../data/slides';
import { CHAPTER_META, SLIDES } from '../data/slides';
import { formatSlideNumber } from '../utils/formatFa';
import { OverviewModal } from './OverviewModal';
import { SourceDrawer } from './SourceDrawer';

interface DeckShellProps {
  slide: SlideDefinition;
  cue: number;
  resetToken: number;
  theme: 'dark' | 'light';
  reducedMotion: boolean;
  onSetCue: (cue: number) => void;
  onGoToSlide: (index: number, initialCue?: number) => void;
  onResetSlide: () => void;
  onToggleTheme: () => void;
  onToggleReducedMotion: () => void;
  children: ReactNode;
}

const STAGE_W = 1920;
const STAGE_H = 1080;

export function DeckShell({
  slide,
  cue,
  theme,
  reducedMotion,
  onSetCue,
  onGoToSlide,
  onResetSlide,
  onToggleTheme,
  onToggleReducedMotion,
  children,
}: DeckShellProps) {
  const [scale, setScale] = useState(1);
  const [isMobile, setIsMobile] = useState(false);
  const [overviewOpen, setOverviewOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const viewportRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const computeLayout = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      if (w < 768) {
        setIsMobile(true);
        setScale(1);
      } else {
        setIsMobile(false);
        setScale(Math.min(w / STAGE_W, h / STAGE_H));
      }
    };
    computeLayout();
    window.addEventListener('resize', computeLayout);
    return () => window.removeEventListener('resize', computeLayout);
  }, []);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const stepForward = useCallback(() => {
    if (cue < slide.cueCount) {
      onSetCue(cue + 1);
    } else if (slide.index < SLIDES.length) {
      onGoToSlide(slide.index + 1, 0);
    }
  }, [cue, slide.cueCount, slide.index, onSetCue, onGoToSlide]);

  const stepBackward = useCallback(() => {
    if (cue > 0) {
      onSetCue(cue - 1);
    } else if (slide.index > 1) {
      const prev = SLIDES[slide.index - 2];
      onGoToSlide(prev.index, prev.cueCount);
    }
  }, [cue, slide.index, onSetCue, onGoToSlide]);

  const skipNextSlide = useCallback(() => {
    if (slide.index < SLIDES.length) {
      onGoToSlide(slide.index + 1, 0);
    }
  }, [slide.index, onGoToSlide]);

  const skipPrevSlide = useCallback(() => {
    if (slide.index > 1) {
      onGoToSlide(slide.index - 1, 0);
    }
  }, [slide.index, onGoToSlide]);

  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await (viewportRef.current ?? document.documentElement).requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Fullscreen denied or unsupported; ignore safely
    }
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || target?.isContentEditable) {
        return;
      }

      if (e.key === 'Escape') {
        if (overviewOpen) {
          e.preventDefault();
          setOverviewOpen(false);
        } else if (drawerOpen) {
          e.preventDefault();
          setDrawerOpen(false);
        }
        return;
      }

      if (overviewOpen || drawerOpen) {
        return;
      }

      if (e.key === 'g' || e.key === 'G' || e.key === 'o' || e.key === 'O') {
        e.preventDefault();
        setOverviewOpen(true);
        return;
      }
      if (e.key === 's' || e.key === 'S' || e.key === 'n' || e.key === 'N') {
        e.preventDefault();
        setDrawerOpen(true);
        return;
      }
      if (e.key === 'r' || e.key === 'R') {
        e.preventDefault();
        onResetSlide();
        return;
      }
      if (e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        toggleFullscreen();
        return;
      }
      if (e.key === 'Home') {
        e.preventDefault();
        onGoToSlide(1, 0);
        return;
      }
      if (e.key === 'End') {
        e.preventDefault();
        onGoToSlide(SLIDES.length, 0);
        return;
      }

      // Deterministic forward/backward mapping independent of CSS mirroring:
      // PageDown / Space / ArrowDown / ArrowLeft (forward in RTL reading flow) or ArrowRight?
      // Contract: document one unambiguous behavior — ArrowLeft advances in RTL, ArrowRight goes back;
      // OR wait: clickers send PageDown/ArrowRight. Let's make Space/PageDown/ArrowDown advance,
      // PageUp/ArrowUp reverse, and let's follow standard RTL PowerPoint/Keynote: ArrowLeft = next, ArrowRight = prev,
      // wait: standard presenter remotes send PageDown/PageUp or Right/Left! Wait: let's check what happens if someone
      // presses ArrowRight vs ArrowLeft — let's document clearly in Overview:
      // ArrowRight / PageDown / Space / ArrowDown -> Next (since standard Windows/USB clickers send ArrowRight / PageDown!)
      // ArrowLeft / PageUp / ArrowUp -> Previous.
      if (e.key === 'PageDown' || e.key === 'ArrowDown' || e.key === 'ArrowRight' || e.key === ' ') {
        if (e.key === ' ' && tag === 'button') return;
        e.preventDefault();
        if (e.shiftKey) {
          skipNextSlide();
        } else {
          stepForward();
        }
      } else if (e.key === 'PageUp' || e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
        e.preventDefault();
        if (e.shiftKey) {
          skipPrevSlide();
        } else {
          stepBackward();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    overviewOpen,
    drawerOpen,
    stepForward,
    stepBackward,
    skipNextSlide,
    skipPrevSlide,
    onResetSlide,
    onGoToSlide,
    toggleFullscreen,
  ]);

  const chapterMeta = CHAPTER_META[slide.chapter];
  const isQuietCover = slide.index === 1;
  const chapterProgressLabel =
    slide.chapter === 'anita'
      ? 'فصل ۱ از ۳'
      : slide.chapter === 'fatemeh'
        ? 'فصل ۲ از ۳'
        : slide.chapter === 'sina'
          ? 'فصل ۳ از ۳'
          : '';

  return (
    <div ref={viewportRef} className="deck-viewport">
      <div
        className={`deck-stage-frame ${isMobile ? 'mobile-reflow' : ''}`}
        style={
          isMobile
            ? undefined
            : {
                transform: `scale(${scale})`,
              }
        }
      >
        {/* Minimal top speaker indicator */}
        {!isQuietCover ? (
          <header className="deck-topbar">
            <div className="deck-topbar-speaker">
              <span className="chapter-rule" aria-hidden="true" />
              <span style={{ color: 'var(--ink)', fontWeight: 600 }}>{slide.speaker}</span>
              <span className="deck-topbar-chapter">{chapterMeta.label}</span>
            </div>
            <div className="deck-topbar-chapter">{chapterProgressLabel}</div>
          </header>
        ) : null}

        <main className="deck-stage-content" aria-live="polite">
          {children}
        </main>

        {/* Minimal footer navigation & cue controls */}
        <footer className="deck-footer" aria-label="کنترل‌های اسلاید">
          <div className="deck-footer-controls">
            <button
              type="button"
              className="chrome-btn"
              onClick={stepBackward}
              disabled={slide.index === 1 && cue === 0}
              aria-label="گام یا اسلاید قبلی"
            >
              قبلی
            </button>
            <button
              type="button"
              className="chrome-btn desktop-only-btn"
              onClick={skipPrevSlide}
              disabled={slide.index === 1}
              aria-label="اسلاید قبلی مستقیم"
              title="پرش به اسلاید قبلی (Shift+←)"
            >
              »
            </button>

            <span className="slide-counter">
              {formatSlideNumber(slide.index)} / {formatSlideNumber(SLIDES.length)}
            </span>

            <button
              type="button"
              className="chrome-btn desktop-only-btn"
              onClick={skipNextSlide}
              disabled={slide.index === SLIDES.length}
              aria-label="اسلاید بعدی مستقیم"
              title="پرش به اسلاید بعدی (Shift+→)"
            >
              «
            </button>
            <button
              type="button"
              className="chrome-btn"
              onClick={stepForward}
              disabled={slide.index === SLIDES.length && cue === slide.cueCount}
              aria-label="گام یا اسلاید بعدی"
            >
              بعدی
            </button>

            {slide.cueCount > 0 ? (
              <div className="cue-pips" role="group" aria-label="گام‌های نمایش صحنه">
                {Array.from({ length: slide.cueCount + 1 }, (_, i) => (
                  <button
                    key={i}
                    type="button"
                    className={`cue-pip ${i === cue ? 'active' : i < cue ? 'visited' : ''}`}
                    onClick={() => onSetCue(i)}
                    aria-label={slide.cueLabels[i] ?? `گام ${i + 1}`}
                    title={slide.cueLabels[i] ?? `گام ${i + 1}`}
                  />
                ))}
              </div>
            ) : null}
          </div>

          <div className="deck-footer-meta">
            {!isQuietCover ? (
              <button
                type="button"
                className="chrome-btn desktop-only-btn"
                onClick={onResetSlide}
                title="بازنشانی حالت صحنه (R)"
              >
                بازنشانی
              </button>
            ) : null}
            <button
              type="button"
              className="chrome-btn"
              onClick={() => setDrawerOpen(true)}
              aria-expanded={drawerOpen}
              title="منابع و یادداشت علمی (S)"
            >
              منابع
            </button>
            <button
              type="button"
              className="chrome-btn"
              onClick={() => setOverviewOpen(true)}
              aria-expanded={overviewOpen}
              title="فهرست ۳۳ صحنه و تنظیمات (G)"
            >
              فهرست
            </button>
            <button
              type="button"
              className="chrome-btn desktop-only-btn"
              onClick={toggleFullscreen}
              aria-pressed={isFullscreen}
              title="تمام‌صفحه (F)"
            >
              {isFullscreen ? 'خروج تمام‌صفحه' : 'تمام‌صفحه'}
            </button>
          </div>
        </footer>
      </div>

      <SourceDrawer slide={slide} open={drawerOpen} onClose={() => setDrawerOpen(false)} />
      <OverviewModal
        open={overviewOpen}
        currentSlideIndex={slide.index}
        theme={theme}
        reducedMotion={reducedMotion}
        onToggleTheme={onToggleTheme}
        onToggleReducedMotion={onToggleReducedMotion}
        onSelectSlide={(idx) => onGoToSlide(idx, 0)}
        onClose={() => setOverviewOpen(false)}
      />
    </div>
  );
}
