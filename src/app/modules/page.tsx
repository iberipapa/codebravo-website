import { CtaBand, ModuleGrid } from '@/components/Blocks';
import { GatePipeline } from '@/components/GatePipeline';
import { PageShell, SectionHead } from '@/components/PageShell';
import { metaFor } from '@/lib/metadata';

export const metadata = metaFor('/modules');

export default function Page() {
  return (
    <>
      <PageShell
        path="/modules"
        eyebrow="Specialist modules"
        title="Depth for high-risk operations"
        intro="Four modules that attach to the incident you are already running. They have their own data, so they never touch your core records."
      >
        <ModuleGrid />
        <section>
          <SectionHead
            eyebrow="Controlled access"
            title="Why a module might not open for a user"
            intro="Specialist features pass four independent checks. Try it: turn gates off and see the exact answer the platform gives."
          />
          <GatePipeline />
        </section>
      </PageShell>
      <CtaBand />
    </>
  );
}
