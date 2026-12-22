import pt from '@/i18n/pt.json';
import en from '@/i18n/en.json';
import de from '@/i18n/de.json';

export const LANGS = ['pt', 'en', 'de'] as const;
export type Lang = (typeof LANGS)[number];
export type Key = keyof typeof pt;

const TEXT: Record<Lang, Record<Key, string>> = { pt, en, de };

export const translate = (lang: Lang) => (key: Key) => TEXT[lang][key];
