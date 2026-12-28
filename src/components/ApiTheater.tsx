'use client';

import { useState } from 'react';

type Line = { t: string; cls?: 'k' | 's' | 'n' | 'e' | 'c' };
type Scene = {
  id: string;
  tab: string;
  headline: string;
  why: string;
  request: string;
  status: string;
  ok: boolean;
  body: Line[][];
};

const scenes: Scene[] = [
  {
    id: 'dashboard',
    tab: 'Live numbers',
    headline: 'Your command view, in one request',
    why: 'Counts come straight from your records. If a number cannot be worked out for you, it says why instead of showing a misleading zero.',
    request: 'GET /api/v1/org/:orgId/dashboard',
    status: '200 OK',
    ok: true,
    body: [
      [{ t: '{ "data": {' }],
      [{ t: '  "source": ' }, { t: '"database"', cls: 's' }, { t: ',' }],
      [{ t: '  "metrics": [' }],
      [
        { t: '    { "key": ' },
        { t: '"openIncidents"', cls: 's' },
        { t: ', "value": ' },
        { t: '1', cls: 'n' },
        { t: ' },' },
      ],
      [
        { t: '    { "key": ' },
        { t: '"activePersonnel"', cls: 's' },
        { t: ', "value": ' },
        { t: '15', cls: 'n' },
        { t: ' },' },
      ],
      [
        { t: '    { "key": ' },
        { t: '"activeTeams"', cls: 's' },
        { t: ', "value": ' },
        { t: '3', cls: 'n' },
        { t: ' },' },
      ],
      [
        { t: '    { "key": ' },
        { t: '"availableEquipment"', cls: 's' },
        { t: ', "value": ' },
        { t: '4', cls: 'n' },
        { t: ' }' },
      ],
      [{ t: '  ] } }' }],
    ],
  },
  {
    id: 'report',
    tab: 'Reports in the background',
    headline: 'Ask for a report, keep working',
    why: 'Heavy reports are queued with automatic retries. You get a report ID straight away and the file when it is ready.',
    request: 'POST /api/v1/team/:teamId/reports',
    status: '202 Accepted',
    ok: true,
    body: [
      [{ t: '// request', cls: 'c' }],
      [
        { t: '{ "type": ' },
        { t: '"cost-trends"', cls: 's' },
        { t: ', "format": ' },
        { t: '"xlsx"', cls: 's' },
        { t: ',' },
      ],
      [{ t: '  "title": ' }, { t: '"Q2 attendance cost"', cls: 's' }, { t: ' }' }],
      [{ t: '// response', cls: 'c' }],
      [{ t: '{ "data": { "reportId": ' }, { t: '"rpt_…"', cls: 's' }, { t: ',' }],
      [{ t: '  "status": ' }, { t: '"queued"', cls: 'n' }, { t: ' } }' }],
      [{ t: '// later: queued → processing → completed', cls: 'c' }],
    ],
  },
  {
    id: 'retry',
    tab: 'Safe retries',
    headline: 'A dropped signal never doubles a record',
    why: 'Send the same idempotency key again within 24 hours and you receive the saved answer. No second incident is created.',
    request: 'POST /api/v1/team/:teamId/activities/incidents\nIdempotency-Key: 9c1e-4b7a',
    status: '201 Created, then the same response replayed',
    ok: true,
    body: [
      [{ t: '// attempt 1 (connection drops before you see it)', cls: 'c' }],
      [{ t: '→ 201 { "data": { "reference": ' }, { t: '"INC-2024-004"', cls: 's' }, { t: ' } }' }],
      [{ t: '// attempt 2, same key', cls: 'c' }],
      [{ t: '→ 201 { "data": { "reference": ' }, { t: '"INC-2024-004"', cls: 's' }, { t: ' } }' }],
      [{ t: '// one incident exists, not two', cls: 'c' }],
    ],
  },
  {
    id: 'tenant',
    tab: 'Tenant isolation',
    headline: "Other organisations' records do not exist to you",
    why: 'A team from another organisation answers as not found, so nothing leaks, not even that it exists.',
    request: 'GET /api/v1/team/<another-org-team>/dashboard',
    status: '404 Not Found',
    ok: false,
    body: [
      [{ t: '{ "error": {' }],
      [{ t: '  "code": ' }, { t: '"NOT_FOUND"', cls: 'e' }, { t: ',' }],
      [{ t: '  "requestId": ' }, { t: '"req-7f3a91"', cls: 's' }, { t: ' } }' }],
    ],
  },
  {
    id: 'errors',
    tab: 'Clear errors',
    headline: 'Errors say what to fix',
    why: 'Every error has a code, a message and a request ID your support contact can trace.',
    request: 'GET /api/v1/team/:teamId/analytics/response-duration',
    status: '400 Bad Request',
    ok: false,
    body: [
      [{ t: '{ "error": {' }],
      [{ t: '  "code": ' }, { t: '"VALIDATION_ERROR"', cls: 'e' }, { t: ',' }],
      [{ t: '  "message": ' }, { t: '"startDate and endDate are required"', cls: 's' }, { t: ',' }],
      [{ t: '  "requestId": ' }, { t: '"req-b21c04"', cls: 's' }, { t: ' } }' }],
    ],
  },
];

export function ApiTheater() {
  const [id, setId] = useState(scenes[0]?.id ?? '');
  const scene = scenes.find((s) => s.id === id) ?? (scenes[0] as Scene);

  return (
    <div className="card !p-0 overflow-hidden">
      <div
        role="tablist"
        aria-label="Platform behaviours"
        className="flex gap-1 overflow-x-auto border-b border-line p-2"
      >
        {scenes.map((s) => (
          <button
            key={s.id}
            type="button"
            role="tab"
            id={`tab-${s.id}`}
            aria-selected={s.id === id}
            aria-controls="theater-panel"
            onClick={() => setId(s.id)}
            className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold ${
              s.id === id ? 'bg-brand text-brand-fg' : 'text-muted hover:bg-surface-2'
            }`}
          >
            {s.tab}
          </button>
        ))}
      </div>
      <div
        id="theater-panel"
        role="tabpanel"
        aria-labelledby={`tab-${scene.id}`}
        className="grid gap-6 p-5 md:grid-cols-[0.9fr_1.1fr] md:p-8"
      >
        <div>
          <h3 className="text-xl font-bold">{scene.headline}</h3>
          <p className="mt-2 text-muted">{scene.why}</p>
        </div>
        <div key={scene.id}>
          <p className="font-mono text-xs text-muted whitespace-pre-wrap">{scene.request}</p>
          <p className={`mt-1 text-sm font-bold ${scene.ok ? 'text-ok' : 'text-danger'}`}>
            {scene.status}
          </p>
          <pre className="code mt-2">
            {scene.body.map((line, i) => (
              <span
                key={`${scene.id}-${i}`}
                className="line-in block"
                style={{ ['--d' as string]: i }}
              >
                {line.map((seg, j) => (
                  <span key={`${i}-${j}`} className={seg.cls}>
                    {seg.t}
                  </span>
                ))}
              </span>
            ))}
          </pre>
        </div>
      </div>
    </div>
  );
}
