import './globals.css';
import { LANGS, translate } from '@/lib/i18n';
import { BASE, href } from '@/lib/site';

export const metadata = { title: 'MR Construções' };

/** Endereço desconhecido: não há idioma para escolher, por isso mostra os três. */
export default function NotFound() {
  return (
    <html lang="pt-PT" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <main className="nf a-empresa">
          {LANGS.map((lang) => (
            <p key={lang} lang={lang}><b>{translate(lang)('nf.title')}</b> <a className="link" href={BASE + href(lang)}>{translate(lang)('priv.back')}</a></p>
          ))}
        </main>
      </body>
    </html>
  );
}
