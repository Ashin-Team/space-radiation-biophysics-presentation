import { useEffect, useMemo, useRef, useState } from 'react';
import { Bdi } from '../components/Bdi';
import { MathBlock } from '../components/MathBlock';
import { getTimeCourse } from '../data/researchSelectors';
import { DECK_SPEAKERS_LINE_FA } from '../data/slides';
import {
  CoverCinemaScene,
  type CoverPlaybackSnapshot,
} from '../scenes/cover/CoverCinemaScene';
import { COVER_CAPTIONS } from '../scenes/cover/coverTimeline';
import type { SlideProps } from './types';

function isWebGlDisabledByQuery(): boolean {
  if (typeof window === 'undefined') return true;
  const searchParams = new URLSearchParams(window.location.search);
  if (searchParams.get('nowebgl') === '1' || searchParams.get('webgl') === '0') {
    return true;
  }
  const hashQueryIndex = window.location.hash.indexOf('?');
  if (hashQueryIndex !== -1) {
    const hashParams = new URLSearchParams(window.location.hash.slice(hashQueryIndex + 1));
    if (hashParams.get('nowebgl') === '1' || hashParams.get('webgl') === '0') {
      return true;
    }
  }
  return false;
}

const CHAPTER_CARDS: ReadonlyArray<{
  num: 1 | 2 | 3;
  faNum: string;
  target: number;
  title: string;
  meta: string;
  accent: string;
}> = [
  {
    num: 1,
    faNum: '۰۱',
    target: 2,
    title: 'تابش و آسیب اولیه',
    meta: 'آنیتا · اسلایدهای ۲ تا ۱۰',
    accent: 'var(--sand)',
  },
  {
    num: 2,
    faNum: '۰۲',
    target: 11,
    title: 'پاسخ زیستی و پیری',
    meta: 'فاطمه · اسلایدهای ۱۱ تا ۱۹',
    accent: 'var(--sage)',
  },
  {
    num: 3,
    faNum: '۰۳',
    target: 20,
    title: 'مدل و آزمون فرضیه',
    meta: 'سینا · اسلایدهای ۲۰ تا ۳۳',
    accent: 'var(--sand)',
  },
];

function renderCaptionTitle(index: number) {
  const cap = COVER_CAPTIONS[index];
  if (index === 2) {
    return (
      <>
        برخورد مستقیم به <Bdi>DNA</Bdi>، شکست دورشته‌ای و تجمع پاسخ ترمیم
      </>
    );
  }
  if (index === 3) {
    return (
      <>
        تاریخچه ترمیم سلول به منحنی <Bdi>N(t)</Bdi> و انتگرال بار آسیب <Bdi>B(t)</Bdi> تبدیل می‌شود
      </>
    );
  }
  return cap.title;
}

function renderCaptionEyebrow(index: number) {
  if (index === 2) {
    return (
      <>
        پرده ۳ · درون هسته سلول و مارپیچ <Bdi>DNA</Bdi>
      </>
    );
  }
  return COVER_CAPTIONS[index].eyebrow;
}

