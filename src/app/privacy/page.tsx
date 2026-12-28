import { PageShell } from '@/components/PageShell';
import { metaFor } from '@/lib/metadata';

export const metadata = metaFor('/privacy');

export default function Page() {
  return (
    <PageShell
      path="/privacy"
      title="Privacy notice"
      intro="How this website handles your information."
    >
      <div className="max-w-2xl space-y-4 text-muted">
        <p>
          This website sets no tracking cookies. Your theme choice is stored in your browser only.
        </p>
        <p>
          When you submit the demo form, we use your name, email, organisation and message only to
          reply to your request. We send them to our team by email and do not store them on this
          website.
        </p>
        <p>
          This notice is written to align with the Nigeria Data Protection Act 2023. To ask about or
          delete your data, email hello@codebravo.ng.
        </p>
      </div>
    </PageShell>
  );
}
