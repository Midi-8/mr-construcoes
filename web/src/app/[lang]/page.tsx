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
  pageMeta((await params).lang, '', 'meta.home.title', 'meta.home.desc');

export default async function Empresa({ params }: Props) {
  const { lang } = await params;
  const t = translate(lang);
  // Só é descarregada a fotografia que corresponde à orientação do ecrã.
  const { props: wide } = getImageProps({ src: cover, alt: '', sizes: '100vw' });
  const { props: tall } = getImageProps({ src: coverTall, alt: '', sizes: '100vw' });
  const services = (['1', '2', '3', '4', '5', '6'] as const).map((n) => [t(`s${n}.n`), t(`s${n}.d`)]);
  const works = {
    stone: { src: stone, name: t('p1.n'), place: 'Vila Nova de Famalicão, Portugal', desc: t('p1.d'), scope: t('p1.s') },
    pool: { src: pool, name: t('p5.n'), place: 'Vila Nova de Famalicão, Portugal', desc: t('p5.d'), scope: t('p5.s') },
    white: { src: white, name: t('p2.n'), place: 'Santo Tirso, Portugal', desc: t('p2.d'), scope: t('p2.s') },
    bath: { src: bathMarble, name: t('p4.n'), place: 'Porto, Portugal', desc: t('p4.d'), scope: t('p4.s') },
    facade: { src: facade, name: t('p6.n'), place: 'Portugal', desc: t('p6.d'), scope: t('p6.s') },
    house: { src: house, name: t('p8.n'), place: 'Vila Nova de Famalicão, Portugal', desc: t('p8.d'), scope: t('p8.s') }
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
          <Link className="btn btn--bright" href={href(lang, 'orcamento')}>{t('c.send')}</Link>
        </div>
      </section>

      <section>
        <Opener title={t('e.title')} lead={t('e.sub')}>
          <Photo src={facade} alt={t('p6.n')} ratio="16 / 10" sizes="(max-width: 900px) 112vw, 72vw" position="50% 60%" />
        </Opener>
      </section>

      <section className="about grid">
        <Photo className="about-photo" src={crew} alt={t('de.gal.p4')} ratio="4 / 5" sizes="(max-width: 900px) 100vw, 48vw" position="50% 35%" />
        <div className="about-text">
          <Title>{t('ab.title')}</Title>
          <p className="lead">{t('ab.lead')}</p>
          <div className="cols"><p>{t('ab.p1')}</p><p>{t('ab.p2')}</p></div>
          <dl className="facts">
            <div><dt>{t('e.id1')}</dt><dd>2021</dd></div>
            <div><dt>{t('e.id3')}</dt><dd>113987</dd></div>
            <div><dt>{t('e.id2')}</dt><dd>{t('e.id2v')}</dd></div>
          </dl>
          <Link className="link a-alemanha" href={href(lang, 'alemanha')}>{t('e.de')}</Link>
        </div>
      </section>

      <section className="ba-sec">
        <BeforeAfter label={t('ba.aria')} caption={t('ba.cap')} />
      </section>

      <section className="services grid">
        <Title className="services-title">{t('s.title')}</Title>
        <dl className="rows">
          {services.map(([name, text]) => <div key={name}><dt>{name}</dt><dd>{text}</dd></div>)}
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
            workLabel: t('p.type.l'),
            scopeLabel: t('p.scope.l'),
            stageLabel: t('p.stage.l'),
            stage: t('p.stage.v')
          }}
          rows={[
            [works.stone, works.pool, works.white, works.bath, works.facade, works.house],
            [works.house, works.bath, works.facade, works.white, works.stone, works.pool]
          ]}
        />
      </section>

      <section className="cta a-orcamento">
        <Title>{t('c.title')}</Title>
        <p className="lead">{t('c.lead')}</p>
        <Link className="btn btn--bright" href={href(lang, 'orcamento')}>{t('c.send')}</Link>
      </section>
    </main>
  );
}
