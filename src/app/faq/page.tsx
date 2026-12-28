import { CtaBand, FaqList } from '@/components/Blocks';
import { PageShell } from '@/components/PageShell';
import { faqLd } from '@/lib/jsonld';
import { metaFor } from '@/lib/metadata';

export const metadata = metaFor('/faq');

export default function Page() {
  return (
    <>
      <PageShell
        path="/faq"
        title="Frequently asked questions"
        intro="Short answers on pricing, onboarding, data and support."
        extraLd={[faqLd()]}
      >
        <FaqList />
      </PageShell>
      <CtaBand />
    </>
  );
}
