import localFont from 'next/font/local';
import { SITE_URL } from '@/lib/robots';
import ThemeToggle from '@/components/ThemeToggle';
import './globals.css';

const sega = localFont({ src: './SEGA.woff', variable: '--font-logo', display: 'swap' });

const title = 'Robofriends - Meet Your Robot Friends';
const description =
  'Browse a gallery of unique robot friends. Search by name or email, save favorites and share your favorite robot.';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: '%s | Robofriends' },
  description,
  keywords: ['robots', 'robofriends', 'robot gallery', 'robot avatars', 'robohash'],
  authors: [{ name: 'Dhruv Chheda', url: 'https://dhruvchheda.com' }],
  alternates: { canonical: '/' },
  openGraph: { type: 'website', siteName: 'Robofriends', title, description, url: '/' },
  twitter: { card: 'summary_large_image', title, description },
  robots: { index: true, follow: true },
};

export const viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#667eea' },
    { media: '(prefers-color-scheme: dark)', color: '#1a1b2e' },
  ],
};

const themeScript = `try{var t=localStorage.getItem('theme');if(t)document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Robofriends',
    url: SITE_URL,
    description,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${SITE_URL}/?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };
  return (
    <html lang="en" className={sega.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <a href="#main" className="skip-link">Skip to content</a>
        <ThemeToggle />
        {children}
      </body>
    </html>
  );
}
