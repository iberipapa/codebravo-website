import { attendees, incidents } from '@/content/seed';

export type ChartPoint = { label: string; value: number };
export type ChartData = {
  title: string;
  desc: string;
  unit: string;
  source: string;
  points: ChartPoint[];
};

/** Real seed values: three incidents, alert to on-scene minutes. */
export const responseByIncident: ChartData = {
  title: 'Response time by incident (minutes)',
  desc: 'Minutes from alert to arrival for the three sample incidents.',
  unit: 'min',
  source: 'Sample seed data',
  points: incidents.map((i) => ({
    label: i.ref.replace('INC-2024-', '#'),
    value: i.responseMinutes,
  })),
};

/** Equipment status distribution from the seed: 4 serviceable, 1 under repair. */
export const equipmentStatus: ChartData = {
  title: 'Equipment status',
  desc: 'Four items serviceable and one under repair in the sample organisation.',
  unit: 'items',
  source: 'Sample seed data',
  points: [
    { label: 'Serviceable', value: 4 },
    { label: 'Under repair', value: 1 },
  ],
};

/** Attendance cost by responder for INC-2024-001. */
export const costByResponder: ChartData = {
  title: 'Attendance cost by responder (₦)',
  desc: 'Attendance cost per responder for the sample building collapse incident.',
  unit: '₦',
  source: 'Sample seed data',
  points: attendees.map((a) => ({ label: a.name.split(' ')[0] ?? a.name, value: a.cost })),
};

/** Illustrative trend shaped like the incidents-over-time analytics response. */
export const incidentsOverTime: ChartData = {
  title: 'Incidents per month',
  desc: 'Illustrative monthly incident counts, shaped like the analytics response.',
  unit: 'incidents',
  source: 'Illustrative',
  points: [
    { label: 'Jan', value: 6 },
    { label: 'Feb', value: 8 },
    { label: 'Mar', value: 5 },
    { label: 'Apr', value: 9 },
    { label: 'May', value: 7 },
    { label: 'Jun', value: 11 },
  ],
};

/** Illustrative qualification compliance, shaped like the compliance analytics response. */
export const compliance: ChartData = {
  title: 'Qualification compliance (%)',
  desc: 'Illustrative share of members holding a valid qualification, by qualification.',
  unit: '%',
  source: 'Illustrative',
  points: [
    { label: 'Rope rescue', value: 92 },
    { label: 'First aid', value: 78 },
    { label: 'Swiftwater', value: 85 },
    { label: 'HazMat ops', value: 96 },
  ],
};
