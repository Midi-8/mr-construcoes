import type { Metadata } from 'next';
import {
  AttachmentField,
  Choice,
  Field,
  formLabels,
  PrivacyNote,
  SpecialtyField,
  TextArea
} from '@/components/fields';
import { Form } from '@/components/Form';
import { MobileCarousel } from '@/components/MobileCarousel';
import { Opener, Photo, Title } from '@/components/ui';
import heroRecrut from '@/img/moradia-contemporanea-obra.webp';
import { FORM_FEATURES } from '@/lib/form';
import { translate, type Key, type Lang } from '@/lib/i18n';
import { pageMeta } from '@/lib/site';

type Props = { params: Promise<{ lang: Lang }> };

export const generateMetadata = async ({ params }: Props): Promise<Metadata> =>
  pageMeta((await params).lang, 'recrutamento', 'j.lead');

type OpeningDef = {
  id: string;
  market: 'Portugal' | 'Alemanha';
  titleKey: Key;
  locKey: Key;
  descKey: Key;
};

// Lista de vagas ativas. Para ativar o fallback de candidatura espontânea (global ou por mercado),
// basta remover entradas ou deixar `OPENINGS = []`.
const OPENINGS: OpeningDef[] = [
  { id: 'pt-civil', market: 'Portugal', titleKey: 'j.op.pt1.t', locKey: 'j.op.pt1.loc', descKey: 'j.op.pt1.d' },
  { id: 'pt-etics', market: 'Portugal', titleKey: 'j.op.pt2.t', locKey: 'j.op.pt1.loc', descKey: 'j.op.pt2.d' },
  { id: 'de-cofragem', market: 'Alemanha', titleKey: 'j.op.de1.t', locKey: 'j.op.de1.loc', descKey: 'j.op.de1.d' },
  { id: 'de-armador', market: 'Alemanha', titleKey: 'j.op.de2.t', locKey: 'j.op.de1.loc', descKey: 'j.op.de2.d' }
];

export default async function Recrutamento({ params }: Props) {
  const { lang } = await params;
  const t = translate(lang);
  const skills = (['1', '2', '3', '4', '5', '6'] as const).map((n) => [t(`j.sk${n}.t`), t(`j.sk${n}.d`)]);
  const markets: { key: 'Portugal' | 'Alemanha'; label: string }[] = [
    { key: 'Portugal', label: t('a.mk.1') },
    { key: 'Alemanha', label: t('a.mk.2') }
  ];

  return (
    <main className="a-recrutamento page">
      <Opener
        as="h1"
        className="opener--flip opener--jobs"
        title={t('o.title')}
        lead={t('j.lead')}
        actions={<a className="btn btn--bright" href="#candidatura">{t('a.send')}</a>}
      >
        <Photo src={heroRecrut} alt={t('o.title')} ratio="16 / 9" sizes="(max-width: 900px) 100vw, 58vw" position="50% 50%" priority />
      </Opener>

      <section className="services grid">
        <div className="services-title">
          <Title>{t('j.sk.kicker')}</Title>
          <p>{t('j.sk.sub')}</p>
        </div>
        <MobileCarousel as="dl" className="rows rows--carousel" count={skills.length} initialIndex={1}>
          {skills.map(([name, text]) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </MobileCarousel>
      </section>

      <section className="jobs-sec">
        <div className="head">
          <Title>{t('j.op.title')}</Title>
          <p>{t('j.op.sub')}</p>
        </div>

        {OPENINGS.length === 0 ? (
          <div className="jobs-empty">
            <h3>{t('j.op.empty.t')}</h3>
            <p>{t('j.op.empty.d')}</p>
            <a className="btn btn--area" href="#candidatura">{t('j.op.spont.cta')}</a>
          </div>
        ) : (
          <>
            <div className="jobs-groups">
              {markets.map(({ key, label }) => {
                const items = OPENINGS.filter((o) => o.market === key);
                return (
                  <div key={key} className="jobs-group">
                    <h3 className="jobs-market">{label}</h3>
                    {items.length === 0 ? (
                      <div className="jobs-empty jobs-empty--compact">
                        <p>{t('j.op.empty.t')}</p>
                        <a className="link" href="#candidatura" data-apply-market={key} data-apply-role="">{t('j.op.spont.cta')}</a>
                      </div>
                    ) : (
                      <ul className="jobs-list">
                        {items.map((job) => {
                          const roleTitle = t(job.titleKey);
                          return (
                            <li key={job.id} className="job-card">
                              <div className="job-card-body">
                                <span className="job-loc">{t(job.locKey)}</span>
                                <h4>{roleTitle}</h4>
                                <p>{t(job.descKey)}</p>
                              </div>
                              <a
                                className="link job-apply"
                                href="#candidatura"
                                data-apply-role={roleTitle}
                                data-apply-market={job.market}
                              >
                                {t('j.op.apply')}
                              </a>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>
            <p className="jobs-spont">
              <span>{t('j.op.spont')}</span>{' '}
              <a className="link" href="#candidatura">{t('j.op.spont.cta')}</a>
            </p>
          </>
        )}
      </section>

      <section className="apply grid" id="candidatura">
        <div className="services-title">
          <Title>{t('a.title')}</Title>
          <p>{t('j.side.desc')}</p>
        </div>
        <Form kind="candidatura" labels={formLabels(lang, 'a.send', 'a.ok', 'a.ok.title')}>
          <Field label={t('a.name')} name="nome" autoComplete="name" />
          {FORM_FEATURES.optionalContact ? (
            <>
              <div className="pair">
                <Field label={t('a.phone')} name="telefone" type="tel" autoComplete="tel" required={false} />
                <Field label={`${t('c.mail')} (${t('f.opt')})`} name="email" type="email" autoComplete="email" required={false} />
              </div>
              <Field label={t('a.res')} name="residencia" />
            </>
          ) : (
            <div className="pair">
              <Field label={t('a.phone')} name="telefone" type="tel" autoComplete="tel" />
              <Field label={t('a.res')} name="residencia" />
            </div>
          )}
          <SpecialtyField lang={lang} />
          <div className="pair">
            <Choice label={t('a.exp')} name="experiencia" empty={t('a.sel')} options={[['<1', t('a.exp.1')], ['1-3', t('a.exp.2')], ['3-5', t('a.exp.3')], ['5-10', t('a.exp.4')], ['10+', t('a.exp.5')]]} />
            <Choice label={t('a.av')} name="disponibilidade" empty={t('a.sel')} options={[['Imediata', t('a.av.1')], ['Até 1 mês', t('a.av.2')], ['Mais de 1 mês', t('a.av.3')]]} />
          </div>
          <div className="pair">
            <Choice label={t('a.mk')} name="mercado" empty={t('a.sel')} options={[['Portugal', t('a.mk.1')], ['Alemanha', t('a.mk.2')], ['Indiferente', t('a.mk.3')]]} />
            <Choice label={t('a.deexp')} name="experiencia_alemanha" empty={t('a.sel')} required={false} options={[['Sim', t('a.yes')], ['Não', t('a.no')]]} />
          </div>
          <AttachmentField kind="cv" label={t('a.cv')} />
          <TextArea label={t('a.notes')} name="notas" rows={3} />
          <PrivacyNote lang={lang} />
        </Form>
      </section>
    </main>
  );
}
