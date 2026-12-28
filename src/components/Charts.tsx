import { useId } from 'react';

export type ChartData = {
  title: string;
  desc: string;
  unit: string;
  points: { label: string; value: number }[];
};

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
      <figcaption className="mb-3 text-sm font-semibold">{data.title}</figcaption>
      {children}
      <p className="mt-2 text-xs text-muted">Illustrative sample data.</p>
      <DataTable data={data} />
    </figure>
  );
}

export function LineChart({ data }: { data: ChartData }) {
  const uid = useId();
  const w = 360;
  const h = 200;
  const pad = { l: 34, r: 12, t: 14, b: 28 };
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
            <stop offset="0" stopColor="var(--brand)" stopOpacity="0.35" />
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

export function BarChart({ data }: { data: ChartData }) {
  const uid = useId();
  const w = 360;
  const h = 200;
  const pad = { l: 12, r: 12, t: 22, b: 28 };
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
        <line x1={pad.l} x2={w - pad.r} y1={h - pad.b} y2={h - pad.b} stroke="var(--border)" />
        {data.points.map((p, i) => {
          const bh = (p.value / 100) * (h - pad.t - pad.b);
          const bx = pad.l + i * bw + bw * 0.18;
          return (
            <g key={p.label}>
              <rect
                x={bx}
                y={h - pad.b - bh}
                width={bw * 0.64}
                height={bh}
                rx="5"
                fill={p.value < 80 ? 'var(--warn)' : 'var(--accent)'}
                className="chart-bar"
              />
              <text
                x={bx + bw * 0.32}
                y={h - pad.b - bh - 6}
                textAnchor="middle"
                fontSize="11"
                fontWeight="600"
                fill="var(--fg)"
              >
                {p.value}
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

export function DonutChart({ data }: { data: ChartData }) {
  const uid = useId();
  const colors = ['var(--brand)', 'var(--accent)', 'var(--muted)'];
  const total = data.points.reduce((s, p) => s + p.value, 0);
  const r = 60;
  const c = 2 * Math.PI * r;
  let offset = 0;
  return (
    <Frame data={data}>
      <div className="flex items-center gap-4">
        <svg
          viewBox="0 0 160 160"
          role="img"
          aria-labelledby={`${uid}t ${uid}d`}
          className="w-40 shrink-0"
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
                  strokeWidth="22"
                  strokeDasharray={`${len - 2} ${c - len + 2}`}
                  strokeDashoffset={-offset}
                  className="chart-fade"
                />
              );
              offset += len;
              return el;
            })}
          </g>
          <text x="80" y="86" textAnchor="middle" fontSize="20" fontWeight="800" fill="var(--fg)">
            {total}%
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
              {p.label}: <strong>{p.value}%</strong>
            </li>
          ))}
        </ul>
      </div>
    </Frame>
  );
}
