import type { MetadataRoute } from 'next';
import { site } from '@/content/site';
import { pages } from '@/lib/pages';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(process.env.VERCEL_GIT_COMMIT_TIMESTAMP ?? Date.now());
  return pages.map((p) => ({
    url: `${site.url}${p.path === '/' ? '' : p.path}`,
    lastModified,
    changeFrequency: p.path === '/' ? 'weekly' : 'monthly',
    priority: p.path === '/' ? 1 : p.path === '/pricing' || p.path === '/features' ? 0.8 : 0.6,
  }));
}
