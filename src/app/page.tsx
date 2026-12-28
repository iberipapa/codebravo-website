import Link from 'next/link';
import { ArchitectureDiagram } from '@/components/ArchitectureDiagram';
import { ApiTheater } from '@/components/ApiTheater';
import { CtaBand, FaqList, ModuleGrid, NigeriaBand, OfferingGrid } from '@/components/Blocks';
import { BarChart, DonutChart, LineChart } from '@/components/Charts';
import { DemoTour } from '@/components/DemoTour';
import { GatePipeline } from '@/components/GatePipeline';
import { Hero } from '@/components/Hero';
import { JsonLd } from '@/components/JsonLd';
import { ProspectJourney } from '@/components/Journeys';
import { SectionHead } from '@/components/PageShell';
import { PlanCards } from '@/components/PricingTable';
import { Ticker } from '@/components/Ticker';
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

        <section aria-labelledby="gates">
          <SectionHead
            eyebrow="Behind every request"
            title="See how the platform decides, protects and recovers"
            intro="Live examples of dashboard responses, background reports, safe retries, tenant isolation and clear errors."
          />
          <ApiTheater />
          <div className="mt-8">
            <GatePipeline />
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

        <section aria-labelledby="start">
          <SectionHead
            eyebrow="Get started"
            title="Every sign-up is reviewed by a person"
            intro="Free access is not an instant account. We review each request, confirm what you need, then send a secure invitation."
          />
          <ProspectJourney />
          <p className="mt-5">
            <Link href="/signup" className="btn btn-primary">
              Sign up for Free
            </Link>
          </p>
        </section>

        <section aria-labelledby="arch">
          <SectionHead
            eyebrow="Built to separate customers"
            title="A modular platform where every record belongs to one organisation"
            intro="Core domains, paid specialist modules and shared platform services, with strict boundaries between them."
          />
          <div className="grid gap-6 lg:grid-cols-2">
            <ArchitectureDiagram />
            <NigeriaBand />
          </div>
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
