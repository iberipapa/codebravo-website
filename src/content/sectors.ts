export type Sector = {
  slug: string;
  title: string;
  headline: string;
  useCases: string[];
};

export const sectors: Sector[] = [
  {
    slug: 'emergency-services',
    title: 'Emergency services',
    headline: 'Coordinate response teams from alert to after-action report.',
    useCases: [
      'Log incidents and call out the on-call team',
      'Track rescue equipment, boats and pumps',
      'Record attendance and cost per activity',
    ],
  },
  {
    slug: 'security-agencies',
    title: 'Security agencies',
    headline: 'Keep rosters, sites and equipment accountable.',
    useCases: ['Roster members by site', 'Run exercises and drills', 'Audit who did what and when'],
  },
  {
    slug: 'facility-management',
    title: 'Facility management',
    headline: 'Inspect, repair and report across every site.',
    useCases: [
      'Schedule equipment inspections',
      'Track repairs to completion',
      'Report health and safety issues',
    ],
  },
  {
    slug: 'schools-and-estates',
    title: 'Schools and estates',
    headline: 'Be ready for fire drills, first aid and community safety.',
    useCases: [
      'Plan drills and safety workshops',
      'Track first aid qualifications',
      'Notify staff by SMS or WhatsApp',
    ],
  },
  {
    slug: 'ngos-and-volunteers',
    title: 'NGOs and volunteer units',
    headline: 'Start free and grow into more teams and sites.',
    useCases: [
      'Manage volunteers and availability',
      'Record events and attendance',
      'Share notices on the team whiteboard',
    ],
  },
  {
    slug: 'oil-and-gas',
    title: 'Oil, gas and industrial',
    headline: 'Prepare for hazardous incidents with specialist modules.',
    useCases: [
      'Manage HazMat cases',
      'Keep emergency response teams certified',
      'Maintain gas detection and safety equipment',
    ],
  },
];
