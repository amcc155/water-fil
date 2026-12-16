import type { Metadata } from 'next';
import { siteConfig } from '@/siteConfig';

export function createPageMetadata(title: string, description: string, path: string, noIndex = false): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: 'website', locale: 'en_US', siteName: siteConfig.name, title, description, url: new URL(path, siteConfig.url).toString() },
    twitter: { card: 'summary_large_image', title, description },
    ...(noIndex ? { robots: { index: false, follow: true } } : {})
  };
}
