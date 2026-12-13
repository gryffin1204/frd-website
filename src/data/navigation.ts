import type { Locale } from './clinic';

export interface NavItem {
  label: string;
  href: string;
}

export interface SiteStrings {
  skipToContent: string;
  nav: NavItem[];
  bookCta: string;
  callLabel: string;
  whatsappLabel: string;
  directionsLabel: string;
  footerTagline: string;
  legalLinks: NavItem[];
  languageNotice: string;
}

export const navigationByLocale: Record<Locale, SiteStrings> = {
  en: {
    skipToContent: 'Skip to main content',
    nav: [
      { label: 'Home', href: '/' },
      { label: 'Dentistry', href: '/dentistry/' },
      { label: 'Diagnostics', href: '/diagnostics/' },
      { label: 'About', href: '/about/' },
      { label: 'Contact', href: '/contact/' },
    ],
    bookCta: 'Book Appointment',
    callLabel: 'Call',
    whatsappLabel: 'WhatsApp',
    directionsLabel: 'Directions',
    footerTagline:
      'Dental care and OPG / CBCT diagnostic imaging in Gole Market, New Delhi.',
    legalLinks: [{ label: 'Privacy Policy', href: '/privacy-policy/' }],
    languageNotice: 'English (Hindi edition planned)',
  },
};

export function getSiteStrings(locale: Locale = 'en'): SiteStrings {
  return navigationByLocale[locale];
}
