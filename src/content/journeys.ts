// Lifecycles taken from the platform's enums and state machines.

export type Stage = { code: string; label: string; note: string };

/** Prospect lifecycle. Every request is reviewed by a person before anything is provisioned. */
export const prospectFlow: Stage[] = [
  { code: 'NEW', label: 'Request received', note: 'Your sign-up lands in the review queue.' },
  {
    code: 'UNDER_REVIEW',
    label: 'Under review',
    note: 'A CodeBravo team member checks your organisation and needs.',
  },
  { code: 'VALIDATED', label: 'Validated', note: 'Approved. Your plan and modules are confirmed.' },
  { code: 'ONBOARDING', label: 'Onboarding', note: 'You get a secure, expiring invitation link.' },
  { code: 'CONVERTED', label: 'Live', note: 'Your organisation exists and you can sign in.' },
];

export const prospectSideStates = [
  { code: 'AWAITING_INFORMATION', note: 'We ask you for more detail, then review resumes.' },
  { code: 'REJECTED', note: 'The request is declined and the record is closed.' },
  { code: 'CANCELLED', note: 'Either side can stop the process before go-live.' },
];

export const orgStatuses = [
  { code: 'ONBOARDING', note: 'Account is being set up.' },
  { code: 'ACTIVE', note: 'Everything is available.' },
  { code: 'PAYMENT_OVERDUE', note: 'A payment is late. Staff and billing contacts are notified.' },
  { code: 'SUSPENDED', note: 'Access is paused by CodeBravo.' },
  { code: 'CLOSED', note: 'Account is closed.' },
];

export const subscriptionStatuses = ['TRIALING', 'ACTIVE', 'PAST_DUE', 'CANCELLED', 'EXPIRED'];

/** Support access: staff cannot see tenant data unless the customer approves. */
export const supportFlow: Stage[] = [
  {
    code: 'PENDING',
    label: 'Staff request access',
    note: 'Reason, ticket reference, modules, level and duration are recorded.',
  },
  { code: 'APPROVED', label: 'You approve', note: 'Staff cannot approve their own request.' },
  {
    code: 'ACTIVE',
    label: 'Session runs',
    note: 'Time-limited, limited to the modules you allowed.',
  },
  { code: 'EXPIRED', label: 'Ends automatically', note: 'You can also revoke it at any moment.' },
];

export const supportLevels = [
  { code: 'READ_ONLY', note: 'View only.' },
  { code: 'TROUBLESHOOT', note: 'Diagnose problems without changing records.' },
  { code: 'SUPPORT_WRITE', note: 'Make agreed changes on your behalf.' },
];

/** Activity attendance states. */
export const attendanceStates = [
  'REQUESTED',
  'ATTENDING',
  'DECLINED',
  'ATTENDED',
  'DID_NOT_ATTEND',
  'UNAVAILABLE',
  'UNKNOWN',
];
