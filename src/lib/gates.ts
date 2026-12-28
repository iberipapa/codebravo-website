export type Gates = {
  deployed: boolean;
  flagEnabled: boolean;
  entitled: boolean;
  permitted: boolean;
};
export type GateKey = keyof Gates;

export const gateOrder: { key: GateKey; label: string; hint: string }[] = [
  { key: 'deployed', label: 'Module deployed', hint: 'The code for this capability is present.' },
  {
    key: 'flagEnabled',
    label: 'Feature flag on',
    hint: 'The capability is switched on for this target.',
  },
  { key: 'entitled', label: 'Organisation entitled', hint: 'Your plan or add-on includes it.' },
  { key: 'permitted', label: 'User permitted', hint: 'Your role allows this action.' },
];

/** Access is granted only when all four gates pass. */
export function evaluateGates(g: Gates): { granted: boolean; firstFailed: GateKey | null } {
  for (const { key } of gateOrder) {
    if (!g[key]) return { granted: false, firstFailed: key };
  }
  return { granted: true, firstFailed: null };
}
