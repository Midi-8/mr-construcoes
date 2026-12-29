import Link from 'next/link';
import type { ReactNode } from 'react';
import { Opener } from './ui';
import { translate, type Key, type Lang } from '@/lib/i18n';
import { href } from '@/lib/site';

const LINK_RE = /([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}|www\.[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}|\+351\s?915\s?680\s?947)/g;

function renderLinked(text: string): ReactNode[] {
  const parts: ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(LINK_RE)) {
    const token = match[0];
    const index = match.index ?? 0;
    if (index > last) parts.push(text.slice(last, index));
    if (token.includes('@')) {
      parts.push(<a key={index} href={`mailto:${token}`}>{token}</a>);
    } else if (token.startsWith('+')) {
      parts.push(<a key={index} href={`tel:${token.replace(/\s+/g, '')}`}>{token}</a>);
    } else {
      parts.push(<a key={index} href={`https://${token}`} target="_blank" rel="noopener noreferrer">{token}</a>);
    }
    last = index + token.length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

/** Página legal: cláusulas numeradas `<prefix>.s1`, `<prefix>.s2`… lidas dos textos. */
export function Legal({ lang, prefix, count }: { lang: Lang; prefix: 'priv' | 'terms'; count: number }) {
  const t = translate(lang);
  const otherPage = prefix === 'priv' ? 'termos' : 'privacidade';
  const otherLabel = prefix === 'priv' ? t('f.terms') : t('f.priv');
  return (
    <main className="a-empresa page">
      <Opener as="h1" className="opener--plain" title={t(`${prefix}.title`)} lead={t(`${prefix}.lead`)} />
      <ol className="legal">
        {Array.from({ length: count }, (_, i) => (
          <li key={i}>
            <h2>{t(`${prefix}.s${i + 1}.title` as Key)}</h2>
            <p>{renderLinked(t(`${prefix}.s${i + 1}.body` as Key))}</p>
          </li>
        ))}
      </ol>
      <nav className="legal-foot" aria-label={t('f.legal')}>
        <Link className="link" href={href(lang, '')}>{t('priv.back')}</Link>
        <Link className="link" href={href(lang, otherPage)}>{otherLabel}</Link>
      </nav>
    </main>
  );
}
