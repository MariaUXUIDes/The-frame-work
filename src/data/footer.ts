/*
 * Footer — all texts and links.
 * Figma: component "Footer" (Desktop 124:95, Mobile 262:379)
 * Nav links reuse the Hero menu (block1.nav).
 */
import { withBase } from '../utils/url';

export const footer = {
  navLabel: 'Footer navigation',
  socialsLabel: 'Social media',
  // TODO: real profile links — not in the layout yet
  socials: [
    { label: 'Instagram', href: '#' },
    { label: 'Behance', href: '#' },
    { label: 'YouTube', href: '#' },
  ],
  logo: ['Frame', 'Works'],
  copyright: '© 2026 Frame Works. All rights reserved.',
  privacy: { label: 'Privacy policy', href: withBase('/privacy') },
};
