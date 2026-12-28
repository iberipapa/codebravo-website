import { PageShell } from '@/components/PageShell';
import { metaFor } from '@/lib/metadata';

export const metadata = metaFor('/terms');

export default function Page() {
  return (
    <PageShell path="/terms" title="Website terms" intro="Terms for using this marketing website.">
      <div className="max-w-2xl space-y-4 text-muted">
        <p>
          Content on this site is for information. Product terms are set out in your subscription
          agreement.
        </p>
        <p>
          Charts and demo data are illustrative and fictional. They do not show real customer
          information.
        </p>
      </div>
    </PageShell>
  );
}
