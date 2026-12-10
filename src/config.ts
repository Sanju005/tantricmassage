export const SITE = {
  name: 'Professional Healing Massage',
  url: 'https://tantricmassage.pro',
  tagline: 'Professional Tantric Healing Massage Services in Kualalumpur',
  phone: '+60164649008',
  email: 'tantrichealingspa@gmail.com',
  locality: 'Kuala Lumpur',
  country: 'MY',
  priceRange: 'RM290 - RM680',
  defaultOgImage: '2023/08/1f11bf1cd5e59fff427171ff5574-1.jpeg',
};

/** Site-wide chat buttons (same links as the WordPress site). */
export const LINKS = {
  whatsapp: 'https://api.whatsapp.com/send?phone=60164649008&text=Hi..%E2%98%BA%EF%B8%8F%20I%20would%20like%20to%20know%20about%20massage',
  telegram: 'https://t.me/+60164649008',
  /** floating WhatsApp button next to SEE MASSAGE PACKAGES */
  waFloat: 'https://api.whatsapp.com/send?phone=60164649008&text=' + encodeURIComponent("Hi..I'm from tantricmassage.pro, I would like to know about Tantric Yoni Massage..? \u263A\uFE0F"),
  /** Booking form: plain fallback link (no JS) */
  waBase: 'https://wa.me/60164649008',
  /** WhatsApp chat with a pre-filled message: append encodeURIComponent(text) */
  waSend: 'https://api.whatsapp.com/send?phone=60164649008&text=',
};

/**
 * ☺️ (U+263A + U+FE0F) instead of 🙂: it is a single UTF-16 unit, so WhatsApp/Telegram
 * "click to chat" links never turn it into � – shows as a smiley on iOS, Android and desktop.
 */
export const SMILE = '☺️';

/** Booking message used by every "Book With WhatsApp/Telegram" button. */
export const bookingText = (what: string) => `Hi I'm browsing tantricmassage.pro\nI would like to book ${what}.. ${SMILE}`;

/** Main menu – same items and labels as the WordPress menu. */
export const NAV = [
  { label: 'Home', href: '/' },
  { label: 'Why Me?', href: '/why-me/' },
  { label: 'What is Tantra?', href: '/about-us/' },
  { label: 'Client’s Privacy', href: '/clients-privacy/' },
  { label: 'Client’s Review', href: '/clients-review/' },
  { label: "Client's Questions", href: '/faq/' },
  { label: 'How to Book?', href: '/contact/' },
  { label: 'How to fine FAKES!', href: '/treatments/' },
  { label: 'Blog', href: '/blog/' },
];

/** Extra links shown in the footer (pages that were not in the WordPress menu). */
export const FOOTER_EXTRA = [
  { label: 'Packages', href: '/packages/' },
  { label: 'Ladies', href: '/ladies/' },
  { label: 'Couple', href: '/couple/' },
  { label: 'Gallery', href: '/gallery/' },
];
