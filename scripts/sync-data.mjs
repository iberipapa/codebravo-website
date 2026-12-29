#!/usr/bin/env node
/**
 * Build-time data sync. Fetches open Nigerian datasets and writes small, derived JSON files into
 * src/data/generated/. The website never calls these services at runtime.
 *
 *   node scripts/sync-data.mjs            fetch all sources
 *   node scripts/sync-data.mjs --offline  re-derive from nothing (keeps existing files)
 *
 * Sources (all HTTPS, fixed hosts):
 *  - Nigeria tertiary institutions (CC0):  github.com/reality-farouqk/nigeria-tertiary-institutions-api
 *  - Health facilities (GRID3 CC BY 4.0, OpenStreetMap ODbL): github.com/AbuBkrrr/NHealth
 *  - States and LGAs: nga-states-lga.onrender.com (best effort, falls back to embedded capitals + derived LGAs)
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gunzipSync } from 'node:zlib';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'src', 'data', 'generated');
mkdirSync(out, { recursive: true });

const TERTIARY =
  'https://raw.githubusercontent.com/reality-farouqk/nigeria-tertiary-institutions-api/main/data/';
const FACILITIES =
  'https://raw.githubusercontent.com/AbuBkrrr/NHealth/main/apps/backend/data/facilities-ng.ndjson.gz';
const STATES_API = 'https://nga-states-lga.onrender.com/api/states';
const MAX_BYTES = 20 * 1024 * 1024;

const STATES = [
  ['Abia', 'Umuahia', 'South East'],
  ['Adamawa', 'Yola', 'North East'],
  ['Akwa Ibom', 'Uyo', 'South South'],
  ['Anambra', 'Awka', 'South East'],
  ['Bauchi', 'Bauchi', 'North East'],
  ['Bayelsa', 'Yenagoa', 'South South'],
  ['Benue', 'Makurdi', 'North Central'],
  ['Borno', 'Maiduguri', 'North East'],
  ['Cross River', 'Calabar', 'South South'],
  ['Delta', 'Asaba', 'South South'],
  ['Ebonyi', 'Abakaliki', 'South East'],
  ['Edo', 'Benin City', 'South South'],
  ['Ekiti', 'Ado-Ekiti', 'South West'],
  ['Enugu', 'Enugu', 'South East'],
  ['FCT', 'Abuja', 'North Central'],
  ['Gombe', 'Gombe', 'North East'],
  ['Imo', 'Owerri', 'South East'],
  ['Jigawa', 'Dutse', 'North West'],
  ['Kaduna', 'Kaduna', 'North West'],
  ['Kano', 'Kano', 'North West'],
  ['Katsina', 'Katsina', 'North West'],
  ['Kebbi', 'Birnin Kebbi', 'North West'],
  ['Kogi', 'Lokoja', 'North Central'],
  ['Kwara', 'Ilorin', 'North Central'],
  ['Lagos', 'Ikeja', 'South West'],
  ['Nasarawa', 'Lafia', 'North Central'],
  ['Niger', 'Minna', 'North Central'],
  ['Ogun', 'Abeokuta', 'South West'],
  ['Ondo', 'Akure', 'South West'],
  ['Osun', 'Osogbo', 'South West'],
  ['Oyo', 'Ibadan', 'South West'],
  ['Plateau', 'Jos', 'North Central'],
  ['Rivers', 'Port Harcourt', 'South South'],
  ['Sokoto', 'Sokoto', 'North West'],
  ['Taraba', 'Jalingo', 'North East'],
  ['Yobe', 'Damaturu', 'North East'],
  ['Zamfara', 'Gusau', 'North West'],
];

const HOSPITAL = new Set([
  'TEACHING_HOSPITAL',
  'FEDERAL_MEDICAL_CENTRE',
  'GENERAL_HOSPITAL',
  'SPECIALIST_HOSPITAL',
  'HOSPITAL',
]);
const CLINIC = new Set(['CLINIC', 'MATERNITY', 'DENTAL', 'EYE', 'NURSING_HOME']);
const PRIMARY = new Set(['PRIMARY_HEALTH_CENTRE', 'HEALTH_POST']);
const NEARBY = new Set([...HOSPITAL, 'CLINIC', 'DIAGNOSTIC', 'BLOOD_BANK']);

const log = (...a) => console.log('[sync]', ...a);

async function get(url, { timeout = 60000 } = {}) {
  const u = new URL(url);
  if (u.protocol !== 'https:') throw new Error(`Refusing non-HTTPS URL: ${url}`);
  const res = await fetch(u, { signal: AbortSignal.timeout(timeout) });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText} for ${url}`);
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length > MAX_BYTES) throw new Error(`Response too large for ${url}`);
  return buf;
}

/** Minimal RFC 4180 CSV parser (quoted fields, escaped quotes, newlines in quotes). */
function parseCsv(text) {
  const rows = [];
  let row = [];
  let cell = '';
  let q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) {
      if (c === '"' && text[i + 1] === '"') {
        cell += '"';
        i++;
      } else if (c === '"') q = false;
      else cell += c;
    } else if (c === '"') q = true;
    else if (c === ',') {
      row.push(cell);
      cell = '';
    } else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++;
      row.push(cell);
      cell = '';
      if (row.some((x) => x !== '')) rows.push(row);
      row = [];
    } else cell += c;
  }
  if (cell !== '' || row.length) {
    row.push(cell);
    rows.push(row);
  }
  const [head, ...body] = rows;
  return body.map((r) => Object.fromEntries(head.map((h, i) => [h.trim(), (r[i] ?? '').trim()])));
}

