import { JsonLd } from '@/components/JsonLd';
import { breadcrumbLd } from '@/lib/jsonld';
import { findPage } from '@/lib/pages';

/** Standard page wrapper: one H1, intro, breadcrumb JSON-LD. */
export function PageShell({
  path,
  title,
  intro,
  children,
  extraLd,
}: {
  path: string;
  title: string;
  intro: string;
  children: React.ReactNode;
  extraLd?: object[];
}) {
  if (!findPage(path)) throw new Error(`Unknown page ${path}`);
  return (
    <>
      <header className="container-x pt-12 md:pt-16">
        <h1 className="h-display max-w-3xl">{title}</h1>
        <p className="mt-4 max-w-2xl text-lg text-muted">{intro}</p>
      </header>
      <div className="container-x mt-10 space-y-16">{children}</div>
      <JsonLd data={[breadcrumbLd(path), ...(extraLd ?? [])]} />
    </>
  );
}

export function SectionHead({ title, intro }: { title: string; intro?: string }) {
  return (
    <div className="mb-6 max-w-2xl">
      <h2 className="h-section">{title}</h2>
      {intro && <p className="mt-2 text-muted">{intro}</p>}
    </div>
  );
}
