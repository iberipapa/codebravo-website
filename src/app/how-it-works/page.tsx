import { CtaBand } from '@/components/Blocks';
import { FourGateExplorer } from '@/components/FourGateExplorer';
import { PageShell, SectionHead } from '@/components/PageShell';
import { metaFor } from '@/lib/metadata';

export const metadata = metaFor('/how-it-works');

const steps = [
  ['Request a demo', 'Tell us about your team.'],
  ['Validation', 'We confirm your organisation and needs.'],
  ['Onboarding invitation', 'You receive a secure, single-use link.'],
  ['Set up', 'Create your organisation, teams and sites.'],
  ['Invite members', 'Add your people, with or without logins.'],
  ['Run your first activity', 'Log an incident, exercise or event.'],
];

export default function Page() {
  return (
    <>
      <PageShell
        path="/how-it-works"
        title="How it works"
        intro="From first request to your first logged incident."
      >
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map(([t, d], i) => (
            <li key={t} className="card reveal">
              <span className="inline-flex size-9 items-center justify-center rounded-full bg-brand font-bold text-brand-fg">
                {i + 1}
              </span>
              <h2 className="mt-3 text-lg font-bold">{t}</h2>
              <p className="text-muted">{d}</p>
            </li>
          ))}
        </ol>
        <section>
          <SectionHead
            title="Who can use what"
            intro="Four independent checks decide access to every gated feature."
          />
          <FourGateExplorer />
        </section>
        <section className="grid gap-4 md:grid-cols-2">
          <div className="card">
            <h2 className="text-lg font-bold">Separate by design</h2>
            <p className="mt-1 text-muted">
              Each organisation&apos;s data is isolated from every other customer.
            </p>
          </div>
          <div className="card">
            <h2 className="text-lg font-bold">Support on your terms</h2>
            <p className="mt-1 text-muted">
              Our staff get time-limited access only after you approve, and every action is logged.
            </p>
          </div>
        </section>
      </PageShell>
      <CtaBand />
    </>
  );
}
