import { site } from '@/content/site';
import { mdUrl, pages } from '@/lib/pages';

export const dynamic = 'force-static';

export function GET() {
  const body = `# ${site.name}

> ${site.description}

CodeBravo.ng serves emergency services, security agencies, facility managers, schools, estates, NGOs and industrial operators in Nigeria. Pricing is in Nigerian naira (NGN). Full text of every page: ${site.url}/llms-full.txt

## Pages

${pages.map((p) => `- [${p.title.replace(/ \| CodeBravo\.ng.*$/, '')}](${mdUrl(p.path)}): ${p.description}`).join('\n')}

## Contact

- Email: ${site.email}
- Request a demo: ${site.url}/contact
`;
  return new Response(body, { headers: { 'content-type': 'text/plain; charset=utf-8' } });
}
