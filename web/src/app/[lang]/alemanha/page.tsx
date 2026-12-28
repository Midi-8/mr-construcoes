import type { Metadata } from 'next';
import Link from 'next/link';
import { CityMap } from '@/components/CityMap';
import { Film } from '@/components/Film';
import { Opener, Photo, Title } from '@/components/ui';
import wall from '@/img/alemanha-cofragem-muro.webp';
import site from '@/img/hero.webp';
import structure from '@/img/reabilitacao-estrutura-interior.webp';
import { CITIES, GERMANY, labelWidth } from '@/lib/geo';
import { translate, type Lang } from '@/lib/i18n';
import { href, pageMeta, SITE_URL, whatsapp } from '@/lib/site';

type Props = { params: Promise<{ lang: Lang }> };

export const generateMetadata = async ({ params }: Props): Promise<Metadata> =>
  pageMeta((await params).lang, 'alemanha', 'd1.lead', '/imagens/og-alemanha.jpg');

const service = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Carpintaria de Cofragem e Estruturas em Betão Armado na Alemanha',
  serviceType: 'Formwork Carpentry / Schalungsbau',
  provider: { '@id': `${SITE_URL}/#empresa` },
  areaServed: CITIES.map((c) => ({ '@type': 'City', name: c.names.en }))
};

export default async function Alemanha({ params }: Props) {
  const { lang } = await params;
  const t = translate(lang);
  const cities = CITIES.map((c) => ({
    id: c.id,
    name: c.names[lang],
    at: c.at,
    side: c.side,
    labelWidth: labelWidth(c.names[lang])
  }));

  return (
    <main className="a-alemanha page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(service) }} />
      <Opener as="h1" className="opener--de" title={t('d1.title')} lead={t('d1.lead')}>
        <Photo src={site} alt={t('de.gal.p3')} ratio="16 / 9" sizes="(max-width: 900px) 100vw, 54vw" position="50% 65%" priority />
      </Opener>

      <section className="services grid">
        <div className="services-title">
          <Title>{t('d2.title')}</Title>
          <p>{t('d2.lead')}</p>
        </div>
        <ul className="rows rows--big">
          {(['d1.1', 'd1.2', 'd1.3'] as const).map((k) => <li key={k}>{t(k)}</li>)}
        </ul>
      </section>

      <section className="sec">
        <div className="head"><Title>{t('de.map.title')}</Title><p>{t('de.map.desc')}</p></div>
        <CityMap cities={cities} land={GERMANY} />
      </section>

      <section className="crews">
        <div className="crews-head grid">
          <Title>{t('de.gal.title')}</Title>
          <p>{t('de.team.body')}</p>
        </div>
        <div className="crews-media grid">
          <Photo className="crews-wall" src={wall} alt={t('de.gal.p1')} ratio="4 / 3" sizes="(max-width: 900px) 64vw, 44vw" position="50% 55%" />
          <Photo className="crews-detail" src={structure} alt={t('de.gal.p3')} sizes="(max-width: 560px) 100vw, (max-width: 900px) 56vw, 42vw" position="50% 50%" />
          <Film src="/videos/alemanha-drone.mp4" poster="/videos/alemanha-drone.jpg" label={t('de.gal.p5')} play={t('v.play')} pause={t('v.pause')} />
        </div>
      </section>

      <section className="cta" id="equipa">
        <div className="cta-copy">
          <Title>{t('de.cta.title')}</Title>
          <p>{t('de.cta.desc')}</p>
          <Link className="link link--light cta-link" href={href(lang, 'recrutamento')}>{t('de.cta.more')}</Link>
        </div>
        <div className="btns">
          <Link className="btn btn--bright" href={`${href(lang, 'recrutamento')}#candidatura`}>{t('a.send')}</Link>
          <a className="btn btn--white" href={whatsapp(t('wa.jobs.text'))} target="_blank" rel="noopener noreferrer">{t('c.wa')}</a>
        </div>
      </section>
    </main>
  );
}
