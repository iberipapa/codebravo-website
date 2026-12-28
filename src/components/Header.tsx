'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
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
    <header className="sticky top-0 z-40 border-b border-line bg-bg/90 backdrop-blur">
      <div className="container-x flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          className="flex items-center gap-2 font-extrabold tracking-tight"
          onClick={() => setOpen(false)}
        >
          <svg width="28" height="28" viewBox="0 0 32 32" aria-hidden="true">
            <rect width="32" height="32" rx="8" fill="var(--fg)" />
            <path
              d="M9 10h8a5 5 0 0 1 0 6H9m0 0h9a5 5 0 0 1 0 6H9z"
              fill="none"
              stroke="var(--brand)"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
          </svg>
          <span>
            CodeBravo<span className="text-brand">.ng</span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-6 text-sm font-medium lg:flex">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="text-muted hover:text-fg">
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a
            href={site.appUrl}
            rel="noopener noreferrer"
            className="btn btn-ghost hidden sm:inline-flex"
          >
            Sign in
          </a>
          <Link href="/contact" className="btn btn-primary hidden sm:inline-flex">
            Request a demo
          </Link>
          <button
            type="button"
            className="btn btn-ghost lg:hidden"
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
              <li key={n.href}>
                <Link
                  href={n.href}
                  className="block py-3 text-base font-medium"
                  onClick={() => setOpen(false)}
                >
                  {n.label}
                </Link>
              </li>
            ))}
            <li className="flex gap-2 py-3">
              <Link
                href="/contact"
                className="btn btn-primary flex-1"
                onClick={() => setOpen(false)}
              >
                Request a demo
              </Link>
              <a href={site.appUrl} rel="noopener noreferrer" className="btn btn-ghost flex-1">
                Sign in
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
