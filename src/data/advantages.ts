/*
 * Advantages / Why clients choose us — photos and labels here; title, the two texts and the list
 * from the admin (content/advantages.json).
 * Figma: Landing → "Advantages" (desktop 176:397, mobile 244:279)
 */
import studioDetail from '../assets/images/advantages/studio-detail.jpg';
import set from '../assets/images/advantages/set.png';
import productShoot from '../assets/images/advantages/product-shoot.png';
import behindTheScenes from '../assets/images/advantages/behind-the-scenes.jpg';
import content from '../../content/advantages.json';

export const advantages = {
  id: 'advantages',
  eyebrow: 'Advantages',
  title: content.title,
  accent: content.accent,
  listTitle: 'What you get',
  // First item is "Active", the rest "Muted" (List Item component)
  list: content.list,
  wordmark: ['Frame', 'Works'],
  texts: content.texts,
  cta: 'Book a shoot',
  images: {
    // Figma crops this square photo a bit below its top edge
    studio: { src: studioDetail, alt: 'Desk lamp over a medium-format camera and film rolls', position: '50% 11%', positionMobile: '50% 34%' },
    set: { src: set, alt: 'Studio cyclorama with a softbox on a boom stand' },
    product: { src: productShoot, alt: 'Clay vase on a stone block in a dark studio' },
    tall: { src: behindTheScenes, alt: 'Photographer carrying a tripod down a dark corridor with pendant lamps' },
  },
};
