import Link from 'next/link';
import { ArchitectureDiagram } from '@/components/ArchitectureDiagram';
import { CtaBand, FaqList, ModuleGrid, OfferingGrid } from '@/components/Blocks';
import { BarChart, DonutChart, LineChart } from '@/components/Charts';
import { DemoTour } from '@/components/DemoTour';
import { Hero } from '@/components/Hero';
import { JsonLd } from '@/components/JsonLd';
import { PlanCards } from '@/components/PricingTable';
import { SectionHead } from '@/components/PageShell';
import { costByType, readiness, responseTrend } from '@/content/demo-sample';
import { faqLd, softwareLd } from '@/lib/jsonld';
import { metaFor } from '@/lib/metadata';

export const metadata = metaFor('/');

export default function Home() {
  return (
    <>
      <Hero />
      <div className="container-x space-y-20">
        <section aria-labelledby="what">
          <SectionHead
            title="One platform for the whole operation"
            intro="Six connected capabilities, from the roster to the report."
          />
          <OfferingGrid />
          <p className="mt-4">
            <Link href="/features" className="font-semibold text-brand underline">
              Explore all features
            </Link>
          </p>
        </section>

        <section aria-labelledby="tour">
          <SectionHead
            title="See an incident from alert to report"
            intro="A 20-second tour with sample data. Use the controls or arrow keys."
          />
          <DemoTour />
        </section>

        <section aria-labelledby="insight">
          <SectionHead
            title="Decisions backed by your own records"
            intro="Dashboards built from the activity, equipment and cost data you already capture."
          />
          <div className="grid gap-4 md:grid-cols-3">
            <LineChart data={responseTrend} />
            <BarChart data={readiness} />
            <DonutChart data={costByType} />
          </div>
        </section>

        <section aria-labelledby="modules">
          <SectionHead
            title="Specialist modules for high-risk work"
            intro="Add only the capabilities you need. Each attaches to your incident records."
          />
          <ModuleGrid />
        </section>

        <section aria-labelledby="arch">
          <SectionHead
            title="Built to keep customers separate"
            intro="A modular platform where every record belongs to one organisation."
          />
          <div className="grid gap-6 lg:grid-cols-2">
            <ArchitectureDiagram />
            <div className="card self-start">
              <h3 className="font-bold">Your data stays yours</h3>
              <ul className="mt-3 list-inside list-disc space-y-1 text-muted">
                <li>Isolation enforced in the app and in the database</li>
                <li>Staff need your approval for support access</li>
                <li>Every support action is logged</li>
              </ul>
              <Link
                href="/security"
                className="mt-4 inline-block font-semibold text-brand underline"
              >
                Read the security overview
              </Link>
            </div>
          </div>
        </section>

        <section aria-labelledby="pricing">
          <SectionHead
            title="Simple pricing in naira"
            intro="Start free. Upgrade when your team grows."
          />
          <PlanCards />
        </section>

        <section aria-labelledby="faq">
          <SectionHead title="Common questions" />
          <FaqList limit={5} />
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
