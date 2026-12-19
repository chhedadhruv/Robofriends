import Link from 'next/link';
import { notFound } from 'next/navigation';
import { FaArrowLeft } from 'react-icons/fa';
import { getRobot, getRobots, avatarUrl, SITE_URL } from '@/lib/robots';
import RobotActions from '@/components/RobotActions';

export const revalidate = 3600;
export const dynamicParams = true;

export async function generateStaticParams() {
  const robots = await getRobots();
  return robots.map((r) => ({ id: r.id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const robot = await getRobot(id);
  if (!robot) return { title: 'Robot not found', robots: { index: false } };
  const description = `Meet ${robot.name}, one of the Robofriends. Contact: ${robot.email}.`;
  const image = avatarUrl(robot, 600);
  return {
    title: robot.name,
    description,
    alternates: { canonical: `/robot/${encodeURIComponent(robot.id)}` },
    openGraph: { type: 'profile', title: `${robot.name} | Robofriends`, description, images: [{ url: image, width: 600, height: 600, alt: robot.name }] },
    twitter: { card: 'summary_large_image', title: `${robot.name} | Robofriends`, description, images: [image] },
  };
}

export default async function RobotPage({ params }) {
  const { id } = await params;
  const robot = await getRobot(id);
  if (!robot) notFound();
  const url = `${SITE_URL}/robot/${encodeURIComponent(robot.id)}`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    mainEntity: { '@type': 'Thing', name: robot.name, image: avatarUrl(robot, 600), url },
    url,
  };
  return (
    <main id="main" className="detail">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Link href="/" className="back-link"><FaArrowLeft aria-hidden="true" /> All robots</Link>
      <article className="detail-card">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={avatarUrl(robot, 400)} alt={`Avatar of ${robot.name}`} width={400} height={400} className="detail-img" />
        <h1 className="detail-name">{robot.name}</h1>
        <p className="detail-email">{robot.email}</p>
        <RobotActions robot={robot} url={url} />
      </article>
    </main>
  );
}
