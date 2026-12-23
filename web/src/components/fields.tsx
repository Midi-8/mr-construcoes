import type { InputHTMLAttributes } from 'react';
import { translate, type Lang } from '@/lib/i18n';
import { BASE, href } from '@/lib/site';

export const Field = ({ label, ...input }: { label: string } & InputHTMLAttributes<HTMLInputElement>) => (
  <label className="fld"><span>{label}</span><input type="text" required {...input} /></label>
);

export const Choice = ({ label, name, empty, options, required = true }: { label: string; name: string; empty: string; options: [value: string, label: string][]; required?: boolean }) => (
  <label className="fld">
    <span>{label}</span>
    <select name={name} required={required} defaultValue="">
      <option value="">{empty}</option>
      {options.map(([value, text]) => <option key={value} value={value}>{text}</option>)}
    </select>
  </label>
);

export function PrivacyNote({ lang }: { lang: Lang }) {
  const t = translate(lang);
  return <p className="note">{t('a.c1')} <a href={BASE + href(lang, 'privacidade')} target="_blank" rel="noopener">{t('f.priv')}</a>{t('a.c2')}</p>;
}

export function formLabels(lang: Lang, send: 'a.send' | 'c.send', ok: 'a.ok' | 'c.ok') {
  const t = translate(lang);
  return { send: t(send), sending: t('a.sending'), ok: t(ok), error: t('a.err'), invalid: t('a.val'), mail: t('a.mail') };
}
