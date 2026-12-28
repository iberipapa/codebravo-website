export type ArchGroup = { id: string; title: string; note: string; items: string[] };

export const architecture: ArchGroup[] = [
  {
    id: 'apps',
    title: 'Applications',
    note: 'Entry points',
    items: ['REST API', 'Background worker'],
  },
  {
    id: 'domains',
    title: 'Core domains',
    note: 'Business capabilities',
    items: [
      'Identity',
      'Organisations',
      'Workforce',
      'Activities',
      'Logistics',
      'Intelligence',
      'Communications',
      'Subscriptions',
      'Support access',
      'Platform admin',
    ],
  },
  {
    id: 'specialists',
    title: 'Specialist modules',
    note: 'Paid add-ons',
    items: ['HazMat', 'K9', 'Lost Person', 'Flood'],
  },
  {
    id: 'platform',
    title: 'Platform services',
    note: 'Shared infrastructure',
    items: ['Database', 'Events', 'Queue', 'Storage', 'Notifications', 'Observability'],
  },
];
