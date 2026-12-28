import Link from 'next/link';
import { Flag } from '@/components/Flag';
import { Icon } from '@/components/Icon';
import { faqs } from '@/content/faq';
import { languages } from '@/content/nigeria';
import { modules } from '@/content/modules';
import { offerings } from '@/content/offerings';

export function OfferingGrid({ detailed = false }: { detailed?: boolean }) {
  return (
    <ul className={`grid gap-4 ${detailed ? 'md:grid-cols-2' : 'sm:grid-cols-2 lg:grid-cols-4'}`}>
      {offerings.map((o) => (
        <li key={o.slug} id={o.slug} className="card card-hover reveal scroll-mt-24">
          <span className="inline-flex size-11 items-center justify-center rounded-xl bg-brand-soft text-brand">
            <Icon name={o.icon} />
          </span>
          <h3 className="mt-4 text-lg font-bold">{o.title}</h3>
          <p className="mt-1 text-muted">{o.summary}</p>
          {detailed && (
            <>
              <p className="mt-3 text-sm text-muted">{o.detail}</p>
              <ul className="mt-3 space-y-1.5 text-sm">
                {o.bullets.map((b) => (
                  <li key={b} className="flex gap-2">
                    <span
                      className="mt-1.5 size-1.5 shrink-0 rounded-full bg-brand"
                      aria-hidden="true"
                    />
                    {b}
                  </li>
                ))}
              </ul>
            </>
          )}
        </li>
      ))}
    </ul>
  );
}

export function ModuleGrid() {
  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {modules.map((m) => (
        <li key={m.slug} className="card card-hover reveal">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-lg font-bold">
              <Link href={`/modules/${m.slug}`} className="after:absolute after:inset-0">
                {m.title}
              </Link>
            </h3>
            <span className="badge !border-brand/50 !text-brand">Premium and Custom</span>
          </div>
          <p className="mt-1 font-medium">{m.tagline}</p>
          <p className="mt-2 text-sm text-muted">{m.summary}</p>
          <ul className="mt-3 space-y-1 text-sm text-muted">
            {m.capabilities.slice(0, 3).map((c) => (
              <li key={c}>· {c}</li>
            ))}
          </ul>
          <p className="mt-4 text-sm font-semibold text-brand">Explore {m.title} →</p>
        </li>
      ))}
    </ul>
  );
}

export function FaqList({ limit, group }: { limit?: number; group?: string }) {
  const list = faqs.filter((f) => !group || f.group === group).slice(0, limit);
  return (
    <div className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface">
      {list.map((f) => (
        <details key={f.q} className="group p-4">
          <summary className="cursor-pointer list-none font-semibold marker:hidden">
            <span className="flex items-center justify-between gap-3">
              {f.q}
              <span
                aria-hidden="true"
                className="text-brand transition-transform group-open:rotate-45"
              >
                +
              </span>
            </span>
          </summary>
          <p className="mt-2 text-muted">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function NigeriaBand() {
  return (
    <div className="card reveal overflow-hidden !p-0">
      <div className="ng-stripe" aria-hidden="true" />
      <div className="grid gap-6 p-6 md:grid-cols-[auto_1fr] md:p-8">
        <Flag width={72} className="self-start" />
        <div>
          <h3 className="text-xl font-bold">Made for Nigeria, ready for more</h3>
          <p className="mt-2 text-muted">
            Prices in naira. Reference data for all 36 states, the FCT and their local government
            areas. Location, language and ethnicity lists reflect Nigeria, and the platform is built
            so other countries can follow.
          </p>
          <ul className="mt-4 flex flex-wrap gap-2" aria-label="Languages in the reference data">
            {languages.map((l) => (
              <li key={l} className="badge">
                {l}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export function CtaBand() {
  return (
    <section className="container-x mt-24">
      <div className="hero-dark rounded-3xl border border-line p-8 text-center md:p-14">
        <p className="eyebrow justify-center">
          <Flag width={20} /> Get started
        </p>
        <h2 className="h-section mt-3">Ready to see it with your team?</h2>
        <p className="mx-auto mt-3 max-w-xl text-muted">
          Sign up for the Free plan and a person will review and set up your access, or book a
          guided demo of Premium.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/signup" className="btn btn-primary">
            Sign up for Free
          </Link>
          <Link href="/contact" className="btn btn-ghost">
            Request a demo
          </Link>
        </div>
      </div>
    </section>
  );
}
