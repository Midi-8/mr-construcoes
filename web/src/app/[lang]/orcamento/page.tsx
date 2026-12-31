import type { Metadata } from 'next';
import {
  AttachmentField,
  CheckboxGroup,
  Field,
  formLabels,
  PrivacyNote,
  TextArea
} from '@/components/fields';
import { Form } from '@/components/Form';
import { Opener, WhatsAppIcon } from '@/components/ui';
import { FORM_FEATURES } from '@/lib/form';
import { translate, type Lang } from '@/lib/i18n';
import { EMAIL, pageMeta, PHONE, PHONE_LABEL, whatsapp } from '@/lib/site';

type Props = { params: Promise<{ lang: Lang }> };

export const generateMetadata = async ({ params }: Props): Promise<Metadata> =>
  pageMeta((await params).lang, 'orcamento', 'c.lead');

export default async function Orcamento({ params }: Props) {
  const { lang } = await params;
  const t = translate(lang);
  const out = { target: '_blank', rel: 'noopener noreferrer' };
  const types: [string, string][] = [
    ['Construção de raiz', t('c.s1')],
    ['Reabilitação e remodelação', t('c.s2')],
    ['Estruturas e construção civil', t('s3.n')],
    ['Fachadas e isolamento térmico', t('c.s3')],
    ['Acabamentos e revestimentos', t('s5.n')],
    ['Espaços exteriores', t('s6.n')],
    ['Outro', t('c.s5')]
  ];
  const optContact = FORM_FEATURES.optionalContact;

  return (
    <main className="a-orcamento page">
      <Opener
        as="h1"
        className="opener--form"
        title={t('c.title')}
        lead={t('c.lead')}
        actions={
          <div className="orc-direct">
            <a className="btn btn--bright orc-wa" href={whatsapp(t('wa.orc.text'))} {...out}>
              <WhatsAppIcon size={20} />
              <span>{t('c.wa.cta')}</span>
            </a>
            <p className="orc-hint">{t('c.wa.hint')}</p>
            <dl className="contacts orc-alt">
              <div><dt>{t('c.mail')}</dt><dd><a href={`mailto:${EMAIL}`}>{EMAIL}</a></dd></div>
              <div><dt>{t('c.tel')}</dt><dd><a href={`tel:${PHONE}`}>{PHONE_LABEL}</a></dd></div>
            </dl>
          </div>
        }
      >
        <Form kind="orcamento" labels={formLabels(lang, 'c.send', 'c.ok', 'c.ok.title')}>
          <div className="pair">
            <Field label={t('a.name')} name="nome" autoComplete="name" />
            <Field label={t('c.place')} name="localizacao" />
          </div>
          <div className="pair">
            <Field label={t('c.mail')} name="email" type="email" autoComplete="email" required={!optContact} />
            <Field label={optContact ? `${t('c.tel')} (${t('f.opt')})` : t('c.tel')} name="telefone" type="tel" autoComplete="tel" required={!optContact} />
          </div>
          <CheckboxGroup legend={t('c.subj')} name="tipo_obra" options={types} />
          <AttachmentField kind="anexos" label={t('c.files')} />
          <TextArea label={t('c.msg')} name="mensagem" rows={4} required />
          <PrivacyNote lang={lang} />
        </Form>
      </Opener>
    </main>
  );
}
