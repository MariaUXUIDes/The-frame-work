/*
 * Block 1 (Hero) — all texts and images.
 * Figma: Landing → "Hero — Editorial" (node 128:244)
 */
// Built from hero-photographer.png by tools/hero-focus.mjs
import heroBlur from '../assets/images/block1/hero-blur.png';
import heroFocus from '../assets/images/block1/hero-focus.png';
import grain from '../assets/images/block1/grain.png';
import { withBase } from '../utils/url';

export const block1 = {
  logo: 'Fw',
  menuLabel: 'Open menu',
  menuToggleLabel: 'Open navigation',
  // Full-screen menu (Figma "Mobile Menu — Open", 281:561)
  menu: { label: 'Menu', closeLabel: 'Close menu', brand: 'The Frame Works' },
  // '/#…' so the links also work from /privacy and the 404 page
  nav: [
    { label: 'Services', href: withBase('/#services') },
    { label: 'Portfolio', href: withBase('/#portfolio') },
    { label: 'About', href: withBase('/#about') },
    { label: 'Contacts', href: withBase('/#contacts') },
  ],
  image: {
    blur: heroBlur,
    focus: heroFocus,
    grain,
    alt: 'Photographer with a film camera standing under a stone arch at sunset',
  },
  eyebrow: 'Photo & Video Studio',
  intro:
    'Step into the frame: where your product meets its best light. Photo and video for websites, marketplaces and ads — shot in our own studio.',
  title: 'The Frame Works',
  // Opens the booking dialog (BookingModal)
  cta: {
    label: 'Book a shoot',
  },
};
