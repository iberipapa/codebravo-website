import Link from 'next/link';
import { CtaBand } from '@/components/Blocks';
import { DataAttribution } from '@/components/DataAttribution';
import { PageShell, SectionHead } from '@/components/PageShell';
import { useCases } from '@/content/usecases';
import { institutionsIn, nearbyByScenario, totals } from '@/data';
import { metaFor } from '@/lib/metadata';

export const metadata = metaFor('/use-cases');

const nf = new Intl.NumberFormat('en-NG');

export default function Page() {
  return (
    <>
      <PageShell
        path="/use-cases"
        eyebrow="Use cases"
        title="Six realistic Nigerian scenarios, built on real place data"
        intro="Each scenario names a real location, the nearest hospitals and clinics from open health data, and the education context of the state. The incidents are fictional. The places are not."
      >
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {useCases.map((u) => {
            const near = nearbyByScenario[u.slug];
            return (
              <li key={u.slug} className="card card-hover reveal">
                <p className="eyebrow">{u.sector}</p>
                <h2 className="mt-2 text-lg font-bold">
                  <Link href={`/use-cases/${u.slug}`} className="after:absolute after:inset-0">
                    {u.title}
                  </Link>
                </h2>
                <p className="mt-1 text-sm text-muted">
                  {u.place} · {u.stateLabel}
                </p>
                <p className="mt-3 text-sm">{u.summary}</p>
                <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <dt className="text-xs text-muted">Medical facilities nearby</dt>
                    <dd className="font-bold tabular-nums">
                      {nf.format(near?.totalWithinRadius ?? 0)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted">
                      Institutions in {u.state === 'FCT' ? 'FCT' : `${u.state} State`}
                    </dt>
                    <dd className="font-bold tabular-nums">{institutionsIn(u.state).total}</dd>
                  </div>
                </dl>
                <p className="mt-4 text-sm font-semibold text-brand">See the scenario →</p>
              </li>
            );
          })}
        </ul>

        <section>
          <SectionHead
            eyebrow="Behind the scenarios"
            title="Data your team would otherwise search for under pressure"
            intro="The platform keeps Nigerian reference data in its own database, so location, institution and facility lookups are instant."
          />
          <div className="grid gap-4 md:grid-cols-3">
            {[
              [
                nf.format(totals.facilities),
                'health facilities listed',
                'Hospitals, clinics, primary health centres, diagnostic centres and blood banks across every state.',
              ],
              [
                nf.format(totals.institutions),
                'tertiary institutions',
                'Universities, polytechnics and colleges of education, with faculties where published.',
              ],
              [
                String(totals.states),
                'states including the FCT',
                'With capitals, zones and local government areas for location fields.',
              ],
            ].map(([n, l, d]) => (
              <div key={l} className="card reveal">
                <p className="text-4xl font-extrabold tabular-nums text-brand">{n}</p>
                <p className="mt-1 font-semibold">{l}</p>
                <p className="mt-2 text-sm text-muted">{d}</p>
              </div>
            ))}
          </div>
          <p className="mt-5">
            <Link href="/coverage" className="font-semibold text-brand underline">
              Explore coverage by state
            </Link>
          </p>
        </section>

        <DataAttribution />
      </PageShell>
      <CtaBand />
    </>
  );
}
