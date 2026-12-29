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
import { Opener } from '@/components/ui';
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
              <svg viewBox="0 0 32 32" width="20" height="20" fill="currentColor" aria-hidden="true">
                <path d="M16 2a13.9 13.9 0 0 0-12 21L2 30l7.2-1.9A13.9 13.9 0 1 0 16 2zm0 25.4c-2.3 0-4.5-.6-6.4-1.7l-.5-.3-4.3 1.1 1.2-4.2-.3-.5A11.5 11.5 0 1 1 27.5 16 11.5 11.5 0 0 1 16 27.4zm6.3-8.6c-.3-.2-2-1-2.3-1.1-.3-.1-.6-.2-.8.2s-.9 1.1-1.1 1.3-.4.2-.7.1a9.2 9.2 0 0 1-5.4-4.7c-.2-.4 0-.6.2-.8l.5-.6c.2-.2.2-.4.3-.6.1-.2 0-.4 0-.6s-.8-2-1.1-2.7c-.3-.7-.6-.6-.8-.6h-.7c-.2 0-.7.1-1.1.5s-1.5 1.5-1.5 3.6 1.5 4.1 1.7 4.4c.2.3 3 4.6 7.4 6.4 1 .4 1.9.7 2.5.9 1.1.3 2 .3 2.8.2.8-.1 2.5-1 2.8-2 .4-.9.4-1.8.3-2 0-.2-.3-.3-.6-.5z" />
              </svg>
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
