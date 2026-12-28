// Fictional sample data modelled on the platform's demo seed (Lagos State Emergency
// Management Agency). Shown on the website as sample data only; no live API is called.

export const demoOrg = {
  name: 'Lagos State Emergency Management Agency',
  plan: 'PREMIUM',
  teams: ['Alpha Response Unit', 'Bravo Water Rescue', 'Charlie HazMat'],
  sites: [
    'Alausa Command Centre',
    'Victoria Island Substation',
    'Ikorodu Forward Base',
    'Lekki Equipment Depot',
  ],
  members: 15,
  operational: 12,
  nonOperational: 3,
} as const;

export type Severity = 'CRITICAL' | 'HIGH' | 'MEDIUM';

export const incidents = [
  {
    ref: 'INC-2024-001',
    title: 'Building Collapse, Ikoyi',
    severity: 'HIGH' as Severity,
    status: 'CLOSED',
    alerted: '08:15',
    onScene: '08:45',
    responseMinutes: 30,
    team: 'Alpha Response Unit',
  },
  {
    ref: 'INC-2024-002',
    title: 'Lekki Flooding, Residential Rescue',
    severity: 'MEDIUM' as Severity,
    status: 'CLOSED',
    alerted: '13:45',
    onScene: '14:20',
    responseMinutes: 35,
    team: 'Bravo Water Rescue',
  },
  {
    ref: 'INC-2024-003',
    title: 'Chemical Spill, Apapa Wharf',
    severity: 'CRITICAL' as Severity,
    status: 'OPEN',
    alerted: '10:00',
    onScene: '10:30',
    responseMinutes: 30,
    team: 'Charlie HazMat',
  },
];

export const dashboardMetrics = [
  { key: 'openIncidents', label: 'Open incidents', value: 1 },
  { key: 'activePersonnel', label: 'Active personnel', value: 15 },
  { key: 'activeTeams', label: 'Active teams', value: 3 },
  { key: 'availableEquipment', label: 'Equipment available', value: 4 },
];

export const equipment = [
  { name: 'Hydraulic Rescue Cutter', serial: 'HRC-LG-001', status: 'SERVICEABLE' },
  { name: 'Thermal Imaging Camera', serial: 'TIC-LG-002', status: 'SERVICEABLE' },
  { name: 'Inflatable Rescue Boat', serial: 'IRB-LG-003', status: 'SERVICEABLE' },
  { name: 'Portable Water Pump', serial: 'PWP-LG-004', status: 'UNDER_REPAIR' },
  { name: 'Gas Detector (Multi-Gas)', serial: 'GDM-LG-005', status: 'SERVICEABLE' },
];

export const attendees = [
  { name: 'Chidi Okafor', role: 'Team lead', hours: 10, rate: 2500, cost: 25000 },
  { name: 'Ngozi Eze', role: 'Medic', hours: 9, rate: 2500, cost: 22500 },
  { name: 'Emeka Nwosu', role: 'Rope rescue', hours: 7, rate: 2500, cost: 17500 },
];

export const qualifications = [
  { name: 'Rope Rescue Technician', type: 'TECHNICAL', expires: '2026-03-15' },
  { name: 'First Aid Instructor', type: 'MEDICAL', expires: '2025-08-01' },
  { name: 'Swiftwater Rescue', type: 'TECHNICAL', expires: '2026-06-20' },
  { name: 'HazMat Operations', type: 'SPECIALIST', expires: '2027-01-10' },
];

export const supplies = ['First Aid Kits', 'Sandbags', 'Diesel Fuel'];

export const exercises = ['Annual Flood Response Drill', 'HazMat Decontamination Drill'];

export const k9 = {
  name: 'Rex',
  breed: 'German Shepherd',
  disciplines: ['Trailing', 'Area search'],
};
