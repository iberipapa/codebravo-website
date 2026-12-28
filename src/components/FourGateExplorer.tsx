'use client';

import { useState } from 'react';
import { evaluateGates, gateOrder, type Gates } from '@/lib/gates';

export function FourGateExplorer() {
  const [gates, setGates] = useState<Gates>({
    deployed: true,
    flagEnabled: true,
    entitled: false,
    permitted: true,
  });
  const result = evaluateGates(gates);
  const failed = gateOrder.find((g) => g.key === result.firstFailed);

  return (
    <div className="card">
      <p className="text-sm text-muted">Switch each gate on or off. Access needs all four.</p>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        {gateOrder.map((g, i) => {
          const on = gates[g.key];
          return (
            <li key={g.key}>
              <button
                type="button"
                role="switch"
                aria-checked={on}
                onClick={() => setGates((s) => ({ ...s, [g.key]: !s[g.key] }))}
                className={`flex w-full items-center justify-between gap-3 rounded-xl border p-4 text-left ${
                  on ? 'border-ok' : 'border-danger'
                }`}
              >
                <span>
                  <span className="block text-xs text-muted">Gate {i + 1}</span>
                  <span className="block font-semibold">{g.label}</span>
                  <span className="block text-xs text-muted">{g.hint}</span>
                </span>
                <span
                  aria-hidden="true"
                  className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${on ? 'bg-ok' : 'bg-line'}`}
                >
                  <span
                    className={`absolute top-0.5 size-5 rounded-full bg-white transition-all ${on ? 'left-[22px]' : 'left-0.5'}`}
                  />
                </span>
                <span className="sr-only-x">{on ? 'On' : 'Off'}</span>
              </button>
            </li>
          );
        })}
      </ul>
      <p
        role="status"
        className={`mt-5 rounded-xl border p-4 font-semibold ${
          result.granted ? 'border-ok text-ok' : 'border-danger text-danger'
        }`}
      >
        {result.granted ? 'Access granted' : `Access denied at: ${failed?.label}`}
      </p>
    </div>
  );
}
