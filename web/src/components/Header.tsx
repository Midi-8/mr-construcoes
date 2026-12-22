'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useSelectedLayoutSegment } from 'next/navigation';
import logo from '@/img/logo-mr-completo.webp';
import { LANGS, type Lang } from '@/lib/i18n';
import { areaOf, href, type Page } from '@/lib/site';

type Props = { lang: Lang; menu: { page: Page; label: string }[]; open: string; close: string; nav: string };

export function Header({ lang, menu, open: openLabel, close: closeLabel, nav }: Props) {
  const page = (useSelectedLayoutSegment() ?? '') as Page;
  const [open, setOpen] = useState(false);
  const [top, setTop] = useState(true);

  useEffect(() => {
    const onScroll = () => setTop(scrollY < 40);
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
    return () => removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    const wide = matchMedia('(min-width: 901px)');
    const onWide = () => setOpen(false);
    addEventListener('keydown', onKey);
    wide.addEventListener('change', onWide);
    document.documentElement.classList.add('locked');
    return () => {
      removeEventListener('keydown', onKey);
      wide.removeEventListener('change', onWide);
      document.documentElement.classList.remove('locked');
    };
  }, [open]);

  return (
    <header className={`nav${page === '' && top && !open ? ' nav--clear' : ''}${open ? ' nav--open' : ''}`}>
      <Link className="brand" href={href(lang)} aria-label="MR Construções" onClick={() => setOpen(false)}>
        <Image src={logo} alt="" width={176} height={44} loading="eager" />
      </Link>
      <nav id="menu" className="menu" aria-label={nav}>
        {menu.map((item) => (
          <Link
            key={item.page}
            className={areaOf(item.page)}
            href={href(lang, item.page)}
            aria-current={item.page === page ? 'page' : undefined}
            onClick={() => setOpen(false)}
          >
            {item.label}
          </Link>
        ))}
      </nav>
      <div className="lang" role="group" aria-label="Idioma / Language">
        {LANGS.map((l) => (
          <Link key={l} href={href(l, page)} hrefLang={l} scroll={false} aria-current={l === lang ? 'true' : undefined}>
            {l.toUpperCase()}
          </Link>
        ))}
      </div>
      <button className="burger" type="button" aria-expanded={open} aria-controls="menu" aria-label={open ? closeLabel : openLabel} onClick={() => setOpen(!open)}>
        <i /><i />
      </button>
    </header>
  );
}
