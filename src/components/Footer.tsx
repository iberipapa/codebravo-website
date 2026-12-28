import Link from 'next/link';
import { nav, site } from '@/content/site';
import { sectors } from '@/content/sectors';

export function Footer() {
  return (
    <footer className="mt-24 border-t border-line bg-surface">
      <div className="container-x grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-extrabold">
            CodeBravo<span className="text-brand">.ng</span>
          </p>
          <p className="mt-2 text-sm text-muted">{site.tagline}</p>
          <p className="mt-2 text-sm text-muted">
            <a href={`mailto:${site.email}`} className="underline">
              {site.email}
            </a>
          </p>
        </div>
        <nav aria-label="Product">
          <h2 className="text-sm font-semibold">Product</h2>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="hover:text-fg">
                  {n.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/security" className="hover:text-fg">
                Security
              </Link>
            </li>
            <li>
              <Link href="/faq" className="hover:text-fg">
                FAQ
              </Link>
            </li>
          </ul>
        </nav>
        <nav aria-label="Solutions">
          <h2 className="text-sm font-semibold">Solutions</h2>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            {sectors.map((s) => (
              <li key={s.slug}>
                <Link href={`/solutions/${s.slug}`} className="hover:text-fg">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="For machines and legal">
          <h2 className="text-sm font-semibold">Resources</h2>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            <li>
              <Link href="/privacy" className="hover:text-fg">
                Privacy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="hover:text-fg">
                Terms
              </Link>
            </li>
            <li>
              <a href="/llms.txt" className="hover:text-fg">
                llms.txt
              </a>
            </li>
            <li>
              <a href="/sitemap.xml" className="hover:text-fg">
                Sitemap
              </a>
            </li>
            <li>
              <a href="/.well-known/security.txt" className="hover:text-fg">
                Report a vulnerability
              </a>
            </li>
          </ul>
        </nav>
      </div>
      <div className="border-t border-line py-4 text-center text-xs text-muted">
        © {new Date().getFullYear()} CodeBravo.ng. Made in Nigeria.
      </div>
    </footer>
  );
}
