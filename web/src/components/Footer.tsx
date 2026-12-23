import Image from 'next/image';
import Link from 'next/link';
import logo from '@/img/logo-mr-completo.webp';
import { LangSwitch } from './LangSwitch';
import { Title } from './ui';
import { translate, type Lang } from '@/lib/i18n';
import { EMAIL, EMAIL_2, FACEBOOK, href, INSTAGRAM, MENU, PHONE, PHONE_LABEL, whatsapp } from '@/lib/site';

export function Footer({ lang }: { lang: Lang }) {
  const t = translate(lang);
  const out = { target: '_blank', rel: 'noopener noreferrer' };
  return (
    <footer className="foot">
      <div className="foot-top">
        <div>
          <Image src={logo} alt="MR Construções" width={220} height={55} />
          <Title as="p" className="foot-tag">{t('h.tag')}</Title>
        </div>
        <div>
          <h2>{t('f.nav')}</h2>
          <ul>{MENU.map((m) => <li key={m.page}><Link href={href(lang, m.page)}>{t(m.label)}</Link></li>)}</ul>
        </div>
        <div>
          <h2>{t('f.ct')}</h2>
          <ul>
            <li><a href={`tel:${PHONE}`}>{PHONE_LABEL}</a></li>
            <li><a href={whatsapp(t('wa.text'))} {...out}>{t('c.wa')}</a></li>
            <li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
            <li><a href={`mailto:${EMAIL_2}`}>{EMAIL_2}</a></li>
            <li><a href={INSTAGRAM} {...out}>Instagram</a></li>
            <li><a href={FACEBOOK} {...out}>Facebook</a></li>
          </ul>
        </div>
        <div>
          <h2>{t('f.legal')}</h2>
          <ul>
            <li>Marco Paulo Ribeiro Unipessoal, Lda.</li>
            <li>NIF / NIPC 516590022</li>
            <li>{t('e.id3')} 113987</li>
            <li>{t('f.seat')}</li>
            <li><Link href={href(lang, 'privacidade')}>{t('f.priv')}</Link></li>
            <li><Link href={href(lang, 'termos')}>{t('f.terms')}</Link></li>
            <li><a href="https://www.livroreclamacoes.pt" {...out}>{t('f.compl')}</a></li>
          </ul>
        </div>
      </div>
      <div className="foot-bot">
        <LangSwitch lang={lang} foot />
        <span>© {new Date().getFullYear()} MR Construções. {t('f.rights')}</span>
        <span>{t('f.credit')} <a href="https://midi8.pt" {...out}>midi8</a></span>
      </div>
    </footer>
  );
}
