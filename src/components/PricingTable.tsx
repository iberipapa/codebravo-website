import Link from 'next/link';
import { formatLimit, formatNgn, plans } from '@/content/plans';

export function PlanCards() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {plans.map((p) => (
        <article
          key={p.code}
          className={`card flex flex-col ${p.code === 'PREMIUM' ? '!border-brand ring-1 ring-brand' : ''}`}
        >
          <h3 className="text-lg font-bold">{p.name}</h3>
          <p className="mt-2 text-3xl font-extrabold">
            {p.code === 'CUSTOM' && (
              <span className="mr-1 text-sm font-medium text-muted">from</span>
            )}
            {formatNgn(p.priceNgn)}
          </p>
          <p className="text-sm text-muted">
            {p.code === 'FREE' ? p.priceNote : p.period === 'MONTH' ? 'per month' : 'per year'}
          </p>
          <p className="mt-3 text-sm">{p.summary}</p>
          <ul className="mt-4 flex-1 space-y-1 text-sm">
            {p.highlights.map((h) => (
              <li key={h}>
                <span className="mr-2 text-ok" aria-hidden="true">
                  ✓
                </span>
                {h}
              </li>
            ))}
          </ul>
          <Link
            href={p.cta.href}
            className={`btn mt-6 ${p.code === 'PREMIUM' ? 'btn-primary' : 'btn-ghost'}`}
          >
            {p.cta.label}
          </Link>
        </article>
      ))}
    </div>
  );
}

export function PricingTable() {
  const rows: [string, (p: (typeof plans)[number]) => string][] = [
    [
      'Price',
      (p) =>
        `${formatNgn(p.priceNgn)} ${p.period === 'MONTH' ? 'per month' : 'per year'}${p.code === 'CUSTOM' ? ' (from)' : ''}`,
    ],
    ['Members', (p) => formatLimit(p.limits.members)],
    ['Teams', (p) => formatLimit(p.limits.teams)],
    ['Sites', (p) => formatLimit(p.limits.sites)],
    ['Specialist modules', (p) => (p.specialists ? 'Included' : 'Not included')],
  ];
  return (
    <section
      className="overflow-x-auto rounded-xl border border-line"
      // biome-ignore lint/a11y/noNoninteractiveTabindex: keyboard users must be able to scroll the table
      tabIndex={0}
      aria-label="Plan comparison table"
    >
      <table className="w-full min-w-[34rem] border-collapse text-left text-sm">
        <caption className="sr-only-x">Comparison of Free, Premium and Custom plans</caption>
        <thead className="bg-surface">
          <tr>
            <th scope="col" className="p-3">
              Feature
            </th>
            {plans.map((p) => (
              <th key={p.code} scope="col" className="p-3">
                {p.name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([label, fn]) => (
            <tr key={label} className="border-t border-line">
              <th scope="row" className="p-3 font-medium">
                {label}
              </th>
              {plans.map((p) => (
                <td key={p.code} className="p-3">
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
