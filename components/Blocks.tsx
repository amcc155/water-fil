import type { ReactNode } from 'react';
import Link from 'next/link';
import { ArrowRight, Droplets, ShieldCheck, Wrench, Sparkles, MapPinned, Phone, Mail } from 'lucide-react';
import { Badge, Button, Card, SectionBand } from './ui';
import { siteConfig } from '@/siteConfig';

export function PageIntro({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return <SectionBand variant="alt" className="!pb-14 !pt-14 sm:!pt-20"><Badge tone="secondary">{eyebrow}</Badge><h1 className="mt-5 max-w-4xl font-heading text-4xl font-extrabold tracking-tight text-text sm:text-5xl">{title}</h1><p className="mt-5 max-w-3xl text-lg leading-8 text-text-muted">{description}</p></SectionBand>;
}
export function CtaBand({ title = 'A clearer next step starts with a conversation.', body = 'Tell us about your home and we’ll help you understand what makes sense for your water.' }: { title?: string; body?: string }) {
  return <SectionBand variant="primary" className="cta-gradient relative overflow-hidden"><div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center"><div className="max-w-3xl"><Badge tone="secondary-inverse">LOCAL, NO-PRESSURE GUIDANCE</Badge><h2 className="mt-5 font-heading text-3xl font-extrabold tracking-tight sm:text-4xl">{title}</h2><p className="mt-4 text-base leading-7 text-text-inverse/75">{body}</p></div><div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row"><Button href={`tel:${siteConfig.phone}`} variant="secondary"><Phone className="h-4 w-4"/>Call us</Button><Button href={`mailto:${siteConfig.email}`} variant="accent"><Mail className="h-4 w-4"/>Email our team</Button></div></div><p className="mt-6 text-xs text-text-inverse/65">We aim to respond the same day during posted business hours.</p></SectionBand>;
}
export function FeatureCards() {
  const items = [
    { icon: ShieldCheck, title: 'Straightforward pricing', description: 'Know the planned scope and installed price before work begins.' },
    { icon: Droplets, title: 'No commissioned sales', description: 'Get practical recommendations based on your water and household.' },
    { icon: Wrench, title: 'Equipment sourced directly', description: 'A focused system plan with components selected for their role.' },
    { icon: MapPinned, title: 'Atlanta area, locally focused', description: 'A neighborhood-minded team serving metro Atlanta homes.' }
  ];
  return <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{items.map(({ icon: Icon, title, description }) => <Card key={title} className="p-6"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-secondary/20 text-primary"><Icon aria-hidden="true" className="h-6 w-6"/></span><h3 className="mt-5 font-heading text-lg font-bold">{title}</h3><p className="mt-2 text-sm leading-6 text-text-muted">{description}</p></Card>)}</div>;
}
export function LinkCard({ href, eyebrow, title, description }: { href: string; eyebrow: string; title: string; description: string }) {
  return <Link href={href} className="group block rounded-3xl border border-border bg-surface p-6 shadow-card transition hover:-translate-y-1 hover:border-border-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"><p className="text-xs font-bold uppercase tracking-wider text-link">{eyebrow}</p><h2 className="mt-3 font-heading text-xl font-bold">{title}</h2><p className="mt-3 text-sm leading-6 text-text-muted">{description}</p><span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-primary">Explore <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1"/></span></Link>;
}
export function PhotoPlaceholder({ title, description }: { title: string; description: string }) {
  return <div role="img" aria-label={description} className="watermark-dots grid aspect-[4/3] place-items-center overflow-hidden rounded-3xl bg-bg-alt text-primary"><div className="text-center"><Sparkles aria-hidden="true" className="mx-auto h-9 w-9 text-secondary"/><p className="mt-3 text-xs font-bold tracking-widest">IMAGE PLACEHOLDER</p><p className="mt-1 text-sm font-semibold">{title}</p></div></div>;
}
export function InfoCard({ title, children }: { title: string; children: ReactNode }) { return <Card className="p-6"><h3 className="font-heading text-lg font-bold">{title}</h3><div className="mt-3 text-sm leading-6 text-text-muted">{children}</div></Card>; }
