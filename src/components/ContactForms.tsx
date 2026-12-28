'use client';

import { useEffect, useState } from 'react';
import { LeadForm } from '@/components/LeadForm';

/** Switch between a Premium demo request and a Custom plan enquiry. */
export function ContactForms() {
  const [intent, setIntent] = useState<'demo' | 'sales'>('demo');

  useEffect(() => {
    if (new URLSearchParams(window.location.search).get('plan') === 'CUSTOM') setIntent('sales');
  }, []);

  return (
    <div>
      <div
        role="radiogroup"
        aria-label="What do you need?"
        className="mb-4 inline-flex rounded-full border border-line bg-surface p-1"
      >
        {(
          [
            ['demo', 'Premium demo'],
            ['sales', 'Custom plan'],
          ] as const
        ).map(([v, l]) => (
          // biome-ignore lint/a11y/useSemanticElements: styled segmented control
          <button
            key={v}
            type="button"
            role="radio"
            aria-checked={intent === v}
            onClick={() => setIntent(v)}
            className={`rounded-full px-4 py-2 text-sm font-semibold ${intent === v ? 'bg-brand text-brand-fg' : 'text-muted'}`}
          >
            {l}
          </button>
        ))}
      </div>
      <LeadForm key={intent} intent={intent} />
    </div>
  );
}
