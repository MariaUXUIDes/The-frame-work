/*
 * Services — section texts here; the list of services from the admin (content/services.json).
 * Figma: Landing → "Services" (desktop 125:59, mobile 244:198)
 */
import content from '../../content/services.json';
import { withBase } from '../utils/url';

export const services = {
  id: 'services',
  eyebrow: 'Services',
  title: 'How we',
  accent: 'can help',
  // count: the figure the counter runs up to (src/scripts/counter.ts)
  bigNumber: { value: '2M+', count: 2_000_000, caption: 'frames shot for our clients' },
  // Each row: index, title (one line per line in the admin), description, duration, price,
  // button text and 1–2 photos (public/images)
  items: content.items.map((item, i) => ({
    index: String(i + 1).padStart(2, '0'),
    title: item.title.split('\n').map((line) => line.trim()).filter(Boolean),
    description: item.description,
    duration: item.duration,
    price: item.price,
    button: item.button,
    images: item.images.map(({ image, alt }) => ({ src: withBase(image), alt })),
  })),
};
