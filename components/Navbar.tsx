'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

const links = [
  { href: '/#work', label: 'Work' },
  { href: '/about', label: 'About' },
  { href: '/writing', label: 'Writing' },
  { href: '/#contact', label: 'Contact' }
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/[0.06] bg-[#080d18]/75 text-white backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-sm font-bold tracking-[0.12em] text-white">ASEN<span className="text-blue-300">.</span></Link>
        <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className={`text-sm transition hover:text-white ${pathname === link.href || (pathname.startsWith('/writing') && link.href === '/writing') ? 'text-white' : 'text-slate-400'}`}>
              {link.label}
            </Link>
          ))}
          <Link href="/portfolio" className={`text-sm transition hover:text-white ${pathname.startsWith('/portfolio') ? 'text-white' : 'text-slate-400'}`}>Portfolio</Link>
          <Link href="/#contact" className="rounded-full border border-white/15 px-4 py-2 text-sm font-medium transition hover:border-blue-300/50 hover:bg-white/5">Let&apos;s talk</Link>
        </nav>
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-lg text-white md:hidden"
        >
          {menuOpen ? '×' : '☰'}
        </button>
      </div>
      {menuOpen && (
        <nav className="border-t border-white/[0.06] bg-[#080d18] px-6 py-4 md:hidden" aria-label="Mobile navigation">
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {[...links.slice(0, 2), { href: '/portfolio', label: 'Portfolio' }, links[2], links[3]].map((link) => (
              <Link key={link.href} href={link.href} onClick={() => setMenuOpen(false)} className="rounded-xl px-3 py-3 text-sm text-slate-300 transition hover:bg-white/5 hover:text-white">
                {link.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
