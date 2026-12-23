import type { Metadata } from 'next';
import { LANGS, translate, type Key, type Lang } from './i18n';

export const EMAIL = 'geral@marcoribeiroconstrucoes.pt';
export const EMAIL_2 = 'mr@marcoribeiroconstrucoes.pt';
export const PHONE = '+351915680947';
export const PHONE_LABEL = '+351 915 680 947';
export const INSTAGRAM = 'https://www.instagram.com/_mr_construcoes_/';
export const FACEBOOK = 'https://www.facebook.com/p/MR-Constru%C3%A7%C3%B5es-100077550159685/';
export const MAPS = 'https://www.google.com/maps/search/?api=1&query=Rua+do+Casino+94+E%2C+4765-063+Bairro%2C+Vila+Nova+de+Famalic%C3%A3o%2C+Portugal';

/** Endereço público. Na Vercel vem do domínio de produção do projeto. */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:3000');

/** Pasta onde o site está publicado: vazia na Vercel, /mr-construcoes no GitHub Pages. O Link do Next.js já a acrescenta. */
export const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

export type Page = '' | 'alemanha' | 'recrutamento' | 'orcamento' | 'privacidade' | 'termos';
export const PAGES: Page[] = ['', 'alemanha', 'recrutamento', 'orcamento', 'privacidade', 'termos'];
export const MENU: { page: Page; label: Key }[] = [
  { page: '', label: 'n.empresa' },
  { page: 'alemanha', label: 'n.alemanha' },
  { page: 'recrutamento', label: 'n.emprego' },
  { page: 'orcamento', label: 'n.orcamento' }
];

/** Classe com as cores da área. Definidas em globals.css. */
export const areaOf = (page: string) =>
  page === 'alemanha' || page === 'recrutamento' || page === 'orcamento' ? `a-${page}` : 'a-empresa';

export const href = (lang: Lang, page: Page = '') => `${lang === 'pt' ? '' : `/${lang}`}/${page}`.replace(/(.)\/$/, '$1');

export const whatsapp = (text: string) => `https://wa.me/${PHONE.slice(1)}?text=${encodeURIComponent(text)}`;

export function pageMeta(lang: Lang, page: Page, title: Key, description: Key, image = '/imagens/og-share.jpg'): Metadata {
  const t = translate(lang);
  const name = page ? `${t(title)} | MR Construções` : t(title);
  return {
    title: name,
    description: t(description),
    alternates: {
      canonical: href(lang, page),
      languages: { ...Object.fromEntries(LANGS.map((l) => [l === 'pt' ? 'pt-PT' : l, href(l, page)])), 'x-default': href('pt', page) }
    },
    openGraph: {
      type: 'website',
      siteName: 'MR Construções',
      locale: { pt: 'pt_PT', en: 'en_GB', de: 'de_DE' }[lang],
      title: name,
      description: t(description),
      url: href(lang, page),
      images: [{ url: image, width: 1200, height: 630 }]
    },
    twitter: { card: 'summary_large_image' }
  };
}
