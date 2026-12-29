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

  // Antes de pintar: reavalia ao mudar de rota, no scroll e no redimensionamento.
  useLayoutEffect(() => {
    const onScroll = () => {
      const footLang = document.querySelector('.foot .lang');
      const cover = page === '' ? document.querySelector('.cover') : null;
      const navH = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--nav')) || 60;
      const overCover = cover ? cover.getBoundingClientRect().bottom > navH + 24 : scrollY < 40;
      setTop(page === '' && overCover);
      setEnd(!!footLang && footLang.getBoundingClientRect().bottom < innerHeight);
    };
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll, { passive: true });
    return () => {
      removeEventListener('scroll', onScroll);
      removeEventListener('resize', onScroll);
    };
  }, [page]);

  useEffect(() => {
    setOpen(false);
  }, [page]);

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
        <Link className="menu-brand" href={href(lang)} aria-label="MR Construções" onClick={() => setOpen(false)}>
          <Image src={logo} alt="" width={210} height={52} loading="eager" />
        </Link>
        <div className="menu-links">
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
        </div>
        <div className="menu-lang" onClick={() => setOpen(false)}>
          <LangSwitch lang={lang} />
        </div>
      </nav>
      <LangSwitch lang={lang} />
      <button className="burger" type="button" aria-expanded={open} aria-controls="menu" aria-label={open ? closeLabel : openLabel} onClick={() => setOpen(!open)}>
        <i /><i />
      </button>
    </header>
  );
}
