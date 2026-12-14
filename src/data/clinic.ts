export type Locale = 'en';

export interface ClinicHoursRow {
  days: string;
  hours: string;
}

export interface ClinicInfo {
  locale: Locale;
  name: string;
  shortName: string;
  tagline: string;
  siteUrl: string;
  phoneDisplay: string;
  phoneTel: string;
  whatsappDigits: string;
  whatsappDefaultMessage: string;
  email: string;
  grievanceContact: string;
  address: {
    street: string;
    marketNote: string;
    locality: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
    fullFormatted: string;
  };
  mapsUrl: string;
  googleReviewsUrl: string;
  googleRatingDisplay: {
    rating: string;
    reviewCount: number;
    asOf: string;
    note: string;
  };
  hours: ClinicHoursRow[];
  openingHoursSpecification: Array<{
    dayOfWeek: string[];
    opens: string;
    closes: string;
  }>;
  landmarks: string[];
  logoNotice: string;
}

export const clinicByLocale: Record<Locale, ClinicInfo> = {
  en: {
    locale: 'en',
    name: 'Future Rays Diagnostics and Dentistry',
    shortName: 'Future Rays',
    tagline: 'Dental care and OPG / CBCT imaging in Gole Market, New Delhi',
    // [NEEDS OWNER INPUT]: Replace with confirmed production domain before launch
    siteUrl: 'https://futureraysdental.example',
    phoneDisplay: '+91 70613 43758',
    phoneTel: '+917061343758',
    // [NEEDS OWNER INPUT]: Confirm this number is active on WhatsApp
    whatsappDigits: '917061343758',
    whatsappDefaultMessage:
      'Hello Future Rays Diagnostics and Dentistry, I would like to request an appointment.',
    // [NEEDS OWNER INPUT]: Confirm clinic email address and grievance contact
    email: '[NEEDS OWNER INPUT: clinic email]',
    grievanceContact: '[NEEDS OWNER INPUT: clinic email or designated contact]',
    address: {
      street: 'Shop No. 154, Shaheed Bhagat Singh Marg',
      // [NEEDS OWNER INPUT]: Public listings differ between Bhagat Singh Market and New Khanna Market
      marketNote: 'Bhagat Singh / New Khanna Market [NEEDS OWNER INPUT: confirm exact market name]',
      locality: 'Gole Market',
      city: 'New Delhi',
      state: 'Delhi',
      postalCode: '110001',
      country: 'IN',
      fullFormatted:
        'Shop No. 154, Shaheed Bhagat Singh Marg, Bhagat Singh / New Khanna Market, Gole Market, New Delhi 110001',
    },
    // [NEEDS OWNER INPUT]: Replace with exact Google Business Profile / Maps short link
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Future+Rays+Diagnostics+and+Dentistry+Shop+No+154+Shaheed+Bhagat+Singh+Marg+Gole+Market+New+Delhi+110001',
    // [NEEDS OWNER INPUT]: Replace with exact Google Business Profile reviews link
    googleReviewsUrl:
      'https://www.google.com/maps/search/?api=1&query=Future+Rays+Diagnostics+and+Dentistry+Gole+Market+New+Delhi',
    googleRatingDisplay: {
      rating: '5.0',
      reviewCount: 276,
      asOf: '13 December 2026',
      note: 'Public Google listing summary as of 13 December 2026; verify directly on Google.',
    },
    hours: [
      { days: 'Monday – Saturday', hours: '9:00 AM – 7:00 PM' },
      { days: 'Sunday', hours: '10:00 AM – 6:00 PM' },
    ],
    openingHoursSpecification: [
      {
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '09:00',
        closes: '19:00',
      },
      {
        dayOfWeek: ['Sunday'],
        opens: '10:00',
        closes: '18:00',
      },
    ],
    landmarks: [
      'Gole Market & Shaheed Bhagat Singh Marg',
      'Minutes from Connaught Place (Outer Circle) & Gole Dakkhana',
      'Near R.K. Ashram Marg & Patel Chowk Metro stations',
    ],
    logoNotice:
      'Temporary SVG brand mark colour-matched to the clinic palette; replace with the original SVG/PNG logo once supplied.',
  },
};

export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const cleanPath = path.replace(/^\/+/, '');
  return `${normalizedBase}${cleanPath}`;
}

export function getClinic(locale: Locale = 'en'): ClinicInfo {
  return clinicByLocale[locale];
}

export function buildWhatsAppUrl(message: string, locale: Locale = 'en'): string {
  const { whatsappDigits } = getClinic(locale);
  return `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(message)}`;
}
