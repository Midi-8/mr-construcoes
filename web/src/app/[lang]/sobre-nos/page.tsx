import type { Metadata } from 'next';
import Link from 'next/link';
import { MobileCarousel } from '@/components/MobileCarousel';
import { Opener, Photo, Title } from '@/components/ui';
import siteCranes from '@/img/alemanha-estaleiro-gruas.webp';
import aerialGermany from '@/img/alemanha-obra-aerea-1.webp';
import slabPour from '@/img/betonagem-laje-obra.webp';
import graniteHouse from '@/img/moradia-granito-etics-vertical.webp';
import scaffoldWork from '@/img/moradia-granito-andaimes-obra.webp';
import { translate, type Lang } from '@/lib/i18n';
import { href, pageMeta } from '@/lib/site';

type Props = { params: Promise<{ lang: Lang }> };

export const generateMetadata = async ({ params }: Props): Promise<Metadata> =>
  pageMeta((await params).lang, 'sobre-nos', 'ab.meta.desc');

export default async function SobreNos({ params }: Props) {
  const { lang } = await params;
  const t = translate(lang);

  const ongoing = [
    {
      src: scaffoldWork,
      position: '50% 45%',
      type: t('about.ongoing.c1.type'),
      location: t('about.ongoing.c1.loc'),
      status: t('about.ongoing.status'),
      title: t('about.ongoing.c1.title'),
      desc: t('about.ongoing.c1.desc')
    },
    {
      src: slabPour,
      position: '50% 42%',
      type: t('about.ongoing.c2.type'),
      location: t('about.ongoing.c2.loc'),
      status: t('about.ongoing.status'),
      title: t('about.ongoing.c2.title'),
      desc: t('about.ongoing.c2.desc')
    },
    {
      src: siteCranes,
      position: '50% 48%',
      type: t('about.ongoing.c3.type'),
      location: t('about.ongoing.c3.loc'),
      status: t('about.ongoing.status'),
      title: t('about.ongoing.c3.title'),
      desc: t('about.ongoing.c3.desc')
    }
  ];

  return (
    <main className="a-empresa page">
      <Opener
        as="h1"
        className="opener--plain opener--about"
        title={t('ab.title')}
        lead={t('about.lead')}
        actions={<Link className="link link--light" href={href(lang)}>{t('priv.back')}</Link>}
      />

      <section className="story">
        <article className="story-row story-row--first grid">
          <div className="story-copy">
            <Title>{t('about.s1.title')}</Title>
            <p>{t('about.s1.p1')}</p>
            <p>{t('about.s1.p2')}</p>
          </div>
          <Photo src={graniteHouse} alt={t('about.s1.title')} ratio="4 / 3" sizes="(max-width: 900px) 100vw, 48vw" position="50% 42%" className="story-media story-media--overlap" priority />
        </article>

        <article className="story-row story-row--flip grid">
          <div className="story-copy">
            <Title>{t('about.s2.title')}</Title>
            <p>{t('about.s2.p1')}</p>
            <p>{t('about.s2.p2')}</p>
            <p>{t('about.s2.p3')}</p>
          </div>
          <Photo src={aerialGermany} alt={t('about.s2.title')} ratio="16 / 10" sizes="(max-width: 900px) 100vw, 48vw" position="50% 50%" className="story-media" />
        </article>

        <article className="story-row story-row--wide grid">
          <div className="story-copy">
            <Title>{t('about.s3.title')}</Title>
          </div>
          <div className="story-body">
            <p>{t('about.s3.p1')}</p>
            <p>{t('about.s3.p2')}</p>
          </div>
        </article>
      </section>

      <section className="ongoing-sec">
        <div className="head">
          <Title>{t('about.ongoing.title')}</Title>
          <p className="lead">{t('about.ongoing.sub')}</p>
        </div>
        <MobileCarousel className="ongoing-grid" count={ongoing.length} initialIndex={1}>
          {ongoing.map((item) => (
            <article key={item.title} className="ongoing-card">
              <Photo src={item.src} alt={item.title} ratio="16 / 10" sizes="(max-width: 900px) 84vw, 32vw" position={item.position} className="ongoing-photo" />
              <div className="ongoing-body">
                <div className="ongoing-meta">
                  <span className="ongoing-type">{item.type}</span>
                  <span className="ongoing-status"><i aria-hidden="true" />{item.status}</span>
                </div>
                <h3>{item.title}</h3>
                <p className="ongoing-loc">{item.location}</p>
                <p className="ongoing-desc">{item.desc}</p>
              </div>
            </article>
          ))}
        </MobileCarousel>
      </section>

      <section className="closing-sec">
        <div className="closing-box">
          <div className="closing-frame" tabIndex={0}>
            <svg className="closing-ring closing-ring--desk" viewBox="0 0 760 440" preserveAspectRatio="none" aria-hidden="true">
              <path className="ring-1" pathLength={100} d="M 12.1 214 A 208 208 0 0 1 220 12 H 374" />
              <path className="ring-2" pathLength={100} d="M 747.9 214 A 208 208 0 0 0 540 12 H 386" />
              <path className="ring-3" pathLength={100} d="M 386 428 H 540 A 208 208 0 0 0 747.9 226" />
              <path className="ring-4" pathLength={100} d="M 374 428 H 220 A 208 208 0 0 1 12.1 226" />
            </svg>
            <svg className="closing-ring closing-ring--mob" viewBox="0 0 360 360" preserveAspectRatio="none" aria-hidden="true">
              <path className="ring-1" pathLength={100} d="M 10 174 V 38 A 28 28 0 0 1 38 10 H 174" />
              <path className="ring-2" pathLength={100} d="M 350 174 V 38 A 28 28 0 0 0 322 10 H 186" />
              <path className="ring-3" pathLength={100} d="M 186 350 H 322 A 28 28 0 0 0 350 322 V 186" />
              <path className="ring-4" pathLength={100} d="M 174 350 H 38 A 28 28 0 0 1 10 322 V 186" />
            </svg>
            <div className="closing-bars" aria-hidden="true">
              <span /><span /><span /><span />
            </div>
            <Title className="closing-title">{t('h.tag')}</Title>
            <p className="lead">{t('about.closing.sub')}</p>
            <p>{t('about.closing.p1')}</p>
          </div>
        </div>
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
