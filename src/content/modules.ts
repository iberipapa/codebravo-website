export type Module = {
  slug: 'hazmat' | 'k9' | 'lost-person' | 'flood';
  title: string;
  summary: string;
  capabilities: string[];
};

export const modules: Module[] = [
  {
    slug: 'hazmat',
    title: 'HazMat',
    summary: 'Case management for hazardous materials incidents, attached to the incident record.',
    capabilities: [
      'Cases linked to incidents',
      'Decontamination exercises',
      'Gas detection equipment',
    ],
  },
  {
    slug: 'k9',
    title: 'K9 Units',
    summary: 'Operational dogs, handlers, certifications and deployment history.',
    capabilities: ['Dog and handler records', 'Certification tracking', 'Deployment history'],
  },
  {
    slug: 'lost-person',
    title: 'Lost Person',
    summary: 'Search and rescue support using lost person behaviour.',
    capabilities: ['Cases linked to incidents', 'Search planning support', 'Team tasking'],
  },
  {
    slug: 'flood',
    title: 'Flood Response',
    summary: 'Coordinate flood response operations, from drills to live events.',
    capabilities: [
      'Flood operations records',
      'Water rescue teams and boats',
      'Pumps and supplies',
    ],
  },
];
