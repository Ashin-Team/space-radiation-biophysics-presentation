import type { CSSProperties, ReactNode } from 'react';

interface BdiProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}

/**
 * Isolates LTR scientific tokens, numbers, units, and formulas inside RTL Persian sentences
 * so bidirectional algorithm never reverses signs, parentheses, or indices.
 */
export function Bdi({ children, className, style }: BdiProps) {
  return (
    <bdi dir="ltr" className={className ? `ltr-isolate ${className}` : 'ltr-isolate'} style={style}>
      {children}
    </bdi>
  );
}
