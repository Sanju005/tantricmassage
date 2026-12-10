/**
 * Meta descriptions per page.
 * `source: 'export'` = copied from the WordPress (Yoast) export.
 * `source: 'new'`    = the export had no meta description for this page, so one was
 *                      written from the page's own content. Edit freely.
 */
export const PAGE_SEO: Record<string, { description: string; source: 'export' | 'new' }> = {
  men: { source: 'new', description: 'Tantric massage packages for men in Kuala Lumpur: Lingam and Basic packages, what is included, prices, session length and how to book.' },
  'clients-review': { source: 'new', description: 'Reviews from new and repeat clients of Professional Healing Massage in Kuala Lumpur, PJ, Subang Jaya and nearby. Share your own experience.' },
  packages: { source: 'new', description: 'Choose your tantric massage package in Kuala Lumpur: packages for ladies or packages for couples, with prices and session details.' },
  'why-me': { source: 'new', description: 'Why clients choose this private male masseur in Kuala Lumpur: 8+ years experience, 100% private and safe, no agent fees and trusted reviews.' },
  treatments: { source: 'new', description: 'How to find fakes: tips to find a legitimate masseur in Kuala Lumpur and avoid scams, from checking reviews to respecting your boundaries.' },
  faq: { source: 'new', description: 'Answers to common client questions: who the masseur is, outcall visits to home, hotel or Airbnb, preparation, couples sessions, booking and deposits.' },
  'about-us': { source: 'new', description: 'About Professional Healing: holistic healing through massage therapy in Kuala Lumpur, combining ancient techniques with modern approaches.' },
  'clients-privacy': { source: 'new', description: 'Privacy and etiquette before booking: confidential sessions, appointments for ladies and couples 18+, hygiene, preparation and session timing.' },
  blog: { source: 'new', description: 'Articles on tantric and yoni massage in Kuala Lumpur: what to expect, benefits, safety, couples sessions and answers to common questions.' },
  'anonymous-booking': { source: 'new', description: 'Book a tantric massage in Kuala Lumpur anonymously by email or Telegram. Choose a package, date, time and location and receive a quotation.' },
  contact: { source: 'new', description: 'How to book a Professional Healing Massage session in Kuala Lumpur: browse the website, choose a package, message the masseur on WhatsApp, pick a date and time.' },
  'ladies-package': { source: 'new', description: 'Tantric yoni massage packages for ladies in Kuala Lumpur: Unlimited, Extreme and Day packages with prices and session lengths.' },
  gallery: { source: 'new', description: 'Sample video and images to help you understand a healing massage session, plus reasons to choose this Kuala Lumpur masseur.' },
  couple: { source: 'new', description: 'Tantric massage packages for couples in Kuala Lumpur: Premium and Standard packages with what is included, prices and booking options.' },
  ladies: { source: 'new', description: 'Tantric yoni massage packages for ladies in Kuala Lumpur: Unlimited, Day and Extreme packages, what is included, prices and how to book.' },
};
