import { ApiTheater } from '@/components/ApiTheater';
import { CtaBand } from '@/components/Blocks';
import { GatePipeline } from '@/components/GatePipeline';
import { SupportJourney } from '@/components/Journeys';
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
    'Sign-in uses Auth0 and signed tokens, with separate audiences for staff and customers.',
  ],
  [
    'Safe retries',
    'Writes accept an idempotency key. The same key within 24 hours returns the saved response instead of a duplicate.',
  ],
  [
    'Verified background jobs',
    'Queue callbacks are checked against a signing key before any job runs.',
  ],
  [
    'Four-gate checks',
    'Specialist features need the module, a feature flag, your entitlement and your permission.',
  ],
  ['Traceable errors', 'Every error includes a code, a message and a request ID.'],
];

export default function Page() {
  return (
    <>
      <PageShell
        path="/security"
        eyebrow="Security"
        title="Operational data is sensitive. We protect it by default."
        intro="Isolation, approval, audit and recovery are built into how the platform works, not added on top."
      >
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {items.map(([t, d]) => (
            <li key={t} className="card card-hover reveal">
              <h2 className="font-bold">{t}</h2>
              <p className="mt-2 text-sm text-muted">{d}</p>
            </li>
          ))}
        </ul>
        <section>
          <SectionHead
            title="See it in action"
            intro="Real response shapes for isolation, retries and errors."
          />
          <ApiTheater />
        </section>
        <section>
          <SectionHead
            title="Try the four-gate model"
            intro="Access is granted only when every gate passes."
          />
          <GatePipeline />
        </section>
        <section>
          <SectionHead title="Support access you control" />
          <SupportJourney />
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
