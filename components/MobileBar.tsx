import { Phone, CalendarDays } from 'lucide-react';
import Link from 'next/link';
import { siteConfig } from '@/siteConfig';
export function MobileBar() { return <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-border bg-surface/95 p-2 pb-[max(.5rem,env(safe-area-inset-bottom))] shadow-soft backdrop-blur sm:hidden"><a href={`tel:${siteConfig.phone}`} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-primary text-sm font-bold text-primary-contrast"><Phone className="h-4 w-4"/>Call</a><Link href="/contact" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-accent text-sm font-bold text-accent-contrast"><CalendarDays className="h-4 w-4"/>Schedule</Link></div>; }
