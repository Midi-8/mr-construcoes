import type { MetadataRoute } from 'next';
import { LANGS } from '@/lib/i18n';
import { href, PAGES, SITE_URL, type Page } from '@/lib/site';

export const dynamic = 'force-static';

const PRIORITY: Record<Page, number> = {
  '': 1.0,
  alemanha: 0.9,
  orcamento: 0.9,
  recrutamento: 0.9,
  'sobre-nos': 0.8,
  privacidade: 0.3,
  termos: 0.3
};

const FREQ: Record<Page, MetadataRoute.Sitemap[number]['changeFrequency']> = {
  '': 'weekly',
  alemanha: 'monthly',
  orcamento: 'monthly',
  recrutamento: 'weekly',
  'sobre-nos': 'monthly',
  privacidade: 'yearly',
  termos: 'yearly'
};

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return PAGES.flatMap((page) =>
    LANGS.map((lang) => ({
      url: SITE_URL + href(lang, page),
      lastModified,
      changeFrequency: FREQ[page],
      priority: PRIORITY[page],
      alternates: {
        languages: {
          ...Object.fromEntries(LANGS.map((l) => [l === 'pt' ? 'pt-PT' : l, SITE_URL + href(l, page)])),
          'x-default': SITE_URL + href('pt', page)
        }
      }
    }))
  );
}
