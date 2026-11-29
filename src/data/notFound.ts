/*
 * 404 page — all texts and the background photo.
 * Figma: Landing → "404 — Desktop" (355:634) / "404 — Mobile" (355:674)
 */
import corridor from '../assets/images/advantages/behind-the-scenes.jpg';
import { withBase } from '../utils/url';

export const notFound = {
  meta: {
    title: 'Page not found — Frame Works',
    description: 'The page you are looking for has moved or never existed.',
  },
  eyebrow: 'Error 404',
  code: '404',
  title: 'This frame is',
  accent: 'out of focus',
  description: 'The page you are looking for has moved or never existed. Let’s get you back to the studio.',
  home: { label: 'Back to home', href: withBase('/') },
  // Opens the booking dialog
  book: 'Book a shoot',
  image: corridor,
};
