import { BUSINESS } from '../data/cafeData';

export interface OpenStatus {
  isOpen: boolean;
  label: string;
  detail: string;
}

/** Computes live opening status in Asia/Kolkata (IST, UTC+5:30) regardless of viewer timezone */
export function getKolkataOpenStatus(): OpenStatus {
  const now = new Date();
  const istFormatter = new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: 'numeric',
    minute: 'numeric',
    hour12: false,
  });

  const parts = istFormatter.formatToParts(now);
  const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? 12);
  const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? 0);
  const currentDecimal = hour + minute / 60;

  if (currentDecimal >= BUSINESS.openHour24 && currentDecimal < BUSINESS.closeHour24) {
    return {
      isOpen: true,
      label: 'Open Now',
      detail: 'Closes 10:30 PM IST',
    };
  }

  return {
    isOpen: false,
    label: 'Closed Now',
    detail: 'Opens 8:00 AM IST',
  };
}
