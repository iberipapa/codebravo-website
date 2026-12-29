import type { Stage } from '@/content/journeys';
import { prospectFlow, prospectSideStates, supportFlow, supportLevels } from '@/content/journeys';

/** CSS-only looping highlight across stages. Content is visible without JavaScript. */
function Stages({ stages, label }: { stages: Stage[]; label: string }) {
  return (
    <ol aria-label={label} className="grid gap-3 md:grid-flow-col md:auto-cols-fr">
      {stages.map((s, i) => (
        <li key={s.code} className="relative">
          <div
            className="stage-item h-full rounded-2xl border border-line bg-surface p-4 text-muted"
            style={{ ['--i' as string]: i }}
          >
            <span className="inline-flex size-6 items-center justify-center rounded-full border border-current text-xs font-bold">
              {i + 1}
            </span>
            <p className="mt-2 font-bold text-[inherit]">{s.label}</p>
            <p className="mt-1 text-xs opacity-90">{s.note}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function ProspectJourney() {
  return (
    <div>
      <Stages stages={prospectFlow} label="Sign-up review process" />
      <ul className="mt-4 grid gap-3 md:grid-cols-3">
        {prospectSideStates.map((s) => (
          <li
            key={s.code}
            className="rounded-xl border border-dashed border-line p-3 text-sm text-muted"
          >
            <span className="font-semibold text-fg">{s.label}</span>
            <br />
            {s.note}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SupportJourney() {
  return (
    <div className="space-y-5">
      <Stages stages={supportFlow} label="Support access process" />
      <div className="card">
        <div className="flex items-center justify-between text-sm font-semibold">
          <span>Session time remaining</span>
          <span className="badge">Time-limited</span>
        </div>
        <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-surface-2" aria-hidden="true">
          <div className="session-bar h-2.5 w-full rounded-full bg-brand" />
        </div>
        <ul className="mt-4 grid gap-2 md:grid-cols-3">
          {supportLevels.map((l) => (
            <li key={l.code} className="rounded-xl border border-line p-3 text-sm">
              <span className="font-semibold text-brand">{l.code}</span>
              <br />
              <span className="text-muted">{l.note}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
