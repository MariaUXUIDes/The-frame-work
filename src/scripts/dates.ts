/*
 * Dates for the "Preferred date" field: the "DD.MM.YYYY, HH:MM" format (time optional), and what can
 * be booked — from today on, Monday to Saturday (closed on Sundays), at an hour of the studio hours
 * that has not started yet. The hours come from the admin (booking.ts → data-hours on the field).
 * Used by the date picker (datepicker.ts) and the form checks (forms.ts).
 */

/** Today at 00:00, local time */
export const today = () => {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
};

const two = (n: number) => String(n).padStart(2, '0');

export const formatDate = (date: Date) => `${two(date.getDate())}.${two(date.getMonth() + 1)}.${date.getFullYear()}`;
export const formatHour = (hour: number) => `${two(hour)}:00`;
export const formatValue = (date: Date, hour: number | null) =>
  hour === null ? formatDate(date) : `${formatDate(date)}, ${formatHour(hour)}`;

export const isSameDay = (a: Date, b: Date) =>
  a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();

/**
 * "12.12.2026" or "12.12.2026, 14:00" (also 12/12/2026 14:00, 1.2.2026 9:00) →
 * { date, hour } (hour null without time), or null when it is not a real date / time
 */
export function parseValue(value: string) {
  const match = value.trim().match(/^(\d{1,2})[./-](\d{1,2})[./-](\d{4})(?:[,\s]+(\d{1,2})[:.](\d{2}))?$/);
  if (!match) return null;
  const [day, month, year] = match.slice(1, 4).map(Number);
  const date = new Date(year, month - 1, day);
  if (date.getDate() !== day || date.getMonth() !== month - 1) return null;
  if (match[4] === undefined) return { date, hour: null };
  const [hour, minutes] = [Number(match[4]), Number(match[5])];
  if (hour > 23 || minutes !== 0) return null; // hourly slots only
  return { date, hour };
}

export const isBookableDay = (date: Date) => date >= today() && date.getDay() !== 0;

/** An hour of the studio hours that has not started yet */
export function isBookableHour(date: Date, hour: number, hours: number[]) {
  if (!hours.includes(hour) || !isBookableDay(date)) return false;
  return !isSameDay(date, today()) || hour > new Date().getHours();
}

/** The whole field: empty (optional), or a bookable day with an optional bookable hour */
export function isBookableValue(value: string, hours: number[]) {
  if (!value.trim()) return true;
  const parsed = parseValue(value);
  if (!parsed || !isBookableDay(parsed.date)) return false;
  return parsed.hour === null || isBookableHour(parsed.date, parsed.hour, hours);
}

/** data-hours="10,11,12" → [10, 11, 12] */
export const readHours = (element: Element | null) =>
  (element?.getAttribute('data-hours') ?? '').split(',').filter(Boolean).map(Number);
