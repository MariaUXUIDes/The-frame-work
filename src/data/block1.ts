/*
 * Block 1 (Hero) — menu texts here; title, subtitle, text, button and photo from the admin
 * (content/hero.json).
 * Figma: Landing → "Hero — Editorial" (node 128:244)
 */
import hero from '../../content/hero.json';
// Built from the hero photo by tools/hero-focus.mjs (runs before every dev / build)
import heroBlur from '../assets/images/block1/generated/hero-blur.png';
import heroFocus from '../assets/images/block1/generated/hero-focus.png';
import grain from '../assets/images/block1/grain.png';
import { withBase } from '../utils/url';

export const block1 = {
  logo: 'Fw',
  menuLabel: 'Open menu',
  // small caption under the wave on the top-right menu button (mobile only)
  menuCaption: 'Menu',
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
    alt: hero.imageAlt,
  },
  eyebrow: hero.subtitle,
  intro: hero.description,
  title: hero.title,
  // Opens the booking dialog (BookingModal)
  cta: {
    label: hero.button,
  },
};
