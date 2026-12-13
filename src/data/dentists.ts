import type { Locale } from './clinic';

export interface DentistProfile {
  id: string;
  name: string;
  qualifications: string;
  registrationNumber: string;
  role: string;
  focusAreas: string[];
  bio: string;
  photoSrc?: string;
  photoAlt?: string;
}

/**
 * [NEEDS OWNER INPUT]
 * Replace placeholder entries with verified dentist names, degrees,
 * State Dental Council registration numbers, and consented clinic photos.
 * Never invent practitioner credentials.
 */
export const dentistsByLocale: Record<Locale, DentistProfile[]> = {
  en: [
    {
      id: 'lead-dentist',
      name: '[NEEDS OWNER INPUT: Lead Dentist Name]',
      qualifications: '[NEEDS OWNER INPUT: e.g., BDS / MDS Speciality]',
      registrationNumber: '[NEEDS OWNER INPUT: State Dental Council Registration No.]',
      role: 'Dental Surgeon',
      focusAreas: [
        '[NEEDS OWNER INPUT: Confirmed clinical focus areas]',
      ],
      bio: '[NEEDS OWNER INPUT: Short, factual clinical background and year of registration once confirmed by the clinic owner.]',
    },
    {
      id: 'imaging-consultant',
      name: '[NEEDS OWNER INPUT: Additional Dentist / Imaging Lead Name (if applicable)]',
      qualifications: '[NEEDS OWNER INPUT: Qualifications]',
      registrationNumber: '[NEEDS OWNER INPUT: Registration No.]',
      role: 'Dental Care & Diagnostic Imaging Team',
      focusAreas: [
        '[NEEDS OWNER INPUT: OPG & CBCT reporting / specialist procedures]',
      ],
      bio: '[NEEDS OWNER INPUT: Confirmed team profile or remove this card if the clinic is led by a single practitioner.]',
    },
  ],
};

export function getDentists(locale: Locale = 'en'): DentistProfile[] {
  return dentistsByLocale[locale];
}
