import en from './en';
import tr from './tr';
import de from './de';

export type { Dict } from './en';

export const locales = ['en', 'tr', 'de'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

/** Per-language settings: switcher label, HTML lang and Open Graph locale. */
export const languages: Record<Locale, { name: string; short: string; htmlLang: string; ogLocale: string }> = {
	en: { name: 'English', short: 'EN', htmlLang: 'en', ogLocale: 'en_US' },
	tr: { name: 'Türkçe', short: 'TR', htmlLang: 'tr', ogLocale: 'tr_TR' },
	de: { name: 'Deutsch', short: 'DE', htmlLang: 'de', ogLocale: 'de_DE' },
};

const dictionaries = { en, tr, de };

export const useTranslations = (lang: Locale) => dictionaries[lang];

/** Home page path for a language: `/` for English, `/tr/` and `/de/` for the others. */
export const localePath = (lang: Locale) => (lang === defaultLocale ? '/' : `/${lang}/`);
