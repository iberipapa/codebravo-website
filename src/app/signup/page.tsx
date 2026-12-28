import { Flag } from '@/components/Flag';
import { ProspectJourney } from '@/components/Journeys';
import { LeadForm } from '@/components/LeadForm';
import { PageShell, SectionHead } from '@/components/PageShell';
import { metaFor } from '@/lib/metadata';

export const metadata = metaFor('/signup');

export default function Page() {
  return (
    <PageShell
      path="/signup"
      eyebrow="Free plan"
      title="Sign up for Free"
      intro="Tell us about your unit. A person reviews every request, then sets up your access. The Free plan is not an instant account."
    >
      <div className="grid gap-8 lg:grid-cols-[1.25fr_0.75fr]">
        <LeadForm intent="signup" />
        <aside className="space-y-4 self-start">
          <div className="card">
            <h2 className="flex items-center gap-2 font-bold">
              <Flag width={22} /> What the Free plan includes
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              <li>Up to 10 members, 1 team and 1 site</li>
              <li>Activities: incidents, exercises, events</li>
              <li>Members and equipment</li>
              <li>No time limit</li>
            </ul>
          </div>
          <div className="card">
            <h2 className="font-bold">Need specialist modules?</h2>
            <p className="mt-2 text-sm text-muted">
              HazMat, K9, Lost Person and Flood Response are part of Premium. Request a demo
              instead.
            </p>
            <a
              href="/contact?plan=PREMIUM"
              className="mt-3 inline-block font-semibold text-brand underline"
            >
              Request a Premium demo
            </a>
          </div>
        </aside>
      </div>
      <section>
        <SectionHead
          eyebrow="What happens next"
          title="Your request, step by step"
          intro="We may ask for more information. If we decline or you cancel, the request is closed."
        />
        <ProspectJourney />
      </section>
    </PageShell>
  );
}
