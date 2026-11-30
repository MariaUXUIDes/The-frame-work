/*
 * Booking dialog — all texts.
 * Figma: Landing → "Booking Modal" (node 274:482, mobile 283:518), form = component "Contact Form" (262:357),
 * thank-you screen "Thank You — Desktop" (300:552) / "Thank You — Mobile" (300:602)
 * The hours in the date picker follow the studio hours from the admin (content/contacts.json).
 */
import contacts from '../../content/contacts.json';

/** "Mon–Sat, 10:00–20:00" → [10, 11, … 19]: one slot per hour, the last one ends at closing time */
function hourlySlots(hours: string) {
  const match = hours.match(/(\d{1,2})[:.]\d{2}\s*[–—-]\s*(\d{1,2})[:.]\d{2}/);
  const [open, close] = match ? [Number(match[1]), Number(match[2])] : [10, 20];
  return Array.from({ length: Math.max(close - open, 0) }, (_, i) => open + i);
}

export const booking = {
  eyebrow: 'Booking',
  title: 'Book a shoot',
  description: 'Leave a request — we will call you back',
  closeLabel: 'Close',
  // Top bar of the full-screen mobile popup
  brand: 'The Frame Works',
  fields: {
    name: { label: 'Name', placeholder: 'Your name' },
    phone: { label: 'Phone', placeholder: '+380' },
    email: { label: 'Email', placeholder: 'you@company.com' },
    date: { label: 'Preferred date', placeholder: 'DD.MM.YYYY, HH:MM' },
    type: {
      label: 'Type of shoot',
      options: ['Product photography', 'Event reportage', 'Video production'],
    },
    comment: { label: 'Comment', placeholder: 'Tell us about your project' },
  },
  // Date picker under "Preferred date" (Figma: component "Date Picker" 783:263, "Calendar Day" 783:261)
  datepicker: {
    open: 'Choose a date',
    dialog: 'Choose a preferred date',
    prev: 'Previous month',
    next: 'Next month',
    time: 'Time',
    hours: hourlySlots(contacts.hours),
    hint: [contacts.hours, 'closed on Sundays'].filter(Boolean).join(' · '),
    weekdays: [
      { short: 'Mo', full: 'Monday' },
      { short: 'Tu', full: 'Tuesday' },
      { short: 'We', full: 'Wednesday' },
      { short: 'Th', full: 'Thursday' },
      { short: 'Fr', full: 'Friday' },
      { short: 'Sa', full: 'Saturday' },
      { short: 'Su', full: 'Sunday' },
    ],
  },
  consent: 'I agree with the processing\nof personal data',
  submit: 'Send request',
  // Google Apps Script web app: writes the request to the sheet and sends it to Telegram.
  // POST, Content-Type text/plain (no CORS preflight), JSON body.
  endpoint:
    'https://script.google.com/macros/s/AKfycbzw2hjhm31_Ma7QF1yLdLgMUGqENGn1pFdYAFQmN3u4UJ562pxlr9wkLG6sVVeqxHwI3g/exec',
  // `service` in the request: which form it came from
  sources: { popup: 'Booking popup', contact: 'Contact section' },
  sending: 'Sending…',
  errors: {
    name: 'Please enter your name',
    phone: 'Please enter a phone number, e.g. +380 12 345 67 89',
    email: 'Please check the email address',
    date: 'Please pick a day and an hour from the calendar (DD.MM.YYYY, HH:MM)',
    consent: 'Please agree to the processing of personal data',
    send: 'Could not send the request. Please try again or call us.',
  },
  // Thank-you page (/thanks), opened after a request is sent
  thanks: {
    eyebrow: 'Request sent',
    title: 'Thank you!',
    description: 'We have received your request and will call you back within one working day.',
    back: 'Back to the site',
    meta: {
      title: 'Thank you — Frame Works',
      description: 'We have received your request and will call you back within one working day.',
    },
  },
};
