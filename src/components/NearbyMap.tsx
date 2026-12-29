'use client';

import { useMemo, useState } from 'react';
import type { FacilityHit } from '@/data';

type Group = 'hospital' | 'clinic' | 'diagnostic' | 'blood';

const label: Record<string, string> = {
  TEACHING_HOSPITAL: 'Teaching hospital',
  FEDERAL_MEDICAL_CENTRE: 'Federal medical centre',
  GENERAL_HOSPITAL: 'General hospital',
  SPECIALIST_HOSPITAL: 'Specialist hospital',
  HOSPITAL: 'Hospital',
  CLINIC: 'Clinic',
  DIAGNOSTIC: 'Diagnostic centre',
  BLOOD_BANK: 'Blood bank',
};

const groupOf = (c: string): Group =>
  c === 'CLINIC'
    ? 'clinic'
    : c === 'DIAGNOSTIC'
      ? 'diagnostic'
      : c === 'BLOOD_BANK'
        ? 'blood'
        : 'hospital';

const groupMeta: Record<Group, { name: string; color: string }> = {
  hospital: { name: 'Hospitals', color: 'var(--brand)' },
  clinic: { name: 'Clinics', color: 'var(--accent)' },
  diagnostic: { name: 'Diagnostics', color: 'var(--warn)' },
  blood: { name: 'Blood banks', color: 'var(--danger)' },
};

/** Radial position uses a square-root scale so nearby facilities spread out instead of piling up. */
const radial = (d: number, R: number) => 140 * Math.sqrt(Math.min(d, R) / R);

const niceMax = (d: number) =>
  [0.5, 1, 2, 5, 10, 15, 20, 25, 30].find((n) => n >= d) ?? Math.ceil(d);

