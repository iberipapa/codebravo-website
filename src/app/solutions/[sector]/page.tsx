import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CtaBand } from '@/components/Blocks';
import { PageShell, SectionHead } from '@/components/PageShell';
import { modules } from '@/content/modules';
import { sectors } from '@/content/sectors';
import { useCases } from '@/content/usecases';
import { metaFor } from '@/lib/metadata';

export const dynamicParams = false;

export function generateStaticParams() {
  return sectors.map((s) => ({ sector: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ sector: string }> }) {
  const { sector } = await params;
  return metaFor(`/solutions/${sector}`);
}

export default async function Page({ params }: { params: Promise<{ sector: string }> }) {
  const { sector } = await params;
  const s = sectors.find((x) => x.slug === sector);
  if (!s) notFound();
  const related = modules.filter((m) => s.modules.includes(m.slug));
  return (
    <>
      <PageShell
        path={`/solutions/${s.slug}`}
        eyebrow="Solutions"
        title={s.title}
        intro={s.headline}
      >
        <section className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <h2 className="text-xl font-bold">The problem</h2>
            <p className="mt-2 text-lg text-muted">{s.problem}</p>
            <h2 className="mt-8 text-xl font-bold">What teams do with CodeBravo.ng</h2>
            <ul className="mt-3 space-y-2.5">
              {s.useCases.map((u) => (
                <li key={u} className="flex gap-2">
                  <span className="text-brand" aria-hidden="true">
                    ✓
                  </span>
                  {u}
                </li>
              ))}
            </ul>
          </div>
          <div className="card">
            <p className="eyebrow">Example</p>
            <h2 className="mt-1 text-xl font-bold">{s.scenario.title}</h2>
            <ol className="mt-4 space-y-3">
              {s.scenario.steps.map((st, i) => (
                <li key={st} className="reveal flex gap-3">
                  <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-brand-soft text-sm font-bold text-brand">
                    {i + 1}
                  </span>
                  <span>{st}</span>
                </li>
              ))}
            </ol>
            <p className="mt-4 text-xs text-muted">
              Based on sample data from the demo organisation.
            </p>
          </div>
        </section>
        {related.length > 0 && (
          <section>
            <SectionHead title="Modules that fit" />
            <div className="flex flex-wrap gap-3">
              {related.map((m) => (
                <Link
                  key={m.slug}
                  href={`/modules/${m.slug}`}
                  className="card card-hover !py-4 font-semibold"
                >
                  {m.title} →
                </Link>
              ))}
            </div>
          </section>
        )}
        {useCases.some((x) => x.sectorSlug === s.slug) && (
          <section>
            <SectionHead
              title="Use cases"
              intro="Realistic scenarios with real locations and nearby facilities."
            />
            <div className="flex flex-wrap gap-3">
              {useCases
                .filter((x) => x.sectorSlug === s.slug)
                .map((x) => (
                  <Link
                    key={x.slug}
                    href={`/use-cases/${x.slug}`}
                    className="card card-hover !py-4 font-semibold"
                  >
                    {x.title}
                  </Link>
                ))}
            </div>
          </section>
        )}
        <nav aria-label="Other solutions" className="flex flex-wrap gap-2">
          {sectors
            .filter((x) => x.slug !== s.slug)
            .map((x) => (
              <Link key={x.slug} href={`/solutions/${x.slug}`} className="badge !py-2">
                {x.title}
              </Link>
            ))}
        </nav>
      </PageShell>
      <CtaBand />
    </>
  );
}
