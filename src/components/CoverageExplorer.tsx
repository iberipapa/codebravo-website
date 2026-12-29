'use client';

import { useMemo, useState } from 'react';

export type CoverageRow = {
  name: string;
  capital: string;
  zone: string | null;
  lgaCount: number;
  topLgas: { name: string; n: number }[];
  inst: {
    total: number;
    university: number;
    polytechnic: number;
    college_of_education: number;
    college_of_health: number;
  };
  fac: {
    total: number;
    hospitals: number;
    clinics: number;
    primary: number;
    other: number;
    mapped: number;
  };
};

const nf = new Intl.NumberFormat('en-NG');

function Bar({
  label,
  value,
  max,
  tone = 'brand',
}: {
  label: string;
  value: number;
  max: number;
  tone?: string;
}) {
  return (
    <div>
      <div className="flex justify-between text-sm">
        <span>{label}</span>
        <span className="font-semibold tabular-nums">{nf.format(value)}</span>
      </div>
      <div className="mt-1 h-2 overflow-hidden rounded-full bg-surface-2" aria-hidden="true">
        <div
          className="h-2 rounded-full transition-[width] duration-700"
          style={{ width: `${max ? (value / max) * 100 : 0}%`, background: `var(--${tone})` }}
        />
      </div>
    </div>
  );
}

/** Pick a state to see its administrative and facility coverage. */
export function CoverageExplorer({ rows, lgaSource }: { rows: CoverageRow[]; lgaSource: string }) {
  const [name, setName] = useState('Lagos');
  const row = rows.find((r) => r.name === name) ?? (rows[0] as CoverageRow);
  const ranked = useMemo(
    () => [...rows].sort((a, b) => b.fac.total - a.fac.total).slice(0, 12),
    [rows],
  );
  const top = ranked[0]?.fac.total ?? 1;

  return (
    <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
      <div className="card">
        <h3 className="font-bold">States by listed health facilities</h3>
        <p className="mt-1 text-xs text-muted">Select a state to explore it.</p>
        <ul className="mt-4 space-y-2">
          {ranked.map((r) => (
            <li key={r.name}>
              <button
                type="button"
                onClick={() => setName(r.name)}
                aria-pressed={r.name === name}
                className={`w-full rounded-xl border p-2.5 text-left ${r.name === name ? 'border-brand bg-brand/10' : 'border-transparent hover:bg-surface-2'}`}
              >
                <Bar
                  label={r.name === 'FCT' ? 'FCT (Abuja)' : r.name}
                  value={r.fac.total}
                  max={top}
                />
              </button>
            </li>
          ))}
        </ul>
        <label htmlFor="state-pick" className="mt-5 block text-sm font-medium">
          Or choose any state
        </label>
        <select
          id="state-pick"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="mt-1 w-full rounded-xl border border-line bg-bg px-3 py-3"
        >
          {rows.map((r) => (
            <option key={r.name} value={r.name}>
              {r.name === 'FCT' ? 'FCT (Abuja)' : r.name}
            </option>
          ))}
        </select>
      </div>

      <div className="card" aria-live="polite">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="text-2xl font-extrabold">
            {row.name === 'FCT' ? 'FCT (Abuja)' : `${row.name} State`}
          </h3>
          <span className="badge">{row.zone ?? 'Zone n/a'}</span>
        </div>
        <p className="mt-1 text-sm text-muted">
          Capital: {row.capital} · {row.lgaCount} local government areas
          {lgaSource === 'derived' ? ' (from facility records)' : ''}
        </p>

        <div className="mt-5 grid gap-6 md:grid-cols-2">
          <div className="space-y-3">
            <p className="eyebrow">Health facilities</p>
            <Bar label="Hospitals" value={row.fac.hospitals} max={row.fac.total} />
            <Bar
              label="Clinics and maternity"
              value={row.fac.clinics}
              max={row.fac.total}
              tone="accent"
            />
            <Bar
              label="Primary health centres"
              value={row.fac.primary}
              max={row.fac.total}
              tone="ok"
            />
            <Bar label="Other" value={row.fac.other} max={row.fac.total} tone="muted" />
            <p className="text-xs text-muted">
              {nf.format(row.fac.total)} listed, {nf.format(row.fac.mapped)} with a map position.
            </p>
          </div>
          <div className="space-y-3">
            <p className="eyebrow">Tertiary institutions</p>
            <Bar
              label="Universities"
              value={row.inst.university}
              max={Math.max(1, row.inst.total)}
            />
            <Bar
              label="Polytechnics"
              value={row.inst.polytechnic}
              max={Math.max(1, row.inst.total)}
              tone="accent"
            />
            <Bar
              label="Colleges of education"
              value={row.inst.college_of_education}
              max={Math.max(1, row.inst.total)}
              tone="ok"
            />
            <p className="text-xs text-muted">{row.inst.total} institutions in the register.</p>
          </div>
        </div>

        {row.topLgas.length > 0 && (
          <div className="mt-6">
            <p className="eyebrow">Most facilities by local government area</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {row.topLgas.map((l) => (
                <li key={l.name} className="badge !py-1.5 !text-fg">
                  {l.name} <span className="text-brand">{nf.format(l.n)}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
