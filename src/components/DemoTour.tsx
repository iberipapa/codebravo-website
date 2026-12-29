'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { formatNgn } from '@/content/plans';
import { attendees, equipment, incidents } from '@/content/seed';

const STEP_MS = 4200;
const incident = incidents[0] as (typeof incidents)[number];

const steps = [
  {
    id: 'incident',
    title: 'Incident logged',
    caption:
      'A reference, severity, location and status are created the moment the alert comes in.',
  },
  {
    id: 'callout',
    title: 'Team called out',
    caption: 'The on-call team is alerted on the channels each member uses.',
  },
  {
    id: 'attendance',
    title: 'Attendance confirmed',
    caption: 'Each responder moves from requested to attending to attended.',
  },
  {
    id: 'equipment',
    title: 'Equipment assigned',
    caption: 'Only serviceable kit is offered. Items under repair are kept out.',
  },
  {
    id: 'clock',
    title: 'Response clock',
    caption: 'Alert to on-scene time is captured for your response analytics.',
  },
  {
    id: 'cost',
    title: 'Cost recorded',
    caption: 'Hours multiplied by rate give a cost per responder and a total.',
  },
  {
    id: 'report',
    title: 'Closed and reported',
    caption: 'Close the incident and queue a report. The file is prepared in the background.',
  },
] as const;

type StepId = (typeof steps)[number]['id'];

function useTicks(count: number, ms: number) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (n >= count) return;
    const t = setTimeout(() => setN((v) => v + 1), ms);
    return () => clearTimeout(t);
  }, [n, count, ms]);
  return n;
}

function Chip({
  children,
  tone = 'muted',
}: {
  children: React.ReactNode;
  tone?: 'muted' | 'ok' | 'brand' | 'warn' | 'danger';
}) {
  const map = {
    muted: 'border-line text-muted',
    ok: 'border-ok text-ok',
    brand: 'border-brand text-brand',
    warn: 'border-warn text-warn',
    danger: 'border-danger text-danger',
  } as const;
  return (
    <span className={`rounded-full border px-2 py-0.5 text-[11px] font-bold ${map[tone]}`}>
      {children}
    </span>
  );
}

function Attendance() {
  const tick = useTicks(2, 1100);
  const label = ['REQUESTED', 'ATTENDING', 'ATTENDED'] as const;
  const tone = ['muted', 'brand', 'ok'] as const;
  return (
    <ul className="space-y-2">
      {attendees.map((a) => {
        const s = tick;
        return (
          <li
            key={a.name}
            className="scene-item card !rounded-xl !bg-bg !p-3 flex items-center justify-between text-sm"
          >
            <span>
              <span className="font-semibold">{a.name}</span>{' '}
              <span className="text-muted">· {a.role}</span>
            </span>
            <Chip tone={tone[s] ?? 'muted'}>{label[s]}</Chip>
          </li>
        );
      })}
    </ul>
  );
}

