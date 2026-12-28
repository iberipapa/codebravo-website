import { CtaBand } from '@/components/Blocks';
import { DemoTour } from '@/components/DemoTour';
import { PageShell, SectionHead } from '@/components/PageShell';
import { BarChart, DonutChart } from '@/components/Charts';
import { costByResponder, equipmentStatus, responseByIncident } from '@/content/charts';
import { metaFor } from '@/lib/metadata';

export const metadata = metaFor('/demo');

export default function Page() {
  return (
    <>
      <PageShell
        path="/demo"
        eyebrow="Interactive demo"
        title="Follow an incident from first alert to final report"
        intro="Seven steps using sample data from a demo organisation. No sign-up and no live system."
      >
        <DemoTour />
        <section>
          <SectionHead
            title="What the sample organisation sees afterwards"
            intro="The same records feed your analytics."
          />
          <div className="grid gap-4 md:grid-cols-3">
            <BarChart data={responseByIncident} max={60} />
            <DonutChart data={equipmentStatus} center="4/5" />
            <BarChart data={costByResponder} />
          </div>
        </section>
      </PageShell>
      <CtaBand />
    </>
  );
}
