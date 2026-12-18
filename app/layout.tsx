import type { Metadata } from 'next';
import { Source_Serif_4, IBM_Plex_Sans, IBM_Plex_Mono } from 'next/font/google';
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
/**
 * Three faces, each doing one job.
 *
 * Display: Source Serif 4 — an institutional serif, the voice of a printed
 * report rather than a dashboard title. (Newsreader was the first pick and was
 * replaced: the research pairs Source Serif 4 with IBM Plex for exactly this
 * kind of instrument UI.)
 *
 * UI: IBM Plex Sans — designed for interfaces and instruments, not a
 * geometric startup sans. Its slightly condensed forms let dense tables stay
 * legible at 12–13px, which is most of this app.
 *
 * Numerals: IBM Plex Mono — every figure in the workspace is tabular, so
 * columns of degrees, virūpas and bindus line up instead of drifting.
 *
 * All three self-host at build via next/font: no runtime request, no shift.
 */
const display = Source_Serif_4({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
});

const sans = IBM_Plex_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

const mono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-mono',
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
    <html lang="en" className={`h-full scroll-smooth ${display.variable} ${sans.variable} ${mono.variable}`}>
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

