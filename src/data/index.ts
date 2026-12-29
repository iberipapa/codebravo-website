import facilitiesJson from './generated/facilities.json';
import institutionsJson from './generated/institutions.json';
import locationsJson from './generated/locations.json';
import metaJson from './generated/meta.json';

// Derived from open datasets by scripts/sync-data.mjs. The site never calls these services at runtime.

export type InstitutionType =
  'university' | 'polytechnic' | 'college_of_education' | 'college_of_health';
export type Institution = {
  name: string;
  type: InstitutionType;
  category: string;
  state: string;
  year: number | null;
  website: string | null;
  faculties: number;
  facultyNames: string[];
};

export type FacilityHit = {
  name: string;
  category: string;
  ownership: string | null;
  lga: string | null;
  source: string;
  dKm: number;
  dx: number;
  dy: number;
};

export type Nearby = {
  totalWithinRadius: number;
  hospitals: number;
  clinics: number;
  diagnostic: number;
  bloodBanks: number;
  items: FacilityHit[];
};

export type StateFacilities = {
  total: number;
  hospitals: number;
  clinics: number;
  primary: number;
  other: number;
  mapped: number;
};
export type StateInfo = {
  name: string;
  capital: string;
  zone: string | null;
  lgas: string[];
  lgaFacilities: Record<string, number>;
  derived?: boolean;
};

export const institutions = institutionsJson as unknown as Institution[];
export const states = (locationsJson as unknown as { states: StateInfo[] }).states;
export const lgaSource = (locationsJson as unknown as { lgaSource: string }).lgaSource;
export const stateFacilities = (
  facilitiesJson as unknown as { byState: Record<string, StateFacilities> }
).byState;
export const nearbyByScenario = (facilitiesJson as unknown as { nearby: Record<string, Nearby> })
  .nearby;
export const dataMeta = metaJson as unknown as {
  generatedAt: string;
  sources: Record<string, { status: string; count?: number; licence?: string; url?: string }>;
};

export const typeLabel: Record<InstitutionType, string> = {
  university: 'Universities',
  polytechnic: 'Polytechnics',
  college_of_education: 'Colleges of education',
  college_of_health: 'Colleges of health science',
};

export const facilityLabel: Record<string, string> = {
  TEACHING_HOSPITAL: 'Teaching hospital',
  FEDERAL_MEDICAL_CENTRE: 'Federal medical centre',
  GENERAL_HOSPITAL: 'General hospital',
  SPECIALIST_HOSPITAL: 'Specialist hospital',
  HOSPITAL: 'Hospital',
  CLINIC: 'Clinic',
  DIAGNOSTIC: 'Diagnostic centre',
  BLOOD_BANK: 'Blood bank',
};

export function institutionsIn(state: string) {
  const list = institutions.filter((i) => i.state === state);
  const byType = {
    university: 0,
    polytechnic: 0,
    college_of_education: 0,
    college_of_health: 0,
  } as Record<InstitutionType, number>;
  const byCategory: Record<string, number> = {};
  for (const i of list) {
    byType[i.type]++;
    byCategory[i.category] = (byCategory[i.category] ?? 0) + 1;
  }
  return { total: list.length, byType, byCategory };
}

export const findInstitution = (needle: string) =>
  institutions.find((i) => i.name.toLowerCase().includes(needle.toLowerCase()));

export const totals = {
  institutions: institutions.length,
  facilities: Object.values(stateFacilities).reduce((s, f) => s + f.total, 0),
  states: states.length,
  lgas: states.reduce((s, x) => s + x.lgas.length, 0),
};
