import Link from 'next/link';
import { formatLimit, formatNgn, plans, priceLine } from '@/content/plans';

export function PlanCards() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {plans.map((p) => {
        const featured = p.code === 'PREMIUM';
        return (
          <article
            key={p.code}
            className={`card flex flex-col ${featured ? '!border-brand shadow-[0_20px_60px_-30px_var(--brand)]' : ''}`}
          >
            {featured && (
              <span className="badge absolute -top-3 left-5 !border-brand !bg-brand !text-brand-fg">
                Most popular
              </span>
            )}
            <h3 className="text-lg font-bold">{p.name}</h3>
            {p.priceNgn === null ? (
              <p className="mt-2 text-3xl font-extrabold">Custom</p>
            ) : (
              <p className="mt-2 text-3xl font-extrabold tabular-nums">{formatNgn(p.priceNgn)}</p>
            )}
            <p className="text-sm text-muted">
              {p.priceNgn === null
                ? 'Quoted for your organisation'
                : p.priceNgn === 0
                  ? 'Free for small units'
                  : 'per month'}
            </p>
            <p className="mt-3 text-sm">{p.summary}</p>
            <ul className="mt-4 flex-1 space-y-2 text-sm">
              {p.highlights.map((h) => (
                <li key={h} className="flex gap-2">
                  <span className="text-brand" aria-hidden="true">
                    ✓
                  </span>
                  {h}
                </li>
              ))}
            </ul>
            <p className="mt-4 rounded-xl bg-surface-2 p-3 text-xs text-muted">{p.access}</p>
            <Link
              href={p.cta.href}
              className={`btn mt-4 ${featured ? 'btn-primary' : 'btn-ghost'}`}
            >
              {p.cta.label}
            </Link>
          </article>
        );
      })}
    </div>
  );
}

export function PricingTable() {
  const rows: [string, (p: (typeof plans)[number]) => string][] = [
    ['Price', (p) => priceLine(p)],
    ['Members', (p) => formatLimit(p.limits.members)],
    ['Teams', (p) => formatLimit(p.limits.teams)],
    ['Sites', (p) => formatLimit(p.limits.sites)],
    ['Activities, members, equipment', () => 'Included'],
    ['Specialist modules', (p) => (p.specialists ? 'Included' : 'Not included')],
    ['Analytics and reports', (p) => (p.code === 'FREE' ? 'Not included' : 'Included')],
    [
      'How access is granted',
      (p) =>
        p.code === 'FREE'
          ? 'Sign-up, then person review'
          : p.code === 'PREMIUM'
            ? 'Demo, then onboarding invitation'
            : 'Sales scoping, then onboarding',
    ],
  ];
  return (
    <section
      className="overflow-x-auto rounded-2xl border border-line bg-surface"
      // biome-ignore lint/a11y/noNoninteractiveTabindex: keyboard users must be able to scroll the table
      tabIndex={0}
      aria-label="Plan comparison table"
    >
      <table className="w-full min-w-[40rem] border-collapse text-left text-sm">
        <caption className="sr-only-x">Comparison of Free, Premium and Custom plans</caption>
        <thead className="bg-surface-2">
          <tr>
            <th scope="col" className="p-4">
              Feature
            </th>
            {plans.map((p) => (
              <th key={p.code} scope="col" className="p-4">
                {p.name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([label, fn]) => (
            <tr key={label} className="border-t border-line">
              <th scope="row" className="p-4 font-medium">
                {label}
              </th>
              {plans.map((p) => (
                <td key={p.code} className="p-4 text-muted">
                  {fn(p)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
