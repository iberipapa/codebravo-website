export type Offering = {
  slug: string;
  title: string;
  summary: string;
  bullets: string[];
  icon: 'users' | 'siren' | 'box' | 'chart' | 'chat' | 'card';
};

export const offerings: Offering[] = [
  {
    slug: 'workforce',
    title: 'Workforce',
    summary: 'Know who is available, qualified and on call.',
    bullets: [
      'Members, roles and operational status',
      'Availability and on-call scheduling',
      'Qualification and expiry tracking',
    ],
    icon: 'users',
  },
  {
    slug: 'activities',
    title: 'Activities',
    summary: 'Run incidents, exercises and events in one place.',
    bullets: [
      'Attendance with cost tracking',
      'Equipment and K9 assignment',
      'Comments, documents and tasks',
    ],
    icon: 'siren',
  },
  {
    slug: 'logistics',
    title: 'Logistics',
    summary: 'Keep equipment and supplies mission ready.',
    bullets: ['Equipment register and supplies', 'Inspections and repairs', 'Resource tracking'],
    icon: 'box',
  },
  {
    slug: 'intelligence',
    title: 'Intelligence',
    summary: 'Turn operational records into reports and decisions.',
    bullets: ['Report generation', 'Analytics by team and activity', 'Health and safety reporting'],
    icon: 'chart',
  },
  {
    slug: 'communications',
    title: 'Communications',
    summary: 'Reach people by the channel they use.',
    bullets: [
      'SMS, email and WhatsApp',
      'Choose your own provider per organisation',
      'Team whiteboard notices',
    ],
    icon: 'chat',
  },
  {
    slug: 'subscriptions',
    title: 'Plans and add-ons',
    summary: 'Pay for what you use, in naira.',
    bullets: [
      'Free, Premium and Custom plans',
      'Paystack or Flutterwave billing',
      'Specialist add-ons',
    ],
    icon: 'card',
  },
];
