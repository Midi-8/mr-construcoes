import type { Metadata } from 'next';
import { Field, formLabels, PrivacyNote } from '@/components/fields';
import { Form } from '@/components/Form';
import { Opener } from '@/components/ui';
import { translate, type Lang } from '@/lib/i18n';
import { EMAIL, EMAIL_2, FACEBOOK, INSTAGRAM, MAPS, pageMeta, PHONE, PHONE_LABEL, whatsapp } from '@/lib/site';

type Props = { params: Promise<{ lang: Lang }> };

export const generateMetadata = async ({ params }: Props): Promise<Metadata> =>
  pageMeta((await params).lang, 'orcamento', 'n.orcamento', 'c.lead');

export default async function Orcamento({ params }: Props) {
  const { lang } = await params;
  const t = translate(lang);
  const out = { target: '_blank', rel: 'noopener noreferrer' };
  const types: [string, string][] = [
    ['Construção de raiz', t('c.s1')],
    ['Reabilitação e remodelação', t('c.s2')],
    ['Fachadas e isolamento térmico', t('c.s3')],
    ['Acabamentos e revestimentos', t('s5.n')],
    ['Espaços exteriores', t('s6.n')],
    ['Outro', t('c.s5')]
  ];

  return (
    <main className="a-orcamento page">
      <Opener
        as="h1"
        className="opener--form"
        title={t('c.title')}
        lead={t('c.lead')}
        actions={
          <dl className="contacts">
            <div><dt>{t('c.tel')}</dt><dd><a href={`tel:${PHONE}`}>{PHONE_LABEL}</a><a href={whatsapp(t('wa.orc.text'))} {...out}>{t('c.wa')}</a></dd></div>
            <div><dt>{t('c.mail')}</dt><dd><a href={`mailto:${EMAIL}`}>{EMAIL}</a><a href={`mailto:${EMAIL_2}`}>{EMAIL_2}</a></dd></div>
            <div><dt>{t('c.soc')}</dt><dd><a href={INSTAGRAM} {...out}>Instagram</a><a href={FACEBOOK} {...out}>Facebook</a></dd></div>
            <div><dt>{t('c.loc')}</dt><dd><address><a href={MAPS} {...out}>{t('c.addr')}</a></address></dd></div>
          </dl>
        }
      >
        <Form kind="orcamento" labels={formLabels(lang, 'c.send', 'c.ok')}>
          <div className="pair">
            <Field label={t('a.name')} name="nome" autoComplete="name" />
            <Field label={t('c.place')} name="localizacao" />
          </div>
          <div className="pair">
            <Field label={t('c.mail')} name="email" type="email" autoComplete="email" />
            <Field label={t('c.tel')} name="telefone" type="tel" autoComplete="tel" />
          </div>
          <fieldset className="fld">
            <legend>{t('c.subj')}</legend>
            <div className="chips">
              {types.map(([value, text]) => (
                <label key={value} className="chip"><input type="checkbox" name="tipo_obra" value={value} /><span>{text}</span></label>
              ))}
            </div>
          </fieldset>
          <label className="fld"><span>{t('c.msg')}</span><textarea name="mensagem" rows={4} required /></label>
          <PrivacyNote lang={lang} />
        </Form>
      </Opener>
    </main>
  );
}
