import { dataMeta } from '@/data';

/** Credit lines required by the open data licences, plus an honest data-quality note. */
export function DataAttribution() {
  const date = new Date(dataMeta.generatedAt).toLocaleDateString('en-NG', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
  return (
    <aside className="card text-sm text-muted" aria-label="Data sources and licences">
      <h2 className="font-bold text-fg">Data sources</h2>
      <ul className="mt-3 list-inside list-disc space-y-1.5">
        <li>
          Health facilities: GRID3 NGA Health Facilities v4.0 (CC BY 4.0) and © OpenStreetMap
          contributors (ODbL 1.0), as compiled in the{' '}
          <a
            className="underline"
            rel="noopener noreferrer"
            href="https://github.com/AbuBkrrr/NHealth/blob/main/docs/FACILITY_DIRECTORY.md"
          >
            N-Health facility directory
          </a>
          .
        </li>
        <li>
          Tertiary institutions: the open{' '}
          <a
            className="underline"
            rel="noopener noreferrer"
            href="https://github.com/reality-farouqk/nigeria-tertiary-institutions-api"
          >
            Nigeria Tertiary Institutions dataset
          </a>{' '}
          (CC0).
        </li>
        <li>
          States and local government areas: the public Nigeria states and LGA service, with
          fallbacks noted below.
        </li>
      </ul>
      <p className="mt-3">
        Data is non-validated, so some facilities may be mislocated, duplicated or closed. Verify
        before relying on it in an emergency. Scenario locations are approximate and the scenarios
        are fictional. Data snapshot: {date}.
      </p>
    </aside>
  );
}
