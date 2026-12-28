import type { Metadata } from 'next';
import { site } from '@/content/site';

export const MAX_TITLE = 60;
export const MAX_DESCRIPTION = 160;

export function assertSeoLimits(title: string, description: string) {
  if (title.length > MAX_TITLE) throw new Error(`Title too long (${title.length}): ${title}`);
  if (description.length > MAX_DESCRIPTION)
    throw new Error(`Description too long (${description.length}): ${description}`);
}

export function buildMetadata(opts: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  assertSeoLimits(opts.title, opts.description);
  const url = `${site.url}${opts.path === '/' ? '' : opts.path}`;
  return {
    title: { absolute: opts.title },
    description: opts.description,
    alternates: {
      canonical: url,
      types: { 'text/markdown': `${opts.path === '/' ? '/index' : opts.path}.md` },
    },
    openGraph: {
      type: 'website',
      siteName: site.name,
      title: opts.title,
      description: opts.description,
      url,
      locale: 'en_NG',
    },
    twitter: { card: 'summary_large_image', title: opts.title, description: opts.description },
  };
}

import { findPage } from '@/lib/pages';

export function metaFor(path: string): Metadata {
  const p = findPage(path);
  if (!p) throw new Error(`Unknown page ${path}`);
  return buildMetadata({ title: p.title, description: p.description, path });
}
