import { ContactForms } from '@/components/ContactForms';
import { PageShell } from '@/components/PageShell';
import { site } from '@/content/site';
import { metaFor } from '@/lib/metadata';

export const metadata = metaFor('/contact');

export default function Page() {
  return (
    <PageShell
      path="/contact"
      eyebrow="Premium and Custom"
      title="Request a demo or talk to sales"
      intro="Tell us about your team. We reply by email to arrange a guided demo or scope a custom plan."
    >
      <div className="grid gap-8 lg:grid-cols-[1.25fr_0.75fr]">
        <ContactForms />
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
            <li>We book a guided demo or scoping call</li>
            <li>You receive a secure onboarding invitation</li>
          </ol>
          <p className="mt-6 text-sm text-muted">
            Small volunteer unit?{' '}
            <a className="underline" href="/signup">
              Sign up for the Free plan
            </a>
            .
          </p>
        </aside>
      </div>
    </PageShell>
  );
}