function CoverStaticFallbackSvg() {
  const { curveD, areaD, slowD } = useMemo(() => {
    const rows = getTimeCourse('IMR-90', 'Fe')
      .filter((r) => r.time_h <= 48)
      .sort((a, b) => a.time_h - b.time_h);
    const n0 = rows[0]?.n0_dsb_per_cell || 96.17;
    const mapX = (t: number) => 110 + (t / 48) * 660;
    const mapY = (norm: number) => 690 - norm * 420;
    const totalPts = rows.map(
      (r, idx) => `${idx === 0 ? 'M' : 'L'} ${mapX(r.time_h).toFixed(1)} ${mapY(r.n_remaining_dsb_per_cell / n0).toFixed(1)}`
    );
    const slowPts = rows.map(
      (r, idx) => `${idx === 0 ? 'M' : 'L'} ${mapX(r.time_h).toFixed(1)} ${mapY(r.n_slow_dsb_per_cell / n0).toFixed(1)}`
    );
    const curve = totalPts.join(' ');
    const lastX = rows.length > 0 ? mapX(rows[rows.length - 1].time_h).toFixed(1) : '770';
    const area = rows.length > 0 ? `${curve} L ${lastX} 690 L 110 690 Z` : '';
    return { curveD: curve, areaD: area, slowD: slowPts.join(' ') };
  }, []);

  return (
    <div className="cover-static-fallback" data-testid="cover-static-fallback">
      <svg
        viewBox="0 0 1920 1080"
        width="100%"
        height="100%"
        preserveAspectRatio="xMidYMid slice"
        role="img"
        aria-label="نمای ایستا از منحنی ترمیم N(t) و انتگرال بار آسیب B(t) برای یون آهن"
      >
        <defs>
          <radialGradient id="coverFallbackGlow" cx="26%" cy="52%" r="44%">
            <stop offset="0%" stopColor="var(--sand)" stopOpacity="0.16" />
            <stop offset="55%" stopColor="var(--sage)" stopOpacity="0.06" />
            <stop offset="100%" stopColor="var(--bg)" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="coverFallbackArea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--sand)" stopOpacity="0.34" />
            <stop offset="100%" stopColor="var(--sand)" stopOpacity="0.03" />
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="1920" height="1080" fill="var(--bg)" />
        <circle cx="480" cy="540" r="520" fill="url(#coverFallbackGlow)" />
        {/* Hairline axes */}
        <line x1="110" y1="690" x2="790" y2="690" stroke="var(--rule-strong)" strokeWidth="1.4" opacity="0.45" />
        <line x1="110" y1="240" x2="110" y2="690" stroke="var(--rule-strong)" strokeWidth="1.4" opacity="0.45" />
        {/* Volumetric area B(t) + curves N(t) and N_s(t) */}
        {areaD ? <path d={areaD} fill="url(#coverFallbackArea)" /> : null}
        {slowD ? (
          <path d={slowD} fill="none" stroke="var(--sage)" strokeWidth="2.4" strokeDasharray="6 6" opacity="0.72" />
        ) : null}
        {curveD ? <path d={curveD} fill="none" stroke="var(--sand)" strokeWidth="3.4" /> : null}
      </svg>
    </div>
  );
}

