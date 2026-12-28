import { site } from '@/content/site';
import { findPage, pageMarkdown, pages } from '@/lib/pages';

export const dynamic = 'force-static';
export const dynamicParams = false;

const toPath = (segments: string[]) =>
  segments.join('/') === 'index' ? '/' : `/${segments.join('/')}`;

export function generateStaticParams() {
  return pages.map((p) => ({ path: p.path === '/' ? ['index'] : p.path.slice(1).split('/') }));
}

export async function GET(_req: Request, { params }: { params: Promise<{ path: string[] }> }) {
  const { path } = await params;
  const page = findPage(toPath(path));
  if (!page) return new Response('Not found', { status: 404 });
  return new Response(pageMarkdown(page), {
    headers: {
      'content-type': 'text/markdown; charset=utf-8',
      link: `<${site.url}${page.path === '/' ? '' : page.path}>; rel="canonical"`,
    },
  });
}
