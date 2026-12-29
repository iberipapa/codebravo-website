import { CtaBand } from '@/components/Blocks';
import { SupportJourney } from '@/components/Journeys';
import { PageShell, SectionHead } from '@/components/PageShell';
import { metaFor } from '@/lib/metadata';

export const metadata = metaFor('/security');

const items = [
  [
    'Your data stays yours',
    'Every record belongs to one organisation, and other customers can never see it.',
  ],
  [
    'Approved support access',
    'Staff cannot view your operational data unless you approve a time-limited session. Staff cannot approve their own request.',
  ],
  ['Full audit trail', 'Support actions are logged with what was done, when, and from where.'],
  [
    'Secure sign-in',
    'Sign-in uses Auth0 and signed tokens, with separate access for staff and customers.',
  ],
  [
    'Controlled access to specialist features',
    'HazMat, K9, Lost Person and Flood Response open only for organisations whose plan includes them and for users who are permitted.',
  ],
  [
    'No duplicate records',
    'If your connection drops and a request is sent twice, you still get one record.',
  ],
];

export default function Page() {
  return (
    <>
      <PageShell
        path="/security"
        eyebrow="Security"
        title="Operational data is sensitive. We protect it by default."
        intro="Separation, approval and audit are part of how the platform works, not added on top."
      >
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {items.map(([t, d]) => (
            <li key={t} className="card card-hover reveal">
              <h2 className="font-bold">{t}</h2>
              <p className="mt-2 text-sm text-muted">{d}</p>
            </li>
          ))}
        </ul>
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
