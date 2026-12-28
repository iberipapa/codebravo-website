import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CtaBand } from '@/components/Blocks';
import { PageShell, SectionHead } from '@/components/PageShell';
import { modules } from '@/content/modules';
import { metaFor } from '@/lib/metadata';

export const dynamicParams = false;

export function generateStaticParams() {
  return modules.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return metaFor(`/modules/${slug}`);
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const m = modules.find((x) => x.slug === slug);
  if (!m) notFound();
  return (
    <>
      <PageShell
        path={`/modules/${m.slug}`}
        eyebrow="Specialist module"
        title={m.title}
        intro={`${m.tagline} ${m.summary}`}
      >
        <section className="grid gap-6 lg:grid-cols-2">
          <div className="card">
            <h2 className="text-xl font-bold">What it does</h2>
            <ul className="mt-4 space-y-2.5">
              {m.capabilities.map((c) => (
                <li key={c} className="flex gap-2">
                  <span className="text-brand" aria-hidden="true">
                    ✓
                  </span>
                  {c}
                </li>
              ))}
            </ul>
            <p className="mt-5 rounded-xl bg-surface-2 p-3 text-sm text-muted">{m.sample}</p>
          </div>
          <div>
            <h2 className="text-xl font-bold">How it flows</h2>
            <ol className="mt-4 space-y-3">
              {m.workflow.map((w, i) => (
                <li key={w} className="reveal flex items-center gap-3">
                  <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-brand font-bold text-brand-fg">
                    {i + 1}
                  </span>
                  <span className="card !p-3 flex-1 font-medium">{w}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>
        <section>
          <SectionHead
            title="Included with Premium and Custom"
            intro="The module opens when your plan includes it and your user has permission. The Free plan covers activities, members and equipment."
          />
          <div className="flex flex-wrap gap-3">
            <Link href="/pricing" className="btn btn-ghost">
              Compare plans
            </Link>
            <Link href="/contact?plan=PREMIUM" className="btn btn-primary">
              Request a demo
            </Link>
          </div>
          <nav aria-label="Other modules" className="mt-8 flex flex-wrap gap-2">
            {modules
              .filter((x) => x.slug !== m.slug)
              .map((x) => (
                <Link key={x.slug} href={`/modules/${x.slug}`} className="badge !py-2">
                  {x.title}
                </Link>
              ))}
          </nav>
        </section>
      </PageShell>
      <CtaBand />
    </>
  );
}
