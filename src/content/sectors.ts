export type Sector = {
  slug: string;
  title: string;
  headline: string;
  problem: string;
  useCases: string[];
  scenario: { title: string; steps: string[] };
  modules: string[];
};

export const sectors: Sector[] = [
  {
    slug: 'emergency-services',
    title: 'Emergency services',
    headline: 'Coordinate response teams from alert to after-action report.',
    problem:
      "Rosters live in WhatsApp groups, equipment status lives in someone's head, and costs are reconstructed weeks later.",
    useCases: [
      'Log incidents with severity and location, and track alert to on-scene time',
      'Call out the on-call team and see who is attending',
      'Know which equipment is serviceable before you dispatch',
      'Record attendance hours and cost per responder',
    ],
    scenario: {
      title: 'Building collapse, Ikoyi',
      steps: [
        'Incident INC-2024-001 logged as HIGH',
        'Alpha Response Unit called out at 08:15',
        'On scene at 08:45 (30 minutes)',
        'Three responders recorded, cost ₦65,000',
        'Incident closed and report generated',
      ],
    },
    modules: ['k9', 'lost-person', 'flood'],
  },
  {
    slug: 'security-agencies',
    title: 'Security agencies',
    headline: 'Keep rosters, sites and equipment accountable.',
    problem: 'Shifts, sites and kit change daily, and accountability depends on paper registers.',
    useCases: [
      'Roster members by site and team',
      'Run drills and exercises with attendance',
      'Move equipment between sites with a location history',
      'Review who changed what through the audit trail',
    ],
    scenario: {
      title: 'Forward base rotation',
      steps: [
        'Ikorodu Forward Base needs two thermal cameras',
        'Equipment moved from Lekki Depot',
        'History records both sites and the date',
        'Inspection scheduled on arrival',
      ],
    },
    modules: ['k9'],
  },
  {
    slug: 'facility-management',
    title: 'Facility management',
    headline: 'Inspect, repair and report across every site.',
    problem: 'Inspections get missed, repairs stall, and nobody can see overdue work across sites.',
    useCases: [
      'Schedule inspections from reusable templates',
      'Track repairs from request to completion',
      'File health and safety reports with corrective tasks',
      'Report equipment readiness by site',
    ],
    scenario: {
      title: 'Pump under repair',
      steps: [
        'Portable Water Pump marked as under repair',
        'Repair request opened and assigned',
        'Pump is excluded from available equipment',
        'Repair completed, status returns to serviceable',
      ],
    },
    modules: ['hazmat'],
  },
  {
    slug: 'schools-and-estates',
    title: 'Schools and estates',
    headline: 'Be ready for fire drills, first aid and community safety.',
    problem: 'Safety officers need proof that drills happened and first aiders are current.',
    useCases: [
      'Plan fire drills and safety workshops as events and exercises',
      'Track first aid qualifications and renewals',
      'Message staff and residents by SMS or WhatsApp',
      'Pin notices to the team whiteboard',
    ],
    scenario: {
      title: 'Community fire safety workshop',
      steps: [
        'Event EVT-2024-001 scheduled at Surulere Community Centre',
        'Attendees confirmed',
        'Attendance recorded',
        'Report shared with management',
      ],
    },
    modules: [],
  },
  {
    slug: 'ngos-and-volunteers',
    title: 'NGOs and volunteer units',
    headline: 'Start free and grow into more teams and sites.',
    problem:
      'Volunteers come and go, availability is unclear, and funders ask for activity evidence.',
    useCases: [
      'Manage volunteers and their availability',
      'Record events and attendance for funder reports',
      'Keep a simple equipment register',
      'Upgrade to more teams and sites when you grow',
    ],
    scenario: {
      title: 'Abuja CERT Network',
      steps: [
        'Sign up on the Free plan',
        'A person reviews the request',
        'Onboarding invitation arrives',
        'First team, site and three members set up',
      ],
    },
    modules: [],
  },
  {
    slug: 'oil-and-gas',
    title: 'Oil, gas and industrial',
    headline: 'Prepare for hazardous incidents with specialist modules.',
    problem:
      'A spill needs the right people, the right detectors and a clear record for regulators.',
    useCases: [
      'Open HazMat cases on incidents with materials, samples and air monitoring',
      'Keep HazMat operations qualifications current',
      'Run decontamination drills as exercises',
      'Maintain gas detection equipment and inspections',
    ],
    scenario: {
      title: 'Chemical spill, Apapa Wharf',
      steps: [
        'INC-2024-003 logged as CRITICAL',
        'Charlie HazMat on scene in 30 minutes',
        'HazMat case opened and linked',
        'Multi-gas detector assigned',
        'Readings and samples recorded',
      ],
    },
    modules: ['hazmat'],
  },
];