function Scene({ id }: { id: StepId }) {
  switch (id) {
    case 'incident':
      return (
        <div className="scene-item card !rounded-xl !bg-bg">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs text-muted">{incident.ref}</span>
            <span className="flex gap-1.5">
              <Chip tone="warn">{incident.severity}</Chip>
              <Chip tone="brand">OPEN</Chip>
            </span>
          </div>
          <p className="mt-2 text-lg font-bold">{incident.title}</p>
          <p className="text-sm text-muted">Bourdillon Road · Alerted {incident.alerted}</p>
        </div>
      );
    case 'callout':
      return (
        <div className="space-y-2">
          <p className="scene-item text-sm font-semibold">{incident.team} on-call roster</p>
          {[
            ['SMS', 'Twilio or Sinch'],
            ['WhatsApp', 'Twilio, Wati or Klaviyo'],
            ['Email', 'Postmark or SendGrid'],
          ].map(([c, p]) => (
            <div
              key={c}
              className="scene-item card !rounded-xl !bg-bg !p-3 flex items-center justify-between text-sm"
            >
              <span className="font-semibold">{c}</span>
              <span className="text-xs text-muted">{p}</span>
              <Chip tone="ok">QUEUED</Chip>
            </div>
          ))}
        </div>
      );
    case 'attendance':
      return <Attendance />;
    case 'equipment':
      return (
        <ul className="space-y-1.5">
          {equipment.map((e, i) => {
            const assigned = i < 2;
            const repair = e.status === 'UNDER_REPAIR';
            return (
              <li
                key={e.serial}
                className={`scene-item flex items-center justify-between rounded-xl border p-2.5 text-sm ${repair ? 'border-warn/60 opacity-70' : 'border-line bg-bg'}`}
              >
                <span>
                  {e.name} <span className="font-mono text-[11px] text-muted">{e.serial}</span>
                </span>
                <Chip tone={repair ? 'warn' : assigned ? 'brand' : 'muted'}>
                  {repair ? 'UNDER REPAIR' : assigned ? 'ASSIGNED' : 'AVAILABLE'}
                </Chip>
              </li>
            );
          })}
        </ul>
      );
    case 'clock':
      return (
        <div className="scene-item card !rounded-xl !bg-bg">
          <div className="flex justify-between text-sm">
            <span>
              Alerted <strong>{incident.alerted}</strong>
            </span>
            <span>
              On scene <strong>{incident.onScene}</strong>
            </span>
          </div>
          <div className="mt-3 h-2.5 rounded-full bg-surface-2" aria-hidden="true">
            <div
              className="chart-bar-x h-2.5 rounded-full bg-brand"
              style={{ width: '100%', animation: 'growx 1.6s ease both' }}
            />
          </div>
          <p className="mt-3 text-2xl font-extrabold">{incident.responseMinutes} minutes</p>
          <p className="text-xs text-muted">
            Across the three sample incidents, response was 30, 35 and 30 minutes.
          </p>
        </div>
      );
    case 'cost': {
      const total = attendees.reduce((s, a) => s + a.cost, 0);
      return (
        <div className="space-y-2">
          {attendees.map((a) => (
            <div key={a.name} className="scene-item">
              <div className="flex justify-between text-sm">
                <span>
                  {a.name.split(' ')[0]}{' '}
                  <span className="text-muted">
                    {a.hours}h × {formatNgn(a.rate)}
                  </span>
                </span>
                <span className="font-semibold tabular-nums">{formatNgn(a.cost)}</span>
              </div>
              <div className="mt-1 h-2 rounded-full bg-surface-2" aria-hidden="true">
                <div
                  className="chart-bar-x h-2 rounded-full bg-brand"
                  style={{ width: `${(a.cost / 25000) * 100}%`, animation: 'growx 1.2s ease both' }}
                />
              </div>
            </div>
          ))}
          <p className="scene-item pt-1 text-right text-lg font-extrabold tabular-nums">
            Total {formatNgn(total)}
          </p>
        </div>
      );
    }
    case 'report':
      return <Report />;
  }
}

function Report() {
  const tick = useTicks(2, 1300);
  const state = ['queued', 'processing', 'completed'][tick] ?? 'completed';
  return (
    <div className="scene-item card !rounded-xl !bg-bg">
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs text-muted">Report requested</span>
        <Chip tone="ok">{incident.ref} CLOSED</Chip>
      </div>
      <p className="mt-2 font-bold">After-action report · cost-trends · XLSX</p>
      <div className="mt-3 flex items-center gap-2 text-sm">
        {['queued', 'processing', 'completed'].map((s) => (
          <span
            key={s}
            className={`rounded-full border px-2.5 py-0.5 text-xs font-bold ${s === state ? 'border-brand bg-brand text-brand-fg' : 'border-line text-muted'}`}
          >
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}

export function DemoTour() {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [reduced, setReduced] = useState(true);
  const [visible, setVisible] = useState(false);
  const [hover, setHover] = useState(false);
  const root = useRef<HTMLElement>(null);
  const last = steps.length - 1;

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
  const current = steps[step] ?? steps[0];

  return (
    <section
      ref={root}
      aria-roledescription="carousel"
      aria-label="Incident lifecycle demo"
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

      <div className="grid gap-6 p-5 md:grid-cols-[1fr_1.25fr] md:p-8">
        <div>
          <p className="eyebrow">
            Step {step + 1} of {steps.length}
          </p>
          <h3 className="mt-2 text-2xl font-bold">{current.title}</h3>
          <p className="mt-2 text-muted" aria-live="polite">
            {current.caption}
          </p>
          <ol className="mt-5 hidden gap-1 md:grid" aria-label="Steps">
            {steps.map((s, i) => (
              <li key={s.id}>
                <button
                  type="button"
                  onClick={() => go(i)}
                  aria-current={i === step ? 'step' : undefined}
                  className={`w-full rounded-xl px-3 py-2 text-left text-sm ${
                    i === step
                      ? 'bg-brand font-semibold text-brand-fg'
                      : 'text-muted hover:bg-surface-2'
                  }`}
                >
                  {i + 1}. {s.title}
                </button>
              </li>
            ))}
          </ol>
        </div>
        <div className="min-h-72 rounded-2xl border border-line bg-surface-2/60 p-4">
          <p className="mb-3 text-xs text-muted">
            Sample data from the demo organisation. No live system is used.
          </p>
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
          {steps.map((s, i) => (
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
