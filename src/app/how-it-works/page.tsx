import { CtaBand } from '@/components/Blocks';
import { ProspectJourney, SupportJourney } from '@/components/Journeys';
import { PageShell, SectionHead } from '@/components/PageShell';
import { metaFor } from '@/lib/metadata';

export const metadata = metaFor('/how-it-works');

const setup = [
  ['Create your organisation', 'Name, sector and country, with your plan applied.'],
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
        intro="A person reviews every request, then your team is set up and ready to run."
      >
        <section>
          <SectionHead
            eyebrow="1 · Getting access"
            title="Reviewed by a person, then set up"
            intro="Whether you start free or book a demo, nothing is switched on automatically. We confirm your organisation first."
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
        </section>

        <section>
          <SectionHead
            eyebrow="3 · Support"
            title="Our staff only see your data when you say so"
            intro="Support access is a request you approve, with a level, a list of areas and an end time."
          />
          <SupportJourney />
        </section>
      </PageShell>
      <CtaBand />
    </>
  );
}
