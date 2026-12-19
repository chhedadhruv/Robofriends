import Link from 'next/link';

export const metadata = { title: 'Not found', robots: { index: false } };

export default function NotFound() {
  return (
    <main id="main" className="state-box">
      <h1>Robot not found</h1>
      <p>That robot has wandered off.</p>
      <Link href="/" className="btn-primary">Back to all robots</Link>
    </main>
  );
}
