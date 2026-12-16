import { useEffect, useRef } from 'react';
import { ASSET_MANIFEST } from '../data/assetManifest';
import { CITATIONS } from '../data/citations';
import type { SlideDefinition } from '../data/slides';
import { formatSlideNumber, resolveAssetUrl } from '../utils/formatFa';
import { Bdi } from './Bdi';

interface SourceDrawerProps {
  slide: SlideDefinition;
  open: boolean;
  onClose: () => void;
}

export function SourceDrawer({ slide, open, onClose }: SourceDrawerProps) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (open) {
      closeBtnRef.current?.focus();
    }
  }, [open]);

  if (!open) return null;

  const assets = ASSET_MANIFEST.filter((a) => slide.assetIds.includes(a.id));
  const citations = slide.citationIds.map((id) => CITATIONS[id]).filter(Boolean);

  return (
    <div
      className="overlay-backdrop"
      style={{ justifyContent: 'flex-start', padding: 0 }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <aside
        className="drawer-panel"
        role="dialog"
        aria-modal="true"
        aria-label={`منابع و یادداشت علمی صحنه ${formatSlideNumber(slide.index)}`}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
          <div>
            <div style={{ fontSize: '15px', color: 'var(--sand)', fontWeight: 600 }}>
              منابع، قیدهای علمی و ارجاعات — صحنه {formatSlideNumber(slide.index)}
            </div>
            <h2 style={{ margin: '4px 0 0', fontSize: '24px' }}>{slide.title}</h2>
          </div>
          <button ref={closeBtnRef} type="button" className="chrome-btn" onClick={onClose}>
            بستن (Esc)
          </button>
        </div>

        <section style={{ borderTop: '1px solid var(--rule-quiet)', paddingTop: '14px' }}>
          <div style={{ fontSize: '15px', color: 'var(--sage)', marginBottom: '6px', fontWeight: 600 }}>
            لنگر گزارش نهایی
          </div>
          <p style={{ margin: 0, fontSize: '17px', lineHeight: 1.6 }}>{slide.sourceAnchor}</p>
        </section>

        <section style={{ borderTop: '1px solid var(--rule-quiet)', paddingTop: '14px' }}>
          <div style={{ fontSize: '15px', color: 'var(--error)', marginBottom: '6px', fontWeight: 600 }}>
            مرز اعتبار و تذکر علمی
          </div>
          <p style={{ margin: 0, fontSize: '17px', lineHeight: 1.65 }}>{slide.caveat}</p>
        </section>

        {slide.drawerNotes.length > 0 ? (
          <section style={{ borderTop: '1px solid var(--rule-quiet)', paddingTop: '14px' }}>
            <div style={{ fontSize: '15px', color: 'var(--sand)', marginBottom: '8px', fontWeight: 600 }}>
              نکات علمی تکمیلی
            </div>
            <ul style={{ margin: 0, paddingInlineStart: '20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {slide.drawerNotes.map((note, idx) => (
                <li key={idx} style={{ fontSize: '16px', lineHeight: 1.65, color: 'var(--ink-2)' }}>
                  {note}
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {slide.chapter === 'sina' ? (
          <section
            style={{
              border: '1px solid var(--rule-quiet)',
              background: 'var(--bg)',
              padding: '12px 14px',
            }}
          >
            <div style={{ fontSize: '14px', color: 'var(--sand)', marginBottom: '6px', fontWeight: 600 }}>
              مرجع سریع معماری <Bdi>V4 Rev. 2</Bdi>
            </div>
            <div style={{ fontSize: '15px', color: 'var(--ink-2)', lineHeight: 1.7 }}>
              <Bdi>Beam / E, D → N₀ → N(t) → B(t) → S(t)</Bdi>
              <br />
              خروجی‌های فرعی بدون اثر بر <Bdi>S</Bdi>:{' '}
              <Bdi>
                C<sub>z</sub>
              </Bdi>{' '}
              (خوشه‌ای) و <Bdi>M = mQ</Bdi> (<Bdi>m</Bdi> مجهول).
            </div>
          </section>
        ) : null}

        <section style={{ borderTop: '1px solid var(--rule-quiet)', paddingTop: '14px' }}>
          <div style={{ fontSize: '15px', color: 'var(--sage)', marginBottom: '10px', fontWeight: 600 }}>
            دارایی‌ها و مجوز انتشار
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {assets.map((asset) => (
              <div
                key={asset.id}
                style={{
                  border: '1px solid var(--rule-quiet)',
                  background: 'var(--bg)',
                  padding: '10px 12px',
                  fontSize: '15px',
                  lineHeight: 1.6,
                }}
              >
                <div style={{ fontWeight: 600, color: 'var(--ink)' }}>{asset.titleFa}</div>
                <div style={{ color: 'var(--ink-2)' }}>{asset.originalSource} — {asset.figureNumber}</div>
                <div style={{ color: 'var(--sage)', fontSize: '14px' }}>
                  مجوز: {asset.license} | {asset.reuseDecision}
                </div>
                {asset.path.startsWith('assets/') ? (
                  <div style={{ marginTop: '6px' }}>
                    <a
                      href={resolveAssetUrl(asset.path)}
                      target="_blank"
                      rel="noreferrer"
                      style={{ fontSize: '14px' }}
                    >
                      باز کردن فایل مرجع ({asset.path})
                    </a>
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        </section>

        <section style={{ borderTop: '1px solid var(--rule-quiet)', paddingTop: '14px' }}>
          <div style={{ fontSize: '15px', color: 'var(--sand)', marginBottom: '10px', fontWeight: 600 }}>
            مراجع علمی مرتبط
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {citations.map((c) => (
              <div key={c.id} style={{ fontSize: '15px', lineHeight: 1.6, color: 'var(--ink-2)' }}>
                <div style={{ color: 'var(--ink)', fontWeight: 600 }}>{c.shortLabel}</div>
                <div dir="ltr" style={{ textAlign: 'left', fontSize: '14px' }}>
                  {c.authorsYear}. {c.title} <em>{c.journal}</em>.
                </div>
                {c.doi ? (
                  <div dir="ltr" style={{ textAlign: 'left', fontSize: '14px' }}>
                    <a href={c.doi} target="_blank" rel="noreferrer">
                      {c.doi}
                    </a>
                  </div>
                ) : null}
                <div style={{ fontSize: '14px' }}>{c.reportRole}</div>
              </div>
            ))}
          </div>
        </section>
      </aside>
    </div>
  );
}
