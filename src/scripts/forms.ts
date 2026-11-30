/*
 * Contact forms (booking popup + Contact section) → Google Apps Script → thank-you page.
 *
 * - Checks the fields before sending: name, phone (10–15 digits), email and date if filled in
 *   (a real DD.MM.YYYY date from today on, not a Sunday — dates.ts), consent.
 *   Messages appear under the fields; the first wrong field gets the focus.
 * - Spam trap: the hidden "website" field goes to the script, which drops requests where it is filled.
 * - POST with Content-Type text/plain: a "simple" request, so the browser sends no CORS preflight
 *   (Apps Script cannot answer one). The body is JSON: name, phone, service (which form), website,
 *   plus email, date, type, comment.
 * - On success the browser goes to /thanks; on failure a message appears under the button.
 */
import { withBase } from '../utils/url';
import { isBookable, parseDate } from './dates';

type Errors = Record<'name' | 'phone' | 'email' | 'date' | 'consent' | 'send', string>;

const TIMEOUT = 15000;
const THANKS_URL = withBase('/thanks/');

const digits = (value: string) => value.replace(/\D/g, '').length;
const isPhone = (value: string) => /^[+\d\s()\-.]+$/.test(value) && digits(value) >= 10 && digits(value) <= 15;
const isDate = (value: string) => {
  if (!value) return true; // the date is optional
  const date = parseDate(value);
  return !!date && isBookable(date);
};

function setError(control: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement, message: string) {
  control.setAttribute('aria-invalid', message ? 'true' : 'false');
  const note = control.getAttribute('aria-describedby');
  const box = note ? document.getElementById(note) : null;
  if (box) {
    box.textContent = message;
    box.hidden = !message;
  }
}

function setupForm(form: HTMLFormElement) {
  const errors: Errors = JSON.parse(form.dataset.errors ?? '{}');
  const field = (name: string) => form.elements.namedItem(name) as HTMLInputElement;
  const status = form.querySelector<HTMLElement>('.contact-form__status')!;
  const button = form.querySelector<HTMLButtonElement>('button[type="submit"]')!;
  const buttonLabel = button.querySelector('span')!;
  const label = buttonLabel.textContent ?? '';
  const consent = field('consent');

  const showStatus = (message: string) => {
    status.textContent = message;
    status.hidden = !message;
  };

  // Returns the first wrong control, or null when everything is fine
  const validate = () => {
    const checks: [HTMLInputElement, string][] = [
      [field('name'), field('name').value.trim().length >= 2 ? '' : errors.name],
      [field('phone'), isPhone(field('phone').value.trim()) ? '' : errors.phone],
      [field('email'), field('email').validity.typeMismatch ? errors.email : ''],
      [field('date'), isDate(field('date').value) ? '' : errors.date],
    ];
    let first: HTMLInputElement | null = null;
    for (const [control, message] of checks) {
      setError(control, message);
      if (message && !first) first = control;
    }
    consent.setAttribute('aria-invalid', consent.checked ? 'false' : 'true');
    if (!consent.checked && !first) first = consent;
    showStatus(consent.checked ? '' : errors.consent);
    return first;
  };

  // A fixed field loses its error as soon as it is right
  let tried = false;
  form.addEventListener('input', () => {
    if (tried) validate();
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (button.disabled) return;
    tried = true;

    const wrong = validate();
    if (wrong) {
      wrong.focus();
      return;
    }

    const value = (name: string) => field(name).value.trim();
    const body = {
      name: value('name'),
      phone: value('phone'),
      service: form.dataset.source ?? '',
      website: field('website').value,
      email: value('email'),
      date: value('date'),
      type: value('type'),
      comment: value('comment'),
    };

    button.disabled = true;
    button.setAttribute('aria-busy', 'true');
    buttonLabel.textContent = form.dataset.sending ?? label;
    showStatus('');

    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), TIMEOUT);
    try {
      const response = await fetch(form.dataset.endpoint!, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(body),
        signal: controller.signal,
      });
      const result = await response.json();
      if (!result.ok) throw new Error(result.error ?? 'not ok');
      form.reset();
      window.location.assign(THANKS_URL);
    } catch {
      showStatus(errors.send);
      button.disabled = false;
      button.removeAttribute('aria-busy');
      buttonLabel.textContent = label;
    } finally {
      window.clearTimeout(timer);
    }
  });

  // Back from the thank-you page: the browser may restore this page as it was, mid-send
  window.addEventListener('pageshow', (event) => {
    if (!event.persisted) return;
    button.disabled = false;
    button.removeAttribute('aria-busy');
    buttonLabel.textContent = label;
  });
}

document.querySelectorAll<HTMLFormElement>('[data-contact-form]').forEach(setupForm);
