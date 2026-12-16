import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Inter, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { siteConfig } from '@/siteConfig';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { MobileBar } from '@/components/MobileBar';
import { ThemeSwitcher } from '@/components/ThemeSwitcher';
import { ThemeColorMeta } from '@/components/ThemeColorMeta';

const headingFont = Plus_Jakarta_Sans({ subsets: ['latin'], display: 'swap', variable: '--font-plus-jakarta' });
const bodyFont = Inter({ subsets: ['latin'], display: 'swap', variable: '--font-inter' });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: 'Whole-Home Water Treatment in Atlanta | Atlanta Water Experts', template: '%s | Atlanta Water Experts' },
  description: siteConfig.description,
  keywords: ['water treatment Atlanta', 'whole-home water filtration Atlanta', 'water softener Atlanta GA', 'reverse osmosis Atlanta', 'well water treatment Georgia'],
  alternates: { canonical: '/' },
  openGraph: { type: 'website', locale: 'en_US', siteName: siteConfig.name, title: 'Atlanta Water Experts', description: siteConfig.description, url: siteConfig.url },
  twitter: { card: 'summary_large_image', title: 'Whole-Home Water Treatment in Atlanta | Atlanta Water Experts', description: siteConfig.description },
  other: { 'geo.region': 'US-GA', 'geo.placename': 'Atlanta', 'geo.position': '33.7490;-84.3880', 'ICBM': '33.7490, -84.3880' }
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <html lang="en" className={`${headingFont.variable} ${bodyFont.variable}`} data-scroll-behavior="smooth" data-theme={siteConfig.theme.preset} data-theme-mode={siteConfig.theme.mode}>
    <body className="min-h-screen pb-16 font-body antialiased sm:pb-0">
      <a href="#main-content" className="sr-only z-[100] rounded-lg bg-surface p-3 text-text focus:not-sr-only focus:fixed focus:left-4 focus:top-4">Skip to main content</a>
      <Header/><main id="main-content">{children}</main><Footer/><MobileBar/><ThemeSwitcher/><ThemeColorMeta/>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'LocalBusiness', name: siteConfig.name, description: siteConfig.description, telephone: siteConfig.phone, email: siteConfig.email, areaServed: ['Atlanta, GA', 'Fulton County, GA', 'DeKalb County, GA', 'Cobb County, GA', 'Gwinnett County, GA', 'Clayton County, GA', 'Cherokee County, GA', 'Forsyth County, GA', 'Henry County, GA'], geo: { '@type': 'GeoCoordinates', latitude: 33.7490, longitude: -84.3880 }, address: { '@type': 'PostalAddress', addressLocality: 'Atlanta', addressRegion: 'GA', postalCode: siteConfig.postalCode, addressCountry: 'US' } }).replace(/</g, '\\u003c') }}/>
      <div aria-hidden="true" className="hidden">Analytics placeholder: add your analytics provider and measurement ID before launch.</div>
    </body>
  </html>;
}
