/*
 * Contact / Book a shoot — texts and photos here; phone, address, hours and email from the admin
 * (content/contacts.json).
 * Figma: Landing → "Contact" (desktop 240:188, mobile 244:318); form texts live in booking.ts
 */
import studio from '../assets/images/contact/studio.jpg';
import set from '../assets/images/contact/set.jpg';
import product from '../assets/images/contact/product.jpg';
import detail from '../assets/images/contact/detail.jpg';
import interior from '../assets/images/contact/interior.jpg';
import contacts from '../../content/contacts.json';

export const contact = {
  id: 'contacts',
  title: ['Book', 'a shoot'],
  description: 'Leave a request — we will call you back within an hour and agree on the details.',
  phone: { label: contacts.phone, href: 'tel:' + contacts.phone.replace(/[^\d+]/g, '') },
  address: [contacts.address, contacts.hours].filter(Boolean),
  // shown only when filled in
  email: contacts.email ? { label: contacts.email, href: 'mailto:' + contacts.email } : null,
  photos: [
    { src: detail, alt: 'Camera and contact sheets on a linen cloth on a wooden table' },
    { src: studio, alt: 'Plaster studio wall with a brass profile' },
    { src: set, alt: 'Paper backdrop with a white umbrella light and a wooden stool' },
    { src: product, alt: 'Stone plinth with an amber bottle and a small bowl in front of a paper backdrop' },
    { src: interior, alt: 'Sunlit studio corner with an arched window, a wooden chair and an olive branch in a vase' },
  ],
};
