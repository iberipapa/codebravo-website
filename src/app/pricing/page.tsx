import { CtaBand } from '@/components/Blocks';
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
        title="Pricing"
        intro="Priced in naira. Start free and upgrade when you need more people, sites or specialist modules."
        extraLd={[softwareLd()]}
      >
        <PlanCards />
        <section>
          <SectionHead title="Compare plans" />
          <PricingTable />
        </section>
      </PageShell>
      <CtaBand />
    </>
  );
}
