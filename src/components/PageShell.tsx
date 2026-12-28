import { Flag } from '@/components/Flag';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbLd } from '@/lib/jsonld';
import { findPage } from '@/lib/pages';

/** Standard page wrapper: dark header band with one H1, then content and breadcrumb JSON-LD. */
export function PageShell({
  path,
  title,
  intro,
  eyebrow,
  children,
  extraLd,
  actions,
}: {
  path: string;
  title: string;
  intro: string;
  eyebrow?: string;
  children: React.ReactNode;
  extraLd?: object[];
  actions?: React.ReactNode;
}) {
  if (!findPage(path)) throw new Error(`Unknown page ${path}`);
  return (
    <>
      <header className="hero-dark grid-bg">
        <div className="container-x py-14 md:py-20">
          <p className="eyebrow">
            <Flag width={18} /> {eyebrow ?? 'CodeBravo.ng'}
          </p>
          <h1 className="h-display mt-4 max-w-4xl !text-[clamp(2rem,1.2rem+3.6vw,3.75rem)]">
            {title}
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-muted">{intro}</p>
          {actions && <div className="mt-7 flex flex-wrap gap-3">{actions}</div>}
        </div>
      </header>
      <div className="container-x mt-14 space-y-20">{children}</div>
      <JsonLd data={[breadcrumbLd(path), ...(extraLd ?? [])]} />
    </>
  );
}

export function SectionHead({
  title,
  intro,
  eyebrow,
}: {
  title: string;
  intro?: string;
  eyebrow?: string;
}) {
  return (
    <div className="mb-8 max-w-2xl">
      {eyebrow && <p className="eyebrow mb-2">{eyebrow}</p>}
      <h2 className="h-section">{title}</h2>
      {intro && <p className="mt-3 text-lg text-muted">{intro}</p>}
    </div>
  );
}
