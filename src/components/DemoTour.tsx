'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { demoCosts, demoEquipment, demoMembers, demoSteps } from '@/content/demo-sample';
import { formatNgn } from '@/content/plans';

const STEP_MS = 3500;

function Scene({ id }: { id: (typeof demoSteps)[number]['id'] }) {
  switch (id) {
    case 'incident':
      return (
        <div className="scene-item card !bg-bg">
          <p className="text-xs font-semibold uppercase tracking-wide text-danger">
            Incident · High severity
          </p>
          <p className="mt-1 text-lg font-bold">Building collapse, Alausa, Ikeja</p>
          <p className="text-sm text-muted">Reported 09:42 · Commander: Chinedu O.</p>
        </div>
      );
    case 'notify':
      return (
        <ul className="space-y-2">
          {[
            'SMS sent to Alpha Response (12)',
            'WhatsApp sent to team leads (3)',
            'Email sent to duty officer (1)',
          ].map((t) => (
            <li key={t} className="scene-item card !bg-bg !py-3 text-sm">
              <span className="mr-2 text-ok" aria-hidden="true">
                ●
              </span>
              {t}
            </li>
          ))}
        </ul>
      );
    case 'availability':
      return (
        <ul className="grid gap-2 sm:grid-cols-2">
          {demoMembers.map((m) => (
            <li key={m.name} className="scene-item card !bg-bg !py-3 text-sm">
              <p className="font-semibold">{m.name}</p>
              <p className="text-muted">
                {m.role} ·{' '}
                <span className={m.ok ? 'text-ok' : 'text-warn'}>
                  {m.ok ? 'Confirmed' : 'Unavailable'}
                </span>
              </p>
            </li>
          ))}
        </ul>
      );
    case 'equipment':
      return (
        <ul className="space-y-2">
          {demoEquipment.map((e) => (
            <li
              key={e.name}
              className="scene-item card !bg-bg flex items-center justify-between !py-3 text-sm"
            >
              <span className="font-semibold">{e.name}</span>
              <span className={e.status === 'Assigned' ? 'text-brand' : 'text-muted'}>
                {e.status}
              </span>
            </li>
          ))}
        </ul>
      );
    case 'cost': {
      const total = demoCosts.reduce((s, c) => s + c.value, 0);
      return (
        <div className="space-y-2">
          {demoCosts.map((c) => (
            <div key={c.label} className="scene-item">
              <div className="flex justify-between text-sm">
                <span>{c.label}</span>
                <span className="font-semibold">{formatNgn(c.value)}</span>
              </div>
              <div className="mt-1 h-2 rounded-full bg-surface-2" aria-hidden="true">
                <div
                  className="chart-bar-x h-2 rounded-full bg-brand"
                  style={{ width: `${(c.value / total) * 100}%` }}
                />
              </div>
            </div>
          ))}
          <p className="scene-item pt-2 text-right text-sm font-bold">Total {formatNgn(total)}</p>
        </div>
      );
    }
    case 'report':
      return (
        <div className="scene-item card !bg-bg">
          <p className="text-xs font-semibold uppercase tracking-wide text-accent">Report ready</p>
          <p className="mt-1 font-bold">After-action report: Alausa building collapse</p>
          <ul className="mt-2 list-inside list-disc text-sm text-muted">
            <li>Timeline of alerts and confirmations</li>
            <li>Equipment used and condition</li>
            <li>Attendance and cost summary</li>
          </ul>
        </div>
      );
  }
}

export function DemoTour() {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [reduced, setReduced] = useState(true);
  const [visible, setVisible] = useState(false);
  const [hover, setHover] = useState(false);
  const root = useRef<HTMLElement>(null);
  const last = demoSteps.length - 1;

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    setPlaying(!mq.matches);
    const on = () => {
      setReduced(mq.matches);
      if (mq.matches) setPlaying(false);
    };
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(!!e?.isIntersecting), {
      threshold: 0.3,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const running = playing && visible && !hover && !reduced;

  // biome-ignore lint/correctness/useExhaustiveDependencies: step restarts the timer after manual navigation
  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => setStep((s) => (s >= last ? 0 : s + 1)), STEP_MS);
    return () => clearTimeout(t);
  }, [running, step, last]);

  const go = useCallback((n: number) => setStep(Math.max(0, Math.min(last, n))), [last]);
  const current = demoSteps[step] ?? (demoSteps[0] as (typeof demoSteps)[number]);

  return (
    <section
      ref={root}
      aria-roledescription="carousel"
      aria-label="Product demo tour"
      className="card !p-0 overflow-hidden"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') go(step + 1);
        if (e.key === 'ArrowLeft') go(step - 1);
      }}
    >
      <div className="h-1 bg-surface-2" aria-hidden="true">
        {running && (
          <div
            key={step}
            className="tour-progress h-1 bg-brand"
            style={{ ['--tour-ms' as string]: `${STEP_MS}ms` }}
          />
        )}
      </div>

      <div className="grid gap-6 p-5 md:grid-cols-[1fr_1.3fr] md:p-8">
        <div>
          <p className="text-sm font-semibold text-brand">
            Step {step + 1} of {demoSteps.length}
          </p>
          <h3 className="mt-1 text-2xl font-bold">{current.title}</h3>
          <p className="mt-2 text-muted" aria-live="polite">
            {current.caption}
          </p>
          <ol className="mt-5 hidden gap-1 md:grid" aria-label="Steps">
            {demoSteps.map((s, i) => (
              <li key={s.id}>
                <button
                  type="button"
                  onClick={() => go(i)}
                  aria-current={i === step ? 'step' : undefined}
                  className={`w-full rounded-lg px-3 py-2 text-left text-sm ${
                    i === step
                      ? 'bg-brand text-brand-fg font-semibold'
                      : 'text-muted hover:bg-surface-2'
                  }`}
                >
                  {i + 1}. {s.title}
                </button>
              </li>
            ))}
          </ol>
        </div>
        <div className="min-h-64 rounded-2xl border border-line bg-surface-2 p-4">
          <p className="mb-3 text-xs text-muted">Sample data. No live system is used.</p>
          <div key={current.id}>
            <Scene id={current.id} />
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between gap-2 border-t border-line p-3">
        <div className="flex gap-2">
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => go(step - 1)}
            disabled={step === 0}
          >
            Back
          </button>
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => go(step + 1)}
            disabled={step === last}
          >
            Next
          </button>
        </div>
        <div className="flex items-center gap-1 md:hidden" aria-hidden="true">
          {demoSteps.map((s, i) => (
            <span
              key={s.id}
              className={`size-2 rounded-full ${i === step ? 'bg-brand' : 'bg-line'}`}
            />
          ))}
        </div>
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => setPlaying((p) => !p)}
          disabled={reduced}
          aria-pressed={playing}
        >
          {reduced ? 'Autoplay off' : playing ? 'Pause' : 'Play'}
        </button>
      </div>
    </section>
  );
}
