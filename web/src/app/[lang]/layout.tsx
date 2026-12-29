import type { Metadata, Viewport } from 'next';
import { Albert_Sans, Instrument_Serif } from 'next/font/google';
import type { ReactNode } from 'react';
import '../globals.css';
import { Curtain } from '@/components/Curtain';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { Reveal } from '@/components/Reveal';
import { WhatsApp } from '@/components/WhatsApp';
import { LANGS, translate, type Lang } from '@/lib/i18n';
import { BASE, EMAIL, FACEBOOK, INSTAGRAM, MENU, PHONE, SITE_URL, whatsapp } from '@/lib/site';

const sans = Albert_Sans({ subsets: ['latin', 'latin-ext'], weight: ['400', '500', '600'], style: ['normal', 'italic'], variable: '--font' });
const editorial = Instrument_Serif({ subsets: ['latin', 'latin-ext'], weight: '400', style: ['normal', 'italic'], variable: '--font-editorial' });

export const dynamicParams = false;
export const generateStaticParams = () => LANGS.map((lang) => ({ lang }));
export const metadata: Metadata = { metadataBase: new URL(SITE_URL), manifest: `${BASE}/site.webmanifest` };
export const viewport: Viewport = { themeColor: '#FFFFFF' };

const company = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'GeneralContractor',
      '@id': `${SITE_URL}/#empresa`,
      name: 'MR Construções',
      legalName: 'Marco Paulo Ribeiro Unipessoal, Lda.',
      foundingDate: '2021',
      url: SITE_URL,
      logo: `${SITE_URL}/imagens/logo-mr-construcoes.webp`,
      image: `${SITE_URL}/imagens/og-share.jpg`,
      telephone: PHONE,
      email: EMAIL,
      taxID: '516590022',
      priceRange: '€€',
      knowsLanguage: ['pt', 'en', 'de'],
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Rua do Casino n.º 94 E',
        postalCode: '4765-063',
        addressLocality: 'Bairro',
        addressRegion: 'Vila Nova de Famalicão',
        addressCountry: 'PT'
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 41.3767,
        longitude: -8.4196
      },
      areaServed: ['Portugal', 'Germany'].map((name) => ({ '@type': 'Country', name })),
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Serviços de Construção Civil e Cofragem',
        itemListElement: [
          'Construção de raiz',
          'Reabilitação e remodelação',
          'Estruturas e construção civil',
          'Fachadas e isolamento térmico (ETICS)',
          'Carpintaria de cofragem na Alemanha'
        ].map((name) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name } }))
      },
      sameAs: [INSTAGRAM, FACEBOOK]
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: 'MR Construções',
      inLanguage: ['pt-PT', 'en', 'de'],
      publisher: { '@id': `${SITE_URL}/#empresa` }
    }
  ]
};

const EXT_CLEANUP = `(function(){var R=/^(bis_|__processed_)/;function c(e){if(!e||!e.attributes)return;for(var i=e.attributes.length-1;i>=0;i--){var n=e.attributes[i].name;if(R.test(n))e.removeAttribute(n)}}function s(){c(document.documentElement);c(document.body);var a=document.querySelectorAll('[bis_skin_checked],[bis_register]');for(var i=0;i<a.length;i++)c(a[i])}s();var m=new MutationObserver(function(l){for(var i=0;i<l.length;i++){var x=l[i];if(x.type==='attributes'&&x.attributeName&&R.test(x.attributeName))x.target.removeAttribute(x.attributeName);else if(x.type==='childList'){for(var j=0;j<x.addedNodes.length;j++){var d=x.addedNodes[j];if(d.nodeType===1){c(d);if(d.querySelectorAll){var q=d.querySelectorAll('[bis_skin_checked],[bis_register]');for(var k=0;k<q.length;k++)c(q[k])}}}}}});m.observe(document.documentElement,{attributes:true,childList:true,subtree:true});document.addEventListener('DOMContentLoaded',s,{once:true});window.addEventListener('load',function(){setTimeout(function(){m.disconnect()},2500)},{once:true})})();`;

export default async function Layout({ children, params }: { children: ReactNode; params: Promise<{ lang: string }> }) {
  const lang = (await params).lang as Lang;
  const t = translate(lang);
  const names = { ...Object.fromEntries(MENU.map((m) => [m.page, t(m.label)])), 'sobre-nos': t('ab.nav'), privacidade: t('f.priv'), termos: t('f.terms') };
  return (
    <html lang={lang === 'pt' ? 'pt-PT' : lang} className={`${sans.variable} ${editorial.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: EXT_CLEANUP }} />
      </head>
      <body suppressHydrationWarning>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(company) }} />
        <Header lang={lang} menu={MENU.map((m) => ({ page: m.page, label: t(m.label) }))} open={t('burger')} close={t('burger.x')} nav={t('menu.aria')} />
        {children}
        <Footer lang={lang} />
        <WhatsApp
          hrefs={{
            default: whatsapp(t('wa.text')),
            recrutamento: whatsapp(t('wa.jobs.text')),
            orcamento: whatsapp(t('wa.orc.text'))
          }}
          label={t('wa.float.aria')}
        />
        <Curtain lang={lang} names={names} />
        <Reveal lang={lang} />
      </body>
    </html>
  );
}