const normState = (s) => {
  const v = String(s ?? '')
    .replace(/\s+State$/i, '')
    .replace(/^FCT.*$/i, 'FCT')
    .trim();
  return v === 'Akwa-Ibom' ? 'Akwa Ibom' : v;
};
const haversine = (a, b, c, d) => {
  const r = Math.PI / 180;
  const x =
    Math.sin(((c - a) * r) / 2) ** 2 +
    Math.cos(a * r) * Math.cos(c * r) * Math.sin(((d - b) * r) / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(x));
};
const readJson = (f, fallback) =>
  existsSync(join(out, f)) ? JSON.parse(readFileSync(join(out, f), 'utf8')) : fallback;
const write = (f, v) => writeFileSync(join(out, f), `${JSON.stringify(v)}\n`);

const meta = { generatedAt: new Date().toISOString(), sources: {} };

// ---------------------------------------------------------------- institutions (CC0)
async function institutions() {
  const files = [
    [
      'nigerian_universities_faculties.csv',
      'university',
      'University Name',
      'Location',
      'Faculties',
    ],
    [
      'nigerian_polytechnics_schools.csv',
      'polytechnic',
      'Institution Name',
      'State',
      'Schools/Departments',
    ],
    [
      'nigerian_colleges_of_education_schools.csv',
      'college_of_education',
      'Institution Name',
      'State',
      'Schools/Departments',
    ],
    [
      'nigerian_colleges_of_health_science_and_technology_schools.csv',
      'college_of_health',
      'Institution Name',
      'State',
      'Schools/Departments',
    ],
  ];
  const list = [];
  for (const [file, type, nameKey, stateKey, unitsKey] of files) {
    const rows = parseCsv((await get(TERTIARY + file)).toString('utf8'));
    for (const r of rows) {
      const name = r[nameKey] || r['Institution Name'] || r['University Name'];
      if (!name) continue;
      const faculties =
        type === 'university' && r[unitsKey]
          ? r[unitsKey]
              .split(';')
              .map((x) => x.trim())
              .filter(Boolean)
          : [];
      list.push({
        name,
        type,
        category: r.Category || 'Unknown',
        state: normState(r[stateKey] || r.Location || r.State),
        year: Number(r['Year Established']) || null,
        website: /^https?:\/\//.test(r.Website ?? '') ? r.Website : null,
        faculties: faculties.length,
        facultyNames: faculties.slice(0, 12),
      });
    }
    log(`institutions: ${file} -> ${rows.length}`);
  }
  return list;
}