export function Slide01Threshold({
  reducedMotion,
  resetToken,
  theme,
  onGoToSlide,
}: SlideProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const controllerRef = useRef<CoverCinemaScene | null>(null);
  const prevResetTokenRef = useRef(resetToken);

  const [webglDisabled, setWebglDisabled] = useState<boolean>(() => isWebGlDisabledByQuery());
  const [snap, setSnap] = useState<CoverPlaybackSnapshot>(() => {
    const startQuiet = reducedMotion || isWebGlDisabledByQuery();
    return {
      isPlaying: !startQuiet,
      showCoverOverlay: startQuiet,
      showMathWhisper: false,
      activeCaptionIndex: null,
    };
  });
  const [lastCaptionIndex, setLastCaptionIndex] = useState<number>(0);

  useEffect(() => {
    if (snap.activeCaptionIndex !== null) {
      setLastCaptionIndex(snap.activeCaptionIndex);
    }
  }, [snap.activeCaptionIndex]);

  useEffect(() => {
    if (isWebGlDisabledByQuery()) {
      setWebglDisabled(true);
      setSnap({
        isPlaying: false,
        showCoverOverlay: true,
        showMathWhisper: false,
        activeCaptionIndex: null,
      });
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;

    const resolveDomTheme = (): 'dark' | 'light' =>
      document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';

    let scene: CoverCinemaScene | null = null;
    try {
      scene = new CoverCinemaScene({
        canvas,
        initialTheme: resolveDomTheme(),
        reducedMotion,
        onSnapshot: (next) => setSnap(next),
        onContextLost: () => {
          controllerRef.current?.dispose();
          controllerRef.current = null;
          setWebglDisabled(true);
          setSnap({
            isPlaying: false,
            showCoverOverlay: true,
            showMathWhisper: false,
            activeCaptionIndex: null,
          });
        },
      });
    } catch {
      setWebglDisabled(true);
      setSnap({
        isPlaying: false,
        showCoverOverlay: true,
        showMathWhisper: false,
        activeCaptionIndex: null,
      });
      return;
    }

    controllerRef.current = scene;

    const handleResize = () => {
      if (!canvasRef.current || !controllerRef.current) return;
      controllerRef.current.resize(
        canvasRef.current.clientWidth || 1920,
        canvasRef.current.clientHeight || 1080
      );
    };
    window.addEventListener('resize', handleResize);

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(() => {
        handleResize();
      });
      resizeObserver.observe(canvas.parentElement ?? canvas);
    }

    const observer = new MutationObserver(() => {
      controllerRef.current?.setTheme(resolveDomTheme());
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });

    return () => {
      window.removeEventListener('resize', handleResize);
      resizeObserver?.disconnect();
      observer.disconnect();
      controllerRef.current?.dispose();
      controllerRef.current = null;
    };
  }, [reducedMotion]);

  useEffect(() => {
    controllerRef.current?.setTheme(theme);
  }, [theme]);

  useEffect(() => {
    if (prevResetTokenRef.current !== resetToken) {
      prevResetTokenRef.current = resetToken;
      controllerRef.current?.replay();
    }
  }, [resetToken]);

  const showOverlay = webglDisabled || snap.showCoverOverlay;
  const captionVisible = !webglDisabled && snap.activeCaptionIndex !== null && !showOverlay;
  const captionIdx = snap.activeCaptionIndex ?? lastCaptionIndex;

  return (
    <div className="cover-cinema-root">
      {webglDisabled ? (
        <CoverStaticFallbackSvg />
      ) : (
        <canvas
          ref={canvasRef}
          className="cover-cinema-canvas"
          aria-label="روایت سینمایی سه‌بعدی از تابش کیهانی و سپر مغناطیسی زمین تا بدن انسان، مارپیچ DNA و منحنی ترمیم N(t)"
        />
      )}

      <div
        className={`cover-cinema-vignette ${showOverlay ? 'cover-cinema-vignette--cover' : ''}`}
        aria-hidden="true"
      />

      {/* Act 4 Whispered KaTeX Equation (visible ONLY during p: 0.78 -> 0.89, fades out before Act 5) */}
      {!webglDisabled ? (
        <div
          className={`cover-math-whisper ${snap.showMathWhisper ? 'cover-math-whisper--visible' : ''}`}
          aria-hidden={!snap.showMathWhisper}
        >
          <MathBlock
            size="md"
            tex={String.raw`B(t) = \int_0^t N(u)\,du = N_0 H_z(t)`}
            ariaLabel="معادله بار تجمعی آسیب B(t)"
          />
        </div>
      ) : null}

      {/* Floating Persian Cinema Subtitles (Acts 1–4) */}
      {!webglDisabled ? (
        <div
          className={`cover-cinema-caption ${captionVisible ? '' : 'cover-cinema-caption--hidden'}`}
          aria-hidden={!captionVisible}
        >
          <div className="cover-cinema-caption-eyebrow">{renderCaptionEyebrow(captionIdx)}</div>
          <div className="cover-cinema-caption-title">{renderCaptionTitle(captionIdx)}</div>
          <div className="cover-cinema-caption-sub">{COVER_CAPTIONS[captionIdx].sub}</div>
        </div>
      ) : null}

      {/* Act 5 Gallery Landing: Clean Editorial Cover Overlay (Right 54% in RTL) */}
      <div
        className={`cover-editorial-overlay ${showOverlay ? 'cover-editorial-overlay--visible' : ''}`}
        aria-hidden={!showOverlay}
      >
        <div className="cover-editorial-stack">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div className="cover-editorial-eyebrow">
              <span className="cover-editorial-rule" aria-hidden="true" />
              <span>پژوهش بیوفیزیک پرتو و پیری سلولی</span>
            </div>

            <h1 className="cover-editorial-title">
              بررسی و مدل‌سازی اثر تابش‌های فضایی{' '}
              <br />
              بر آسیب <Bdi>DNA</Bdi>، ترمیم{' '}
              <br />
              و القای پیری سلولی
            </h1>
          </div>

          <div className="cover-editorial-quote">
            آیا تاریخچه ترمیم می‌تواند پیش‌بینی پاسخ پیری را بهتر کند؟
          </div>

          <div className="cover-chapter-grid">
            {CHAPTER_CARDS.map((ch) => (
              <button
                key={ch.target}
                type="button"
                className="cover-chapter-card"
                tabIndex={showOverlay ? 0 : -1}
                style={{
                  borderTop: `3px solid ${ch.accent}`,
                  ['--card-accent' as string]: ch.accent,
                }}
                onClick={() => onGoToSlide(ch.target, 0)}
                onMouseEnter={() => controllerRef.current?.setHoveredChapter(ch.num)}
                onMouseLeave={() => controllerRef.current?.setHoveredChapter(null)}
                onFocus={() => controllerRef.current?.setHoveredChapter(ch.num)}
                onBlur={() => controllerRef.current?.setHoveredChapter(null)}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
                  <span
                    style={{
                      fontSize: '15px',
                      fontWeight: 700,
                      color: ch.accent,
                      background: ch.num === 2 ? 'var(--sage-soft)' : 'var(--sand-soft)',
                      padding: '2px 8px',
                      borderRadius: '3px',
                      fontVariantNumeric: 'tabular-nums',
                    }}
                  >
                    فصل {ch.faNum}
                  </span>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    className="cover-chapter-chevron"
                    style={{ color: ch.accent }}
                    aria-hidden="true"
                  >
                    <polyline
                      points="10,3 5,8 10,13"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <div style={{ fontSize: '20px', fontWeight: 700, color: 'var(--ink)', lineHeight: 1.35 }}>
                  {ch.title}
                </div>
                <div style={{ fontSize: '17px', color: 'var(--ink-2)' }}>{ch.meta}</div>
              </button>
            ))}
          </div>

          <div className="cover-editorial-footer">
            <span style={{ fontSize: '24px', fontWeight: 700, color: 'var(--ink)' }}>
              {DECK_SPEAKERS_LINE_FA}
            </span>
            <span style={{ fontSize: '19px', color: 'var(--ink-2)' }}>۳۳ اسلاید علمی یکپارچه</span>
          </div>
        </div>
      </div>

      {/* Strict Control Minimalism: ONLY Play/Pause + Replay */}
      {!webglDisabled ? (
        <div className="cover-cinema-controls">
          <button
            type="button"
            className="chrome-btn"
            onClick={(e) => {
              e.stopPropagation();
              controllerRef.current?.togglePlay();
              e.currentTarget.blur();
            }}
            aria-label={snap.isPlaying ? 'توقف انیمیشن' : 'پخش انیمیشن'}
            aria-pressed={snap.isPlaying}
          >
            {snap.isPlaying ? (
              <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
                <rect x="2.5" y="2" width="3" height="10" rx="0.8" />
                <rect x="8.5" y="2" width="3" height="10" rx="0.8" />
              </svg>
            ) : (
              <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
                <polygon points="3.5,2 12,7 3.5,12" />
              </svg>
            )}
            <span>{snap.isPlaying ? 'توقف' : 'پخش'}</span>
          </button>

          <button
            type="button"
            className="chrome-btn"
            onClick={(e) => {
              e.stopPropagation();
              controllerRef.current?.replay();
              e.currentTarget.blur();
            }}
            aria-label="پخش مجدد روایت"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M2.2 7a4.8 4.8 0 1 0 1.4-3.4L2.2 5" />
              <polyline points="2.2,2.2 2.2,5 5,5" />
            </svg>
            <span>پخش مجدد</span>
          </button>
        </div>
      ) : null}
    </div>
  );
}
