import Link from 'next/link';
import { site } from '@/content/site';

const pings = [
  { cx: 214, cy: 112, label: 'Incident' },
  { cx: 108, cy: 204, label: 'Team' },
  { cx: 236, cy: 224, label: 'Site' },
];

export function Radar() {
  return (
    <svg
      viewBox="0 0 320 320"
      role="img"
      aria-label="Animated radar showing incidents, teams and sites"
      className="mx-auto w-full max-w-md"
    >
      <defs>
        <radialGradient id="radar-bg" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="var(--brand)" stopOpacity="0.14" />
          <stop offset="1" stopColor="var(--brand)" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="radar-sweep" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="var(--brand)" stopOpacity="0" />
          <stop offset="1" stopColor="var(--brand)" stopOpacity="0.5" />
        </linearGradient>
      </defs>
      <circle cx="160" cy="160" r="150" fill="url(#radar-bg)" />
      {[50, 100, 150].map((r) => (
        <circle
          key={r}
          cx="160"
          cy="160"
          r={r}
          fill="none"
          stroke="var(--border)"
          strokeWidth="1.5"
        />
      ))}
      <path d="M160 10v300M10 160h300" stroke="var(--border)" strokeWidth="1" />
      <g className="radar-sweep">
        <path d="M160 160L160 10A150 150 0 0 1 266 54Z" fill="url(#radar-sweep)" />
      </g>
      {pings.map((p, i) => (
        <g key={p.label}>
          <circle
            cx={p.cx}
            cy={p.cy}
            r="26"
            fill="none"
            stroke="var(--brand)"
            strokeWidth="2"
            className={`radar-ring ${i === 1 ? 'd2' : i === 2 ? 'd3' : ''}`}
          />
          <circle
            cx={p.cx}
            cy={p.cy}
            r="6"
            fill="var(--brand)"
            className="radar-dot"
            style={{ animationDelay: `${i * 0.5}s` }}
          />
          <text x={p.cx + 12} y={p.cy - 10} fontSize="11" fontWeight="600" fill="var(--fg)">
            {p.label}
          </text>
        </g>
      ))}
      <circle cx="160" cy="160" r="5" fill="var(--fg)" />
    </svg>
  );
}

export function Hero() {
  return (
    <section className="container-x grid items-center gap-10 py-12 md:py-20 lg:grid-cols-2">
      <div>
        <p className="inline-flex rounded-full border border-line bg-surface px-3 py-1 text-xs font-semibold text-muted">
          Built in Nigeria, for Nigerian teams
        </p>
        <h1 className="h-display mt-4">{site.tagline}</h1>
        <p className="mt-4 max-w-xl text-lg text-muted">
          CodeBravo.ng helps emergency services, security agencies, facility managers and volunteer
          units plan, respond and report in one platform.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/contact" className="btn btn-primary">
            Request a demo
          </Link>
          <Link href="/demo" className="btn btn-ghost">
            See how it works
          </Link>
        </div>
        <dl className="mt-10 grid max-w-md grid-cols-3 gap-4 text-center">
          {[
            ['4', 'Specialist modules'],
            ['3', 'Messaging channels'],
            ['₦0', 'To start'],
          ].map(([v, l]) => (
            <div key={l} className="card !p-3">
              <dt className="text-xs text-muted">{l}</dt>
              <dd className="text-xl font-extrabold">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
      <Radar />
    </section>
  );
}
