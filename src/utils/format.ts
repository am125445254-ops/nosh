const PERSIAN_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

export function toPersianDigits(value: number | string): string {
  return String(value).replace(/\d/g, (digit) => PERSIAN_DIGITS[Number(digit)] ?? digit);
}

export function formatToman(amount: number): string {
  return `${Math.round(amount).toLocaleString('fa-IR')} تومان`;
}

export function formatPercent(percent: number): string {
  return `٪${percent.toLocaleString('fa-IR')}`;
}