// ---------------------------------------------------------------- facilities (GRID3 CC BY 4.0, OSM ODbL)
async function facilities() {
  const raw = gunzipSync(await get(FACILITIES, { timeout: 120000 }));
  if (raw.length > 120 * 1024 * 1024) throw new Error('Facility file unexpectedly large');
  const rows = raw
    .toString('utf8')
    .split('\n')
    .filter(Boolean)
    .map((l) => JSON.parse(l));
  log(`facilities: ${rows.length} rows`);
  return rows.filter((r) => r.state && r.state !== 'undefined');
}

function summarise(rows, centres) {
  const byState = {};
  const lgaCounts = {};
  for (const r of rows) {
    byState[r.state] ??= { total: 0, hospitals: 0, clinics: 0, primary: 0, other: 0, mapped: 0 };
    const s = byState[r.state];
    s.total++;
    if (HOSPITAL.has(r.category)) s.hospitals++;
    else if (CLINIC.has(r.category)) s.clinics++;
    else if (PRIMARY.has(r.category)) s.primary++;
    else s.other++;
    if (r.lat != null && r.lng != null) s.mapped++;
    if (r.lga && r.lga !== 'undefined') {
      lgaCounts[r.state] ??= {};
      const l = lgaCounts[r.state];
      l[r.lga] = (l[r.lga] ?? 0) + 1;
    }
  }
  const nearby = {};
  for (const c of centres) {
    const hits = [];
    const seen = new Set();
    for (const r of rows) {
      if (r.lat == null || r.lng == null || !NEARBY.has(r.category)) continue;
      const d = haversine(c.lat, c.lng, r.lat, r.lng);
      if (d > c.radiusKm) continue;
      const key = `${r.name.toLowerCase()}|${r.lat.toFixed(3)}|${r.lng.toFixed(3)}`;
      if (seen.has(key)) continue;
      seen.add(key);
      hits.push({
        name: r.name,
        category: r.category,
        ownership: r.ownership && r.ownership !== 'undefined' ? r.ownership : null,
        lga: r.lga && r.lga !== 'undefined' ? r.lga : null,
        source: r.source,
        dKm: Math.round(d * 10) / 10,
        // Offsets from the scenario centre in km (east, north) for plotting.
        dx:
          Math.round(haversine(c.lat, c.lng, c.lat, r.lng) * (r.lng >= c.lng ? 1 : -1) * 100) / 100,
        dy:
          Math.round(haversine(c.lat, c.lng, r.lat, c.lng) * (r.lat >= c.lat ? 1 : -1) * 100) / 100,
      });
    }
    hits.sort((a, b) => a.dKm - b.dKm);
    const count = (set) => hits.filter((h) => set.has(h.category)).length;
    nearby[c.slug] = {
      totalWithinRadius: hits.length,
      hospitals: count(HOSPITAL),
      clinics: count(new Set(['CLINIC'])),
      diagnostic: count(new Set(['DIAGNOSTIC'])),
      bloodBanks: count(new Set(['BLOOD_BANK'])),
      // Keep the nearest facilities, but make sure tertiary-grade hospitals are represented.
      items: [
        ...hits
          .filter((h) => ['TEACHING_HOSPITAL', 'FEDERAL_MEDICAL_CENTRE'].includes(h.category))
          .slice(0, 4),
        ...hits
          .filter((h) => !['TEACHING_HOSPITAL', 'FEDERAL_MEDICAL_CENTRE'].includes(h.category))
          .slice(0, 14),
      ]
        .sort((a, b) => a.dKm - b.dKm)
        .slice(0, 16),
    };
  }
  return { byState, lgaCounts, nearby };
}

