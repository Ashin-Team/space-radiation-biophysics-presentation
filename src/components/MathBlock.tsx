import katex from 'katex';
import { useMemo } from 'react';

interface MathBlockProps {
  tex: string;
  display?: boolean;
  size?: 'inline' | 'md' | 'lg';
  className?: string;
  ariaLabel?: string;
}

export function MathBlock({ tex, display = false, size, className = '', ariaLabel }: MathBlockProps) {
  const resolvedSize = size ?? (display ? 'lg' : 'inline');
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
      className={`katex-wrap katex-wrap--${resolvedSize} ${display ? 'katex-wrap--display' : 'inline-block'} ${className}`}
      aria-label={ariaLabel ?? tex}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
