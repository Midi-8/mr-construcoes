import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Opener, Photo, Title } from '@/components/ui';
import aerial1 from '@/img/alemanha-obra-aerea-1.webp';
import houseBefore from '@/img/casa-famalicao-antes.webp';
import crew from '@/img/equipa-mr-cofragem.webp';
import siteDe from '@/img/hero.webp';
import facade from '@/img/moradia-fachada-verde.webp';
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
      src: facade,
      type: t('about.ongoing.c2.type'),
      location: t('about.ongoing.c2.loc'),
      status: t('about.ongoing.status'),
      title: t('about.ongoing.c2.title'),
      desc: t('about.ongoing.c2.desc')
    },
    {
      src: houseBefore,
      type: t('about.ongoing.c1.type'),
      location: t('about.ongoing.c1.loc'),
      status: t('about.ongoing.status'),
      title: t('about.ongoing.c1.title'),
      desc: t('about.ongoing.c1.desc')
    },
    {
      src: siteDe,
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
        className="opener--plain"
        title={t('ab.title')}
        lead={t('about.lead')}
        actions={<Link className="link link--light" href={href(lang)}>{t('priv.back')}</Link>}
      />

      <section className="story">
        <article className="story-row grid">
          <div className="story-copy">
            <span className="story-num">01</span>
            <Title>{t('about.s1.title')}</Title>
            <p>{t('about.s1.p1')}</p>
            <p>{t('about.s1.p2')}</p>
          </div>
          <Photo
            className="story-media"
            src={crew}
            alt={t('de.gal.p4')}
            ratio="4 / 3"
            sizes="(max-width: 900px) 100vw, 46vw"
            position="50% 30%"
          />
        </article>

        <article className="story-row story-row--flip grid">
          <div className="story-copy">
            <span className="story-num">02</span>
            <Title>{t('about.s2.title')}</Title>
            <p>{t('about.s2.p1')}</p>
            <p>{t('about.s2.p2')}</p>
            <p>{t('about.s2.p3')}</p>
          </div>
          <Photo
            className="story-media"
            src={aerial1}
            alt={t('de.gal.p2')}
            ratio="16 / 10"
            sizes="(max-width: 900px) 100vw, 46vw"
          />
        </article>

        <article className="story-row story-row--wide grid">
          <div className="story-copy">
            <span className="story-num">03</span>
            <Title>{t('about.s3.title')}</Title>
          </div>
          <div className="story-body">
            <p>{t('about.s3.p1')}</p>
            <p>{t('about.s3.p2')}</p>
            <dl className="story-stats">
              <div><dd>2021</dd><dt>{t('about.stat1')}</dt></div>
              <div><dd>50+</dd><dt>{t('about.stat2')}</dt></div>
              <div><dd>10+</dd><dt>{t('about.stat3')}</dt></div>
              <div><dd>{t('e.stat2.v')}</dd><dt>{t('about.stat4')}</dt></div>
            </dl>
          </div>
        </article>
      </section>

      <section className="ongoing-sec">
        <div className="head">
          <Title>{t('about.ongoing.title')}</Title>
          <p className="lead">{t('about.ongoing.sub')}</p>
        </div>
        <div className="ongoing-grid">
          {ongoing.map((item) => (
            <article key={item.title} className="ongoing-card">
              <div className="ongoing-photo">
                <Image src={item.src} alt={item.title} sizes="(max-width: 900px) 100vw, 31vw" />
              </div>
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
        </div>
      </section>

      <section className="closing-sec">
        <div className="closing-box">
          <Title>{t('h.tag')}</Title>
          <p className="lead">{t('about.closing.sub')}</p>
          <p>{t('about.closing.p1')}</p>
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
