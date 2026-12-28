import { CtaBand } from '@/components/Blocks';
import { FourGateExplorer } from '@/components/FourGateExplorer';
import { PageShell, SectionHead } from '@/components/PageShell';
import { metaFor } from '@/lib/metadata';

export const metadata = metaFor('/security');

const items = [
  [
    'Tenant isolation',
    'Every record belongs to one organisation. The app filters by organisation and PostgreSQL row-level security enforces it again.',
  ],
  [
    'Approved support access',
    'Staff cannot view your operational data unless you approve a time-limited session. Staff cannot approve their own request.',
  ],
  [
    'Full audit trail',
    'Support actions are logged with endpoint, method, entity, IP address and user agent.',
  ],
  [
    'Signed-in access only',
    'Sign-in uses Auth0 and signed tokens. Requests that change data support idempotency keys.',
  ],
  [
    'Four-gate checks',
    'Specialist features need the module, a feature flag, your entitlement and your permission.',
  ],
];

export default function Page() {
  return (
    <>
      <PageShell
        path="/security"
        title="Security"
        intro="Operational data is sensitive. These controls protect it by default."
      >
        <ul className="grid gap-4 md:grid-cols-2">
          {items.map(([t, d]) => (
            <li key={t} className="card reveal">
              <h2 className="text-lg font-bold">{t}</h2>
              <p className="mt-1 text-muted">{d}</p>
            </li>
          ))}
        </ul>
        <section>
          <SectionHead
            title="Try the four-gate model"
            intro="Access is granted only when every gate passes."
          />
          <FourGateExplorer />
        </section>
        <p className="text-muted">
          Found a vulnerability? See our{' '}
          <a className="underline" href="/.well-known/security.txt">
            security.txt
          </a>
          .
        </p>
      </PageShell>
      <CtaBand />
    </>
  );
}
