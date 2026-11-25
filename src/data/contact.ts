/*
 * Contact / Book a shoot — all texts and photos.
 * Figma: Landing → "Contact" (desktop 240:188, mobile 244:318); form texts live in booking.ts
 */
import studio from '../assets/images/contact/studio.jpg';
import set from '../assets/images/contact/set.jpg';
import product from '../assets/images/contact/product.jpg';
import detail from '../assets/images/contact/detail.jpg';
import interior from '../assets/images/contact/interior.jpg';

export const contact = {
  id: 'contacts',
  title: ['Book', 'a shoot'],
  description: 'Leave a request — we will call you back within an hour and agree on the details.',
  phone: { label: '+380 12 345 67 89', href: 'tel:+380123456789' },
  address: ['14 Yaroslaviv Val St, Kyiv', 'Mon–Sat, 10:00–20:00'],
  photos: [
    { src: detail, alt: 'Camera and contact sheets on a linen cloth on a wooden table' },
    { src: studio, alt: 'Plaster studio wall with a brass profile' },
    { src: set, alt: 'Paper backdrop with a white umbrella light and a wooden stool' },
    { src: product, alt: 'Stone plinth with an amber bottle and a small bowl in front of a paper backdrop' },
    { src: interior, alt: 'Sunlit studio corner with an arched window, a wooden chair and an olive branch in a vase' },
  ],
};
