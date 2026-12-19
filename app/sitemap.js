import { getRobots, SITE_URL } from '@/lib/robots';

export const revalidate = 3600;

export default async function sitemap() {
  const robots = await getRobots();
  return [
    { url: SITE_URL, changeFrequency: 'daily', priority: 1 },
    ...robots.map((r) => ({
      url: `${SITE_URL}/robot/${encodeURIComponent(r.id)}`,
      changeFrequency: 'monthly',
      priority: 0.6,
    })),
  ];
}
