'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { NigeriaStripe } from '@/components/Flag';
import { nav, site } from '@/content/site';
import { ThemeToggle } from './ThemeToggle';

export function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 bg-bg/80 backdrop-blur-xl">
      <NigeriaStripe />
      <div className="border-b border-line">
        <div className="container-x flex h-16 items-center justify-between gap-4">
          <Link
            href="/"
            className="flex items-center gap-2.5 font-extrabold tracking-tight"
            onClick={() => setOpen(false)}
          >
            <svg width="30" height="30" viewBox="0 0 32 32" aria-hidden="true">
              <rect width="32" height="32" rx="9" fill="#008751" />
              <path
                d="M10 9.5h7a4.2 4.2 0 0 1 0 5.5H10m0 0h8a4.2 4.2 0 0 1 0 5.5H10z"
                fill="none"
                stroke="#fff"
                strokeWidth="2.3"
                strokeLinejoin="round"
              />
            </svg>
            <span>
              CodeBravo<span className="text-brand">.ng</span>
            </span>
          </Link>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-1 text-sm font-medium lg:flex"
          >
            {nav.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className="rounded-full px-3.5 py-2 text-muted transition-colors hover:bg-surface-2 hover:text-fg"
              >
                {n.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <a
              href={site.appUrl}
              rel="noopener noreferrer"
              className="btn btn-ghost hidden md:inline-flex"
            >
              Sign in
            </a>
            <Link href="/signup" className="btn btn-primary hidden sm:inline-flex">
              Sign up
            </Link>
            <button
              type="button"
              className="btn btn-ghost !px-3 lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-nav"
              onClick={() => setOpen((v) => !v)}
            >
              <span className="sr-only-x">{open ? 'Close menu' : 'Open menu'}</span>
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
              </svg>
            </button>
          </div>
        </div>

        {open && (
          <nav id="mobile-nav" aria-label="Mobile" className="border-t border-line bg-bg lg:hidden">
            <ul className="container-x flex flex-col py-2">
              {nav.map((n) => (
                <li key={n.href} className="border-b border-line/60">
                  <Link
                    href={n.href}
                    className="block py-3.5 text-base font-medium"
                    onClick={() => setOpen(false)}
                  >
                    {n.label}
                  </Link>
                </li>
              ))}
              <li className="grid grid-cols-2 gap-2 py-4">
                <Link href="/signup" className="btn btn-primary" onClick={() => setOpen(false)}>
                  Sign up
                </Link>
                <a href={site.appUrl} rel="noopener noreferrer" className="btn btn-ghost">
                  Sign in
                </a>
              </li>
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
}
