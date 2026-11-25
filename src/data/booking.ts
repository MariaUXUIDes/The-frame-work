/*
 * Booking dialog — all texts.
 * Figma: Landing → "Booking Modal" (node 274:482, mobile 283:518), form = component "Contact Form" (262:357),
 * thank-you screen "Thank You — Desktop" (300:552) / "Thank You — Mobile" (300:602)
 */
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
    date: { label: 'Preferred date', placeholder: 'DD.MM.YYYY' },
    type: {
      label: 'Type of shoot',
      options: ['Product photography', 'Event reportage', 'Video production'],
    },
    comment: { label: 'Comment', placeholder: 'Tell us about your project' },
  },
  consent: 'I agree with the processing\nof personal data',
  submit: 'Send request',
  // Shown after a request is sent, from the dialog or from the Contact section
  thanks: {
    eyebrow: 'Request sent',
    title: 'Thank you!',
    description: 'We have received your request and will call you back within one working day.',
    back: 'Back to the site',
  },
};
