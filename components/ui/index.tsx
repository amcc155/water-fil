import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react';
import { Check } from 'lucide-react';
import Link from 'next/link';

const buttonStyles = {
  primary: 'bg-primary text-primary-contrast hover:bg-primary-hover',
  secondary: 'bg-secondary text-secondary-contrast hover:bg-secondary-hover',
  accent: 'bg-accent text-accent-contrast hover:bg-accent-hover',
  outline: 'border border-border-strong bg-surface text-text hover:border-primary hover:text-primary',
  ghost: 'bg-transparent text-text hover:bg-bg-alt'
};
const buttonSizes = { sm: 'min-h-10 px-4 text-sm', md: 'min-h-12 px-5 text-sm', lg: 'min-h-14 px-7 text-base' };
export type ButtonVariant = keyof typeof buttonStyles;
export function Button({ children, variant = 'primary', size = 'md', href, className = '', type = 'button' }: { children: ReactNode; variant?: ButtonVariant; size?: keyof typeof buttonSizes; href?: string; className?: string; type?: 'button' | 'submit' | 'reset' }) {
  const cls = `inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 focus-visible:ring-offset-bg ${buttonStyles[variant]} ${buttonSizes[size]} ${className}`;
  if (!href) return <button type={type} className={cls}>{children}</button>;
  if (href.startsWith('/') && !href.startsWith('//')) return <Link href={href} className={cls}>{children}</Link>;
  return <a href={href} className={cls}>{children}</a>;
}

export function Badge({ children, tone = 'primary', className = '' }: { children: ReactNode; tone?: 'primary' | 'secondary' | 'secondary-inverse' | 'accent' | 'success' | 'info'; className?: string }) {
  const tones = { primary: 'bg-primary/10 text-primary', secondary: 'bg-secondary/20 text-text', 'secondary-inverse': 'bg-secondary/20 text-text-inverse', accent: 'bg-accent/20 text-text', success: 'bg-success/10 text-success', info: 'bg-info/10 text-info' };
  return <span className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-bold tracking-wide ${tones[tone]} ${className}`}>{children}</span>;
}

export function Card({ children, className = '', id }: { children: ReactNode; className?: string; id?: string }) { return <div id={id} className={`rounded-3xl border border-border bg-surface shadow-card ${className}`}>{children}</div>; }
export function SectionBand({ children, variant = 'default', className = '', id }: { children: ReactNode; variant?: 'default' | 'alt' | 'primary' | 'dark'; className?: string; id?: string }) {
  const variants = { default: 'bg-bg text-text', alt: 'bg-bg-alt text-text', primary: 'bg-primary text-primary-contrast', dark: 'bg-overlay text-text-inverse' };
  return <section id={id} className={`${variants[variant]} py-20 sm:py-24 ${className}`}><div className="mx-auto w-full max-w-7xl px-5 sm:px-8">{children}</div></section>;
}

const controlClass = 'min-h-12 w-full rounded-xl border border-border-strong bg-surface px-4 text-text placeholder:text-text-muted focus:border-focus-ring focus:outline-none focus:ring-2 focus:ring-focus-ring/30';
export function Input(props: InputHTMLAttributes<HTMLInputElement>) { return <input {...props} className={`${controlClass} ${props.className ?? ''}`} />; }
export function Select(props: SelectHTMLAttributes<HTMLSelectElement>) { return <select {...props} className={`${controlClass} ${props.className ?? ''}`} />; }
export function Textarea(props: TextareaHTMLAttributes<HTMLTextAreaElement>) { return <textarea {...props} className={`${controlClass} min-h-32 py-3 ${props.className ?? ''}`} />; }

export function Alert({ children, tone = 'info' }: { children: ReactNode; tone?: 'info' | 'success' | 'warning' | 'danger' }) {
  const styles = { info: 'border-info/30 bg-info/10 text-text', success: 'border-success/30 bg-success/10 text-text', warning: 'border-warning/30 bg-warning/10 text-text', danger: 'border-danger/30 bg-danger/10 text-text' };
  return <div role="status" className={`rounded-2xl border p-4 ${styles[tone]}`}>{children}</div>;
}

export function GPGGauge({ value, label, cityValue = 2, wellValue = 12 }: { value: number; label?: string; cityValue?: number; wellValue?: number }) {
  const position = Math.min(Math.max(value, 0), 24) / 24 * 100;
  const cityPosition = Math.min(cityValue, 24) / 24 * 100;
  const wellPosition = Math.min(wellValue, 24) / 24 * 100;
  return <div className="w-full">
    <div className="mb-3 flex flex-wrap items-center justify-between gap-2"><span className="font-bold text-text">{label ?? `${value} GPG · ${value < 3 ? 'Soft' : value < 7 ? 'Slightly hard' : value < 14 ? 'Hard' : value < 20 ? 'Very hard' : 'Extreme'}`}</span><span className="text-xs text-text-muted">GPG = grains per gallon</span></div>
    <div className="relative pt-6">
      <div className="flex h-4 overflow-hidden rounded-full"><span className="w-[12.5%] bg-hardness-soft"/><span className="w-[16.67%] bg-hardness-slightly-hard"/><span className="w-[29.16%] bg-hardness-hard"/><span className="w-[25%] bg-hardness-very-hard"/><span className="flex-1 bg-hardness-extreme"/></div>
      <span className="absolute top-0 z-10 -translate-x-1/2 text-xs font-bold text-text" style={{ left: `${position}%` }}>{value} GPG</span>
      <span aria-hidden="true" className="gauge-marker absolute top-5 z-10 h-7 w-1 -translate-x-1/2 rounded-full bg-text shadow-card" style={{ left: `${position}%` }} />
      <span aria-hidden="true" className="absolute -top-1 z-0 h-2 w-2 -translate-x-1/2 rounded-full bg-primary ring-2 ring-surface" style={{ left: `${cityPosition}%` }} title="Typical city water marker" />
      <span aria-hidden="true" className="absolute -top-1 z-0 h-2 w-2 -translate-x-1/2 rounded-full bg-accent ring-2 ring-surface" style={{ left: `${wellPosition}%` }} title="Typical well water marker" />
    </div>
    <div className="mt-2 flex justify-between text-[10px] font-medium text-text-muted sm:text-xs"><span>Soft<br/>0–3</span><span>Slightly hard<br/>3–7</span><span>Hard<br/>7–14</span><span>Very hard<br/>14–20</span><span className="text-right">Extreme<br/>20+</span></div>
    <div className="mt-3 flex flex-wrap gap-4 text-xs text-text-muted"><span className="inline-flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-primary"/>Atlanta city water often soft (0–3 GPG illustration)</span><span className="inline-flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-accent"/>Well water varies (example marker {wellValue} GPG)</span></div>
  </div>;
}

export function CheckItem({ children }: { children: ReactNode }) { return <li className="flex gap-3 text-text-muted"><span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-success/10 text-success"><Check aria-hidden="true" className="h-3.5 w-3.5"/></span>{children}</li>; }
