import Link from 'next/link';
import { Flag } from '@/components/Flag';
import { OpsConsole } from '@/components/OpsConsole';
import { site } from '@/content/site';

export function Hero() {
  return (
    <section className="hero-dark grid-bg">
      <div className="container-x grid items-center gap-12 py-16 md:py-24 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="badge !border-brand/40 !bg-brand/10 !text-fg">
            <Flag width={20} /> Built in Nigeria, for Nigerian teams
          </p>
          <h1 className="h-display mt-5">
            Command every operation,{' '}
            <span className="text-gradient !bg-gradient-to-r from-white to-brand">
              from first alert to final report.
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted">
            One platform for emergency services, security agencies, facility teams and volunteer
            units. Roster your people, respond to incidents, keep equipment ready and report with
            confidence. Priced in naira.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/signup" className="btn btn-primary">
              Sign up for Free
            </Link>
            <Link href="/contact" className="btn btn-ghost">
              Request a demo
            </Link>
          </div>
          <dl className="mt-10 grid max-w-lg grid-cols-3 gap-3 text-sm">
            {[
              ['4', 'Specialist modules'],
              ['SMS · Email · WhatsApp', 'Alert channels'],
              ['₦150,000', 'Premium per month'],
            ].map(([v, l]) => (
              <div key={l}>
                <dt className="text-xs text-muted">{l}</dt>
                <dd className="mt-0.5 font-bold">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="flex justify-center lg:justify-end">
          <OpsConsole />
        </div>
      </div>
      <span className="sr-only-x">{site.description}</span>
    </section>
  );
}
