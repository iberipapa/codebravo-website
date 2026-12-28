// Fictional sample data modelled on the seeded demo organisation. No live API is called.
export type DemoStep = {
  id: 'incident' | 'notify' | 'availability' | 'equipment' | 'cost' | 'report';
  title: string;
  caption: string;
};

export const demoSteps: DemoStep[] = [
  {
    id: 'incident',
    title: 'Incident created',
    caption: 'A building collapse is logged with location and severity.',
  },
  {
    id: 'notify',
    title: 'On-call team notified',
    caption: 'Alpha Response is alerted by SMS and WhatsApp.',
  },
  {
    id: 'availability',
    title: 'Members confirm',
    caption: 'Responders confirm availability in seconds.',
  },
  {
    id: 'equipment',
    title: 'Equipment assigned',
    caption: 'Rescue cutter and thermal camera are allocated.',
  },
  {
    id: 'cost',
    title: 'Attendance and cost',
    caption: 'Hours and costs are recorded as work happens.',
  },
  { id: 'report', title: 'Report generated', caption: 'A report is ready for review and audit.' },
];

export const demoMembers = [
  { name: 'Chinedu O.', role: 'Team lead', ok: true },
  { name: 'Aisha B.', role: 'Medic', ok: true },
  { name: 'Tunde A.', role: 'Rope rescue', ok: true },
  { name: 'Ngozi E.', role: 'Driver', ok: false },
];

export const demoEquipment = [
  { name: 'Rescue cutter', status: 'Assigned' },
  { name: 'Thermal camera', status: 'Assigned' },
  { name: 'Gas detector', status: 'Available' },
];

export const demoCosts = [
  { label: 'Personnel hours', value: 96000 },
  { label: 'Fuel', value: 42000 },
  { label: 'Consumables', value: 18500 },
];

// Illustrative chart data (labelled as such on the page).
export const responseTrend = {
  title: 'Average response time (minutes)',
  desc: 'Illustrative trend showing response time falling over six months.',
  unit: 'min',
  points: [
    { label: 'Jan', value: 22 },
    { label: 'Feb', value: 20 },
    { label: 'Mar', value: 18 },
    { label: 'Apr', value: 15 },
    { label: 'May', value: 13 },
    { label: 'Jun', value: 11 },
  ],
};

export const readiness = {
  title: 'Equipment readiness by category (%)',
  desc: 'Illustrative share of equipment that is ready for use, by category.',
  unit: '%',
  points: [
    { label: 'Rescue', value: 92 },
    { label: 'Medical', value: 88 },
    { label: 'Water', value: 76 },
    { label: 'HazMat', value: 84 },
    { label: 'Comms', value: 95 },
  ],
};

export const costByType = {
  title: 'Attendance cost by activity type',
  desc: 'Illustrative split of attendance cost between incidents, exercises and events.',
  unit: '%',
  points: [
    { label: 'Incidents', value: 58 },
    { label: 'Exercises', value: 29 },
    { label: 'Events', value: 13 },
  ],
};
