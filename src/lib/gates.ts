export type Gates = {
  deployed: boolean;
  flagEnabled: boolean;
  entitled: boolean;
  permitted: boolean;
};
export type GateKey = keyof Gates;

export const gateOrder: { key: GateKey; label: string; hint: string }[] = [
  { key: 'deployed', label: 'Module present', hint: 'The code for this capability is deployed.' },
  {
    key: 'flagEnabled',
    label: 'Feature flag on',
    hint: 'The capability is switched on for your organisation or plan.',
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

/** What the API answers when a gate fails (mirrors the platform's error envelope). */
export const gateResponses: Record<
  GateKey,
  { status: number; code: string; message: string } | null
> = {
  deployed: { status: 404, code: 'NOT_FOUND', message: 'Route not found' },
  flagEnabled: {
    status: 403,
    code: 'FEATURE_DISABLED',
    message: "Feature 'hazmat' is currently disabled",
  },
  entitled: {
    status: 403,
    code: 'NOT_ENTITLED',
    message: "Organisation is not entitled to 'hazmat'",
  },
  permitted: {
    status: 403,
    code: 'INSUFFICIENT_PERMISSION',
    message: 'User lacks required permission: hazmat.access',
  },
};
