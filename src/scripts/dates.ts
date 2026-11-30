/*
 * Dates for the "Preferred date" field: the DD.MM.YYYY format, and which days can be booked
 * (from today on, Monday to Saturday — the studio is closed on Sundays).
 * Used by the date picker (datepicker.ts) and the form checks (forms.ts).
 */

/** Today at 00:00, local time */
export const today = () => {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
};

const two = (n: number) => String(n).padStart(2, '0');

export const formatDate = (date: Date) => `${two(date.getDate())}.${two(date.getMonth() + 1)}.${date.getFullYear()}`;

/** "12.12.2026" (also 12/12/2026, 12-12-2026, 1.2.2026) → Date, or null when it is not a real date */
export function parseDate(value: string) {
  const match = value.trim().match(/^(\d{1,2})[./-](\d{1,2})[./-](\d{4})$/);
  if (!match) return null;
  const [day, month, year] = match.slice(1).map(Number);
  const date = new Date(year, month - 1, day);
  return date.getDate() === day && date.getMonth() === month - 1 ? date : null;
}

export const isSameDay = (a: Date, b: Date) =>
  a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();

export const isBookable = (date: Date) => date >= today() && date.getDay() !== 0;
