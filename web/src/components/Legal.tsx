import { Opener } from './ui';
import { translate, type Key, type Lang } from '@/lib/i18n';

/** Página legal: cláusulas numeradas `<prefix>.s1`, `<prefix>.s2`… lidas dos textos. */
export function Legal({ lang, prefix, count }: { lang: Lang; prefix: 'priv' | 'terms'; count: number }) {
  const t = translate(lang);
  return (
    <main className="a-empresa page">
      <Opener as="h1" className="opener--plain" title={t(`${prefix}.title`)} lead={t(`${prefix}.lead`)} />
      <ol className="legal">
        {Array.from({ length: count }, (_, i) => (
          <li key={i}>
            <h2>{t(`${prefix}.s${i + 1}.title` as Key)}</h2>
            <p>{t(`${prefix}.s${i + 1}.body` as Key)}</p>
          </li>
        ))}
      </ol>
    </main>
  );
}