/** Radar-style plot of facilities around a scenario centre, with a synced list. */
export function NearbyMap({
  place,
  items,
  total,
}: {
  place: string;
  items: FacilityHit[];
  total: number;
}) {
  const [active, setActive] = useState<number | null>(null);
  const [filter, setFilter] = useState<Group | 'all'>('all');
  const sorted = items.map((i) => i.dKm).sort((a, b) => a - b);
  // Scale to the 80th percentile so one distant outlier does not squash everything else. Outliers sit on the rim.
  const R = niceMax(sorted[Math.floor(sorted.length * 0.8)] ?? 1);
  const shown = useMemo(
    () =>
      items
        .map((it, idx) => ({ it, idx }))
        .filter(({ it }) => filter === 'all' || groupOf(it.category) === filter),
    [items, filter],
  );
  const groups = useMemo(() => [...new Set(items.map((i) => groupOf(i.category)))], [items]);

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
      <div className="card !p-3">
        <svg
          viewBox="0 0 320 320"
          role="img"
          aria-label={`Radar plot of ${items.length} medical facilities around ${place}, up to ${R} kilometres away`}
          className="mx-auto w-full max-w-md"
        >
          <defs>
            <radialGradient id="nm-bg" cx="50%" cy="50%" r="50%">
              <stop offset="0" stopColor="var(--brand)" stopOpacity="0.14" />
              <stop offset="1" stopColor="var(--brand)" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="nm-sweep" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0" stopColor="var(--brand)" stopOpacity="0" />
              <stop offset="1" stopColor="var(--brand)" stopOpacity="0.4" />
            </linearGradient>
          </defs>
          <circle cx="160" cy="160" r="150" fill="url(#nm-bg)" />
          {[0.25, 0.5, 1].map((f) => (
            <g key={f}>
              <circle
                cx="160"
                cy="160"
                r={140 * f}
                fill="none"
                stroke="var(--border)"
                strokeWidth="1.2"
                strokeDasharray={f < 1 ? '3 4' : undefined}
              />
              <text
                x={160 + 140 * f * Math.SQRT1_2 + 2}
                y={160 - 140 * f * Math.SQRT1_2 - 2}
                fontSize="9"
                fill="var(--muted)"
              >
                {Math.round(R * f * f * 10) / 10} km
              </text>
            </g>
          ))}
          <path d="M160 14v292M14 160h292" stroke="var(--border)" strokeWidth="0.8" />
          <text x="160" y="10" textAnchor="middle" fontSize="9" fill="var(--muted)">
            N
          </text>
          <g className="radar-sweep">
            <path d="M160 160L160 20A140 140 0 0 1 259 61Z" fill="url(#nm-sweep)" />
          </g>
          {shown.map(({ it, idx }) => {
            const ang = Math.atan2(it.dy, it.dx);
            const rr = radial(it.dKm, R);
            const x = 160 + rr * Math.cos(ang);
            const y = 160 - rr * Math.sin(ang);
            const on = active === idx;
            return (
              <g key={`${it.name}-${idx}`}>
                {on && (
                  <circle
                    cx={x}
                    cy={y}
                    r="11"
                    fill="none"
                    stroke={groupMeta[groupOf(it.category)].color}
                    strokeWidth="2"
                  />
                )}
                <circle
                  cx={x}
                  cy={y}
                  r={on ? 6 : 4.5}
                  fill={groupMeta[groupOf(it.category)].color}
                  stroke="var(--bg)"
                  strokeWidth="1.5"
                />
              </g>
            );
          })}
          <circle
            cx="160"
            cy="160"
            r="22"
            fill="none"
            stroke="var(--brand)"
            strokeWidth="2"
            className="radar-ring"
          />
          <circle
            cx="160"
            cy="160"
            r="22"
            fill="none"
            stroke="var(--brand)"
            strokeWidth="2"
            className="radar-ring d2"
          />
          <circle cx="160" cy="160" r="6" fill="var(--fg)" />
          <text
            x="160"
            y="182"
            textAnchor="middle"
            fontSize="9.5"
            fontWeight="700"
            fill="var(--fg)"
          >
            Incident
          </text>
        </svg>
        <p className="px-2 pb-1 text-center text-xs text-muted">
          Showing the {items.length} nearest of {total} medical facilities mapped within the radius.
          Position is approximate.
        </p>
      </div>

      <div>
        <fieldset className="flex flex-wrap gap-2">
          <legend className="sr-only-x">Filter facilities</legend>
          <button
            type="button"
            onClick={() => setFilter('all')}
            aria-pressed={filter === 'all'}
            className={`badge !py-1.5 ${filter === 'all' ? '!border-brand !bg-brand !text-brand-fg' : ''}`}
          >
            All
          </button>
          {groups.map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => setFilter(g)}
              aria-pressed={filter === g}
              className={`badge !py-1.5 ${filter === g ? '!border-brand !bg-brand !text-brand-fg' : ''}`}
            >
              <span
                className="inline-block size-2 rounded-full"
                style={{ background: groupMeta[g].color }}
                aria-hidden="true"
              />
              {groupMeta[g].name}
            </button>
          ))}
        </fieldset>
        <ol
          className="mt-3 max-h-[26rem] space-y-1.5 overflow-y-auto pr-1"
          aria-label="Nearest facilities by distance"
        >
          {shown.map(({ it, idx }) => (
            <li key={`${it.name}-${idx}`}>
              <button
                type="button"
                onMouseEnter={() => setActive(idx)}
                onMouseLeave={() => setActive(null)}
                onFocus={() => setActive(idx)}
                onBlur={() => setActive(null)}
                className={`flex w-full items-center justify-between gap-3 rounded-xl border p-3 text-left text-sm transition-colors ${active === idx ? 'border-brand bg-brand/10' : 'border-line bg-surface'}`}
              >
                <span className="min-w-0">
                  <span className="block truncate font-semibold">{it.name}</span>
                  <span className="block text-xs text-muted">
                    {label[it.category] ?? it.category}
                    {it.ownership ? ` · ${it.ownership}` : ''}
                    {it.lga ? ` · ${it.lga}` : ''}
                  </span>
                </span>
                <span className="shrink-0 font-mono text-sm font-bold tabular-nums text-brand">
                  {it.dKm.toFixed(1)} km
                </span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
