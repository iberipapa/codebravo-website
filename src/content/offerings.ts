export type Offering = {
  slug: string;
  title: string;
  summary: string;
  bullets: string[];
  detail: string;
  icon: 'users' | 'siren' | 'box' | 'chart' | 'chat' | 'card' | 'shield' | 'check';
};

export const offerings: Offering[] = [
  {
    slug: 'workforce',
    title: 'Workforce',
    summary: 'Know who is available, qualified and on call.',
    detail:
      'Members can be operational, non-operational, retired or observers, with or without a login. Rates, call-out cost and meal and mileage allowances sit on the member record, so costs are calculated for you.',
    bullets: [
      'Member categories: operational, non-operational, retired, observer',
      'Availability entries and on-call periods with assign, unassign and compliance checks',
      'Qualifications with renewal and expiring-soon tracking',
      'Operational roles and external resources',
    ],
    icon: 'users',
  },
  {
    slug: 'activities',
    title: 'Activities',
    summary: 'Run incidents, exercises and events in one place.',
    detail:
      'Every activity gets a reference such as INC-2024-001, a location, a severity and a status. Close and reopen it as the situation changes, and keep comments and documents on the record.',
    bullets: [
      'Incidents, exercises and events',
      'Seven attendance states from requested to attended',
      'Attendance with hours, rate and cost totals',
      'Equipment, K9 and specialist cases attached to the activity',
    ],
    icon: 'siren',
  },
  {
    slug: 'logistics',
    title: 'Logistics',
    summary: 'Keep equipment and supplies mission ready.',
    detail:
      'Equipment has a serial number, a status and a location history. Move it between sites, inspect it with templates, send it for repair and retire it, all with a trail.',
    bullets: [
      'Equipment register with move, history and retire',
      'Supplies with distribute, restock and transaction log',
      'Inspections from templates, with results',
      'Repairs from request to completion',
    ],
    icon: 'box',
  },
  {
    slug: 'intelligence',
    title: 'Intelligence',
    summary: 'Turn operational records into reports and decisions.',
    detail:
      'Dashboards give counts that matter right now. Analytics answer how you are doing over a date range. Reports run in the background and are ready as PDF, CSV or Excel.',
    bullets: [
      'Dashboard: open incidents, active personnel, teams, available equipment',
      'Analytics: incidents over time, attendance, response duration, equipment use, qualification compliance, cost trends',
      'Six report types in PDF, CSV or XLSX',
    ],
    icon: 'chart',
  },
  {
    slug: 'operations',
    title: 'Team operations',
    summary: 'Tasks, notices and safety reports your team uses daily.',
    detail:
      'Assign tasks to any record, pin notices to the team whiteboard, and file health and safety reports that spawn corrective tasks.',
    bullets: [
      'Tasks with assignee, priority, due date and evidence on completion',
      'Whiteboard notices that are cleared, never deleted',
      'Health and safety reports linked to members, equipment, activities and sites',
      'Tags, documents and threaded comments',
    ],
    icon: 'check',
  },
  {
    slug: 'communications',
    title: 'Communications',
    summary: 'Reach people by the channel they use.',
    detail:
      'Choose SMS, email and WhatsApp providers per organisation. Messages go through a queue with retries, so a slow provider does not slow your team down.',
    bullets: [
      'SMS, email and WhatsApp',
      'Your own provider per channel',
      'Delivery handled in the background',
      'System messages from CodeBravo for maintenance and releases',
    ],
    icon: 'chat',
  },
  {
    slug: 'access',
    title: 'Access and security',
    summary: 'Your data stays separate, and specialist features open only for the right people.',
    detail:
      'Every organisation is isolated from every other. Specialist modules open only for plans that include them and users who are permitted. Support staff only see your data in a session you approve.',
    bullets: [
      'Each organisation isolated from the others',
      'Approved, time-limited support sessions',
      'Audit log of support actions',
      'No duplicate records after a dropped connection',
    ],
    icon: 'shield',
  },
  {
    slug: 'subscriptions',
    title: 'Plans and add-ons',
    summary: 'Pay for what you use, in naira.',
    detail:
      'Plans set limits for members, teams and sites. Specialist modules are entitled separately, and platform admins can adjust entitlements by hand when needed.',
    bullets: [
      'Free, Premium and Custom plans',
      'Paystack or Flutterwave billing',
      'Specialist add-ons',
      'Usage limits for storage, SMS, email and activities',
    ],
    icon: 'card',
  },
];