// ---------------------------------------------------------------- states and LGAs
/** Merge spelling variants (for example Amuwo Odofin and Amuwo-Odofin) and drop rarely seen names. */
function derivedLgas(counts) {
  const groups = new Map();
  for (const [name, n] of Object.entries(counts)) {
    const key = name.toLowerCase().replace(/[^a-z]/g, '');
    const g = groups.get(key) ?? { total: 0, best: name, bestN: 0 };
    g.total += n;
    if (n > g.bestN) {
      g.best = name;
      g.bestN = n;
    }
    groups.set(key, g);
  }
  return [...groups.values()]
    .filter((g) => g.total >= 5)
    .map((g) => g.best)
    .sort();
}

async function locations(lgaCounts) {
  try {
    const res = await get(STATES_API, {
      timeout: Number(process.env.SYNC_STATES_TIMEOUT) || 60000,
    });
    const api = JSON.parse(res.toString('utf8'));
    if (!Array.isArray(api) || api.length < 30) throw new Error('Unexpected states payload');
    meta.sources.statesApi = { status: 'ok', states: api.length };
    return api.map((s) => ({
      name: normState(s.state),
      capital: s.capital,
      zone: s.geo_political_zone ?? STATES.find((x) => x[0] === normState(s.state))?.[2] ?? null,
      lgas: [...(s.lgas ?? [])].sort(),
    }));
  } catch (e) {
    log(`states API unavailable (${e.message})`);
    const prev = readJson('locations.json', null);
    if (prev?.lgaSource === 'nga-states-lga') {
      meta.sources.statesApi = { status: 'kept previous copy', reason: String(e.message) };
      return prev.states;
    }
    meta.sources.statesApi = {
      status: 'unavailable, used embedded capitals and LGAs derived from facility records',
      reason: String(e.message),
    };
    return STATES.map(([name, capital, zone]) => ({
      name,
      capital,
      zone,
      lgas: derivedLgas(lgaCounts[name] ?? {}),
      derived: true,
    }));
  }
}

async function main() {
  if (process.argv.includes('--offline')) return log('offline: keeping existing files');
  const centres = JSON.parse(readFileSync(join(root, 'scripts', 'scenario-centres.json'), 'utf8'));

  const inst = await institutions();
  meta.sources.institutions = {
    status: 'ok',
    count: inst.length,
    licence: 'CC0',
    url: 'https://github.com/reality-farouqk/nigeria-tertiary-institutions-api',
  };
  write('institutions.json', inst);

  const rows = await facilities();
  const { byState, lgaCounts, nearby } = summarise(rows, centres);
  meta.sources.facilities = {
    status: 'ok',
    count: rows.length,
    licence: 'GRID3 NGA Health Facilities v4.0 (CC BY 4.0); OpenStreetMap contributors (ODbL 1.0)',
    url: 'https://github.com/AbuBkrrr/NHealth/blob/main/docs/FACILITY_DIRECTORY.md',
  };
  write('facilities.json', { byState, nearby, centres });

  const states = await locations(lgaCounts);
  write('locations.json', {
    lgaSource:
      meta.sources.statesApi.status === 'ok' ||
      meta.sources.statesApi.status === 'kept previous copy'
        ? 'nga-states-lga'
        : 'derived',
    states: states.map((s) => ({ ...s, lgaFacilities: lgaCounts[s.name] ?? {} })),
  });
  // Small file for the sign-up form (state to LGA names), so the client bundle stays light.
  write('lgas.json', Object.fromEntries(states.map((s) => [s.name, s.lgas])));
  write('meta.json', meta);
  log('done', JSON.stringify(meta.sources));
}

main().catch((e) => {
  console.error('[sync] failed:', e);
  process.exit(1);
});
