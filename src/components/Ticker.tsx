const items = [
  'INC-2024-003 · Chemical Spill, Apapa Wharf · CRITICAL · HazMat case open',
  'Equipment: 4 serviceable, 1 under repair, pump kept out of dispatch',
  'Building collapse, Ikoyi · 3 responders · ₦65,000 attendance cost',
  'Response time: 30, 35 and 30 minutes across sample incidents',
  'Qualification expiring soon: First Aid Instructor',
  'Report queued: cost-trends · XLSX',
  'Alpha Response Unit · Bravo Water Rescue · Charlie HazMat',
];

function Row() {
  return (
    <ul className="flex shrink-0 gap-3 pr-3">
      {items.map((t) => (
        <li key={t} className="badge whitespace-nowrap !py-1.5">
          <span className="inline-block size-1.5 rounded-full bg-brand" aria-hidden="true" />
          {t}
        </li>
      ))}
    </ul>
  );
}

export function Ticker() {
  return (
    <div className="marquee overflow-hidden border-y border-line bg-surface/60 py-3">
      <div className="marquee-track">
        <Row />
        <div aria-hidden="true">
          <Row />
        </div>
      </div>
    </div>
  );
}
