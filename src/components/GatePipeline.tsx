'use client';

import { useEffect, useRef, useState } from 'react';
import { evaluateGates, gateOrder, gateResponses, type Gates } from '@/lib/gates';

const STEP_MS = 650;

/** Interactive four-gate pipeline: a request travels through each gate and stops at the first that fails. */
export function GatePipeline() {
  const [gates, setGates] = useState<Gates>({
    deployed: true,
    flagEnabled: true,
    entitled: false,
    permitted: true,
  });
  const [at, setAt] = useState(-1); // -1 idle, 0..3 checking gate, 4 finished
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const result = evaluateGates(gates);
  const failIndex = gateOrder.findIndex((g) => g.key === result.firstFailed);

  const run = () => {
    if (timer.current) clearTimeout(timer.current);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      setAt(4);
      return;
    }
    setAt(0);
    const step = (i: number) => {
      timer.current = setTimeout(() => {
        const key = gateOrder[i]?.key;
        if (!key || !gates[key] || i >= 3) setAt(4);
        else {
          setAt(i + 1);
          step(i + 1);
        }
      }, STEP_MS);
    };
    step(0);
  };

  // biome-ignore lint/correctness/useExhaustiveDependencies: replay whenever a gate is toggled
  useEffect(() => {
    run();
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [gates]);

  const done = at === 4;
  const failed = result.firstFailed ? gateResponses[result.firstFailed] : null;

  return (
    <div className="card">
      <p className="text-sm text-muted">
        A request to{' '}
        <code className="font-mono text-fg">GET /team/:teamId/activities/:id/hazmat</code> passes
        four checks in order. Flip a gate and watch where it stops.
      </p>

      <ol className="mt-5 grid gap-3 md:grid-cols-4">
        {gateOrder.map((g, i) => {
          const on = gates[g.key];
          const reached = at >= i || done;
          const passed = reached && on && (at > i || done) && (failIndex === -1 || i < failIndex);
          const blocked = done && failIndex === i;
          const checking = at === i && !done;
          return (
            <li key={g.key}>
              <button
                type="button"
                role="switch"
                aria-checked={on}
                onClick={() => setGates((s) => ({ ...s, [g.key]: !s[g.key] }))}
                className={`h-full w-full rounded-2xl border p-4 text-left transition-colors ${
                  blocked
                    ? 'border-danger bg-danger/10'
                    : passed
                      ? 'border-ok bg-ok/10'
                      : checking
                        ? 'border-brand bg-brand/10'
                        : 'border-line bg-surface-2/40'
                } ${!on && !blocked ? 'opacity-70' : ''}`}
              >
                <span className="flex items-center justify-between text-xs text-muted">
                  Gate {i + 1}
                  <span className={`font-bold ${on ? 'text-ok' : 'text-danger'}`}>
                    {on ? 'ON' : 'OFF'}
                  </span>
                </span>
                <span className="mt-1 block font-semibold">{g.label}</span>
                <span className="mt-1 block text-xs text-muted">{g.hint}</span>
                <span className="mt-3 block text-xs font-semibold">
                  {blocked
                    ? 'Blocked here'
                    : passed
                      ? 'Passed'
                      : checking
                        ? 'Checking…'
                        : done
                          ? 'Not reached'
                          : 'Waiting'}
                </span>
              </button>
            </li>
          );
        })}
      </ol>

      <div
        className="relative mt-5 h-1.5 overflow-hidden rounded-full bg-surface-2"
        aria-hidden="true"
      >
        <div
          className={`h-full rounded-full transition-all duration-500 ${result.granted ? 'bg-ok' : 'bg-danger'}`}
          style={{
            width: `${done ? (result.granted ? 100 : (failIndex / 4) * 100 + 8) : Math.max(0, at) * 25}%`,
          }}
        />
      </div>

      <div role="status" className="mt-4">
        {done && (
          <pre className="code line-in">
            {result.granted ? (
              <>
                <span className="c">HTTP 200</span>
                {'\n{ '}
                <span className="k">"data"</span>: {'{ '}
                <span className="k">"caseId"</span>: <span className="s">"hz_01"</span>,{' '}
                <span className="k">"incident"</span>: <span className="s">"INC-2024-003"</span>{' '}
                {'} }'}
              </>
            ) : failed ? (
              <>
                <span className="e">HTTP {failed.status}</span>
                {'\n{ '}
                <span className="k">"error"</span>: {'{ '}
                <span className="k">"code"</span>: <span className="e">"{failed.code}"</span>,{' '}
                <span className="k">"message"</span>: <span className="s">"{failed.message}"</span>,{' '}
                <span className="k">"requestId"</span>: <span className="s">"req-7f3a91"</span>{' '}
                {'} }'}
              </>
            ) : null}
          </pre>
        )}
      </div>
      <p className="mt-2 text-xs text-muted">
        A feature flag does not grant commercial access, and an entitlement does not grant user
        permission. Each gate is judged on its own.
      </p>
    </div>
  );
}
