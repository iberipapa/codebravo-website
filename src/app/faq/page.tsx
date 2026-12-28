import { CtaBand, FaqList } from '@/components/Blocks';
import { PageShell, SectionHead } from '@/components/PageShell';
import { faqLd } from '@/lib/jsonld';
import { metaFor } from '@/lib/metadata';

export const metadata = metaFor('/faq');

const groups = ['Getting started', 'Pricing', 'Security', 'Product'];

export default function Page() {
  return (
    <>
      <PageShell
        path="/faq"
        eyebrow="FAQ"
        title="Frequently asked questions"
        intro="Short answers on sign-up review, pricing, data and support."
        extraLd={[faqLd()]}
      >
        {groups.map((g) => (
          <section key={g}>
            <SectionHead title={g} />
            <FaqList group={g} />
          </section>
        ))}
      </PageShell>
      <CtaBand />
    </>
  );
}
