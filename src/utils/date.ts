import { addBusinessDays as dfAddBusinessDays, isWeekend as dfIsWeekend } from 'date-fns';
import dayjs from 'dayjs';

export function formatDate(input: Date | string | number, fmt = 'YYYY-MM-DD'): string {
  return dayjs(input).format(fmt);
}

export function isWeekend(input: Date | string | number): boolean {
  return dfIsWeekend(new Date(input));
}

export function addBusinessDays(input: Date | string | number, days: number): Date {
  return dfAddBusinessDays(new Date(input), days);
}

export function fromNow(input: Date | string | number): string {
  const d = dayjs(input);
  const now = dayjs();
  const diff = now.diff(d, 'second');
  if (diff < 60) return `${diff}s ago`;
  const m = Math.floor(diff / 60);
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  const days = Math.floor(h / 24);
  return `${days}d ago`;
}
