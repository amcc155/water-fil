'use client';

import { useState } from 'react';
import type { FormEvent } from 'react';
import { MapPin, ShieldCheck } from 'lucide-react';
import { zipCodes, getZip, ZipRecord } from '@/data/zipcodes';
import { Button, Card, GPGGauge, Input, Alert, Badge } from './ui';
import { siteConfig } from '@/siteConfig';

export function ZipChecker({ compact = false, initialZip = '' }: { compact?: boolean; initialZip?: string }) {
  const [zip, setZip] = useState(initialZip.replace(/\D/g, '').slice(0, 5));
  const [error, setError] = useState('');
  const [result, setResult] = useState<ZipRecord | null | undefined>(undefined);
  const [notify, setNotify] = useState('');
  const [notified, setNotified] = useState(false);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!/^\d{5}$/.test(zip)) { setError('Enter a 5-digit ZIP code to check local coverage.'); setResult(undefined); return; }
    setError(''); setResult(getZip(zip) ?? null); setNotified(false);
  }
  function join(event: FormEvent<HTMLFormElement>) { event.preventDefault(); if (notify.includes('@')) setNotified(true); }
  const counties = Array.from(new Set(zipCodes.map((item) => item.county)));
  return <div className={`grid gap-8 ${compact ? '' : 'lg:grid-cols-[.82fr_1.18fr] lg:items-start'}`}>
    <Card className="overflow-hidden p-6 sm:p-8">
      <Badge tone="secondary"><MapPin className="h-3.5 w-3.5"/>LOCAL COVERAGE</Badge>
      <h2 className="mt-4 font-heading text-2xl font-extrabold tracking-tight text-text sm:text-3xl">Is your home in our service area?</h2>
      <p className="mt-3 leading-7 text-text-muted">Enter your ZIP code for a quick look at coverage and a starting point for a water conversation.</p>
      <form className="mt-6" onSubmit={submit} noValidate>
        <label htmlFor="service-zip" className="mb-2 block text-sm font-bold text-text">Home ZIP code</label>
        <div className="flex flex-col gap-3 sm:flex-row"><Input id="service-zip" inputMode="numeric" autoComplete="postal-code" maxLength={5} pattern="[0-9]{5}" placeholder="30303" value={zip} onChange={(event) => setZip(event.target.value.replace(/\D/g, '').slice(0,5))} aria-invalid={Boolean(error)} aria-describedby={error ? 'zip-error' : undefined}/><Button type="submit" size="md">Check my ZIP</Button></div>
        {error && <p id="zip-error" role="alert" className="mt-2 text-sm font-semibold text-danger">{error}</p>}
      </form>
      <p className="mt-5 text-xs leading-5 text-text-muted">Coverage and water profile data is being prepared for launch. Hardness values shown are placeholders and need confirmation from current utility reports or a lab test.</p>
      <div className="mt-5 flex flex-wrap gap-2">{counties.slice(0, 6).map((county) => <span key={county} className="rounded-full bg-bg-alt px-3 py-1.5 text-xs font-semibold text-text-muted">{county} County</span>)}</div>
    </Card>
    <div aria-live="polite" className="min-h-10">
      {result && <ZipResult record={result}/>}
      {result === null && <Card className="p-6 sm:p-8"><Alert tone="warning"><strong>We do not have a coverage listing for {zip} yet.</strong><p className="mt-1 text-sm text-text-muted">We may still be able to help. Send us your ZIP and we’ll check with the team.</p></Alert><div className="mt-5 flex flex-wrap gap-3"><Button href="/contact" variant="primary">Ask about my area</Button><a href={`tel:${siteConfig.phone}`} className="inline-flex min-h-12 items-center rounded-full border border-border-strong px-5 font-semibold text-text">Call {siteConfig.phone}</a></div><form onSubmit={join} className="mt-6 border-t border-border pt-5"><label htmlFor="notify-email" className="mb-2 block text-sm font-bold">Get a service-area update</label><div className="flex flex-col gap-3 sm:flex-row"><Input id="notify-email" type="email" required placeholder="you@example.com" value={notify} onChange={(e) => setNotify(e.target.value)}/><Button type="submit" variant="outline">Notify me</Button></div>{notified && <p role="status" className="mt-3 text-sm font-semibold text-success">Your email is noted for this demo. Connect a mailing-list service before launch to store requests.</p>}<p className="mt-2 text-xs text-text-muted">Demo only: entries are not stored or sent.</p></form></Card>}
    </div>
  </div>;
}

