import { CtaBand } from '@/components/Blocks';
import { DemoTour } from '@/components/DemoTour';
import { PageShell } from '@/components/PageShell';
import { metaFor } from '@/lib/metadata';

export const metadata = metaFor('/demo');

export default function Page() {
  return (
    <>
      <PageShell
        path="/demo"
        title="Interactive demo"
        intro="Follow one incident from the first alert to the final report. No sign-up needed."
      >
        <DemoTour />
      </PageShell>
      <CtaBand />
    </>
  );
}
