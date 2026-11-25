/*
 * Portfolio / Completed projects — all texts and photos.
 * Figma: Landing → "Portfolio" (desktop 179:162, mobile 244:245)
 */
import teamPortraits from '../assets/images/portfolio/team-portraits.jpg';
import clothingCatalog from '../assets/images/portfolio/clothing-catalog.jpg';
import restaurantMenu from '../assets/images/portfolio/restaurant-menu.jpg';
import jewelryCollection from '../assets/images/portfolio/jewelry-collection.jpg';
import businessConference from '../assets/images/portfolio/business-conference.jpg';
import cosmeticsCommercial from '../assets/images/portfolio/cosmetics-commercial.jpg';

export const portfolio = {
  id: 'portfolio',
  eyebrow: 'Portfolio',
  title: 'Completed',
  accent: 'projects',
  description: 'Every project is a separate story: from moodboard to the final frame.',
  // count: the figure the counter runs up to (src/scripts/counter.ts)
  count: { value: '500+', count: 500, caption: 'shoots' },
  // No projects page yet — the button points at this section for now
  cta: { label: 'All projects', href: '#portfolio' },

  // Under the intro text (desktop: 420 high; the photo is cropped to its bottom part)
  intro: {
    title: 'Team portraits',
    meta: 'IT company · 2024',
    image: teamPortraits,
    alt: 'Three colleagues standing in front of a night office window',
    position: '50% 100%',
    positionMobile: '50% 73%',
  },
  // Middle column: three equal cards
  stack: [
    { title: 'Clothing catalog', meta: 'Fashion brand · 2026', image: clothingCatalog, alt: 'Model in a camel coat walking past a concrete wall' },
    { title: 'Restaurant menu', meta: 'Restaurant · 2026', image: restaurantMenu, alt: 'Plated fish with vegetables on a dark wooden table' },
    { title: 'Jewelry collection', meta: 'Jewelry brand · 2025', image: jewelryCollection, alt: 'Gold rings and a chain on a dark stone' },
  ],
  // Right column: tall feature card + one card that fills the rest
  feature: [
    { title: 'Business conference', meta: 'Reportage · 2025', image: businessConference, alt: 'Speaker with a microphone in front of the audience' },
    { title: 'Cosmetics commercial', meta: 'Video · 2025', image: cosmeticsCommercial, alt: 'Serum bottle with a dropper on wet black stone' },
  ],
};
