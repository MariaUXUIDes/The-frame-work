/*
 * Portfolio / Completed projects — section texts here; description and the six projects
 * (title, caption, photo) from the admin (content/portfolio.json).
 * Figma: Landing → "Portfolio" (desktop 179:162, mobile 244:245)
 */
import content from '../../content/portfolio.json';
import { withBase } from '../utils/url';

// Six photo slots in the grid, filled in order from the admin
const project = (i: number) => {
  const { title, meta, image, alt } = content.projects[i];
  return { title, meta, image: withBase(image), alt };
};

export const portfolio = {
  id: 'portfolio',
  eyebrow: 'Portfolio',
  title: 'Completed',
  accent: 'projects',
  description: content.description,
  // count: the figure the counter runs up to (src/scripts/counter.ts)
  count: { value: '500+', count: 500, caption: 'shoots' },
  // No projects page yet — the button points at this section for now
  cta: { label: 'All projects', href: '#portfolio' },

  // Under the intro text (desktop: 420 high; the photo is cropped to its bottom part)
  intro: {
    ...project(0),
    position: '50% 100%',
    positionMobile: '50% 73%',
  },
  // Middle column: three equal cards
  stack: [project(1), project(2), project(3)],
  // Right column: tall feature card + one card that fills the rest
  feature: [project(4), project(5)],
};
