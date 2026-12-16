import type { SVGProps } from 'react';

/**
 * Persian SVG `<text>` wrapper preserving RTL direction & Vazirmatn font
 * without global `svg { direction: ltr; }` interference.
 */
export function SvgTextFa({ children, ...rest }: SVGProps<SVGTextElement>) {
  return (
    <text
      direction="rtl"
      unicodeBidi="plaintext"
      fontFamily="var(--font-sans)"
      {...rest}
    >
      {children}
    </text>
  );
}

/**
 * Embedded LTR `<tspan>` for Latin identifiers, units, signed numbers, or formulas inside Persian SVG text.
 */
export function SvgLtr({ children, ...rest }: SVGProps<SVGTSpanElement>) {
  return (
    <tspan direction="ltr" unicodeBidi="isolate" {...rest}>
      {children}
    </tspan>
  );
}

/**
 * Standalone LTR SVG `<text>` for axis ticks, coordinates, arrows, or pure technical tokens.
 */
export function SvgTextLtr({ children, ...rest }: SVGProps<SVGTextElement>) {
  return (
    <text
      direction="ltr"
      unicodeBidi="isolate"
      fontFamily="var(--font-sans)"
      {...rest}
    >
      {children}
    </text>
  );
}
