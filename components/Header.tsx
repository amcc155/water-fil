'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X, ChevronDown, Phone } from 'lucide-react';
import { Logo } from './Logo';
import { siteConfig } from '@/siteConfig';
import { Button } from './ui';

const mainLinks = [['Home','/'],['About','/about'],['Systems','/systems'],['Gallery','/gallery'],['Service Areas','/service-areas'],['Contact','/contact']];
export function Header() {
  const [open, setOpen] = useState(false);
  const [resources, setResources] = useState(false);
  return <header className="sticky top-0 z-50 border-b border-border bg-surface/95 shadow-card backdrop-blur">
    <div className="mx-auto flex min-h-[76px] max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
      <Logo/>
      <nav aria-label="Main navigation" className="hidden items-center gap-5 xl:flex">
        {mainLinks.map(([label, href]) => <Link key={label} href={href} className="text-sm font-semibold text-text-muted transition hover:text-primary">{label}</Link>)}
        <div className="relative" onMouseLeave={() => setResources(false)}>
          <button aria-expanded={resources} onClick={() => setResources(!resources)} onMouseEnter={() => setResources(true)} className="inline-flex items-center gap-1 text-sm font-semibold text-text-muted hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring">Resources <ChevronDown className="h-4 w-4"/></button>
          {resources && <div className="absolute right-0 top-full min-w-48 rounded-2xl border border-border bg-surface p-2 shadow-soft"><Link onClick={() => setResources(false)} className="block rounded-xl px-3 py-2 text-sm hover:bg-bg-alt" href="/knowledge">Knowledge</Link><Link onClick={() => setResources(false)} className="block rounded-xl px-3 py-2 text-sm hover:bg-bg-alt" href="/compare">Compare</Link><Link onClick={() => setResources(false)} className="block rounded-xl px-3 py-2 text-sm hover:bg-bg-alt" href="/warranty">Warranty</Link></div>}
        </div>
      </nav>
      <div className="hidden items-center gap-3 xl:flex"><a href={`tel:${siteConfig.phone}`} className="inline-flex items-center gap-2 text-sm font-bold text-primary"><Phone className="h-4 w-4"/>{siteConfig.phone}</a><Button href="/contact" size="sm" variant="accent">Schedule your install</Button></div>
      <button aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} onClick={() => setOpen(!open)} className="grid h-11 w-11 place-items-center rounded-xl border border-border text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring xl:hidden">{open ? <X/> : <Menu/>}</button>
    </div>
    {open && <nav aria-label="Mobile navigation" className="border-t border-border bg-surface px-5 py-4 xl:hidden"><div className="mx-auto grid max-w-7xl gap-1">{mainLinks.map(([label, href]) => <Link onClick={() => setOpen(false)} key={label} href={href} className="rounded-lg px-3 py-3 font-semibold text-text hover:bg-bg-alt">{label}</Link>)}<button aria-expanded={resources} onClick={() => setResources(!resources)} className="flex items-center justify-between rounded-lg px-3 py-3 text-left font-semibold text-text hover:bg-bg-alt">Resources <ChevronDown className="h-4 w-4"/></button>{resources && <div className="grid pl-4"><Link onClick={() => setOpen(false)} href="/knowledge" className="px-3 py-2 text-sm text-text-muted">Knowledge</Link><Link onClick={() => setOpen(false)} href="/compare" className="px-3 py-2 text-sm text-text-muted">Compare</Link><Link onClick={() => setOpen(false)} href="/warranty" className="px-3 py-2 text-sm text-text-muted">Warranty</Link></div>}<a href={`tel:${siteConfig.phone}`} className="flex items-center gap-2 px-3 py-3 font-bold text-primary"><Phone className="h-4 w-4"/>{siteConfig.phone}</a><Link onClick={() => setOpen(false)} href="/contact" className="mt-2 inline-flex min-h-12 items-center justify-center rounded-full bg-accent px-5 text-sm font-semibold text-accent-contrast">Schedule your install</Link></div></nav>}
  </header>;
}
