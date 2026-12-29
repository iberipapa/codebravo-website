export type UseCase = {
  slug: string;
  title: string;
  sector: string;
  state: string;
  stateLabel: string;
  lga: string;
  place: string;
  summary: string;
  situation: string;
  modules: string[];
  plan: string;
  /** Substring used to find the named institution in the tertiary dataset, if the scenario involves one. */
  institution?: string;
  steps: { title: string; detail: string }[];
  outcomes: string[];
  sectorSlug: string;
};

// Scenarios are fictional. Places, institutions and nearby facilities come from open datasets
// (see src/data and scripts/sync-data.mjs). Centre points are approximate.
export const useCases: UseCase[] = [
  {
    slug: 'lagos-campus-drill',
    title: 'Campus evacuation and first-aid drill',
    sector: 'Schools and estates',
    state: 'Lagos',
    stateLabel: 'Lagos State',
    lga: 'Lagos Mainland',
    place: 'University of Lagos, Akoka',
    summary:
      'A campus safety unit plans a drill, proves attendance and knows the nearest care before anything goes wrong.',
    situation:
      'The campus safety unit schedules a semester evacuation drill across faculties. Marshals must be current on first aid, attendance must be on record for the regulator, and the plan must name the closest medical facilities.',
    modules: ['Activities', 'Members', 'Equipment'],
    plan: 'Free or Premium',
    institution: 'University of Lagos',
    sectorSlug: 'schools-and-estates',
    steps: [
      {
        title: 'Plan the exercise',
        detail:
          'Create an exercise with date, assembly points and a reference such as EX-2026-004.',
      },
      {
        title: 'Check qualifications',
        detail:
          'See which marshals hold a current first aid qualification and who expires within 30 days.',
      },
      {
        title: 'Notify and confirm',
        detail: 'Marshals are alerted by SMS or WhatsApp and move from requested to attending.',
      },
      {
        title: 'Know the nearest care',
        detail: 'The plan lists the closest medical centres and hospitals by distance.',
      },
      {
        title: 'Record and report',
        detail:
          'Attendance and hours are captured, then a report is queued for the safety committee.',
      },
    ],
    outcomes: [
      'Attendance proof per marshal',
      'Expiring first aid qualifications flagged',
      'One page of nearest medical facilities for the drill brief',
    ],
  },
  {
    slug: 'lekki-flood-rescue',
    title: 'Flash flood rescue in Lekki',
    sector: 'Emergency services',
    state: 'Lagos',
    stateLabel: 'Lagos State',
    lga: 'Eti-Osa',
    place: 'Lekki Phase 1',
    summary:
      'A water rescue team logs readings, assigns boats and pumps, and routes casualties to the closest hospitals.',
    situation:
      'Heavy rain traps residents in ground-floor apartments. The water rescue team needs the inflatable boat serviceable, the pump excluded while it is under repair, and a short list of receiving facilities for casualties.',
    modules: ['Activities', 'Logistics', 'Flood Response'],
    plan: 'Premium',
    sectorSlug: 'emergency-services',
    steps: [
      {
        title: 'Log the incident',
        detail: 'Incident logged as MEDIUM with location, time of alert and team.',
      },
      {
        title: 'Open a flood case',
        detail: 'Water level readings are recorded over time as the situation develops.',
      },
      {
        title: 'Assign serviceable kit',
        detail: 'The boat is assigned. The pump under repair is kept out of the list.',
      },
      {
        title: 'Route casualties',
        detail:
          'Nearest hospitals and clinics are on screen with distance, so crews do not search while moving.',
      },
      {
        title: 'Record evacuation',
        detail: 'Evacuation and affected infrastructure are recorded, then the incident is closed.',
      },
    ],
    outcomes: [
      'Response time from alert to arrival',
      'Equipment used and its condition',
      'Evacuation record for the after-action review',
    ],
  },
  {
    slug: 'apapa-chemical-spill',
    title: 'Chemical spill at a port terminal',
    sector: 'Oil, gas and industrial',
    state: 'Lagos',
    stateLabel: 'Lagos State',
    lga: 'Apapa',
    place: 'Apapa Wharf',
    summary:
      'A HazMat team opens a case, tracks air monitoring and samples, and sees which facilities are nearest for exposed workers.',
    situation:
      'A container breach releases an industrial chemical at the port. The HazMat team needs a case on the incident, a gas detector assigned, readings logged, and a list of medical facilities nearby in case workers are exposed.',
    modules: ['Activities', 'HazMat', 'Logistics'],
    plan: 'Premium',
    sectorSlug: 'oil-and-gas',
    steps: [
      {
        title: 'Log a CRITICAL incident',
        detail: 'Reference, severity and exact location are on record from the first minute.',
      },
      {
        title: 'Open the HazMat case',
        detail: 'The case attaches to the incident without touching core records.',
      },
      { title: 'Assign the multi-gas detector', detail: 'Only serviceable detectors are offered.' },
      {
        title: 'Log materials, samples and air readings',
        detail: 'Everything is time-stamped and tied to the case.',
      },
      {
        title: 'Identify nearby facilities',
        detail:
          'Hospitals, clinics and diagnostic centres around the site are ranked by distance. Capability is confirmed by phone.',
      },
    ],
    outcomes: [
      'Complete HazMat case file',
      'Detector and inspection history',
      'Distance-ranked medical facilities for the safety officer',
    ],
  },
  {
    slug: 'abuja-community-response',
    title: 'Volunteer response unit in Abuja',
    sector: 'NGOs and volunteers',
    state: 'FCT',
    stateLabel: 'FCT (Abuja)',
    lga: 'Abuja Municipal Area Council',
    place: 'Wuse, Abuja',
    summary:
      'A community emergency response team starts on the Free plan, after review, and runs its first community event.',
    situation:
      'A community response network wants one team, one site and a handful of volunteers on a shared record. They sign up, wait for review, receive an invitation, then run a neighbourhood safety event.',
    modules: ['Activities', 'Members', 'Equipment'],
    plan: 'Free, reviewed by a person',
    sectorSlug: 'ngos-and-volunteers',
    steps: [
      { title: 'Sign up', detail: 'The request enters the review queue as NEW.' },
      {
        title: 'Review',
        detail: 'A person checks the organisation and may ask for more information.',
      },
      {
        title: 'Invitation',
        detail: 'After validation, a secure expiring invitation arrives by email.',
      },
      { title: 'Set up', detail: 'Create the team, the site and the first volunteers.' },
      { title: 'Run an event', detail: 'Log a community safety workshop and record who attended.' },
    ],
    outcomes: [
      'Volunteer roster with availability',
      'Event attendance for funders',
      'Nearest facilities listed in the event briefing',
    ],
  },
  {
    slug: 'port-harcourt-industrial',
    title: 'Industrial site readiness in Port Harcourt',
    sector: 'Oil, gas and industrial',
    state: 'Rivers',
    stateLabel: 'Rivers State',
    lga: 'Port Harcourt',
    place: 'Trans-Amadi Industrial Layout',
    summary:
      'An industrial safety team tracks inspections and qualifications, and keeps a distance-ranked list of medical facilities on the emergency plan.',
    situation:
      'An industrial operator needs gas detectors inspected on schedule, HazMat qualifications current, and an emergency plan that names where injured staff would go.',
    modules: ['Logistics', 'Members', 'HazMat'],
    plan: 'Premium',
    sectorSlug: 'oil-and-gas',
    steps: [
      {
        title: 'Schedule inspections',
        detail: 'Inspect gas detectors from a template and record results.',
      },
      {
        title: 'Track qualifications',
        detail: 'HazMat operations certificates are renewed before they expire.',
      },
      {
        title: 'File health and safety reports',
        detail: 'Near misses become reports with corrective tasks and owners.',
      },
      {
        title: 'Review the emergency plan',
        detail: 'Nearby facilities are listed with distance and ownership.',
      },
      {
        title: 'Run a drill',
        detail: 'A decontamination drill is logged as an exercise, with attendance and cost.',
      },
    ],
    outcomes: [
      'Inspection and repair trail',
      'Qualification compliance rate',
      'Corrective tasks closed with evidence',
    ],
  },
  {
    slug: 'zaria-campus-search',
    title: 'Missing person search on a large campus',
    sector: 'Emergency services',
    state: 'Kaduna',
    stateLabel: 'Kaduna State',
    lga: 'Sabon Gari',
    place: 'Ahmadu Bello University, Zaria',
    summary:
      'A search team builds a subject profile, deploys a K9 unit and tasks volunteers across a campus.',
    situation:
      'A student is reported missing after an evening lecture on a large campus. The search team needs a case on the incident, a subject profile, a trained dog and handler deployed, and a record of every team tasked.',
    modules: ['Activities', 'Lost Person', 'K9 Units'],
    plan: 'Premium',
    institution: 'Ahmadu Bello University',
    sectorSlug: 'emergency-services',
    steps: [
      {
        title: 'Log the incident',
        detail: 'Alert time, last known location and reporting person are recorded.',
      },
      {
        title: 'Open a lost-person case',
        detail: 'A subject profile captures age, habits and last known movements.',
      },
      {
        title: 'Deploy a K9 unit',
        detail:
          'A certified dog and its handler are deployed. Certifications are checked for expiry first.',
      },
      { title: 'Task volunteers', detail: 'Search teams are called out and confirm attendance.' },
      {
        title: 'Record the outcome',
        detail: 'The case outcome is recorded and the incident closed with a report.',
      },
    ],
    outcomes: [
      'Time from report to deployment',
      'Dog and handler deployment history',
      'Case outcome on record',
    ],
  },
];

export const findUseCase = (slug: string) => useCases.find((u) => u.slug === slug);
