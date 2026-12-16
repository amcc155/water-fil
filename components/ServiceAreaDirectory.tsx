'use client';

import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { zipCodes } from '@/data/zipcodes';
import { Input, Select, Card, Badge } from './ui';
export function ServiceAreaDirectory() {
  const [search, setSearch] = useState('');
  const [county, setCounty] = useState('All counties');
  const counties = useMemo(() => ['All counties', ...Array.from(new Set(zipCodes.map((item) => item.county))).sort()], []);
  const rows = zipCodes.filter((item) => (county === 'All counties' || item.county === county) && `${item.zip} ${item.city} ${item.county}`.toLowerCase().includes(search.toLowerCase()));
  return <><Card className="mb-6 p-5"><div className="grid gap-4 md:grid-cols-[1fr_260px]"><label><span className="mb-2 block text-sm font-bold">Search city or ZIP</span><span className="relative block"><Search aria-hidden="true" className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted"/><Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Try Atlanta or 30303" className="pl-11"/></span></label><label><span className="mb-2 block text-sm font-bold">County</span><Select value={county} onChange={(e) => setCounty(e.target.value)}>{counties.map((item) => <option key={item}>{item}</option>)}</Select></label></div></Card>
    <p className="mb-4 text-sm text-text-muted" aria-live="polite">Showing {rows.length} of {zipCodes.length} ZIP codes in the current placeholder directory.</p>
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{rows.map((item) => <Card key={item.zip} className="p-5"><div className="flex items-start justify-between gap-3"><div><p className="font-heading text-xl font-extrabold">{item.zip}</p><p className="mt-1 text-sm font-semibold">{item.city}</p><p className="text-xs text-text-muted">{item.county} County</p></div><Badge tone="success">Listed</Badge></div><p className="mt-4 text-xs leading-5 text-text-muted">Water source: {item.waterSource} · profile not verified</p></Card>)}</div>
    {rows.length === 0 && <Card className="p-8 text-center"><p className="font-bold">No matching ZIP codes</p><p className="mt-2 text-sm text-text-muted">Try another city, county or ZIP.</p></Card>}
  </>;
}
