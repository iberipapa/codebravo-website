import { site } from '@/content/site';

export const dynamic = 'force-static';

export function GET() {
  return new Response(
    `/* TEAM */\nProduct: ${site.name}\nContact: ${site.email}\nLocation: Nigeria\n\n/* SITE */\nStandards: HTML5, CSS3, WCAG 2.2 AA\nComponents: Next.js, React, Tailwind CSS\n`,
    {
      headers: { 'content-type': 'text/plain; charset=utf-8' },
    },
  );
}
