import Link from 'next/link';
import { Flag, NigeriaStripe } from '@/components/Flag';
import { sectors } from '@/content/sectors';
import { modules } from '@/content/modules';
import { nav, site } from '@/content/site';

const col = 'mt-3 space-y-2 text-sm text-muted';

export function Footer() {
  return (
    <footer className="mt-28 border-t border-line bg-surface">
      <NigeriaStripe />
      <div className="container-x grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-1">
          <p className="font-extrabold">
            CodeBravo<span className="text-brand">.ng</span>
          </p>
          <p className="mt-2 text-sm text-muted">{site.tagline}</p>
          <p className="mt-3 text-sm">
            <a href={`mailto:${site.email}`} className="text-brand underline">
              {site.email}
            </a>
          </p>
        </div>
        <nav aria-label="Product">
          <h2 className="text-sm font-semibold">Product</h2>
          <ul className={col}>
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="hover:text-fg">
                  {n.label}
                </Link>
              </li>
            ))}
            {[
              ['/use-cases', 'Use cases'],
              ['/coverage', 'Nigeria coverage'],
              ['/integrations', 'Integrations'],
              ['/security', 'Security'],
              ['/faq', 'FAQ'],
              ['/signup', 'Sign up'],
              ['/contact', 'Request a demo'],
            ].map(([h, l]) => (
              <li key={h}>
                <Link href={h as string} className="hover:text-fg">
                  {l}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Modules">
          <h2 className="text-sm font-semibold">Specialist modules</h2>
          <ul className={col}>
            {modules.map((m) => (
              <li key={m.slug}>
                <Link href={`/modules/${m.slug}`} className="hover:text-fg">
                  {m.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Solutions">
          <h2 className="text-sm font-semibold">Solutions</h2>
          <ul className={col}>
            {sectors.map((s) => (
              <li key={s.slug}>
                <Link href={`/solutions/${s.slug}`} className="hover:text-fg">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Resources and legal">
          <h2 className="text-sm font-semibold">Resources</h2>
          <ul className={col}>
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
      <div className="border-t border-line py-4">
        <div className="container-x flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
          <span>
            © {new Date().getFullYear()} CodeBravo.ng. Facility data: GRID3 (CC BY 4.0), ©
            OpenStreetMap contributors (ODbL).
          </span>
          <span className="inline-flex items-center gap-2">
            <Flag width={18} /> Proudly made in Nigeria
          </span>
        </div>
      </div>
    </footer>
  );
}
