import { CtaBand, ModuleGrid } from '@/components/Blocks';
import { PageShell } from '@/components/PageShell';
import { metaFor } from '@/lib/metadata';

export const metadata = metaFor('/modules');

export default function Page() {
  return (
    <>
      <PageShell
        path="/modules"
        eyebrow="Specialist modules"
        title="Depth for high-risk operations"
        intro="Four modules that attach to the incident you are already running, so specialist work stays on the same record."
      >
        <ModuleGrid />
      </PageShell>
      <CtaBand />
    </>
  );
}
