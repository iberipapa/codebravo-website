export type Module = {
  slug: 'hazmat' | 'k9' | 'lost-person' | 'flood';
  title: string;
  tagline: string;
  summary: string;
  capabilities: string[];
  workflow: string[];
  sample: string;
};

export const modules: Module[] = [
  {
    slug: 'hazmat',
    title: 'HazMat',
    tagline: 'Hazardous materials cases, tied to the incident.',
    summary: 'Case management for hazardous materials incidents, attached to the incident record.',
    capabilities: [
      'A HazMat case attached to any incident',
      'Materials involved recorded on the case',
      'Samples taken and tracked',
      'Air monitoring readings',
      'Formal case close-out',
    ],
    workflow: [
      'Incident logged',
      'Open HazMat case',
      'Record materials and samples',
      'Log air monitoring',
      'Close case with the incident',
    ],
    sample:
      'Sample: Chemical Spill, Apapa Wharf (INC-2024-003, CRITICAL) with a HazMat case and a multi-gas detector assigned.',
  },
  {
    slug: 'k9',
    title: 'K9 Units',
    tagline: 'Dogs, handlers and deployments in one record.',
    summary: 'Operational dogs, handlers, certifications and deployment history.',
    capabilities: [
      'Dog profile: breed, date of birth, sex, status',
      'Certifications with expiry dates',
      'Disciplines such as trailing and area search',
      'Handler assignments over time',
      'Deployment to activities and retirement',
    ],
    workflow: [
      'Register dog',
      'Assign handler',
      'Track certifications',
      'Deploy to an activity',
      'Retire when service ends',
    ],
    sample:
      'Sample: Rex, a German Shepherd trained in trailing and area search, with a handler and a trailing certificate.',
  },
  {
    slug: 'lost-person',
    title: 'Lost Person',
    tagline: 'Search and rescue case support.',
    summary: 'Search and rescue support using lost person behaviour.',
    capabilities: [
      'A lost-person case attached to an incident',
      'Subject profiles for the missing person',
      'Case outcome recording',
      'Team tasking through the incident',
    ],
    workflow: [
      'Incident logged',
      'Open case',
      'Build subject profile',
      'Task search teams',
      'Record outcome',
    ],
    sample: 'Use it alongside K9 units for trailing and area search.',
  },
  {
    slug: 'flood',
    title: 'Flood Response',
    tagline: 'From river readings to evacuation.',
    summary: 'Coordinate flood response operations, from drills to live events.',
    capabilities: [
      'Flood reference data for planning',
      'Water level readings over time',
      'Affected infrastructure records',
      'Evacuation records',
      'Boats, pumps and supplies from logistics',
    ],
    workflow: [
      'Open flood case',
      'Log water readings',
      'Record infrastructure impact',
      'Track evacuation',
      'Close and report',
    ],
    sample:
      'Sample: Lekki Flooding rescue and the Annual Flood Response Drill at the Ogun River basin.',
  },
];
