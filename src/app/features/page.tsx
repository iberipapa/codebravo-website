import { CtaBand, OfferingGrid } from '@/components/Blocks';
import { PageShell } from '@/components/PageShell';
import { metaFor } from '@/lib/metadata';

export const metadata = metaFor('/features');

export default function Page() {
  return (
    <>
      <PageShell
        path="/features"
        title="Features"
        intro="Everything your operational team needs, in one connected system."
      >
        <OfferingGrid detailed />
      </PageShell>
      <CtaBand />
    </>
  );
}
