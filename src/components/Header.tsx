'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { nav } from '@/lib/content';

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);
  const current = (href: string) => (path === href || path.startsWith(href + '/') ? 'page' : undefined);

  return (
    <header className="site-header">
      <div className="site-header__in">
        <Link href="/" className="brand" aria-label="The Peaceful Warriors, home">
          <img src="/svg/logo.svg" alt="" width={44} height={44} />
          <span translate="no">The Peaceful Warriors</span>
        </Link>
        <nav className="site-nav" aria-label="Main">
          {nav.map(n => (
            <Link key={n.href} href={n.href} aria-current={current(n.href)}>{n.label}</Link>
          ))}
          <Link href="/contact" className="btn btn--mint" aria-current={current('/contact')}>Get in touch</Link>
        </nav>
        <button className="menu-btn" aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(o => !o)}>
          <span className="menu-btn__bars" aria-hidden="true" />
          {open ? 'Close' : 'Menu'}
        </button>
      </div>
      <div id="mobile-nav" className="mobile-nav" data-open={open} aria-hidden={!open} inert={!open}>
        <ul>
          <li><Link href="/" aria-current={path === '/' ? 'page' : undefined} onClick={() => setOpen(false)}>Home</Link></li>
          {nav.map(n => (
            <li key={n.href}><Link href={n.href} aria-current={current(n.href)} onClick={() => setOpen(false)}>{n.label}</Link></li>
          ))}
          <li><Link href="/contact" aria-current={current('/contact')} onClick={() => setOpen(false)}>Contact</Link></li>
        </ul>
        <a className="btn btn--mint" href="https://wa.me/14805820242" target="_blank" rel="noopener noreferrer">Message us on WhatsApp</a>
      </div>
    </header>
  );
}
