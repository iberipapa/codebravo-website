import { pageMarkdown, pages } from '@/lib/pages';

export const dynamic = 'force-static';

export function GET() {
  const body = pages
    .filter((p) => !['/privacy', '/terms'].includes(p.path))
    .map((p) => pageMarkdown(p))
    .join('\n---\n\n');
  return new Response(body, { headers: { 'content-type': 'text/plain; charset=utf-8' } });
}
