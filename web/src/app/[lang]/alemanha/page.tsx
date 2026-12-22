import type { Metadata } from 'next';
import { CityMap } from '@/components/CityMap';
import { Film } from '@/components/Film';
import { Opener, Photo, Title } from '@/components/ui';
import aerial1 from '@/img/alemanha-obra-aerea-1.webp';
import aerial2 from '@/img/alemanha-obra-aerea-2.webp';
import site from '@/img/hero.webp';
import { buildGeodesicArc, CITIES, GERMANY_SVG_PATH, labelWidth, MAP_H, MAP_W } from '@/lib/geo';
import { translate, type Key, type Lang } from '@/lib/i18n';
import { EMAIL, pageMeta, SITE_URL, whatsapp } from '@/lib/site';

type Props = { params: Promise<{ lang: Lang }> };

export const generateMetadata = async ({ params }: Props): Promise<Metadata> =>
  pageMeta((await params).lang, 'alemanha', 'n.alemanha', 'd1.lead', '/imagens/og-alemanha.jpg');

const REGION: Record<string, Key> = { munich: 'reg.bavaria', dusseldorf: 'reg.nrw', dortmund: 'reg.nrw' };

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
    region: REGION[c.id] && t(REGION[c.id]),
    x: c.x,
    y: c.y,
    dx: c.offset[0],
    dy: c.offset[1],
    labelWidth: labelWidth(c.names[lang]),
    arcs: CITIES.filter((other) => other.id !== c.id).map((other) => buildGeodesicArc(c, other))
  }));

  return (
    <main className="a-alemanha page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(service) }} />
      <Opener as="h1" title={t('d1.title')} lead={t('d1.lead')} actions={<a className="btn btn--bright" href="#empresas">{t('d1.b2bl')}</a>}>
        <Photo src={site} alt={t('de.gal.p3')} ratio="16 / 10" sizes="(max-width: 900px) 112vw, 72vw" priority />
      </Opener>

      <section className="services grid">
        <div className="services-title">
          <Title>{t('d2.title')}</Title>
          <p>{t('d2.lead')}</p>
        </div>
        <ul className="rows rows--big">
          {(['d1.1', 'd1.2', 'd1.3', 'd1.4'] as const).map((k) => <li key={k}>{t(k)}</li>)}
        </ul>
      </section>

      <Photo className="grow" src={aerial1} alt={t('de.gal.p2')} ratio="16 / 9" sizes="112vw" />

      <section className="sec">
        <div className="head"><Title>{t('de.map.title')}</Title><p>{t('de.map.desc')}</p></div>
        <CityMap cities={cities} outline={GERMANY_SVG_PATH} width={MAP_W} height={MAP_H} />
      </section>

      <section className="crews">
        <Title>{t('de.gal.title')}</Title>
        <div className="grid">
          <Film src="/videos/alemanha-drone.mp4" poster="/videos/alemanha-drone.jpg" caption={t('de.gal.p5')} play={t('v.play')} pause={t('v.pause')} />
          <Photo className="crews-photo" src={aerial2} alt={t('p9.n')} ratio="1 / 1" sizes="(max-width: 900px) 180vw, 84vw" caption={t('p9.n')} />
        </div>
      </section>

      <section className="cta" id="empresas">
        <Title>{t('d1.b2b')}</Title>
        <p className="lead">{t('de.b2b.desc')}</p>
        <div className="btns">
          <a className="btn btn--bright" href={`mailto:${EMAIL}?subject=${encodeURIComponent(t('b2b.subj'))}`}>{t('de.b2b.email')}</a>
          <a className="btn btn--white" href={whatsapp(t('wa.b2b.text'))} target="_blank" rel="noopener noreferrer">{t('c.wa')}</a>
        </div>
      </section>
    </main>
  );
}
