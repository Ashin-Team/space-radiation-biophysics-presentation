import katex from 'katex';
import { useMemo } from 'react';

interface MathBlockProps {
  tex: string;
  display?: boolean;
  className?: string;
  ariaLabel?: string;
}

export function MathBlock({ tex, display = false, className = '', ariaLabel }: MathBlockProps) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(tex, {
        displayMode: display,
        throwOnError: false,
        strict: 'ignore',
        output: 'htmlAndMathml',
      });
    } catch {
      return '';
    }
  }, [tex, display]);

  if (!html) {
    return (
      <span dir="ltr" className={`ltr-isolate ${className}`} aria-label={ariaLabel ?? tex}>
        {tex}
      </span>
    );
  }

  return (
    <span
      dir="ltr"
      className={`katex-wrap ${display ? 'block' : 'inline-block'} ${className}`}
      aria-label={ariaLabel ?? tex}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
