/*
 * Facts / About the studio — section texts here; the four cards (number, label, caption) from the
 * admin (content/facts.json).
 * Figma: Landing → "Facts" (desktop 125:35, mobile 244:146)
 */
import content from '../../content/facts.json';

// Card colours by position, as in Figma
const variants = ['light', 'accent', 'light', 'dark'] as const;

export const facts = {
  id: 'about',
  eyebrow: 'About the studio',
  title: 'Clear facts',
  accent: 'and figures',
  description: 'Eight years of commercial shoots for brands, restaurants and tech companies.',
  // Two rows of two cards on desktop, one column on mobile
  stats: content.stats.map((stat, i) => ({ ...stat, variant: variants[i % variants.length] })),
};
