const FA_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

export function toFaDigits(value: string | number): string {
  return String(value).replace(/\d/g, (d) => FA_DIGITS[Number(d)]);
}

export function formatSlideNumber(n: number): string {
  return toFaDigits(String(n).padStart(2, '0'));
}

export function resolveAssetUrl(relPath: string): string {
  const clean = relPath.replace(/^\/+/, '');
  return `./${clean}`;
}
