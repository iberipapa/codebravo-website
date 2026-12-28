import { CtaBand, OfferingGrid } from '@/components/Blocks';
import { BarChart } from '@/components/Charts';
import { PageShell, SectionHead } from '@/components/PageShell';
import { compliance } from '@/content/charts';
import { attendanceStates } from '@/content/journeys';
import { metaFor } from '@/lib/metadata';

export const metadata = metaFor('/features');

const analytics = [
  ['Incidents over time', 'Counts by day, week or month for any date range.'],
  ['Attendance', 'Totals, average attendance and a split by attendance status.'],
  ['Response duration', 'Average, median, 90th and 95th percentile minutes from alert to arrival.'],
  ['Equipment use', 'Status distribution and the most-used equipment.'],
  [
    'Qualification compliance',
    'Share of members who are current, and what expires within 30 days.',
  ],
  ['Cost trends', 'Total and average cost per period.'],
];

const dashboard = [
  ['Open incidents', 'Incidents that are not closed, completed or cancelled.'],
  ['Active personnel', 'Members who are currently active in the organisation or team.'],
  ['Active teams', 'Teams in service.'],
  ['Available equipment', 'Serviceable or available items across the organisation.'],
];

export default function Page() {
  return (
    <>
      <PageShell
        path="/features"
        eyebrow="Features"
        title="Everything an operational team does, in one connected system"
        intro="From who is on call to what the response cost, each capability shares the same records, so nothing is typed twice."
      >
        <OfferingGrid detailed />

        <section>
          <SectionHead
            eyebrow="Activities"
            title="Attendance with seven clear states"
            intro="Know exactly where every responder stands, from the first request to the final record."
          />
          <ol className="flex flex-wrap gap-2" aria-label="Attendance states in order">
            {attendanceStates.map((s, i) => (
              <li key={s} className="badge !py-1.5">
                <span className="text-brand">{i + 1}</span> {s.replace(/_/g, ' ')}
              </li>
            ))}
          </ol>
        </section>

        <section>
          <SectionHead
            eyebrow="Intelligence"
            title="A dashboard for now, analytics for trends, reports for the record"
            intro="Dashboards answer what is happening. Analytics answer how you are doing. Reports give you a file to share."
          />
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="card">
              <h3 className="font-bold">Dashboard</h3>
              <ul className="mt-3 space-y-3 text-sm">
                {dashboard.map(([t, d]) => (
                  <li key={t}>
                    <strong>{t}</strong>
                    <br />
                    <span className="text-muted">{d}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="card">
              <h3 className="font-bold">Analytics</h3>
              <ul className="mt-3 space-y-3 text-sm">
                {analytics.map(([t, d]) => (
                  <li key={t}>
                    <strong>{t}</strong>
                    <br />
                    <span className="text-muted">{d}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-4">
              <div className="card">
                <h3 className="font-bold">Reports</h3>
                <p className="mt-2 text-sm text-muted">
                  Six report types matching the analytics above, delivered as{' '}
                  <strong className="text-fg">PDF</strong>, <strong className="text-fg">CSV</strong>{' '}
                  or <strong className="text-fg">Excel</strong>. Reports are queued and generated in
                  the background, and each has a status you can follow.
                </p>
              </div>
              <BarChart data={compliance} max={100} />
            </div>
          </div>
        </section>
      </PageShell>
      <CtaBand />
    </>
  );
}
