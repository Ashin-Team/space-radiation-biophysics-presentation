import { Bdi } from '../components/Bdi';
import { EpistemicTag } from '../components/EpistemicTag';
import { MathBlock } from '../components/MathBlock';
import { getE02Pipeline1Gy } from '../data/researchSelectors';
import type { SlideProps } from './types';

export function Slide22ConservedCounts({ cue }: SlideProps) {
  const showSites = cue >= 1;
  const showClusterFormula = cue >= 2;
  const showValues = cue >= 3;
  const pipeline = getE02Pipeline1Gy();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between', gap: '12px' }}>
      <div className="slide-header" style={{ marginBottom: '2px' }}>
        <EpistemicTag kind="model-prediction" detail="بخش ۳.۲ و رابطه F03 گزارش — تفکیک شمارش شکست و شمارش محل شکست" />
        <h1 className="slide-title">شمارش شکست با شمارش محل شکست متفاوت است</h1>
      </div>

      {/* Auditable 5-DSB, 3-site, 1-cluster illustrative DNA ladder */}
      <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '16px' }}>
        <div style={{ border: '1px solid var(--rule-strong)', background: 'var(--surface)', padding: '18px 24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
            <span style={{ fontSize: '20px', fontWeight: 700, color: 'var(--sand)' }}>
              مثال شمارش قابل‌ممیزی (شماتیک آموزشی؛ نسبت ۱/۳ داده گزارش نیست)
            </span>
            <span style={{ fontSize: '19px', color: 'var(--ink-2)' }}>
              {showSites ? '۵ شکست دورشته‌ای در ۳ محل شکست (۱ محل خوشه‌ای سه‌تایی)' : '۵ شکست دورشته‌ای (DSB) روی نردبان'}
            </span>
          </div>

          <svg viewBox="0 0 1640 205" width="100%" height="180" role="img" aria-label="۵ شکست DSB در ۳ محل شکست که ۱ محل آن خوشه‌ای با ۳ شکست است">
            {/* Backbone rails with 5 DSB gaps */}
            <line x1="50" y1="68" x2="1590" y2="68" stroke="var(--ink)" strokeWidth="4" strokeDasharray="190 24 270 24 440 24 46 24 46 24 500" />
            <line x1="50" y1="132" x2="1590" y2="132" stroke="var(--ink)" strokeWidth="4" strokeDasharray="190 24 270 24 440 24 46 24 46 24 500" />

            {/* 5 DSB vertical break markers: x = 252, 546, 1010, 1080, 1150 */}
            {[252, 546, 1010, 1080, 1150].map((bx, i) => (
              <g key={bx}>
                <line x1={bx} y1="54" x2={bx} y2="146" stroke="var(--error)" strokeWidth="3.5" />
                <text x={bx} y="176" fill="var(--error)" fontSize="18" fontWeight="700" textAnchor="middle">
                  DSB {i + 1}
                </text>
              </g>
            ))}

            {/* Cue 1: 3 site enclosures */}
            {showSites ? (
              <>
                <rect x="208" y="34" width="88" height="156" fill="none" stroke="var(--sage)" strokeWidth="2.5" rx="4" />
                <text x="252" y="24" fill="var(--sage)" fontSize="18" fontWeight="700" textAnchor="middle">محل ۱ (منفرد)</text>

                <rect x="502" y="34" width="88" height="156" fill="none" stroke="var(--sage)" strokeWidth="2.5" rx="4" />
                <text x="546" y="24" fill="var(--sage)" fontSize="18" fontWeight="700" textAnchor="middle">محل ۲ (منفرد)</text>

                <rect
                  x="965"
                  y="34"
                  width="230"
                  height="156"
                  fill={showClusterFormula ? 'var(--sand-soft)' : 'none'}
                  stroke="var(--sand)"
                  strokeWidth="3"
                  rx="4"
                />
                <text x="1080" y="24" fill="var(--sand)" fontSize="19" fontWeight="700" textAnchor="middle">
                  محل ۳ (خوشه‌ای: ۳ شکست)
                </text>
              </>
            ) : null}

            {/* Summary comparison */}
            {showClusterFormula ? (
              <g transform="translate(1280, 46)">
                <rect x="0" y="0" width="320" height="114" fill="var(--bg)" stroke="var(--sand)" strokeWidth="1.8" />
                <text x="160" y="36" fill="var(--sand)" fontSize="22" fontWeight="700" textAnchor="middle">
                  نسبت محل‌های خوشه‌ای: ۱/۳
                </text>
                <text x="160" y="72" fill="var(--ink-2)" fontSize="19" textAnchor="middle">
                  (نه ۳/۵ سهم کل شکست‌ها)
                </text>
              </g>
            ) : null}
          </svg>
        </div>

        {/* Lower row: F03 equations + Locked Cz table/bars */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '0.95fr 1.05fr',
            gap: '24px',
            alignItems: 'stretch',
            flex: 1,
          }}
          className="slide-grid-2col"
        >
          <div
            style={{
              border: '1px solid var(--rule-quiet)',
              background: 'var(--bg)',
              padding: '18px 22px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              opacity: showClusterFormula ? 1 : 0.35,
            }}
          >
            <div style={{ fontSize: '20px', fontWeight: 700, color: 'var(--sand)' }}>رابطه <Bdi>F03</Bdi> (حذف <Bdi>G</Bdi> و <Bdi>D</Bdi> در نسبت بازده)</div>
            <MathBlock
              tex={String.raw`N_{\mathrm{site},0} = GDY_{\mathrm{site},z},\quad N_{\mathrm{cluster},0} = GDY_{\mathrm{cluster},z},\quad C_z = \frac{Y_{\mathrm{cluster},z}}{Y_{\mathrm{site},z}}`}
              display
            />
            <div style={{ fontSize: '18px', color: 'var(--ink-2)', lineHeight: 1.55 }}>
              در دوز صفر، هر دو شمارش صفرند و نسبت شمارش‌ها <Bdi>0/0</Bdi> تعریف نمی‌شود؛ ولی نسبت بازده‌های مرجع <Bdi>C_z</Bdi> به‌عنوان توصیف‌گر تابش باقی می‌ماند.
            </div>
          </div>

          <div
            style={{
              border: '1px solid var(--rule-strong)',
              background: 'var(--surface)',
              padding: '18px 22px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              opacity: showValues ? 1 : 0.35,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '20px', fontWeight: 700, color: 'var(--sand)' }}>
                مقادیر قفل‌شده <Bdi>C_z</Bdi> در جدول مرجع <Bdi>V4</Bdi>
              </span>
              <span style={{ fontSize: '17px', color: 'var(--error)' }}>خروجی توصیفی؛ وارد تابع پیری نمی‌شود</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBlock: '8px' }}>
              {pipeline.map((row) => {
                const pct = row.cluster_yield_ratio !== null ? row.cluster_yield_ratio * 100 : null;
                return (
                  <div key={row.particle} style={{ display: 'grid', gridTemplateColumns: '110px 1fr 180px', gap: '12px', alignItems: 'center' }}>
                    <span style={{ fontWeight: 700, fontSize: '20px' }}><Bdi>{row.particle}</Bdi></span>
                    <div style={{ height: '18px', background: 'var(--bg)', border: '1px solid var(--rule-quiet)', position: 'relative' }}>
                      {pct !== null ? (
                        <div style={{ width: `${(pct / 8) * 100}%`, height: '100%', background: row.particle === 'Fe' ? 'var(--sand)' : 'var(--sage)' }} />
                      ) : (
                        <div style={{ width: '100%', height: '100%', background: 'repeating-linear-gradient(45deg, transparent, transparent 6px, var(--rule-quiet) 6px, var(--rule-quiet) 12px)' }} />
                      )}
                    </div>
                    <span className="num-tabular" style={{ fontSize: '19px', color: pct === null ? 'var(--error)' : 'var(--ink)' }}>
                      {pct !== null ? <Bdi>{pct.toFixed(2)}%</Bdi> : 'داده در دسترس نیست'}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="caveat-line">
        <Bdi>C_z</Bdi> سهم محل‌های <Bdi>DSB</Bdi> خوشه‌ای از کل محل‌های <Bdi>DSB</Bdi> است؛ با درصد هم‌مکانی سه‌نشانگری اسلاید ۹ (میکروسکوپ) یکسان نیست و گاما هرگز صفر گزارش نمی‌شود.
      </div>
    </div>
  );
}
