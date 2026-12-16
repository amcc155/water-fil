'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Logo } from './Logo';
import { siteConfig } from '@/siteConfig';
import { zipCodes } from '@/data/zipcodes';

function DarkModeControl() {
  const [dark, setDark] = useState(siteConfig.theme.mode === 'dark');
  function toggle() {
    const next = !dark; setDark(next);
    document.documentElement.dataset.themeMode = next ? 'dark' : 'light';
    document.documentElement.dispatchEvent(new Event('themechange'));
  }
  return <button onClick={toggle} className="rounded-full border border-border-strong px-3 py-2 text-xs font-semibold text-text-inverse hover:bg-surface/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring" aria-pressed={dark}>{dark ? 'Use light appearance' : 'Use dark appearance'}</button>;
}
export function Footer() {
  const cities = Array.from(new Set(zipCodes.map((item) => item.city))).slice(0, 8);
  return <footer className="bg-primary text-text-inverse">
    <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 lg:grid-cols-[1.25fr_1fr_1fr_1.2fr]">
      <div><Logo inverse/><p className="mt-5 max-w-xs text-sm leading-6 text-text-inverse/75">Clear answers and thoughtfully installed water treatment for homes around metro Atlanta.</p><div className="mt-5"><DarkModeControl/></div></div>
      <div><h2 className="font-heading text-sm font-bold">Explore</h2><div className="mt-4 grid gap-3 text-sm text-text-inverse/75"><Link href="/about" className="hover:text-text-inverse">About us</Link><Link href="/systems" className="hover:text-text-inverse">Systems</Link><Link href="/gallery" className="hover:text-text-inverse">Gallery</Link><Link href="/knowledge" className="hover:text-text-inverse">Knowledge</Link><Link href="/compare" className="hover:text-text-inverse">Compare</Link><Link href="/warranty" className="hover:text-text-inverse">Warranty</Link></div></div>
      <div><h2 className="font-heading text-sm font-bold">Service areas</h2><div className="mt-4 flex flex-wrap gap-2">{cities.map((city) => <Link key={city} href="/service-areas" className="rounded-full border border-text-inverse/20 px-3 py-1.5 text-xs text-text-inverse/80 hover:bg-text-inverse/10">{city}</Link>)}</div><Link href="/service-areas" className="mt-4 inline-block text-sm font-semibold text-secondary">See ZIP coverage →</Link></div>
      <div><h2 className="font-heading text-sm font-bold">Talk with a local specialist</h2><div className="mt-4 grid gap-3 text-sm text-text-inverse/80"><a href={`tel:${siteConfig.phone}`} className="hover:text-text-inverse">{siteConfig.phone}</a><a href={`mailto:${siteConfig.email}`} className="hover:text-text-inverse">{siteConfig.email}</a><p>Hours: {siteConfig.hours}</p><p>Georgia license: {siteConfig.license}</p><Link href="/contact" className="font-semibold text-secondary">Contact our team →</Link></div></div>
    </div>
    <div className="border-t border-text-inverse/15"><div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-5 text-xs text-text-inverse/65 sm:flex-row sm:items-center sm:justify-between sm:px-8"><span>© {new Date().getFullYear()} Atlanta Water Experts. All rights reserved.</span><div className="flex gap-5"><Link href="/privacy">Privacy policy</Link><Link href="/terms">Terms</Link></div></div></div>
  </footer>;
}
