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
  whatsapp: 'https://api.whatsapp.com/send?phone=60164649008&text=Hi..☺️%20I%20would%20like%20to%20know%20about%20massage',
  telegram: 'https://t.me/+60164649008',
  /** Booking form opens this with the chosen options as ?text= */
  waBase: 'https://wa.me/60164649008',
};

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
];

/** Extra links shown in the footer (pages that were not in the WordPress menu). */
export const FOOTER_EXTRA = [
  { label: 'Packages', href: '/packages/' },
  { label: 'Ladies', href: '/ladies/' },
  { label: 'Couple', href: '/couple/' },
  { label: 'Men', href: '/men/' },
  { label: 'Gallery', href: '/gallery/' },
  { label: 'Blog', href: '/blog/' },
  { label: 'Anonymous Booking', href: '/anonymous-booking/' },
];
