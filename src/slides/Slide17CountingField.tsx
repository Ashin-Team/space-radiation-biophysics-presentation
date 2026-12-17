import { useEffect, useState } from 'react';
import { Bdi } from '../components/Bdi';
import { EpistemicTag } from '../components/EpistemicTag';
import { toFaDigits } from '../utils/formatFa';
import type { SlideProps } from './types';

// Deterministic 8x5 = 40 organic fibroblast cells; exactly 12 are SA-beta-Gal positive (30%)
const POSITIVE_INDICES = new Set([2, 5, 9, 12, 15, 18, 22, 25, 29, 31, 35, 38]);
const CELLS = Array.from({ length: 40 }, (_, i) => {
  const col = i % 8;
  const row = Math.floor(i / 8);
  const dx = ((i * 17) % 13) - 6;
  const dy = ((i * 23) % 11) - 5;
  const angle = (((i * 37) % 70) - 35) + (POSITIVE_INDICES.has(i) ? 12 : -8);
  const scale = POSITIVE_INDICES.has(i) ? 1.08 : 0.92 + ((i * 3) % 5) * 0.03;
  return {
    id: i,
    cx: 82 + col * 102 + dx,
    cy: 72 + row * 90 + dy,
    angle,
    scale,
    positive: POSITIVE_INDICES.has(i),
  };
});

type FieldMode = 'full' | 'nuclei' | 'positiveOnly';

