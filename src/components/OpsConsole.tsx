'use client';

import { useEffect, useState } from 'react';
import { dashboardMetrics, incidents } from '@/content/seed';

const sevColor = { CRITICAL: 'text-danger', HIGH: 'text-warn', MEDIUM: 'text-accent' } as const;

function useCount(target: number, reduced: boolean) {
  const [v, setV] = useState(reduced ? target : 0);
  useEffect(() => {
    if (reduced) {
      setV(target);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / 1200);
      setV(Math.round(target * (1 - (1 - p) ** 3)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, reduced]);
  return v;
}

function Metric({ label, value, reduced }: { label: string; value: number; reduced: boolean }) {
  const n = useCount(value, reduced);
  return (
    <div className="rounded-xl border border-line bg-surface-2/60 p-3">
      <p className="text-2xl font-extrabold tabular-nums">{n}</p>
      <p className="text-xs text-muted">{label}</p>
    </div>
  );
}

/** Dashboard preview built from the sample seed organisation. */
export function OpsConsole() {
  const [active, setActive] = useState(0);
  const [reduced, setReduced] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
  }, []);

  useEffect(() => {
    if (reduced) return;
    const t = setInterval(() => setActive((a) => (a + 1) % incidents.length), 3000);
    return () => clearInterval(t);
  }, [reduced]);

  return (
    <div
      className="glass float w-full max-w-md p-4 shadow-2xl shadow-black/40"
      role="img"
      aria-label="Sample operations dashboard with four metrics and three incidents"
    >
      <div className="flex items-center justify-between text-xs text-muted">
        <span className="font-semibold text-fg">Lagos State Emergency Management Agency</span>
        <span className="flex items-center gap-1.5">
          <span className="live-dot inline-block size-2 rounded-full bg-brand" />
          Live sample
        </span>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2">
        {dashboardMetrics.map((m) => (
          <Metric key={m.key} label={m.label} value={m.value} reduced={reduced} />
        ))}
      </div>
      <ul className="mt-3 space-y-2">
        {incidents.map((i, idx) => (
          <li
            key={i.ref}
            className={`rounded-xl border p-3 text-sm transition-colors ${
              idx === active ? 'border-brand bg-brand/10' : 'border-line bg-surface/50'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-semibold">{i.title}</span>
              <span className={`text-[11px] font-bold ${sevColor[i.severity]}`}>{i.severity}</span>
            </div>
            <p className="mt-0.5 text-xs text-muted">
              {i.ref} · {i.team} · {i.status} · on scene in {i.responseMinutes} min
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
