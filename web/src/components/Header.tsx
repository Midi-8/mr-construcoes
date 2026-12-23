'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useLayoutEffect, useState } from 'react';
import { useSelectedLayoutSegment } from 'next/navigation';
import logo from '@/img/logo-mr-completo.webp';
import type { Lang } from '@/lib/i18n';
import { areaOf, href, type Page } from '@/lib/site';
import { LangSwitch } from './LangSwitch';

type Props = { lang: Lang; menu: { page: Page; label: string }[]; open: string; close: string; nav: string };

export function Header({ lang, menu, open: openLabel, close: closeLabel, nav }: Props) {
  const page = (useSelectedLayoutSegment() ?? '') as Page;
  const [open, setOpen] = useState(false);
  const [top, setTop] = useState(true);
  const [end, setEnd] = useState(false);

  // Antes de pintar: a mudança de língua volta a montar o cabeçalho a meio da página.
  useLayoutEffect(() => {
    const footLang = document.querySelector('.foot .lang');
    const onScroll = () => {
      setTop(scrollY < 40);
      setEnd(!!footLang && footLang.getBoundingClientRect().bottom < innerHeight);
    };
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
    <header className={`nav${page === '' && top && !open ? ' nav--clear' : ''}${open ? ' nav--open' : ''}${end && !open ? ' nav--end' : ''}`}>
      <Link className="brand" href={href(lang)} aria-label="MR Construções" onClick={() => setOpen(false)}>
        <Image src={logo} alt="" width={144} height={36} loading="eager" />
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
      <LangSwitch lang={lang} />
      <button className="burger" type="button" aria-expanded={open} aria-controls="menu" aria-label={open ? closeLabel : openLabel} onClick={() => setOpen(!open)}>
        <i /><i />
      </button>
    </header>
  );
}
