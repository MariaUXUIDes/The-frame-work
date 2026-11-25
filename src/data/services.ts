/*
 * Services — all texts and photos.
 * Figma: Landing → "Services" (desktop 125:59, mobile 244:198)
 */
import product from '../assets/images/services/product.png';
import eventStage from '../assets/images/services/event-stage.png';
import eventGuests from '../assets/images/services/event-guests.png';
import video from '../assets/images/services/video.png';

export const services = {
  id: 'services',
  eyebrow: 'Services',
  title: 'How we',
  accent: 'can help',
  // count: the figure the counter runs up to (src/scripts/counter.ts)
  bigNumber: { value: '2M+', count: 2_000_000, caption: 'frames shot for our clients' },
  bookLabel: 'Book',
  // Each row: index, two-line title, description, duration, price and 1–2 photos
  items: [
    {
      index: '01',
      title: ['Product', 'Photography'],
      description: 'Catalogs, marketplaces and packshots with styling and retouch.',
      duration: '1–2 days',
      price: 'from $150 / set',
      images: [{ src: product, alt: 'Perfume bottle on a stone stand' }],
    },
    {
      index: '02',
      title: ['Event', 'Reportage'],
      description: 'Conferences, openings, corporate events and team portraits.',
      duration: '1 day',
      price: 'from $120 / hour',
      images: [
        { src: eventStage, alt: 'Speaker on stage at a conference' },
        { src: eventGuests, alt: 'Guests talking at an evening event' },
      ],
    },
    {
      index: '03',
      title: ['Video', 'Production'],
      description: 'Commercials, Reels and brand films — from script to final edit.',
      duration: '5–7 days',
      price: 'from $900 / video',
      images: [{ src: video, alt: 'Camera operator filming on set' }],
    },
  ],
};
