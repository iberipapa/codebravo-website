import { architecture } from '@/content/architecture';

export function ArchitectureDiagram() {
  return (
    <figure className="reveal">
      <figcaption className="sr-only-x">
        Platform architecture: applications call core domains and specialist modules, which use
        shared platform services.
      </figcaption>
      <ol className="space-y-3" aria-label="Architecture layers, top to bottom">
        {architecture.map((g, i) => (
          <li key={g.id} className="card">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-semibold">{g.title}</h3>
              <span className="text-xs text-muted">{g.note}</span>
            </div>
            <ul className="mt-3 flex flex-wrap gap-2">
              {g.items.map((it) => (
                <li
                  key={it}
                  className={`rounded-lg border px-3 py-1 text-sm ${
                    g.id === 'specialists' ? 'border-brand text-brand' : 'border-line bg-bg'
                  }`}
                >
                  {it}
                </li>
              ))}
            </ul>
            {i < architecture.length - 1 && <p className="sr-only-x">Depends on the layer below</p>}
          </li>
        ))}
      </ol>
    </figure>
  );
}
