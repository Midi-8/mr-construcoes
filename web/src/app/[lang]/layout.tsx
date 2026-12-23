import type { Metadata, Viewport } from 'next';
import { Albert_Sans } from 'next/font/google';
import type { ReactNode } from 'react';
import '../globals.css';
import { Curtain } from '@/components/Curtain';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { Reveal } from '@/components/Reveal';
import { WhatsApp } from '@/components/WhatsApp';
import { LANGS, translate, type Lang } from '@/lib/i18n';
import { BASE, EMAIL, FACEBOOK, INSTAGRAM, MENU, PHONE, SITE_URL, whatsapp } from '@/lib/site';

const sans = Albert_Sans({ subsets: ['latin', 'latin-ext'], style: ['normal', 'italic'], variable: '--font' });

export const dynamicParams = false;
export const generateStaticParams = () => LANGS.map((lang) => ({ lang }));
export const metadata: Metadata = { metadataBase: new URL(SITE_URL), manifest: `${BASE}/site.webmanifest` };
export const viewport: Viewport = { themeColor: '#FFFFFF' };

const company = {
  '@context': 'https://schema.org',
  '@type': 'GeneralContractor',
  '@id': `${SITE_URL}/#empresa`,
  name: 'MR Construções',
  legalName: 'Marco Paulo Ribeiro Unipessoal, Lda.',
  url: SITE_URL,
  logo: `${SITE_URL}/imagens/logo-mr-construcoes.webp`,
  image: `${SITE_URL}/imagens/og-share.jpg`,
  telephone: PHONE,
  email: EMAIL,
  taxID: '516590022',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Rua do Casino n.º 94 E',
    postalCode: '4765-063',
    addressLocality: 'Bairro',
    addressRegion: 'Vila Nova de Famalicão',
    addressCountry: 'PT'
  },
  areaServed: ['Portugal', 'Germany'].map((name) => ({ '@type': 'Country', name })),
  sameAs: [INSTAGRAM, FACEBOOK]
};

export default async function Layout({ children, params }: { children: ReactNode; params: Promise<{ lang: string }> }) {
  const lang = (await params).lang as Lang;
  const t = translate(lang);
  const names = { ...Object.fromEntries(MENU.map((m) => [m.page, t(m.label)])), privacidade: t('f.priv'), termos: t('f.terms') };
  return (
    <html lang={lang === 'pt' ? 'pt-PT' : lang} className={sans.variable}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(company) }} />
        <Header lang={lang} menu={MENU.map((m) => ({ page: m.page, label: t(m.label) }))} open={t('burger')} close={t('burger.x')} nav={t('menu.aria')} />
        {children}
        <Footer lang={lang} />
        <WhatsApp href={whatsapp(t('wa.text'))} label={t('wa.float.aria')} />
        <Curtain lang={lang} names={names} />
        <Reveal lang={lang} />
      </body>
    </html>
  );
}
