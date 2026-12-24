import type { Metadata, Viewport } from 'next';
import { Cinzel, Oswald, Source_Sans_3 } from 'next/font/google';

const cinzel = Cinzel({ subsets: ['latin'], weight: ['600','700','900'], display: 'swap', variable: '--font-cinzel' });
const oswald = Oswald({ subsets: ['latin'], weight: ['400','500','600','700'], display: 'swap', variable: '--font-oswald' });
const sourceSans = Source_Sans_3({ subsets: ['latin'], weight: ['400','600'], display: 'swap', variable: '--font-source' });
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import MobileNav from '@/components/layout/MobileNav';
import Footer from '@/components/layout/Footer';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://hungergamessimulators.com'),
  title: {
    default: 'Hunger Games Simulator — Run the Games, Predict the Victor',
    template: '%s | Hunger Games Simulator',
  },
  description: 'A detailed fan-made Hunger Games simulator. Simulate the 61st Last Cannon Edition, 10th Games, 74th Games, Quarter Quell and custom arenas. 60 tribute stat sheets, 1v1 fights, odds calculator, and Hunger Games quiz.',
  openGraph: {
  type: 'website',
  siteName: 'Hunger Games Simulator',
  title: 'Hunger Games Simulator — Run the Games, Predict the Victor',
  description:
    'A detailed fan-made Hunger Games simulator. Run the 61st Last Cannon Edition, 10th Games, 74th Games, Quarter Quell, or custom arenas. 60 tribute stat sheets, 1v1 fights, victory odds, and a 30-question quiz.',
  images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'Hunger Games Simulator — run the Games, predict the victor' }],
},
twitter: {
  card: 'summary_large_image',
  title: 'Hunger Games Simulator — Run the Games, Predict the Victor',
  description:
    'A detailed fan-made Hunger Games simulator. Run the 61st Last Cannon Edition, 10th Games, 74th Games, Quarter Quell, or custom arenas. 60 tribute stat sheets, 1v1 fights, victory odds, and a 30-question quiz.',
  images: ['/og-image.jpg'],
},
robots: { index: true, follow: true },
  icons: {
    icon: [{ url: '/favicon.ico', sizes: 'any' }],
    shortcut: '/favicon.ico',
    apple: '/favicon.ico',
  },
  verification: { google: 'mshfjsiZulqKEtHdlYgw5lsVFCbP4oic22wRcwwktl0' },
  alternates: { canonical: '/' },
  authors: [{ name: 'Hunger Games Simulator' }],
  category: 'Entertainment',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#080a06',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const orgSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Hunger Games Simulator',
    url: 'https://hungergamessimulators.com',
    logo: 'https://hungergamessimulators.com/og-image.jpg',
  };
  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Hunger Games Simulator',
    url: 'https://hungergamessimulators.com',
    inLanguage: 'en',
  };
  return (
    <html lang="en" className={`${cinzel.variable} ${oswald.variable} ${sourceSans.variable}`}>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }} />
      </head>
      <body style={{ backgroundColor: '#080a06', color: '#e8e0d0', minHeight: '100vh', margin: 0 }}>
        <Navbar />
        <a href="#main" className="skip-link">Skip to content</a>
        <main id="main" className="site-main">{children}</main>
        <Footer />
        <MobileNav />
      </body>
    </html>
  );
}
