import Link from 'next/link';
import { Icon } from '@/components/Icon';
import { offerings } from '@/content/offerings';
import { modules } from '@/content/modules';
import { faqs } from '@/content/faq';

export function OfferingGrid({ detailed = false }: { detailed?: boolean }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {offerings.map((o) => (
        <li key={o.slug} className="card reveal">
          <span className="inline-flex size-11 items-center justify-center rounded-xl bg-bg text-brand">
            <Icon name={o.icon} />
          </span>
          <h3 className="mt-3 text-lg font-bold">{o.title}</h3>
          <p className="mt-1 text-muted">{o.summary}</p>
          {detailed && (
            <ul className="mt-3 list-inside list-disc text-sm text-muted">
              {o.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ul>
  );
}

export function ModuleGrid({ detailed = false }: { detailed?: boolean }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {modules.map((m) => (
        <li key={m.slug} className="card reveal">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-lg font-bold">{m.title}</h3>
            <span className="rounded-full border border-brand px-2 py-0.5 text-xs font-semibold text-brand">
              Paid add-on
            </span>
          </div>
          <p className="mt-2 text-muted">{m.summary}</p>
          {detailed && (
            <ul className="mt-3 list-inside list-disc text-sm text-muted">
              {m.capabilities.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ul>
  );
}

export function FaqList({ limit }: { limit?: number }) {
  return (
    <div className="divide-y divide-line rounded-xl border border-line">
      {faqs.slice(0, limit).map((f) => (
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

export function CtaBand() {
  return (
    <section className="container-x mt-20">
      <div className="rounded-3xl bg-[var(--fg)] p-8 text-center text-[var(--bg)] md:p-14">
        <h2 className="h-section">Ready to see it with your team?</h2>
        <p className="mx-auto mt-3 max-w-xl opacity-80">
          Start on the Free plan or book a guided demo of Premium.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/contact" className="btn bg-[var(--brand)] text-[var(--brand-fg)]">
            Request a demo
          </Link>
          <Link href="/pricing" className="btn border-[var(--bg)]/40 text-[var(--bg)]">
            See pricing
          </Link>
        </div>
      </div>
    </section>
  );
}
