import Link from 'next/link';

export function Logo({ inverse = false }: { inverse?: boolean }) {
  return <Link href="/" className={`inline-flex items-center gap-2.5 rounded-lg font-heading text-sm font-extrabold leading-tight tracking-tight focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring ${inverse ? 'text-text-inverse' : 'text-primary'}`} aria-label="Atlanta Water Experts home">
    <svg width="42" height="46" viewBox="0 0 42 46" aria-hidden="true" className="shrink-0">
      <path d="M21 2C16 10 5 21 5 30a16 16 0 0 0 32 0C37 21 26 10 21 2Z" fill="currentColor"/>
      <path d="M11 31c0-5 5-11 10-17 5 7 10 12 10 17a10 10 0 0 1-20 0Z" className="fill-secondary"/>
      <path d="M15 33h3v-6h3v6h3v-9l4 3v6h2" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
    <span>ATLANTA WATER<br/>EXPERTS</span>
  </Link>;
}
