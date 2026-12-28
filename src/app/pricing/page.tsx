import { CtaBand, FaqList } from '@/components/Blocks';
import { PageShell, SectionHead } from '@/components/PageShell';
import { PlanCards, PricingTable } from '@/components/PricingTable';
import { softwareLd } from '@/lib/jsonld';
import { metaFor } from '@/lib/metadata';

export const metadata = metaFor('/pricing');

export default function Page() {
  return (
    <>
      <PageShell
        path="/pricing"
        eyebrow="Pricing"
        title="Priced in naira. Start free, grow when you need to."
        intro="Free for small units after a quick review. Premium for professional agencies. Custom for large organisations."
        extraLd={[softwareLd()]}
      >
        <PlanCards />
        <section>
          <SectionHead title="Compare plans" />
          <PricingTable />
          <p className="mt-4 text-sm text-muted">
            Limits are enforced as entitlements: members, teams and sites, plus storage, SMS, email
            and monthly activity allowances. Payments run through Paystack or Flutterwave.
          </p>
        </section>
        <section>
          <SectionHead title="Pricing questions" />
          <FaqList group="Pricing" />
        </section>
      </PageShell>
      <CtaBand />
    </>
  );
}
