import { CtaBand, ModuleGrid } from '@/components/Blocks';
import { PageShell } from '@/components/PageShell';
import { metaFor } from '@/lib/metadata';

export const metadata = metaFor('/modules');

export default function Page() {
  return (
    <>
      <PageShell
        path="/modules"
        title="Specialist modules"
        intro="Paid add-ons for high-risk operations. Each one attaches to your core incident records."
      >
        <ModuleGrid detailed />
      </PageShell>
      <CtaBand />
    </>
  );
}
