'use client';

import { useState } from 'react';
import { themePresets } from '@/styles/themes';
import { siteConfig } from '@/siteConfig';
export function ThemeSwitcher() {
  const [preset, setPreset] = useState(siteConfig.theme.preset);
  if (process.env.NODE_ENV === 'production') return null;
  return <label className="fixed bottom-20 right-4 z-40 hidden items-center gap-2 rounded-full border border-border bg-surface px-3 py-2 text-xs font-semibold text-text shadow-card md:flex">Preview theme<select aria-label="Preview color theme" className="rounded-lg border border-border bg-surface px-2 py-1" value={preset} onChange={(e) => { const nextPreset = themePresets.find((item) => item === e.target.value); if (!nextPreset) return; setPreset(nextPreset); document.documentElement.dataset.theme = nextPreset; document.documentElement.dispatchEvent(new Event('themechange')); }}><option value={themePresets[0]}>Atlanta</option><option value="forest">Forest</option><option value="sunset">Sunset</option><option value="mono">Mono</option></select></label>;
}
