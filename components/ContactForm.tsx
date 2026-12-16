'use client';

import { useEffect, useRef, useState } from 'react';

const FORM_ID = 'vju0czty';
const FORM_ORIGIN = 'https://app.flyra.io';
const FORM_URL = `${FORM_ORIGIN}/f/${FORM_ID}?embed=1`;

type FlyraMessage = {
  id?: unknown;
  type?: unknown;
  height?: unknown;
  url?: unknown;
  metaTrackingAllowed?: unknown;
  metaPixelId?: unknown;
  eventId?: unknown;
  googleAdsSendTo?: unknown;
};

type TrackingWindow = Window & {
  fbq?: (...args: unknown[]) => void;
  gtag?: (...args: unknown[]) => void;
};

export function ContactForm() {
  const iframe = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState(120);

  useEffect(() => {
    const frame = iframe.current;
    if (!frame) return;

    const query = window.location.search;
    if (query.length > 1) {
      frame.src += `${frame.src.includes('?') ? '&' : '?'}${query.slice(1)}`;
    }

    const onMessage = (event: MessageEvent<unknown>) => {
      if (event.origin !== FORM_ORIGIN || event.source !== frame.contentWindow || !event.data || typeof event.data !== 'object') return;
      const data = event.data as FlyraMessage;
      if (data.id !== FORM_ID) return;

      if (data.type === 'crm-form-resize') {
        const requestedHeight = Number(data.height);
        if (Number.isFinite(requestedHeight)) setHeight(Math.min(Math.max(requestedHeight, 120), 5000));
        return;
      }

      if (data.type === 'crm-form-redirect' && typeof data.url === 'string') {
        try {
          const destination = new URL(data.url, window.location.href);
          if (destination.protocol === 'https:' || destination.protocol === 'http:') window.location.href = destination.href;
        } catch {
          // Ignore malformed redirect URLs from the embedded form.
        }
        return;
      }

      if (data.type !== 'crm-form-submitted') return;
      const tracking = window as TrackingWindow;
      let metaTracked = false;
      const eventId = typeof data.eventId === 'string' ? data.eventId : '';

      try {
        if (data.metaTrackingAllowed !== false && typeof data.metaPixelId === 'string' && /^\d{5,20}$/.test(data.metaPixelId) && tracking.fbq) {
          tracking.fbq('init', data.metaPixelId);
          tracking.fbq('trackSingle', data.metaPixelId, 'Lead', {}, { eventID: eventId });
          metaTracked = true;
        }
      } catch {
        // Keep the form confirmation working if optional Meta tracking fails.
      }

      try {
        if (typeof data.googleAdsSendTo === 'string' && data.googleAdsSendTo && tracking.gtag) {
          tracking.gtag('event', 'conversion', { send_to: data.googleAdsSendTo, transaction_id: eventId });
        }
      } catch {
        // Keep the form confirmation working if optional Google Ads tracking fails.
      }

      frame.contentWindow?.postMessage({ type: 'crm-form-tracked', id: data.id, eventId: data.eventId, meta: metaTracked }, event.origin);
    };

    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, []);

  return <div className="overflow-hidden rounded-xl bg-transparent">
    <iframe
      ref={iframe}
      id={`crm-form-${FORM_ID}`}
      src={FORM_URL}
      title="Contact Atlanta Water Experts"
      width="100%"
      height={height}
      loading="lazy"
      className="block w-full border-0 bg-transparent transition-[height] duration-300 ease-out"
      style={{ height: `${height}px`, border: 0, borderRadius: 12 }}
    />
  </div>;
}
