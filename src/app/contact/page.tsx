import { LeadForm } from '@/components/LeadForm';
import { PageShell } from '@/components/PageShell';
import { site } from '@/content/site';
import { metaFor } from '@/lib/metadata';

export const metadata = metaFor('/contact');

export default function Page() {
  return (
    <PageShell
      path="/contact"
      title="Request a demo"
      intro="Tell us about your team. We reply within two working days."
    >
      <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
        <LeadForm />
        <aside className="card self-start">
          <h2 className="font-bold">Prefer email?</h2>
          <p className="mt-2 text-muted">
            Write to{' '}
            <a className="underline" href={`mailto:${site.email}`}>
              {site.email}
            </a>
            .
          </p>
          <h2 className="mt-6 font-bold">What happens next</h2>
          <ol className="mt-2 list-inside list-decimal text-muted">
            <li>We review your request</li>
            <li>We book a guided demo</li>
            <li>You receive a secure onboarding invitation</li>
          </ol>
        </aside>
      </div>
    </PageShell>
  );
}
