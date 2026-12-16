import type { EpistemicKind } from '../data/assetManifest';

const LABELS: Record<EpistemicKind, { text: string; cls: string }> = {
  empirical: { text: 'داده تجربی', cls: 'epistemic-tag--empirical' },
  'paper-figure': { text: 'شکل مقاله', cls: 'epistemic-tag--empirical' },
  'review-schematic': { text: 'شماتیک مروری', cls: 'epistemic-tag--review' },
  'educational-schematic': { text: 'شماتیک آموزشی', cls: 'epistemic-tag--schematic' },
  'model-prediction': { text: 'پیش‌بینی مدل', cls: 'epistemic-tag--model' },
  'synthetic-scenario': { text: 'سناریوی مصنوعی', cls: 'epistemic-tag--synthetic' },
};

interface EpistemicTagProps {
  kind: EpistemicKind;
  detail?: string;
  className?: string;
}

export function EpistemicTag({ kind, detail, className = '' }: EpistemicTagProps) {
  const meta = LABELS[kind];
  return (
    <div className={`epistemic-line ${className}`}>
      <span className={`epistemic-tag ${meta.cls}`}>{meta.text}</span>
      {detail ? <span>{detail}</span> : null}
    </div>
  );
}
