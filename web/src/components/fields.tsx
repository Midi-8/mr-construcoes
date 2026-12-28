import type { InputHTMLAttributes, TextareaHTMLAttributes } from 'react';
import { ALLOWED_EXTENSIONS, FORM_FEATURES, SPECIALTY_OTHER, type ValidationMessages } from '@/lib/form';
import { translate, type Lang } from '@/lib/i18n';
import { BASE, href } from '@/lib/site';

export type FormLabels = {
  send: string;
  sending: string;
  ok: string;
  okTitle: string;
  reset: string;
  error: string;
  invalid: string;
  mail: string;
  validation: ValidationMessages;
};

export const Field = ({ label, name, required = true, ...input }: { label: string } & InputHTMLAttributes<HTMLInputElement>) => {
  const errId = name ? `err-${name}` : undefined;
  return (
    <label className="fld" data-field={name}>
      <span>{label}</span>
      <input type="text" name={name} required={required} aria-describedby={errId} {...input} />
      {name && <small id={errId} className="fld-err" data-err-for={name} />}
    </label>
  );
};

export const Choice = ({
  label,
  name,
  empty,
  options,
  required = true
}: {
  label: string;
  name: string;
  empty: string;
  options: [value: string, label: string][];
  required?: boolean;
}) => {
  const errId = `err-${name}`;
  return (
    <label className="fld" data-field={name}>
      <span>{label}</span>
      <select name={name} required={required} defaultValue="" aria-describedby={errId}>
        <option value="">{empty}</option>
        {options.map(([value, text]) => <option key={value} value={value}>{text}</option>)}
      </select>
      <small id={errId} className="fld-err" data-err-for={name} />
    </label>
  );
};

export const TextArea = ({ label, name, required = false, ...textarea }: { label: string } & TextareaHTMLAttributes<HTMLTextAreaElement>) => {
  const errId = name ? `err-${name}` : undefined;
  return (
    <label className="fld" data-field={name}>
      <span>{label}</span>
      <textarea name={name} required={required} aria-describedby={errId} {...textarea} />
      {name && <small id={errId} className="fld-err" data-err-for={name} />}
    </label>
  );
};

export const CheckboxGroup = ({ legend, name, options }: { legend: string; name: string; options: [value: string, label: string][] }) => {
  const errId = `err-${name}`;
  return (
    <fieldset className="fld" data-field={name} aria-describedby={errId}>
      <legend>{legend}</legend>
      <div className="chips">
        {options.map(([value, text]) => (
          <label key={value} className="chip">
            <input type="checkbox" name={name} value={value} />
            <span>{text}</span>
          </label>
        ))}
      </div>
      <small id={errId} className="fld-err" data-err-for={name} />
    </fieldset>
  );
};

/**
 * Campo de especialidade: texto livre por defeito, ou lista fechada com opção "Outra"
 * quando `FORM_FEATURES.specialtyListWithOther` está ativo em `src/lib/form.ts`.
 */
export function SpecialtyField({ lang }: { lang: Lang }) {
  const t = translate(lang);
  if (!FORM_FEATURES.specialtyListWithOther) {
    return <Field label={t('a.spec')} name="especialidade" />;
  }
  const options: [string, string][] = [
    ['Carpinteiro de cofragem', t('a.spec.s1')],
    ['Armador de ferro', t('a.spec.s2')],
    ['Oficial de construção civil / Pedreiro', t('a.spec.s3')],
    ['Aplicador de sistema ETICS / Acabamentos', t('a.spec.s4')],
    ['Servente / Ajudante de obra', t('a.spec.s5')],
    [SPECIALTY_OTHER, t('a.spec.other')]
  ];
  return (
    <>
      <label className="fld" data-field="especialidade">
        <span>{t('a.spec')}</span>
        <select name="especialidade" required defaultValue="" data-specialty-select aria-describedby="err-especialidade">
          <option value="">{t('a.sel')}</option>
          {options.map(([value, text]) => <option key={value} value={value}>{text}</option>)}
        </select>
        <small id="err-especialidade" className="fld-err" data-err-for="especialidade" />
      </label>
      <label className="fld" data-field="especialidade_outra" data-specialty-other hidden>
        <span>{t('a.spec.other.lbl')}</span>
        <input type="text" name="especialidade_outra" aria-describedby="err-especialidade_outra" />
        <small id="err-especialidade_outra" className="fld-err" data-err-for="especialidade_outra" />
      </label>
    </>
  );
}

/**
 * Campo preparado para anexos (CV na candidatura ou plantas/fotos no orçamento).
 * Só é renderizado quando a respetiva flag em `FORM_FEATURES` está ativa.
 */
export function AttachmentField({ kind, label }: { kind: 'cv' | 'anexos'; label: string }) {
  const enabled = kind === 'cv' ? FORM_FEATURES.cvAttachment : FORM_FEATURES.projectAttachments;
  if (!enabled) return null;
  const errId = `err-${kind}`;
  return (
    <label className="fld" data-field={kind}>
      <span>{label}</span>
      <input
        className="fld-file"
        type="file"
        name={kind}
        accept={ALLOWED_EXTENSIONS[kind].join(',')}
        multiple={kind === 'anexos' || undefined}
        aria-describedby={errId}
      />
      <small id={errId} className="fld-err" data-err-for={kind} />
    </label>
  );
}

export function PrivacyNote({ lang }: { lang: Lang }) {
  const t = translate(lang);
  return <p className="note">{t('a.c1')} <a href={BASE + href(lang, 'privacidade')} target="_blank" rel="noopener">{t('f.priv')}</a>{t('a.c2')}</p>;
}

export function formLabels(lang: Lang, send: 'a.send' | 'c.send', ok: 'a.ok' | 'c.ok', okTitle: 'a.ok.title' | 'c.ok.title'): FormLabels {
  const t = translate(lang);
  return {
    send: t(send),
    sending: t('a.sending'),
    ok: t(ok),
    okTitle: t(okTitle),
    reset: t('f.reset'),
    error: t('a.err'),
    invalid: t('a.val'),
    mail: t('a.mail'),
    validation: {
      required: t('v.req'),
      email: t('v.email'),
      phone: t('v.phone'),
      types: t('v.types'),
      contact: t('v.contact'),
      fileType: t('v.filetype'),
      fileSize: t('v.filesize')
    }
  };
}
