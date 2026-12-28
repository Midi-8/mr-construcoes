import type { Metadata } from 'next';
import { getImageProps } from 'next/image';
import Link from 'next/link';
import { BeforeAfter } from '@/components/BeforeAfter';
import { Opener, Photo, Title } from '@/components/ui';
import { Works } from '@/components/Works';
import bathMarble from '@/img/casa-banho-marmore.webp';
import house from '@/img/casa-famalicao-depois.webp';
import crew from '@/img/equipa-mr-cofragem.webp';
import cover from '@/img/hero-obra-alemanha.webp';
import coverTall from '@/img/hero-obra-alemanha-mobile.webp';
import facade from '@/img/moradia-fachada-verde.webp';
import white from '@/img/moradia-minimalista.webp';
import stone from '@/img/moradia-pedra-natural.webp';
import pool from '@/img/piscina-famalicao.webp';
import { translate, type Lang } from '@/lib/i18n';
import { href, pageMeta } from '@/lib/site';

type Props = { params: Promise<{ lang: Lang }> };

export const generateMetadata = async ({ params }: Props): Promise<Metadata> =>
  pageMeta((await params).lang, '', 'meta.home.desc');

export default async function Empresa({ params }: Props) {
  const { lang } = await params;
  const t = translate(lang);
  // Só é descarregada a fotografia que corresponde à orientação do ecrã.
  const { props: wide } = getImageProps({ src: cover, alt: '', sizes: '100vw' });
  const { props: tall } = getImageProps({ src: coverTall, alt: '', sizes: '100vw' });
  const services = (['1', '2', '3', '4', '5', '6'] as const).map((n) => [t(`s${n}.n`), t(`s${n}.d`)]);
  const works = {
    stone: { src: stone, name: t('p1.n'), place: 'Vila Nova de Famalicão', category: t('p.cat.rehab'), year: '2024', area: '490 m²', desc: t('p1.d'), scope: t('p1.s') },
    white: { src: white, name: t('p2.n'), place: 'Santo Tirso', category: t('s4.n'), year: '2025', area: '190 m²', desc: t('p2.d'), scope: t('p2.s') },
    house: { src: house, name: t('p3.n'), place: 'Vila Nova de Famalicão', category: t('p.cat.rehab'), year: '2024', area: '205 m²', desc: t('p3.d'), scope: t('p3.s') },
    bath: { src: bathMarble, name: t('p4.n'), place: 'Porto', category: t('p.cat.rehab'), year: '2026', area: '12 m²', desc: t('p4.d'), scope: t('p4.s') },
    pool: { src: pool, name: t('p5.n'), place: 'Vila Nova de Famalicão', category: t('p.cat.ext'), year: '2025', area: '84 m²', desc: t('p5.d'), scope: t('p5.s') },
    facade: { src: facade, name: t('p6.n'), place: 'Vila Nova de Famalicão', category: t('s4.n'), year: '2025', area: '240 m²', desc: t('p6.d'), scope: t('p6.s') }
  };

  return (
    <main className="a-empresa">
      <section className="cover">
        <div className="cover-img">
          <picture>
            <source media="(orientation: portrait)" srcSet={tall.srcSet ?? tall.src} sizes="100vw" />
            <img {...wide} alt="" loading="eager" fetchPriority="high" />
          </picture>
        </div>
        <div className="cover-text">
          <Title as="h1" enter>{t('h.title')}</Title>
          <p className="cover-sub">{t('h.sub')}</p>
          <Link className="btn btn--bright" href={href(lang, 'orcamento')}>{t('c.send')}</Link>
        </div>
      </section>

      <section>
        <Opener className="opener--compact" title={t('e.title')} lead={t('e.sub')}>
          <Photo src={facade} alt={t('p6.n')} ratio="16 / 10" sizes="(max-width: 900px) 112vw, 72vw" position="50% 60%" />
        </Opener>
      </section>

      <section className="about grid">
        <Photo className="about-photo" src={crew} alt={t('de.gal.p4')} ratio="4 / 5" sizes="(max-width: 900px) 100vw, 44vw" position="50% 35%" />
        <div className="about-text">
          <Title>{t('ab.title')}</Title>
          <p className="lead">{t('ab.lead')}</p>
          <div className="about-links">
            <Link className="link" href={href(lang, 'sobre-nos')}>{t('ab.more')}</Link>
            <Link className="link a-alemanha" href={href(lang, 'alemanha')}>{t('e.de')}</Link>
          </div>
        </div>
      </section>

      <section className="stats-band" aria-label={t('ab.nav')}>
        <dl className="stats-grid">
          <div>
            <dd>{t('e.stat1.v')}</dd>
            <dt>{t('e.stat1.l')}</dt>
          </div>
          <div>
            <dd>{t('e.stat2.v')}</dd>
            <dt>{t('e.stat2.l')}</dt>
          </div>
          <div>
            <dd>{t('e.stat3.v')}</dd>
            <dt>{t('e.stat3.l')}</dt>
          </div>
        </dl>
      </section>

      <section className="ba-sec">
        <BeforeAfter label={t('ba.aria')} caption={t('ba.cap')} />
      </section>

      <section className="services grid">
        <Title className="services-title">{t('s.title')}</Title>
        <dl className="rows">
          {services.map(([name, text], i) => (
            <div key={name} className={i === 0 ? 'row-featured' : undefined}>
              <dt>{name}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="works">
        <div className="head"><Title>{t('p.title')}</Title><p>{t('p.sub')}</p></div>
        <Works
          labels={{
            dialog: t('p.lb.aria'),
            close: t('p.close'),
            prev: t('p.prev'),
            next: t('p.next'),
            location: t('p.loc'),
            sectorLabel: t('p.sector.l'),
            sector: t('p.sector.v'),
            categoryLabel: t('p.cat.l'),
            scopeLabel: t('p.scope.l'),
            yearLabel: t('p.year.l'),
            areaLabel: t('p.area.l')
          }}
          rows={[
            [works.stone, null, works.white, null],
            [null, works.house, null, works.pool],
            [works.bath, null, works.facade, null]
          ]}
        />
      </section>

      <section className="cta a-orcamento">
        <div className="cta-copy">
          <Title>{t('c.title')}</Title>
          <p>{t('c.lead')}</p>
        </div>
        <div className="btns">
          <Link className="btn btn--bright" href={href(lang, 'orcamento')}>{t('c.send')}</Link>
        </div>
      </section>
    </main>
  );
}
