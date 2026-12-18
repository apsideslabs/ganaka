import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

/**
 * Display face for headings only.
 *
 * Body copy stays on the system stack — it renders crisply everywhere and costs
 * nothing. Headings get a real display face, because a page whose largest text
 * is the same typeface as its smallest has no focal point, and the eye slides
 * off it. Self-hosted at build time by next/font, so no runtime request to
 * Google and no layout shift.
 */
const display = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
});
import { SiteHeader } from '@/components/navigation/site-header';
import { SiteFooter } from '@/components/footer/site-footer';

export const metadata: Metadata = {
  title: {
    template: '%s | Gaṇaka',
    default: 'Gaṇaka — Jyotiṣa Calculation & Research',
  },
  description:
    'A modern platform being built around astronomical calculation, traditional Jyotiṣa methods, and traceable classical sources.',
  keywords: [
    'Jyotiṣa',
    'Jyotish',
    'Vedic Astrology',
    'Astronomical Calculation',
    'Ephemeris',
    'Pañcāṅga',
    'Ayanāṃśa',
    'Classical Sanskrit Texts',
    'Varāhamihira',
    'Parāśara',
  ],
  openGraph: {
    title: 'Gaṇaka — Jyotiṣa Calculation & Research',
    description:
      'A modern platform being built around astronomical calculation, traditional Jyotiṣa methods, and traceable classical sources.',
    type: 'website',
    siteName: 'Gaṇaka',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Gaṇaka — Jyotiṣa Calculation & Research',
    description:
      'A modern platform being built around astronomical calculation, traditional Jyotiṣa methods, and traceable classical sources.',
  },
  icons: {
    icon: '/logo.svg',
    shortcut: '/logo.svg',
    apple: '/logo.svg',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`h-full scroll-smooth ${display.variable}`}>
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col bg-[#F4F0E7] text-[#171614] font-sans antialiased selection:bg-[#E6DCCE] selection:text-[#8B2F0B]"
      >
        <SiteHeader />
        <main id="main-content" className="flex-1 flex flex-col">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}

