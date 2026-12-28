import { notFound } from 'next/navigation';
import { CtaBand } from '@/components/Blocks';
import { PageShell } from '@/components/PageShell';
import { sectors } from '@/content/sectors';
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
  return (
    <>
      <PageShell path={`/solutions/${s.slug}`} title={s.title} intro={s.headline}>
        <ul className="grid gap-4 md:grid-cols-3">
          {s.useCases.map((u) => (
            <li key={u} className="card reveal">
              {u}
            </li>
          ))}
        </ul>
        <nav aria-label="Other solutions" className="flex flex-wrap gap-2">
          {sectors
            .filter((x) => x.slug !== s.slug)
            .map((x) => (
              <a key={x.slug} href={`/solutions/${x.slug}`} className="btn btn-ghost">
                {x.title}
              </a>
            ))}
        </nav>
      </PageShell>
      <CtaBand />
    </>
  );
}
