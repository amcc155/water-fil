'use client';

export function Tabs({ tabs, active, onChange }: { tabs: string[]; active: string; onChange: (tab: string) => void }) {
  return <div role="tablist" className="inline-flex flex-wrap gap-1 rounded-full bg-bg-alt p-1">{tabs.map((tab) => <button key={tab} role="tab" aria-selected={tab === active} onClick={() => onChange(tab)} className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring ${tab === active ? 'bg-primary text-primary-contrast' : 'text-text-muted hover:text-text'}`}>{tab}</button>)}</div>;
}
