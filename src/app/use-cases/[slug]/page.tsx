import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CtaBand } from '@/components/Blocks';
import { DataAttribution } from '@/components/DataAttribution';
import { NearbyMap } from '@/components/NearbyMap';
import { PageShell, SectionHead } from '@/components/PageShell';
import { findUseCase, useCases } from '@/content/usecases';
import {
  findInstitution,
  institutionsIn,
  nearbyByScenario,
  stateFacilities,
  typeLabel,
} from '@/data';
import { metaFor } from '@/lib/metadata';

export const dynamicParams = false;

export function generateStaticParams() {
  return useCases.map((u) => ({ slug: u.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return metaFor(`/use-cases/${slug}`);
}

const nf = new Intl.NumberFormat('en-NG');

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const u = findUseCase(slug);
  if (!u) notFound();
  const near = nearbyByScenario[u.slug];
  const inst = institutionsIn(u.state);
  const named = u.institution ? findInstitution(u.institution) : undefined;
  const sf = stateFacilities[u.state];

  return (
    <>
      <PageShell
        path={`/use-cases/${u.slug}`}
        eyebrow={`${u.sector} · ${u.stateLabel}`}
        title={u.title}
        intro={`${u.summary} Location: ${u.place}, ${u.lga}.`}
        actions={
          <>
            <Link href="/contact?plan=PREMIUM" className="btn btn-primary">
              Request a demo
            </Link>
            <Link href={`/solutions/${u.sectorSlug}`} className="btn btn-ghost">
              {u.sector} solutions
            </Link>
          </>
        }
      >
        <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <h2 className="text-xl font-bold">The situation</h2>
            <p className="mt-2 text-lg text-muted">{u.situation}</p>
            <h2 className="mt-8 text-xl font-bold">How CodeBravo.ng handles it</h2>
            <ol className="mt-4 space-y-3">
              {u.steps.map((s, i) => (
                <li key={s.title} className="reveal flex gap-3">
                  <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-brand font-bold text-brand-fg">
                    {i + 1}
                  </span>
                  <span className="card !p-3 flex-1">
                    <strong>{s.title}</strong>
                    <br />
                    <span className="text-sm text-muted">{s.detail}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <aside className="space-y-4 self-start">
            <div className="card">
              <p className="eyebrow">Plan and modules</p>
              <p className="mt-2 font-semibold">{u.plan}</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {u.modules.map((m) => (
                  <li key={m} className="badge !py-1.5 !text-fg">
                    {m}
                  </li>
                ))}
              </ul>
            </div>
            <div className="card">
              <p className="eyebrow">What you get</p>
              <ul className="mt-3 space-y-2 text-sm">
                {u.outcomes.map((o) => (
                  <li key={o} className="flex gap-2">
                    <span className="text-brand" aria-hidden="true">
                      ✓
                    </span>
                    {o}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </section>

        {near && (
          <section>
            <SectionHead
              eyebrow="Proximity"
              title={`Medical facilities near ${u.place}`}
              intro={`${nf.format(near.totalWithinRadius)} mapped facilities lie within the search radius: ${near.hospitals} hospitals, ${near.clinics} clinics and ${near.diagnostic} diagnostic centres. Hover or focus a row to find it on the plot.`}
            />
            <NearbyMap place={u.place} items={near.items} total={near.totalWithinRadius} />
          </section>
        )}

        <section>
          <SectionHead eyebrow="Local context" title={`${u.stateLabel} at a glance`} />
          <div className="grid gap-4 md:grid-cols-3">
            <div className="card reveal">
              <p className="text-4xl font-extrabold tabular-nums text-brand">
                {nf.format(sf?.total ?? 0)}
              </p>
              <p className="mt-1 font-semibold">listed health facilities</p>
              <p className="mt-1 text-sm text-muted">
                {nf.format(sf?.hospitals ?? 0)} hospitals, {nf.format(sf?.clinics ?? 0)} clinics and
                maternity homes, {nf.format(sf?.primary ?? 0)} primary health centres.
              </p>
            </div>
            <div className="card reveal">
              <p className="text-4xl font-extrabold tabular-nums text-brand">{inst.total}</p>
              <p className="mt-1 font-semibold">tertiary institutions</p>
              <p className="mt-1 text-sm text-muted">
                {(Object.keys(inst.byType) as (keyof typeof inst.byType)[])
                  .filter((k) => inst.byType[k] > 0)
                  .map((k) => `${inst.byType[k]} ${typeLabel[k].toLowerCase()}`)
                  .join(', ')}
                .
              </p>
            </div>
            {named ? (
              <div className="card reveal">
                <p className="text-4xl font-extrabold tabular-nums text-brand">{named.faculties}</p>
                <p className="mt-1 font-semibold">{named.name}</p>
                <p className="mt-1 text-sm text-muted">
                  {named.category} university{named.year ? `, established ${named.year}` : ''}.
                  Faculties include {named.facultyNames.slice(0, 4).join(', ')}.
                </p>
              </div>
            ) : (
              <div className="card reveal">
                <p className="text-4xl font-extrabold tabular-nums text-brand">{u.lga}</p>
                <p className="mt-1 font-semibold">local government area</p>
                <p className="mt-1 text-sm text-muted">
                  Location fields in CodeBravo.ng use state and local government area from the
                  reference data.
                </p>
              </div>
            )}
          </div>
        </section>

        <nav aria-label="Other use cases" className="flex flex-wrap gap-2">
          {useCases
            .filter((x) => x.slug !== u.slug)
            .map((x) => (
              <Link key={x.slug} href={`/use-cases/${x.slug}`} className="badge !py-2">
                {x.title}
              </Link>
            ))}
        </nav>
        <DataAttribution />
      </PageShell>
      <CtaBand />
    </>
  );
}
