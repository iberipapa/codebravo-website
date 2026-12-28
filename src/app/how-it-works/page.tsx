import { ApiTheater } from '@/components/ApiTheater';
import { CtaBand } from '@/components/Blocks';
import { GatePipeline } from '@/components/GatePipeline';
import { OrgLifecycle, ProspectJourney, SupportJourney } from '@/components/Journeys';
import { PageShell, SectionHead } from '@/components/PageShell';
import { metaFor } from '@/lib/metadata';

export const metadata = metaFor('/how-it-works');

const setup = [
  [
    'Create your organisation',
    'Name, sector and country, with your plan and entitlements applied.',
  ],
  ['Add teams and sites', 'For example Alpha Response Unit at the Alausa Command Centre.'],
  ['Invite members', 'Add people with or without logins, with category, rates and qualifications.'],
  ['Log your first activity', 'An incident, an exercise or an event. Attendance and costs follow.'],
];

export default function Page() {
  return (
    <>
      <PageShell
        path="/how-it-works"
        eyebrow="How it works"
        title="From sign-up to your first logged incident"
        intro="A person reviews every request, access is checked on every call, and your data stays yours."
      >
        <section>
          <SectionHead
            eyebrow="1 · Getting access"
            title="Reviewed by a person, then provisioned"
            intro="Whether you start free or book a demo, nothing is switched on automatically. We validate your organisation first."
          />
          <ProspectJourney />
        </section>

        <section>
          <SectionHead eyebrow="2 · Setting up" title="From invitation to working team" />
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {setup.map(([t, d], i) => (
              <li key={t} className="card card-hover reveal">
                <span className="inline-flex size-9 items-center justify-center rounded-full bg-brand font-bold text-brand-fg">
                  {i + 1}
                </span>
                <h3 className="mt-3 font-bold">{t}</h3>
                <p className="mt-1 text-sm text-muted">{d}</p>
              </li>
            ))}
          </ol>
          <h3 className="mt-10 font-bold">Your organisation&apos;s status</h3>
          <div className="mt-3">
            <OrgLifecycle />
          </div>
        </section>

        <section>
          <SectionHead
            eyebrow="3 · Using it"
            title="What happens behind each request"
            intro="Clear numbers, background reports, safe retries, isolated data and helpful errors."
          />
          <ApiTheater />
        </section>

        <section>
          <SectionHead
            eyebrow="4 · Controlled access"
            title="Four gates guard specialist features"
            intro="Every gated request passes four independent checks, in order."
          />
          <GatePipeline />
        </section>

        <section>
          <SectionHead
            eyebrow="5 · Support"
            title="Our staff only see your data when you say so"
            intro="Support access is a request you approve, with a level, a module list and an end time."
          />
          <SupportJourney />
        </section>
      </PageShell>
      <CtaBand />
    </>
  );
}
