'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { X, ArrowUpRight } from 'lucide-react';
import { Tabs } from './ui/Tabs';

const photos = [
  { title: 'Compact city-water setup', category: 'City water', alt: 'Placeholder illustration of a tidy whole-home filtration installation in a utility room.' },
  { title: 'Under-sink drinking water', category: 'Drinking water', alt: 'Placeholder illustration of a reverse-osmosis faucet and under-sink system.' },
  { title: 'Carbon filtration stage', category: 'City water', alt: 'Placeholder illustration of a carbon filtration tank beside home plumbing.' },
  { title: 'Well-water treatment', category: 'Well water', alt: 'Placeholder illustration of a well-water pretreatment tank installation.' },
  { title: 'Softener and bypass', category: 'City water', alt: 'Placeholder illustration of a water softener with a plumbing bypass.' },
  { title: 'Finished equipment corner', category: 'Well water', alt: 'Placeholder illustration of labeled water treatment equipment in a home.' }
];
const palettes = ['bg-primary/10 text-primary','bg-secondary/20 text-text','bg-accent/15 text-text','bg-info/10 text-info','bg-success/10 text-success','bg-warning/10 text-warning'];
export function GalleryGrid() {
  const [filter, setFilter] = useState('All projects');
  const [selected, setSelected] = useState<number | null>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const filters = ['All projects','City water','Well water','Drinking water'];
  const visible = useMemo(() => photos.map((item, index) => ({ ...item, index })).filter((item) => filter === 'All projects' || item.category === filter), [filter]);
  useEffect(() => {
    if (selected === null) return;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    closeButton.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelected(null);
      if (event.key === 'ArrowRight') setSelected((current) => current === null ? null : (current + 1) % photos.length);
      if (event.key === 'ArrowLeft') setSelected((current) => current === null ? null : (current + photos.length - 1) % photos.length);
      if (event.key === 'Tab') { event.preventDefault(); closeButton.current?.focus(); }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => { window.removeEventListener('keydown', onKeyDown); previousFocus?.focus(); };
  }, [selected]);
  return <>
    <div className="mb-8"><Tabs tabs={filters} active={filter} onChange={setFilter}/></div>
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{visible.map((item) => <button key={item.title} onClick={() => setSelected(item.index)} aria-label={`Open image: ${item.alt}`} className="group overflow-hidden rounded-3xl border border-border bg-surface text-left shadow-card transition hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring">
      <div role="img" aria-label={item.alt} className={`relative grid aspect-[4/3] place-items-center overflow-hidden ${palettes[item.index]} watermark-dots`}><Illustration index={item.index}/><span className="absolute bottom-4 left-4 rounded-full bg-surface/90 px-3 py-1.5 text-xs font-bold text-text">PHOTO PLACEHOLDER</span><span className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-surface text-primary opacity-0 transition group-hover:opacity-100"><ArrowUpRight className="h-5 w-5"/></span></div>
      <div className="p-5"><p className="text-xs font-bold uppercase tracking-wider text-text-muted">{item.category}</p><h2 className="mt-2 font-heading text-lg font-bold text-text">{item.title}</h2></div>
    </button>)}</div>
    {selected !== null && <div role="dialog" aria-modal="true" aria-labelledby="gallery-dialog-title" onClick={() => setSelected(null)} className="fixed inset-0 z-[60] grid place-items-center bg-overlay/80 p-5"><div onClick={(e) => e.stopPropagation()} className="relative w-full max-w-3xl overflow-hidden rounded-3xl bg-surface p-4 shadow-soft"><button ref={closeButton} type="button" onClick={() => setSelected(null)} aria-label="Close image" aria-keyshortcuts="Escape" className="absolute right-6 top-6 z-10 grid h-10 w-10 place-items-center rounded-full bg-surface text-primary shadow-card"><X/></button><div role="img" aria-label={photos[selected].alt} className={`grid aspect-video place-items-center rounded-2xl ${palettes[selected]} watermark-dots`}><Illustration index={selected}/></div><h2 id="gallery-dialog-title" className="mt-4 font-heading text-xl font-bold">{photos[selected].title}</h2><p className="mt-1 text-sm text-text-muted">Placeholder artwork. Replace with an original installation photo before launch.</p><p className="mt-2 text-xs text-text-muted">Use the left and right arrow keys to browse.</p></div></div>}
  </>;
}
function Illustration({ index }: { index: number }) { return <svg viewBox="0 0 240 160" className="h-36 w-56 max-w-[80%]" aria-hidden="true"><path d="M26 132h188" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/><rect x="48" y="45" width="56" height="82" rx="18" fill="currentColor" opacity=".82"/><rect x="127" y="58" width="53" height="69" rx="14" fill="currentColor" opacity=".48"/><path d="M76 45V31h28v14M154 58V43h23v15M103 68h24M180 83h18v16h-18" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/><circle cx={82 + (index % 3) * 14} cy="81" r="6" className="fill-secondary"/><path d="M63 119h27M140 116h26" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/></svg>; }
