import type { MetadataRoute } from 'next';
import { LANGS } from '@/lib/i18n';
import { href, PAGES, SITE_URL } from '@/lib/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.flatMap((page) =>
    LANGS.map((lang) => ({
      url: SITE_URL + href(lang, page),
      alternates: { languages: Object.fromEntries(LANGS.map((l) => [l === 'pt' ? 'pt-PT' : l, SITE_URL + href(l, page)])) }
    }))
  );
}
