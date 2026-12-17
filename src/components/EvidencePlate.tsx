import { useEffect, useState, type ReactNode } from 'react';
import type { EpistemicKind } from '../data/assetManifest';
import { resolveAssetUrl } from '../utils/formatFa';
import { EpistemicTag } from './EpistemicTag';

export interface RoiBox {
  /** Normalized 0..100 coordinates within the plate frame */
  leftPct: number;
  topPct: number;
  widthPct: number;
  heightPct: number;
  labelFa: string;
  zoomScale?: number;
}

interface EvidencePlateProps {
  assetPath: string;
  altFa: string;
  epistemicKind: EpistemicKind;
  sourceLabelFa: string;
  roi?: RoiBox | null;
  captionFa?: ReactNode;
  className?: string;
  darkPlate?: boolean;
}

/**
 * Museum-grade archival plate for unmodified paper figures and precomputed model SVGs.
 * Supports non-destructive ROI magnification and a full-resolution lightbox inspection.
 */
export function EvidencePlate({
  assetPath,
  altFa,
  epistemicKind,
  sourceLabelFa,
  roi,
  captionFa,
  className = '',
  darkPlate = false,
}: EvidencePlateProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [zoomActive, setZoomActive] = useState(false);
  const src = resolveAssetUrl(assetPath);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        setLightboxOpen(false);
      }
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [lightboxOpen]);

  const showRoiZoom = Boolean(roi && zoomActive);
  const scale = showRoiZoom && roi ? roi.zoomScale ?? 1.85 : 1;
  const originX = roi ? roi.leftPct + roi.widthPct / 2 : 50;
  const originY = roi ? roi.topPct + roi.heightPct / 2 : 50;

  return (
    <figure className={`evidence-plate ${className}`} style={{ margin: 0 }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
          flexWrap: 'wrap',
        }}
      >
        <EpistemicTag kind={epistemicKind} detail={sourceLabelFa} />
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          {roi ? (
            <button
              type="button"
              className="chrome-btn"
              aria-pressed={zoomActive}
              onClick={() => setZoomActive((v) => !v)}
            >
              {zoomActive ? 'نمایش کل لوح' : 'بزرگ‌نمایی ناحیه'}
            </button>
          ) : null}
          <button
            type="button"
            className="chrome-btn"
            onClick={() => setLightboxOpen(true)}
            aria-label={`مشاهده تصویر کامل: ${altFa}`}
          >
            نمای کامل
          </button>
        </div>
      </div>

      <div
        className="evidence-frame"
        style={darkPlate ? { background: 'var(--bg)', color: 'var(--ink)' } : undefined}
      >
        <img
          src={src}
          alt={altFa}
          style={{
            transform: showRoiZoom ? `scale(${scale})` : 'scale(1)',
            transformOrigin: `${originX}% ${originY}%`,
          }}
        />
        {roi && !showRoiZoom ? (
          <div
            className="evidence-roi-box"
            style={{
              left: `${roi.leftPct}%`,
              top: `${roi.topPct}%`,
              width: `${roi.widthPct}%`,
              height: `${roi.heightPct}%`,
            }}
          >
            <span className="evidence-roi-label">{roi.labelFa}</span>
          </div>
        ) : null}
      </div>

      {captionFa ? (
        <figcaption className="evidence-caption-row">
          <span>{captionFa}</span>
          {roi && showRoiZoom ? (
            <span style={{ color: 'var(--sand)' }}>ناحیه تمرکز: {roi.labelFa}</span>
          ) : null}
        </figcaption>
      ) : null}

      {lightboxOpen ? (
        <div
          className="lightbox-modal"
          role="dialog"
          aria-modal="true"
          aria-label={altFa}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <EpistemicTag kind={epistemicKind} detail={sourceLabelFa} />
            <button
              type="button"
              className="chrome-btn"
              onClick={() => setLightboxOpen(false)}
              autoFocus
            >
              بستن (Esc)
            </button>
          </div>
          <div className="lightbox-body">
            <img src={src} alt={altFa} />
          </div>
        </div>
      ) : null}
    </figure>
  );
}