function ZipResult({ record }: { record: ZipRecord }) {
  const [email, setEmail] = useState('');
  const [notified, setNotified] = useState(false);
  const source = record.waterSource === 'city' ? 'City water' : record.waterSource === 'well' ? 'Private well' : 'City or well water';
  const waterNote = record.waterSource === 'city'
    ? 'Metro Atlanta city water is often relatively soft. Taste and odor concerns, including chlorine or chloramine, may be more relevant than hardness for many homes.'
    : record.waterSource === 'well'
      ? 'Water conditions can vary from one well to another. A current lab test guides treatment for hardness, iron, sulfur and manganese.'
      : 'A ZIP code can include homes with different water supplies. Confirm whether your home uses city or well water; a well needs a current lab test before treatment is selected.';
  const setupNote = record.waterSource === 'city'
    ? 'carbon filtration for taste and odor, with a softener selected if your home needs one.'
    : record.waterSource === 'well'
      ? 'a water test and a system designed to match the results.'
      : 'confirm the water source first, then choose city-water filtration or well pretreatment from the home’s test results.';
  return <Card className="overflow-hidden border-primary/20">
    <div className="flex flex-wrap items-center justify-between gap-3 bg-bg-alt px-6 py-5 sm:px-8"><div><Badge tone={record.served ? 'success' : 'accent'}><ShieldCheck className="h-3.5 w-3.5"/>{record.served ? 'SERVICE AREA' : 'NOT CURRENTLY SERVED'}</Badge><h3 className="mt-2 font-heading text-xl font-extrabold">{record.city}, {record.county} County · {record.zip}</h3></div><span className={`rounded-full px-3 py-1.5 text-xs font-bold ${record.served ? 'bg-success/10 text-success' : 'bg-warning/10 text-warning'}`}>{record.served ? 'Currently listed as served' : 'Not on our current service list'}</span></div>
    <div className="p-6 sm:p-8"><div className="grid gap-5 sm:grid-cols-2"><div><p className="text-xs font-bold uppercase tracking-wider text-text-muted">Likely water source</p><p className="mt-1 font-semibold text-text">{source}</p></div><div><p className="text-xs font-bold uppercase tracking-wider text-text-muted">Treatment disinfectant</p><p className="mt-1 font-semibold text-text">{record.chlorineType === 'chloramine' ? 'Chloramine (placeholder)' : 'Chlorine (placeholder)'}</p></div></div>
      <div className="mt-6 rounded-2xl bg-bg-alt p-5"><GPGGauge value={record.hardnessGPG} label={`${record.hardnessGPG} GPG · ${record.hardnessLabel} (placeholder)`}/></div>
      <Alert tone="warning"><strong>Water profile is not verified.</strong> {record.notes}</Alert>
      {!record.served && <Alert tone="info"><strong>This ZIP is not currently in our listed service area.</strong> Contact our team to confirm whether we can help your address.</Alert>}
      <p className="mt-4 text-sm leading-6 text-text-muted">{waterNote} Suggested starting point: {setupNote}</p>
      <p className="mt-4 text-xs text-text-muted">Data source: placeholder pending utility CCR or lab verification · Last verified: {record.lastVerified}</p>
      <div className="mt-5 flex flex-wrap gap-3"><Button href={`tel:${siteConfig.phone}`}>Call our team</Button>{record.served ? <Button href="/contact" variant="accent">Schedule a conversation</Button> : <Button href="/contact" variant="accent">Ask about my area</Button>}</div>
      {!record.served && <form onSubmit={(event) => { event.preventDefault(); if (email.includes('@')) setNotified(true); }} className="mt-6 border-t border-border pt-5"><label htmlFor="known-unserved-email" className="mb-2 block text-sm font-bold">Ask us to notify you if coverage changes</label><div className="flex flex-col gap-3 sm:flex-row"><Input id="known-unserved-email" type="email" required placeholder="you@example.com" value={email} onChange={(event) => setEmail(event.target.value)}/><Button type="submit" variant="outline">Notify me</Button></div>{notified && <p role="status" className="mt-3 text-sm font-semibold text-success">Your email is noted for this demo only. Connect a mailing-list service before launch.</p>}<p className="mt-2 text-xs text-text-muted">Demo only: entries are not stored or sent.</p></form>}
    </div>
  </Card>;
}
