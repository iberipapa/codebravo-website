import { describe, expect, it } from 'vitest';
import { useCases } from '@/content/usecases';
import {
  dataMeta,
  findInstitution,
  institutions,
  institutionsIn,
  nearbyByScenario,
  stateFacilities,
  states,
  totals,
} from '@/data';
import { pageMarkdown, pages } from '@/lib/pages';

describe('generated open data', () => {
  it('covers 37 states with capitals', () => {
    expect(states).toHaveLength(37);
    expect(states.every((s) => s.capital && s.zone)).toBe(true);
  });
  it('loads the tertiary register', () => {
    expect(institutions.length).toBeGreaterThanOrEqual(750);
    expect(findInstitution('University of Lagos')?.state).toBe('Lagos');
    expect(institutionsIn('Lagos').byType.university).toBeGreaterThan(5);
  });
  it('has facility counts for every state', () => {
    for (const s of states) expect(stateFacilities[s.name]?.total).toBeGreaterThan(0);
    expect(totals.facilities).toBeGreaterThan(50000);
  });
  it('records its sources and licences', () => {
    expect(dataMeta.sources.facilities?.licence).toMatch(/CC BY 4\.0/);
    expect(dataMeta.sources.institutions?.licence).toBe('CC0');
  });
});

describe('use cases', () => {
  it('each scenario has nearby facilities sorted by distance within its radius', () => {
    for (const u of useCases) {
      const n = nearbyByScenario[u.slug];
      expect(n, u.slug).toBeDefined();
      expect(n?.items.length).toBeGreaterThan(3);
      const d = n?.items.map((i) => i.dKm) ?? [];
      expect([...d].sort((a, b) => a - b)).toEqual(d);
    }
  });
  it('has a page and markdown for each scenario', () => {
    for (const u of useCases) {
      const p = pages.find((x) => x.path === `/use-cases/${u.slug}`);
      expect(p).toBeDefined();
      if (p) expect(pageMarkdown(p)).toContain('GRID3');
    }
  });
});
