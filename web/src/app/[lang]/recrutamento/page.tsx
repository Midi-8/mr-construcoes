import type { Metadata } from 'next';
import { Choice, Field, formLabels, PrivacyNote } from '@/components/fields';
import { Form } from '@/components/Form';
import { Opener, Photo, Title } from '@/components/ui';
import wall from '@/img/alemanha-cofragem-muro.webp';
import { translate, type Lang } from '@/lib/i18n';
import { pageMeta } from '@/lib/site';

type Props = { params: Promise<{ lang: Lang }> };

export const generateMetadata = async ({ params }: Props): Promise<Metadata> =>
  pageMeta((await params).lang, 'recrutamento', 'n.emprego', 'j.lead');

export default async function Recrutamento({ params }: Props) {
  const { lang } = await params;
  const t = translate(lang);
  const skills = (['1', '2', '3', '4', '5', '6'] as const).map((n) => [t(`j.sk${n}.t`), t(`j.sk${n}.d`)]);

  return (
    <main className="a-recrutamento page">
      <Opener as="h1" className="opener--flip" title={t('o.title')} lead={t('j.lead')} actions={<a className="btn btn--bright" href="#candidatura">{t('a.send')}</a>}>
        <Photo src={wall} alt={t('de.gal.p1')} ratio="16 / 10" sizes="(max-width: 900px) 112vw, 72vw" priority />
      </Opener>

      <section className="services grid">
        <Title className="services-title">{t('j.sk.kicker')}</Title>
        <dl className="rows">
          {skills.map(([name, text]) => <div key={name}><dt>{name}</dt><dd>{text}</dd></div>)}
        </dl>
      </section>

      <section className="apply grid" id="candidatura">
        <div className="services-title">
          <Title>{t('a.title')}</Title>
          <p>{t('j.side.desc')}</p>
        </div>
        <Form kind="candidatura" labels={formLabels(lang, 'a.send', 'a.ok')}>
          <Field label={t('a.name')} name="nome" autoComplete="name" />
          <div className="pair">
            <Field label={t('a.phone')} name="telefone" type="tel" autoComplete="tel" />
            <Field label={t('a.res')} name="residencia" />
          </div>
          <Field label={t('a.spec')} name="especialidade" />
          <div className="pair">
            <Choice label={t('a.exp')} name="experiencia" empty={t('a.sel')} options={[['<1', t('a.exp.1')], ['1-3', t('a.exp.2')], ['3-5', t('a.exp.3')], ['5-10', t('a.exp.4')], ['10+', t('a.exp.5')]]} />
            <Choice label={t('a.av')} name="disponibilidade" empty={t('a.sel')} options={[['Imediata', t('a.av.1')], ['Até 1 mês', t('a.av.2')], ['Mais de 1 mês', t('a.av.3')]]} />
          </div>
          <div className="pair">
            <Choice label={t('a.mk')} name="mercado" empty={t('a.sel')} options={[['Portugal', t('a.mk.1')], ['Alemanha', t('a.mk.2')], ['Indiferente', t('a.mk.3')]]} />
            <Choice label={t('a.deexp')} name="experiencia_alemanha" empty={t('a.sel')} required={false} options={[['Sim', t('a.yes')], ['Não', t('a.no')]]} />
          </div>
          <label className="fld"><span>{t('a.notes')}</span><textarea name="notas" rows={3} /></label>
          <PrivacyNote lang={lang} />
        </Form>
      </section>
    </main>
  );
}
