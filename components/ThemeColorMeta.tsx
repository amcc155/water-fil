'use client';

import { useEffect } from 'react';

export function ThemeColorMeta() {
  useEffect(() => {
    const html = document.documentElement;
    const sync = () => {
      const themeColor = getComputedStyle(html).getPropertyValue('--theme-meta-color').trim();
      if (!themeColor) return;
      let meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
      if (!meta) { meta = document.createElement('meta'); meta.name = 'theme-color'; document.head.append(meta); }
      meta.content = themeColor;
    };
    const observer = new MutationObserver(sync);
    observer.observe(html, { attributes: true, attributeFilter: ['data-theme', 'data-theme-mode'] });
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    media.addEventListener('change', sync);
    html.addEventListener('themechange', sync);
    sync();
    return () => { observer.disconnect(); media.removeEventListener('change', sync); html.removeEventListener('themechange', sync); };
  }, []);
  return null;
}
