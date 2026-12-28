import type { Metadata } from 'next';
import { getImageProps } from 'next/image';
import Link from 'next/link';
import { BeforeAfter } from '@/components/BeforeAfter';
import { Opener, Photo, Title } from '@/components/ui';
import { Works } from '@/components/Works';
import bathDarkShower from '@/img/casa-banho-duche-pedra-escura.webp';
import bathGoldMirror from '@/img/casa-banho-espelho-dourado.webp';
import bathMarble from '@/img/casa-banho-marmore.webp';
import bathMarbleShower from '@/img/casa-banho-marmore-duche.webp';
import bathDarkWide from '@/img/casa-banho-pedra-escura-geral.webp';
import crew from '@/img/equipa-mr-cofragem.webp';
import cover from '@/img/hero-obra-alemanha.webp';
import coverTall from '@/img/hero-obra-alemanha-mobile.webp';
import roofCoating from '@/img/impermeabilizacao-cobertura-terracota.webp';
import slabSunset from '@/img/laje-aligeirada-armadura-por-do-sol.webp';
import whiteBuild from '@/img/moradia-branca-obra-frente.webp';
import facade from '@/img/moradia-fachada-verde.webp';
import granitePorch from '@/img/moradia-granito-etics-alpendre.webp';
import graniteFacade from '@/img/moradia-granito-etics-fachada.webp';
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
    bath: { src: bathMarble, name: t('p4.n'), place: 'Porto', category: t('p.cat.rehab'), year: '2026', area: '12 m²', desc: t('p4.d'), scope: t('p4.s') },
    pool: { src: pool, name: t('p5.n'), place: 'Vila Nova de Famalicão', category: t('p.cat.ext'), year: '2025', area: '84 m²', desc: t('p5.d'), scope: t('p5.s') },
    facade: { src: facade, name: t('p6.n'), place: 'Vila Nova de Famalicão', category: t('s4.n'), year: '2025', area: '240 m²', desc: t('p6.d'), scope: t('p6.s') },
    darkShower: { src: bathDarkShower, name: t('p7.n'), place: 'Vila Nova de Famalicão', category: t('s5.n'), year: '2025', area: '10 m²', desc: t('p7.d'), scope: t('p7.s') },
    marbleShower: { src: bathMarbleShower, name: t('p8.n'), place: 'Porto', category: t('p.cat.rehab'), year: '2026', area: '14 m²', desc: t('p8.d'), scope: t('p8.s') },
    darkWide: { src: bathDarkWide, name: t('p10.n'), place: 'Vila Nova de Famalicão', category: t('s5.n'), year: '2025', area: '11 m²', desc: t('p10.d'), scope: t('p10.s') },
    goldMirror: { src: bathGoldMirror, name: t('p15.n'), place: 'Vila Nova de Famalicão', category: t('s5.n'), year: '2025', area: '9 m²', desc: t('p15.d'), scope: t('p15.s'), position: '50% 62%' },
    granite: { src: graniteFacade, name: t('p11.n'), place: 'Vila Nova de Famalicão', category: t('s4.n'), year: '2025', area: '260 m²', desc: t('p11.d'), scope: t('p11.s') },
    slab: { src: slabSunset, name: t('p12.n'), place: 'Vila Nova de Famalicão', category: t('s3.n'), year: '2025', area: '220 m²', desc: t('p12.d'), scope: t('p12.s') },
    whiteBuild: { src: whiteBuild, name: t('p13.n'), place: 'Vila Nova de Famalicão', category: t('s1.n'), year: '2025', area: '280 m²', desc: t('p13.d'), scope: t('p13.s'), position: '50% 48%' },
    roof: { src: roofCoating, name: t('p14.n'), place: 'Vila Nova de Famalicão', category: t('p.cat.rehab'), year: '2025', area: '140 m²', desc: t('p14.d'), scope: t('p14.s') }
  };

  return (
    <main className="a-empresa">
      <section className="cover">
        <div className="cover-img">
          <picture>
            <source media="(orientation: portrait)" srcSet={tall.srcSet ?? tall.src} sizes="100vw" />
            <img {...wide} alt="" loading="eager" fetchPriority="high" />
          </picture>
          <svg width="0" height="0" aria-hidden="true" style={{ position: 'absolute' }}>
            <filter id="hero-crisp">
              <feConvolveMatrix order="3" preserveAlpha="true" kernelMatrix="0 -0.3 0 -0.3 2.2 -0.3 0 -0.3 0" />
            </filter>
          </svg>
          <video className="cover-video" autoPlay muted loop playsInline preload="auto" poster={wide.src} aria-hidden="true">
            <source src="/videos/hero-drone.mp4" type="video/mp4" />
          </video>
        </div>
        <div className="cover-text">
          <Title as="h1" enter>{t('h.title')}</Title>
          <p className="cover-sub">{t('h.sub')}</p>
          <Link className="btn btn--bright" href={href(lang, 'orcamento')}>{t('c.send')}</Link>
        </div>
      </section>

      <section>
        <Opener className="opener--compact" title={t('e.title')} lead={t('e.sub')}>
          <Photo src={granitePorch} alt={t('p11.n')} ratio="16 / 10" sizes="(max-width: 900px) 112vw, 72vw" position="50% 45%" />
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
        <div className="ba-wrap">
          <div className="ba-head">
            <Title>{t('ba.title')}</Title>
            <p className="ba-meta">{t('ba.meta')}</p>
          </div>
          <BeforeAfter label={t('ba.aria')} beforeLabel={t('ba.before')} afterLabel={t('ba.after')} />
        </div>
      </section>

      <section className="services grid">
        <div className="services-title">
          <Title>{t('s.title')}</Title>
          <p>{t('s.sub')}</p>
        </div>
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
            [works.stone, works.white, works.facade, works.pool],
            [works.bath, works.darkShower, works.marbleShower, works.darkWide, works.goldMirror],
            [works.granite, works.slab, works.whiteBuild, works.roof]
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
