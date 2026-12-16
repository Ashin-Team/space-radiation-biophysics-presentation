import { useEffect, useState } from 'react';
import { Bdi } from '../components/Bdi';
import { EpistemicTag } from '../components/EpistemicTag';
import { toFaDigits } from '../utils/formatFa';
import type { SlideProps } from './types';

// Deterministic 8x5 = 40 countable cells; exactly 12 are SA-beta-Gal positive (30%)
const POSITIVE_INDICES = new Set([2, 5, 9, 12, 15, 18, 22, 25, 29, 31, 35, 38]);
const CELLS = Array.from({ length: 40 }, (_, i) => {
  const col = i % 8;
  const row = Math.floor(i / 8);
  const dx = ((i * 17) % 13) - 6;
  const dy = ((i * 23) % 11) - 5;
  return {
    id: i,
    cx: 82 + col * 102 + dx,
    cy: 72 + row * 90 + dy,
    rx: 38 + ((i * 5) % 9),
    ry: 28 + ((i * 7) % 7),
    positive: POSITIVE_INDICES.has(i),
  };
});

export function Slide17CountingField({ cue, resetToken }: SlideProps) {
  const [showNuclei, setShowNuclei] = useState(true);
  const [showStain, setShowStain] = useState(cue >= 1);

  useEffect(() => {
    setShowNuclei(true);
    setShowStain(cue >= 1);
  }, [cue, resetToken]);

  const showFormula = cue >= 2;
  const positiveCount = showStain ? 12 : 0;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between', gap: '12px' }}>
      <div className="slide-header" style={{ marginBottom: '4px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '16px' }}>
          <EpistemicTag kind="educational-schematic" detail="شماتیک آموزشی؛ داده مقاله نیست — بخش‌های ۲.۴ و ۲.۵ گزارش" />
          <div style={{ display: 'flex', gap: '10px' }}>
            <button
              type="button"
              className="stage-action-btn"
              aria-pressed={showNuclei}
              onClick={() => setShowNuclei((v) => !v)}
            >
              همه هسته‌ها (۴۰)
            </button>
            <button
              type="button"
              className="stage-action-btn"
              aria-pressed={showStain}
              onClick={() => setShowStain((v) => !v)}
            >
              سلول‌های مثبت (۱۲)
            </button>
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
        {/* Verifiable 40-cell synthetic counting field */}
        <div
          style={{
            border: '1px solid var(--rule-strong)',
            background: 'var(--bg)',
            padding: '16px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '19px', color: 'var(--sand)', fontWeight: 700 }}>
            <span>میدان شمارش نمونه (مثال آموزشی قابل‌شمارش، نه نتیجه مطالعه)</span>
            <span className="num-tabular">
              {toFaDigits(positiveCount)} مثبت از {toFaDigits(showNuclei ? 40 : 0)} سلول
            </span>
          </div>

          <svg viewBox="0 0 880 510" width="100%" height="100%" role="img" aria-label="۴۰ سلول شماتیک با ۴۰ هسته و ۱۲ سلول مثبت SA-beta-Gal معادل ۳۰ درصد">
            <rect x="12" y="12" width="856" height="486" fill="var(--surface)" stroke="var(--rule-quiet)" strokeWidth="1.5" />
            {CELLS.map((cell) => (
              <g key={cell.id}>
                <ellipse
                  cx={cell.cx}
                  cy={cell.cy}
                  rx={cell.rx}
                  ry={cell.ry}
                  fill={showStain && cell.positive ? 'rgba(65, 138, 178, 0.56)' : 'rgba(197, 200, 193, 0.06)'}
                  stroke={showStain && cell.positive ? '#64B6DF' : 'var(--rule-strong)'}
                  strokeWidth={showStain && cell.positive ? '2.4' : '1.4'}
                />
                {showNuclei ? (
                  <circle
                    cx={cell.cx}
                    cy={cell.cy}
                    r="8"
                    fill={showStain && cell.positive ? '#D1B483' : 'var(--ink)'}
                    opacity="0.9"
                  />
                ) : null}
              </g>
            ))}
          </svg>
        </div>

        {/* Right column: numerator/denominator, RTL-safe formula, biochemical principle */}
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '14px' }}>
          <div style={{ border: '1px solid var(--sand)', background: 'var(--surface)', padding: '18px 20px' }}>
            <div style={{ fontSize: '20px', color: 'var(--sand)', fontWeight: 700, marginBottom: '8px' }}>
              نسبت قابل راستی‌آزمایی در تصویر نمونه:
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '18px', fontSize: '34px', fontWeight: 800 }}>
              <span className="num-tabular" style={{ color: '#64B6DF' }}>{toFaDigits(positiveCount)}</span>
              <span style={{ color: 'var(--ink-2)' }}>/</span>
              <span className="num-tabular" style={{ color: 'var(--ink)' }}>{toFaDigits(showNuclei ? 40 : 0)}</span>
              <span style={{ color: 'var(--ink-2)' }}>=</span>
              <span className="num-tabular" style={{ color: 'var(--sand)' }}>
                {showNuclei ? (showStain ? '۳۰٪' : '۰٪') : '—'}
              </span>
            </div>
            <div
              style={{
                marginTop: '12px',
                paddingTop: '10px',
                borderTop: '1px solid var(--rule-quiet)',
                fontSize: '21px',
                lineHeight: 1.6,
                opacity: showFormula ? 1 : 0.45,
              }}
            >
              درصد مثبت = (تعداد سلول‌های مثبت ÷ کل سلول‌های شمارش‌شده) × ۱۰۰
            </div>
          </div>

          {/* Biochemical strip */}
          <div style={{ border: '1px solid var(--rule-quiet)', background: 'var(--bg)', padding: '16px 18px', fontSize: '19px', lineHeight: 1.6 }}>
            <div style={{ fontWeight: 700, color: 'var(--sage)', marginBottom: '6px' }}>منطق بیوشیمیایی و پروتکل سنجش</div>
            <div>
              • فعالیت بتاگالاکتوزیداز لیزوزومی با سوبسترای <Bdi>X-Gal</Bdi> محصول آبی می‌سازد.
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
