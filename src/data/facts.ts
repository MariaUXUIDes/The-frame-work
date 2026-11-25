/*
 * Facts / About the studio — all texts.
 * Figma: Landing → "Facts" (desktop 125:35, mobile 244:146)
 */
export const facts = {
  id: 'about',
  eyebrow: 'About the studio',
  title: 'Clear facts',
  accent: 'and figures',
  description: 'Eight years of commercial shoots for brands, restaurants and tech companies.',
  // Two rows of two cards on desktop, one column on mobile
  stats: [
    { label: 'Experience', caption: 'Years in commercial photography', value: '8+', variant: 'light' },
    { label: 'Clients', caption: 'Brands trust our studio', value: '350+', variant: 'accent' },
    { label: 'Speed', caption: 'From shoot to final files', value: '72 h', variant: 'light' },
    { label: 'Volume', caption: 'Retouched frames a year', value: '15k+', variant: 'dark' },
  ],
} as const;
