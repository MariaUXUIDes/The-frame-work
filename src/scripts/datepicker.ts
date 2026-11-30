/*
 * Date picker for the "Preferred date" field (markup + styles: DatePicker.astro).
 *
 * - Opens from the calendar button, a click in the field, or ↓ in the field. The field still takes
 *   typed dates (DD.MM.YYYY, HH:MM); forms.ts checks them.
 * - Pick a day, then (optionally) an hour: the hours are the studio hours from the admin, one per hour
 *   (data-hours). Picking a day keeps the calendar open for the hour; picking an hour closes it.
 *   Hours already started today cannot be picked.
 * - Keyboard in the grid: arrows move a day / a week, Home / End — start / end of the week,
 *   Page Up / Page Down — month, Enter or Space picks, Esc closes (and does not close the popup).
 * - Past days and Sundays cannot be picked (dates.ts). Earlier months than the current one are not shown.
 * - Opens above the field when it fits there and not below; otherwise below, scrolled into view.
 */
import {
  formatDate,
  formatHour,
  formatValue,
  isBookableDay,
  isBookableHour,
  isSameDay,
  parseValue,
  readHours,
  today,
} from './dates';

const LOCALE = 'en-GB';
const monthTitle = new Intl.DateTimeFormat(LOCALE, { month: 'long', year: 'numeric' });
const dayLabel = new Intl.DateTimeFormat(LOCALE, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

const addDays = (date: Date, days: number) => new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
const addMonths = (date: Date, months: number) => {
  // Keep the day, but not past the end of the new month (31 Jan + 1 month → 28 Feb)
  const last = new Date(date.getFullYear(), date.getMonth() + months + 1, 0).getDate();
  return new Date(date.getFullYear(), date.getMonth() + months, Math.min(date.getDate(), last));
};
const monthStart = (date: Date) => new Date(date.getFullYear(), date.getMonth(), 1);
const isoDay = (date: Date) => formatDate(date).split('.').reverse().join('-');

function setupDatepicker(root: HTMLElement) {
  const input = root.querySelector<HTMLInputElement>('input')!;
  const toggle = root.querySelector<HTMLButtonElement>('[data-datepicker-toggle]')!;
  const panel = root.querySelector<HTMLElement>('[data-datepicker-panel]')!;
  const title = panel.querySelector<HTMLElement>('[data-datepicker-month]')!;
  const days = panel.querySelector<HTMLElement>('[data-datepicker-days]')!;
  const prev = panel.querySelector<HTMLButtonElement>('[data-datepicker-prev]')!;
  const next = panel.querySelector<HTMLButtonElement>('[data-datepicker-next]')!;
  const times = panel.querySelector<HTMLElement>('[data-datepicker-times]')!;
  const hours = readHours(root);

  let view = monthStart(today()); // the month on screen
  let active = today(); // the day that has the keyboard focus

  const isOpen = () => !panel.hidden;
  // Esc that closed the panel must not also close the booking popup (its "cancel" comes after keydown)
  let escapeAt = 0;

  const setExpanded = (open: boolean) => {
    input.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-expanded', String(open));
    root.classList.toggle('field__date--open', open);
  };

  const current = () => parseValue(input.value);

  function render() {
    const first = today();
    const selected = current()?.date;
    title.textContent = monthTitle.format(view);
    prev.disabled = view <= monthStart(first);

    // Weeks from the Monday on or before the 1st, until the month is over
    let day = addDays(view, -((view.getDay() + 6) % 7));
    const rows: HTMLTableRowElement[] = [];
    do {
      const row = document.createElement('tr');
      for (let i = 0; i < 7; i++) {
        const cell = document.createElement('td');
        const button = document.createElement('button');
        const outside = day.getMonth() !== view.getMonth();
        const chosen = !!selected && isSameDay(day, selected);
        cell.setAttribute('role', 'gridcell');
        cell.setAttribute('aria-selected', String(chosen));
        button.type = 'button';
        button.className = 'datepicker__day';
        button.textContent = String(day.getDate());
        button.dataset.date = isoDay(day);
        button.tabIndex = isSameDay(day, active) ? 0 : -1;
        button.setAttribute('aria-label', dayLabel.format(day));
        if (outside) button.classList.add('datepicker__day--outside');
        if (isSameDay(day, first)) {
          button.classList.add('datepicker__day--today');
          button.setAttribute('aria-current', 'date');
        }
        if (chosen) button.classList.add('datepicker__day--selected');
        if (!isBookableDay(day)) button.setAttribute('aria-disabled', 'true');
        cell.append(button);
        row.append(cell);
        day = addDays(day, 1);
      }
      rows.push(row);
    } while (day.getMonth() === view.getMonth());
    days.replaceChildren(...rows);
    renderTimes();
  }

  // Hour buttons: off until a day is picked, and for hours already started today
  function renderTimes() {
    const value = current();
    const buttons = hours.map((hour) => {
      const button = document.createElement('button');
      const chosen = value?.hour === hour;
      button.type = 'button';
      button.className = 'datepicker__time';
      button.textContent = formatHour(hour);
      button.dataset.hour = String(hour);
      button.setAttribute('aria-pressed', String(chosen));
      if (chosen) button.classList.add('datepicker__time--selected');
      button.disabled = !value || !isBookableHour(value.date, hour, hours);
      return button;
    });
    times.replaceChildren(...buttons);
  }

  const focusActive = () => days.querySelector<HTMLButtonElement>('[tabindex="0"]')?.focus();

  // Moves the keyboard focus to a day, switching the month when needed (never before this month)
  function moveTo(date: Date) {
    const first = today();
    active = date < first ? first : date;
    if (monthStart(active).getTime() !== view.getTime()) view = monthStart(active);
    render();
    focusActive();
  }

  // Up when the panel does not fit under the field but fits better above it
  function place() {
    panel.classList.remove('datepicker--up');
    const field = input.getBoundingClientRect();
    const height = panel.offsetHeight;
    const below = window.innerHeight - field.bottom;
    // up only when it fits above in full: above the top of a scrolled popup there is nowhere to scroll
    if (below < height + 16 && field.top >= height + 16) panel.classList.add('datepicker--up');
    // Still cut off (phones): scroll the page or the popup so the whole calendar shows
    const box = panel.getBoundingClientRect();
    if (box.bottom > window.innerHeight || box.top < 0) {
      const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      panel.scrollIntoView({ block: 'nearest', behavior: smooth ? 'smooth' : 'auto' });
    }
  }

  function open(focusGrid: boolean) {
    const selected = current()?.date;
    active = selected && selected >= today() ? selected : today();
    view = monthStart(active);
    render();
    panel.hidden = false;
    setExpanded(true);
    place();
    if (focusGrid) focusActive();
  }

  function close(returnFocus?: HTMLElement) {
    if (!isOpen()) return;
    panel.hidden = true;
    setExpanded(false);
    returnFocus?.focus();
  }

  const setValue = (value: string) => {
    input.value = value;
    // lets forms.ts re-check the field
    input.dispatchEvent(new Event('input', { bubbles: true }));
  };

  // A day: the calendar stays open for the hour; an hour that does not suit the new day is dropped
  function pick(date: Date, fromKeyboard = false) {
    if (!isBookableDay(date)) return;
    const hour = current()?.hour ?? null;
    setValue(formatValue(date, hour !== null && isBookableHour(date, hour, hours) ? hour : null));
    active = date;
    render();
    if (fromKeyboard) {
      // on to the hours: the chosen one, or the first free one
      const target =
        times.querySelector<HTMLButtonElement>('.datepicker__time--selected:not(:disabled)') ??
        times.querySelector<HTMLButtonElement>('.datepicker__time:not(:disabled)');
      (target ?? days.querySelector<HTMLButtonElement>('[tabindex="0"]'))?.focus();
    }
  }

  function pickHour(hour: number) {
    const date = current()?.date;
    if (!date || !isBookableHour(date, hour, hours)) return;
    setValue(formatValue(date, hour));
    close(input);
  }

  toggle.addEventListener('click', () => (isOpen() ? close(input) : open(true)));
  input.addEventListener('click', () => {
    if (!isOpen()) open(false);
  });
  input.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (!isOpen()) open(true);
      else focusActive();
    } else if (event.key === 'Escape' && isOpen()) {
      event.preventDefault(); // keeps the booking popup open
      escapeAt = Date.now();
      close();
    }
  });

  prev.addEventListener('click', () => {
    view = new Date(view.getFullYear(), view.getMonth() - 1, 1);
    active = view < today() ? today() : view;
    render();
  });
  next.addEventListener('click', () => {
    view = new Date(view.getFullYear(), view.getMonth() + 1, 1);
    active = view;
    render();
  });

  days.addEventListener('click', (event) => {
    const button = (event.target as HTMLElement).closest<HTMLButtonElement>('.datepicker__day');
    if (!button?.dataset.date) return;
    const [year, month, day] = button.dataset.date.split('-').map(Number);
    pick(new Date(year, month - 1, day));
  });

  times.addEventListener('click', (event) => {
    const button = (event.target as HTMLElement).closest<HTMLButtonElement>('.datepicker__time');
    if (button?.dataset.hour && !button.disabled) pickHour(Number(button.dataset.hour));
  });

  days.addEventListener('keydown', (event) => {
    const moves: Record<string, () => Date> = {
      ArrowLeft: () => addDays(active, -1),
      ArrowRight: () => addDays(active, 1),
      ArrowUp: () => addDays(active, -7),
      ArrowDown: () => addDays(active, 7),
      Home: () => addDays(active, -((active.getDay() + 6) % 7)),
      End: () => addDays(active, 6 - ((active.getDay() + 6) % 7)),
      PageUp: () => addMonths(active, -1),
      PageDown: () => addMonths(active, 1),
    };
    if (moves[event.key]) {
      event.preventDefault();
      moveTo(moves[event.key]());
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      pick(active, true);
    }
  });

  panel.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      event.preventDefault(); // keeps the booking popup open
      escapeAt = Date.now();
      close(input);
    }
  });

  // A click or focus anywhere outside the field and the panel closes it
  document.addEventListener('pointerdown', (event) => {
    if (isOpen() && !root.contains(event.target as Node)) close();
  });
  root.addEventListener('focusout', (event) => {
    const to = event.relatedTarget as Node | null;
    if (isOpen() && to && !root.contains(to)) close();
  });
  window.addEventListener('resize', () => {
    if (isOpen()) place();
  });

  // The form was sent or reset, or the booking popup closed: start closed
  input.form?.addEventListener('reset', () => close());
  const dialog = root.closest('dialog');
  dialog?.addEventListener('close', () => close());
  dialog?.addEventListener('cancel', (event) => {
    if (isOpen() || Date.now() - escapeAt < 300) {
      event.preventDefault();
      close(input);
    }
  });
}

document.querySelectorAll<HTMLElement>('[data-datepicker]').forEach(setupDatepicker);
