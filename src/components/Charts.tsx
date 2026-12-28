import { useId } from 'react';
import type { ChartData } from '@/content/charts';

const fmt = (n: number, unit: string) =>
  unit === '₦' ? `₦${n.toLocaleString('en-NG')}` : String(n);

function DataTable({ data }: { data: ChartData }) {
  return (
    <table className="sr-only-x">
      <caption>{data.title}</caption>
      <thead>
        <tr>
          <th scope="col">Category</th>
          <th scope="col">Value ({data.unit})</th>
        </tr>
      </thead>
      <tbody>
        {data.points.map((p) => (
          <tr key={p.label}>
            <th scope="row">{p.label}</th>
            <td>{p.value}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function Frame({ data, children }: { data: ChartData; children: React.ReactNode }) {
  return (
    <figure className="card reveal">
      <figcaption className="mb-3 flex items-start justify-between gap-2 text-sm font-semibold">
        {data.title}
        <span className="badge shrink-0">{data.source}</span>
      </figcaption>
      {children}
      <DataTable data={data} />
    </figure>
  );
}

export function LineChart({ data }: { data: ChartData }) {
  const uid = useId();
  const w = 360;
  const h = 200;
  const pad = { l: 30, r: 12, t: 14, b: 28 };
  const max = Math.ceil(Math.max(...data.points.map((p) => p.value)) / 5) * 5;
  const x = (i: number) => pad.l + (i * (w - pad.l - pad.r)) / (data.points.length - 1);
  const y = (v: number) => pad.t + (1 - v / max) * (h - pad.t - pad.b);
  const line = data.points.map((p, i) => `${i === 0 ? 'M' : 'L'}${x(i)} ${y(p.value)}`).join(' ');
  const area = `${line} L${x(data.points.length - 1)} ${h - pad.b} L${x(0)} ${h - pad.b} Z`;
  const ticks = [0, max / 2, max];
  return (
    <Frame data={data}>
      <svg
        viewBox={`0 0 ${w} ${h}`}
        role="img"
        aria-labelledby={`${uid}t ${uid}d`}
        className="w-full"
      >
        <title id={`${uid}t`}>{data.title}</title>
        <desc id={`${uid}d`}>{data.desc}</desc>
        <defs>
          <linearGradient id={`${uid}g`} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="var(--brand)" stopOpacity="0.4" />
            <stop offset="1" stopColor="var(--brand)" stopOpacity="0" />
          </linearGradient>
        </defs>
        {ticks.map((t) => (
          <g key={t}>
            <line
              x1={pad.l}
              x2={w - pad.r}
              y1={y(t)}
              y2={y(t)}
              stroke="var(--border)"
              strokeDasharray="3 4"
            />
            <text x={pad.l - 6} y={y(t) + 4} textAnchor="end" fontSize="10" fill="var(--muted)">
              {t}
            </text>
          </g>
        ))}
        <path d={area} fill={`url(#${uid}g)`} className="chart-fade" />
        <path
          d={line}
          pathLength={1}
          fill="none"
          stroke="var(--brand)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="chart-line"
        />
        {data.points.map((p, i) => (
          <g key={p.label}>
            <circle
              cx={x(i)}
              cy={y(p.value)}
              r="4"
              fill="var(--bg)"
              stroke="var(--brand)"
              strokeWidth="2"
              className="chart-fade"
            />
            <text x={x(i)} y={h - 8} textAnchor="middle" fontSize="10" fill="var(--muted)">
              {p.label}
            </text>
          </g>
        ))}
      </svg>
    </Frame>
  );
}

export function BarChart({ data, max }: { data: ChartData; max?: number }) {
  const uid = useId();
  const w = 360;
  const h = 200;
  const pad = { l: 12, r: 12, t: 24, b: 28 };
  const top = max ?? Math.max(...data.points.map((p) => p.value)) * 1.15;
  const bw = (w - pad.l - pad.r) / data.points.length;
  return (
    <Frame data={data}>
      <svg
        viewBox={`0 0 ${w} ${h}`}
        role="img"
        aria-labelledby={`${uid}t ${uid}d`}
        className="w-full"
      >
        <title id={`${uid}t`}>{data.title}</title>
        <desc id={`${uid}d`}>{data.desc}</desc>
        <defs>
          <linearGradient id={`${uid}b`} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="var(--brand)" />
            <stop offset="1" stopColor="var(--brand)" stopOpacity="0.45" />
          </linearGradient>
        </defs>
        <line x1={pad.l} x2={w - pad.r} y1={h - pad.b} y2={h - pad.b} stroke="var(--border)" />
        {data.points.map((p, i) => {
          const bh = (p.value / top) * (h - pad.t - pad.b);
          const bx = pad.l + i * bw + bw * 0.18;
          return (
            <g key={p.label}>
              <rect
                x={bx}
                y={h - pad.b - bh}
                width={bw * 0.64}
                height={bh}
                rx="6"
                fill={`url(#${uid}b)`}
                className="chart-bar"
              />
              <text
                x={bx + bw * 0.32}
                y={h - pad.b - bh - 6}
                textAnchor="middle"
                fontSize="10.5"
                fontWeight="600"
                fill="var(--fg)"
              >
                {fmt(p.value, data.unit)}
              </text>
              <text
                x={bx + bw * 0.32}
                y={h - 8}
                textAnchor="middle"
                fontSize="10"
                fill="var(--muted)"
              >
                {p.label}
              </text>
            </g>
          );
        })}
      </svg>
    </Frame>
  );
}

export function DonutChart({ data, center }: { data: ChartData; center: string }) {
  const uid = useId();
  const colors = ['var(--brand)', 'var(--warn)', 'var(--muted)'];
  const total = data.points.reduce((s, p) => s + p.value, 0);
  const r = 60;
  const c = 2 * Math.PI * r;
  let offset = 0;
  return (
    <Frame data={data}>
      <div className="flex flex-wrap items-center gap-5">
        <svg
          viewBox="0 0 160 160"
          role="img"
          aria-labelledby={`${uid}t ${uid}d`}
          className="w-36 shrink-0"
        >
          <title id={`${uid}t`}>{data.title}</title>
          <desc id={`${uid}d`}>{data.desc}</desc>
          <g transform="rotate(-90 80 80)">
            {data.points.map((p, i) => {
              const len = (p.value / total) * c;
              const el = (
                <circle
                  key={p.label}
                  cx="80"
                  cy="80"
                  r={r}
                  fill="none"
                  stroke={colors[i % colors.length]}
                  strokeWidth="20"
                  strokeLinecap="butt"
                  strokeDasharray={`${Math.max(len - 3, 1)} ${c - len + 3}`}
                  strokeDashoffset={-offset}
                  className="chart-fade"
                />
              );
              offset += len;
              return el;
            })}
          </g>
          <text x="80" y="88" textAnchor="middle" fontSize="26" fontWeight="800" fill="var(--fg)">
            {center}
          </text>
        </svg>
        <ul className="space-y-2 text-sm">
          {data.points.map((p, i) => (
            <li key={p.label} className="flex items-center gap-2">
              <span
                className="inline-block size-3 rounded-sm"
                style={{ background: colors[i % colors.length] }}
                aria-hidden="true"
              />
              {p.label}: <strong>{p.value}</strong>
            </li>
          ))}
        </ul>
      </div>
    </Frame>
  );
}
