'use client';

import Link from 'next/link';
import { useLayoutEffect } from 'react';
import { useSelectedLayoutSegment } from 'next/navigation';
import { LANGS, type Lang } from '@/lib/i18n';
import { href, type Page } from '@/lib/site';

/** Fora do componente: a mudança de língua volta a montar a página toda. */
let fromEnd: number | undefined;

/** `foot`: a altura da página muda com a língua, por isso guarda a distância ao fim e os botões ficam no mesmo sítio. */
export function LangSwitch({ lang, foot }: { lang: Lang; foot?: boolean }) {
  const page = (useSelectedLayoutSegment() ?? '') as Page;

  useLayoutEffect(() => {
    if (!foot || fromEnd === undefined) return;
    scrollTo({ top: document.documentElement.scrollHeight - fromEnd, behavior: 'instant' });
    fromEnd = undefined;
  }, [foot, lang]);

  return (
    <div className="lang" role="group" aria-label="Idioma / Language">
      {LANGS.map((l) => (
        <Link
          key={l}
          href={href(l, page)}
          hrefLang={l}
          scroll={false}
          aria-current={l === lang ? 'true' : undefined}
          onClick={(e) => { if (foot && l !== lang && !e.metaKey && !e.ctrlKey && !e.shiftKey) fromEnd = document.documentElement.scrollHeight - scrollY; }}
        >
          {l.toUpperCase()}
        </Link>
      ))}
    </div>
  );
}
