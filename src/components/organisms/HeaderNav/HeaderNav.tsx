'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useId, useState } from 'react';
import { Button } from '@/components/atoms';
import { NavItem } from '@/components/molecules';
import { LogoMark } from './LogoMark';
import styles from './HeaderNav.module.css';

export type HeaderNavLink = {
  href: string;
  label: string;
  /** Other paths that belong to this section, e.g. ['/sites'] so site pages mark "Heritage sites" as current. */
  match?: string[];
};

export type HeaderNavProps = {
  siteName: string;
  links: HeaderNavLink[];
  /** Accessible name of the navigation landmark. */
  navLabel?: string;
};

const trimSlash = (path: string) => path.replace(/\/+$/, '') || '/';

/** "/" only matches the home page; other paths also match their sub-pages. */
function isCurrent(pathname: string, link: HeaderNavLink): boolean {
  const path = trimSlash(pathname);
  return [link.href, ...(link.match ?? [])].some((target) => {
    const base = trimSlash(target);
    return base === '/' ? path === '/' : path === base || path.startsWith(`${base}/`);
  });
}

/**
 * Header Navigation organism: logo + site name, Menu Button atom, Navigation Item molecules.
 *
 * - Phones (below 48em): the links fold into a menu opened by the Menu button.
 *   aria-expanded tells screen readers whether it is open; Escape closes it and
 *   returns focus to the button; choosing a link closes it.
 * - Tablets and up (48em+): the links sit in the bar and the Menu button is hidden.
 */
export function HeaderNav({ siteName, links, navLabel = 'Main' }: HeaderNavProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const toggleId = useId();

  // Close the menu whenever the page changes.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Escape closes the menu and puts focus back on the Menu button.
  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== 'Escape') return;
      setOpen(false);
      document.getElementById(toggleId)?.focus();
    }
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open, toggleId]);

  return (
    <header className={styles.header}>
      <div className={`container ${styles.bar}`}>
        <Link href="/" prefetch={false} className={styles.brand}>
          <LogoMark className={styles.mark} />
          <span>{siteName}</span>
        </Link>

        <Button
          id={toggleId}
          variant="secondary"
          iconStart={open ? 'close' : 'menu'}
          hideLabel
          className={styles.toggle}
          aria-expanded={open}
          aria-controls={menuId}
          onClick={() => setOpen((isOpen) => !isOpen)}
        >
          Menu
        </Button>

        <nav id={menuId} aria-label={navLabel} className={styles.nav} data-open={open || undefined}>
          <ul className={styles.list}>
            {links.map((link) => (
              <li key={link.href}>
                <NavItem
                  href={link.href}
                  label={link.label}
                  current={isCurrent(pathname, link)}
                  onNavigate={() => setOpen(false)}
                />
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
