import Link from 'next/link';
import { CtaBand, FaqList, ModuleGrid, NigeriaBand, OfferingGrid } from '@/components/Blocks';
import { BarChart, DonutChart, LineChart } from '@/components/Charts';
import { DemoTour } from '@/components/DemoTour';
import { Hero } from '@/components/Hero';
import { JsonLd } from '@/components/JsonLd';
import { SectionHead } from '@/components/PageShell';
import { PlanCards } from '@/components/PricingTable';
import { NearbyMap } from '@/components/NearbyMap';
import { Ticker } from '@/components/Ticker';
import { useCases } from '@/content/usecases';
import { nearbyByScenario, totals } from '@/data';
import {
  costByResponder,
  equipmentStatus,
  incidentsOverTime,
  responseByIncident,
} from '@/content/charts';
import { faqLd, softwareLd } from '@/lib/jsonld';
import { metaFor } from '@/lib/metadata';

export const metadata = metaFor('/');

export default function Home() {
  return (
    <>
      <Hero />
      <Ticker />
      <div className="container-x mt-20 space-y-28">
        <section aria-labelledby="what">
          <SectionHead
            eyebrow="The platform"
            title="One platform for the whole operation"
            intro="Eight connected capabilities, from the roster to the report, with no spreadsheets in between."
          />
          <OfferingGrid />
          <p className="mt-5">
            <Link href="/features" className="font-semibold text-brand underline">
              See every feature in detail
            </Link>
          </p>
        </section>

        <section aria-labelledby="tour">
          <SectionHead
            eyebrow="Interactive demo"
            title="Follow one incident from alert to report"
            intro="A building collapse in Ikoyi, using sample data from our demo organisation. Step through it or let it play."
          />
          <DemoTour />
        </section>

        <section aria-labelledby="places">
          <SectionHead
            eyebrow="Real places"
            title="Nearest care on screen, before the crews arrive"
            intro={`Pick a scenario and see the closest hospitals, clinics and diagnostic centres around a real Nigerian location, drawn from ${totals.facilities.toLocaleString('en-NG')} listed facilities.`}
          />
          {nearbyByScenario['apapa-chemical-spill'] && (
            <NearbyMap
              place="Apapa Wharf, Lagos"
              items={nearbyByScenario['apapa-chemical-spill'].items}
              total={nearbyByScenario['apapa-chemical-spill'].totalWithinRadius}
            />
          )}
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {useCases.slice(0, 3).map((u) => (
              <li key={u.slug} className="card card-hover reveal">
                <p className="eyebrow">{u.stateLabel}</p>
                <h3 className="mt-2 font-bold">
                  <Link href={`/use-cases/${u.slug}`} className="after:absolute after:inset-0">
                    {u.title}
                  </Link>
                </h3>
                <p className="mt-1 text-sm text-muted">{u.summary}</p>
              </li>
            ))}
          </ul>
          <p className="mt-5 flex flex-wrap gap-4">
            <Link href="/use-cases" className="font-semibold text-brand underline">
              All six use cases
            </Link>
            <Link href="/coverage" className="font-semibold text-brand underline">
              Explore coverage by state
            </Link>
          </p>
        </section>
        <section aria-labelledby="insight">
          <SectionHead
            eyebrow="Insight"
            title="Your records become answers"
            intro="Every chart below is shaped like a real analytics response: incidents over time, response duration, equipment status and cost."
          />
          <div className="grid gap-4 md:grid-cols-2">
            <BarChart data={responseByIncident} max={60} />
            <DonutChart data={equipmentStatus} center="4/5" />
            <BarChart data={{ ...costByResponder }} />
            <LineChart data={incidentsOverTime} />
          </div>
        </section>

        <section aria-labelledby="modules">
          <SectionHead
            eyebrow="Specialist modules"
            title="Depth where the stakes are highest"
            intro="HazMat, K9, Lost Person and Flood Response attach to the incident you are already running."
          />
          <ModuleGrid />
        </section>

        <section aria-labelledby="nigeria">
          <NigeriaBand />
        </section>

        <section aria-labelledby="pricing">
          <SectionHead
            eyebrow="Pricing"
            title="Simple pricing in naira"
            intro="Start free. Upgrade when your team grows."
          />
          <PlanCards />
        </section>

        <section aria-labelledby="faq">
          <SectionHead eyebrow="FAQ" title="Common questions" />
          <FaqList limit={6} />
          <p className="mt-4">
            <Link href="/faq" className="font-semibold text-brand underline">
              More questions
            </Link>
          </p>
        </section>
      </div>
      <CtaBand />
      <JsonLd data={[softwareLd(), faqLd()]} />
    </>
  );
}
