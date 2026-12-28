import { CtaBand } from '@/components/Blocks';
import { PageShell } from '@/components/PageShell';
import { integrations } from '@/content/nigeria';
import { metaFor } from '@/lib/metadata';

export const metadata = metaFor('/integrations');

export default function Page() {
  return (
    <>
      <PageShell
        path="/integrations"
        eyebrow="Integrations"
        title="Connects to the services Nigerian teams already use"
        intro="Choose your own providers for payments and messaging. Switch later without changing how your team works."
      >
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {integrations.map((g) => (
            <li key={g.group} className="card card-hover reveal">
              <h2 className="text-lg font-bold">{g.group}</h2>
              <p className="mt-1 text-sm text-muted">{g.note}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {g.items.map((i) => (
                  <li key={i} className="badge !py-1.5 !text-fg">
                    {i}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </PageShell>
      <CtaBand />
    </>
  );
}
