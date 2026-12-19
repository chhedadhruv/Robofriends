import Gallery from '@/components/Gallery';
import { getRobots, ADD_ROBOT_URL, ROBOHASH, SITE_URL } from '@/lib/robots';

export const revalidate = 3600;

export default async function Home() {
  const robots = await getRobots();
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: robots.slice(0, 50).map((r, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      url: `${SITE_URL}/robot/${encodeURIComponent(r.id)}`,
      name: r.name,
    })),
  };
  return (
    <>
      {robots.length > 0 && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      )}
      <Gallery robots={robots} addRobotUrl={ADD_ROBOT_URL} robohash={ROBOHASH} />
    </>
  );
}
