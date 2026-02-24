export const locales = ['pl', 'ua', 'en'] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'pl';

export const localeNames: Record<Locale, string> = {
  pl: 'Polski',
  ua: 'Українська',
  en: 'English',
};

export const localeFlags: Record<Locale, string> = {
  pl: '🇵🇱',
  ua: '🇺🇦',
  en: '🇬🇧',
};