export function Slide17CountingField({ resetToken }: SlideProps) {
  const [mode, setMode] = useState<FieldMode>('full');

  useEffect(() => {
    setMode('full');
  }, [resetToken]);

  const showStain = mode !== 'nuclei';
  const positiveCount = showStain ? 12 : 0;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between', gap: '12px' }}>
      <div className="slide-header anim-enter" style={{ marginBottom: '4px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
          <EpistemicTag kind="educational-schematic" detail="شماتیک آموزشی شمارش میکروسکوپی (داده مقاله نیست)" />
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {(
              [
                ['full', 'نمای کامل شمارش (۱۲ از ۴۰)'],
                ['nuclei', 'فقط هسته‌های کل (۴۰)'],
                ['positiveOnly', 'فقط سلول‌های مثبت (۱۲)'],
              ] as Array<[FieldMode, string]>
            ).map(([k, label]) => (
              <button
                key={k}
                type="button"
                className="stage-action-btn"
                aria-pressed={mode === k}
                onClick={() => setMode(k)}
                style={{ fontSize: '17px', padding: '6px 14px' }}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        <h1 className="slide-title"><Bdi>SA-β-Gal</Bdi> چگونه به یک عدد تبدیل می‌شود؟</h1>
      </div>

      <div
        style={{
          flex: 1,
          minHeight: 0,
          display: 'grid',
          gridTemplateColumns: '1.18fr 0.82fr',
          gap: '28px',
          alignItems: 'stretch',
        }}
        className="slide-grid-2col"
      >
        {/* Verifiable 40-cell organic fibroblast counting field */}
        <div
          className="anim-stagger-1"
          style={{
            border: '1px solid var(--rule-strong)',
            borderRadius: 'var(--radius-card)',
            background: 'var(--bg)',
            padding: '16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
            minHeight: 0,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '19px', color: 'var(--sand)', fontWeight: 700 }}>
            <span>میدان شمارش نمونه (مثال آموزشی قابل راستی‌آزمایی)</span>
            <span className="num-tabular">
              {toFaDigits(positiveCount)} مثبت از {toFaDigits(40)} سلول
            </span>
          </div>

          <div style={{ flex: 1, minHeight: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg
              viewBox="0 0 880 500"
              width="100%"
              height="100%"
              preserveAspectRatio="xMidYMid meet"
              role="img"
              aria-label="۴۰ فیبروبلاست شماتیک با ۴۰ هسته و ۱۲ سلول مثبت SA-beta-Gal معادل ۳۰ درصد"
            >
            <rect x="12" y="12" width="856" height="476" fill="var(--surface)" stroke="var(--rule-quiet)" strokeWidth="1.5" />
            {CELLS.map((cell) => {
              const isPos = showStain && cell.positive;
              const dimmed = mode === 'positiveOnly' && !cell.positive;
              return (
                <g
                  key={cell.id}
                  transform={`translate(${cell.cx}, ${cell.cy}) rotate(${cell.angle}) scale(${cell.scale})`}
                  opacity={dimmed ? 0.16 : 1}
                  style={{ transition: 'opacity 220ms var(--ease-calm)' }}
                >
                  {/* Organic elongated fibroblast cytoplasm silhouette */}
                  <path
                    d="M -42 2 C -32 -14, -14 -24, 0 -22 C 18 -20, 34 -12, 42 -2 C 32 14, 14 24, -2 22 C -18 20, -34 12, -42 2 Z"
                    fill={isPos ? 'var(--stain-blue-soft)' : 'var(--chart-grid)'}
                    stroke={isPos ? 'var(--stain-blue)' : 'var(--rule-strong)'}
                    strokeWidth={isPos ? '2.4' : '1.4'}
                  />
                  {/* Hoechst-stained oval nucleus */}
                  <ellipse
                    cx="0"
                    cy="0"
                    rx="9.5"
                    ry="6.8"
                    fill={isPos ? 'var(--sand)' : 'var(--ink)'}
                    opacity="0.92"
                  />
                </g>
              );
            })}
            </svg>
          </div>
        </div>

        {/* Right column */}
        <div className="anim-stagger-2" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '14px' }}>
          <div style={{ border: '1px solid var(--sand)', background: 'var(--surface)', padding: '18px 20px' }}>
            <div style={{ fontSize: '20px', color: 'var(--sand)', fontWeight: 700, marginBottom: '8px' }}>
              نسبت قابل راستی‌آزمایی در تصویر نمونه:
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '18px', fontSize: '34px', fontWeight: 800 }}>
              <span className="num-tabular" style={{ color: 'var(--stain-blue)' }}>{toFaDigits(positiveCount)}</span>
              <span style={{ color: 'var(--ink-2)' }}>/</span>
              <span className="num-tabular" style={{ color: 'var(--ink)' }}>{toFaDigits(40)}</span>
              <span style={{ color: 'var(--ink-2)' }}>=</span>
              <span className="num-tabular" style={{ color: 'var(--sand)' }}>
                {showStain ? '۳۰٪' : '۰٪'}
              </span>
            </div>
            <div
              style={{
                marginTop: '12px',
                paddingTop: '10px',
                borderTop: '1px solid var(--rule-quiet)',
                fontSize: '21px',
                lineHeight: 1.6,
              }}
            >
              درصد مثبت = (تعداد سلول‌های مثبت ÷ کل سلول‌های شمارش‌شده) × ۱۰۰
            </div>
          </div>

          <div style={{ border: '1px solid var(--rule-quiet)', background: 'var(--bg)', padding: '16px 18px', fontSize: '19px', lineHeight: 1.65 }}>
            <div style={{ fontWeight: 700, color: 'var(--sage)', marginBottom: '6px' }}>منطق بیوشیمیایی و پروتکل سنجش</div>
            <div>
              • فعالیت بتا-گالاکتوزیداز لیزوزومی با سوبسترای <Bdi>X-Gal</Bdi> محصول آبی می‌سازد.
            </div>
            <div>
              • در سنجش عمومی، آزمون مرتبط با پیری در <Bdi>pH ≈ 6</Bdi> (در برابر <Bdi>pH ≈ 4</Bdi> اسیدی معمول) انجام می‌شود؛ در روش <Bdi>Pitcher</Bdi>، از کیت تجاری و رنگ <Bdi>Hoechst</Bdi> برای شمارش هسته‌ها استفاده شده و <Bdi>pH</Bdi> دقیق ذکر نشده است.
            </div>
          </div>

          <div className="caveat-line" style={{ fontSize: '19px' }}>
            گروه کنترل بدون پرتودهی می‌تواند مقدار پایه غیرصفر داشته باشد. همچنین تغییر مرگ یا تکثیر می‌تواند کسر مثبت را بدون تغییر تعداد مطلق سلول‌های پیر جابه‌جا کند.
          </div>
        </div>
      </div>
    </div>
  );
}
