import { CurrencyCode } from '../types';

interface CurrencyConfig {
  code: CurrencyCode;
  symbol: string;
  rate: number; // Relative to 1 INR
  decimals: number;
  locale: string;
}

export const CURRENCIES: Record<CurrencyCode, CurrencyConfig> = {
  INR: { code: 'INR', symbol: '₹', rate: 1, decimals: 0, locale: 'en-IN' },
  USD: { code: 'USD', symbol: '$', rate: 0.0118, decimals: 2, locale: 'en-US' },
  EUR: { code: 'EUR', symbol: '€', rate: 0.0109, decimals: 2, locale: 'de-DE' },
  GBP: { code: 'GBP', symbol: '£', rate: 0.0093, decimals: 2, locale: 'en-GB' },
  AED: { code: 'AED', symbol: 'د.إ', rate: 0.0435, decimals: 2, locale: 'en-AE' },
};

export function convertPrice(inrAmount: number, currency: CurrencyCode): number {
  const cfg = CURRENCIES[currency];
  return inrAmount * cfg.rate;
}

export function formatPrice(inrAmount: number, currency: CurrencyCode): string {
  const cfg = CURRENCIES[currency];
  const converted = inrAmount * cfg.rate;
  return new Intl.NumberFormat(cfg.locale, {
    style: 'currency',
    currency: cfg.code,
    minimumFractionDigits: cfg.decimals,
    maximumFractionDigits: cfg.decimals,
  }).format(converted);
}
