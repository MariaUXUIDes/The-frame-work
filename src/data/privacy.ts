/*
 * Privacy policy page — all texts.
 * Figma: Landing → "Privacy Policy — Desktop" (354:558) / "Privacy Policy — Mobile" (354:674)
 * Draft text written for the layout: it must be reviewed by a lawyer before going live.
 */
import contacts from '../../content/contacts.json';

export const privacy = {
  meta: {
    title: 'Privacy policy — Frame Works',
    description: 'What personal data Frame Works collects through the booking form and how you can control it.',
  },
  eyebrow: 'Legal',
  title: 'Privacy',
  accent: 'policy',
  updated: 'Last updated: 17 November 2026',
  intro:
    'This policy explains what personal data Frame Works collects through the booking form, why we need it and how you can control it.',
  contentsLabel: 'Contents',
  // Each paragraph is a string; a string[] is a bullet list
  sections: [
    {
      id: 'who-we-are',
      title: 'Who we are',
      body: [
        `Frame Works is a photo and video studio at ${contacts.address}. We are responsible for the personal data you share with us through this website.`,
      ],
    },
    {
      id: 'what-we-collect',
      title: 'What data we collect',
      body: [
        'When you send a booking request, we receive:',
        [
          'Your name and phone number',
          'Your email, if you add it',
          'The preferred date and type of shoot',
          'Your comment about the project',
        ],
      ],
    },
    {
      id: 'why-we-use-it',
      title: 'Why we use it',
      body: [
        'Only to answer your request: to call you back, agree on the details and prepare an estimate. We do not send newsletters and never sell or share your data for advertising.',
      ],
    },
    {
      id: 'how-long',
      title: 'How long we keep it',
      body: [
        'Requests are kept for 12 months and then deleted. If we work together, contracts and invoices are kept as long as the law requires.',
      ],
    },
    {
      id: 'who-can-see-it',
      title: 'Who can see it',
      body: ['Only the studio team that handles your project, and the services that host this website and our email.'],
    },
    {
      id: 'your-rights',
      title: 'Your rights',
      body: [
        'At any time you can ask what data we hold about you, have it corrected or deleted, and withdraw your consent to its processing.',
      ],
    },
    {
      id: 'contact-us',
      title: 'Contact us',
      body: [
        `For any question about your data, call ${contacts.phone}${contacts.email ? `, write to ${contacts.email}` : ''} or visit us at ${contacts.address}, ${contacts.hours}.`,
      ],
    },
  ] as { id: string; title: string; body: (string | string[])[] }[],
};
