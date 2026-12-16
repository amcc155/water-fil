'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export function Accordion({ items }: { items: Array<{ question: string; answer: string }> }) {
  const [open, setOpen] = useState<number | null>(0);
  return <div className="divide-y divide-border rounded-3xl border border-border bg-surface px-6 sm:px-8">{items.map((item, index) => <div key={item.question} className="py-1">
    <button className="flex w-full items-center justify-between gap-5 py-5 text-left font-heading text-base font-bold text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring" aria-expanded={open === index} onClick={() => setOpen(open === index ? null : index)}>
      {item.question}<ChevronDown aria-hidden="true" className={`h-5 w-5 shrink-0 transition-transform ${open === index ? 'rotate-180 text-primary' : 'text-text-muted'}`} />
    </button>
    {open === index && <p className="max-w-3xl pb-6 pr-8 leading-7 text-text-muted">{item.answer}</p>}
  </div>)}</div>;
}
