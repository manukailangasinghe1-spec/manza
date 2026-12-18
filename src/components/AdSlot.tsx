import { useEffect, useRef } from 'react';
import { CONFIG, type AdSlotName } from '../config';

declare global { interface Window { adsbygoogle?: unknown[] } }

const isLocal = () =>
  /^(localhost|127\.0\.0\.1|)$/.test(location.hostname) || /ads=preview/.test(location.search);

let scriptAdded = false;
function loadAdSense(client: string) {
  if (scriptAdded) return;
  scriptAdded = true;
  const s = document.createElement('script');
  s.async = true;
  s.crossOrigin = 'anonymous';
  s.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + encodeURIComponent(client);
  document.head.appendChild(s);
}

type Props = { slot: AdSlotName; className?: string; minHeight?: number };

/** One ad unit. Real AdSense once configured, a labelled box while testing locally, nothing otherwise. */
export function AdSlot({ slot, className = '', minHeight }: Props) {
  const { client, slots } = CONFIG.adsense;
  const id = slots[slot];
  const pushed = useRef(false);

  useEffect(() => {
    if (!client || !id || pushed.current) return;
    loadAdSense(client);
    pushed.current = true;
    try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch { /* the ad simply stays empty */ }
  }, [client, id]);

  if (client && id) {
    return (
      <div className={'ad ' + className} style={{ minHeight }}>
        <span className="ad-label">Advertisement</span>
        <ins className="adsbygoogle" style={{ display: 'block' }} data-ad-client={client} data-ad-slot={id}
          data-ad-format="auto" data-full-width-responsive="true" />
      </div>
    );
  }
  if (!client && isLocal()) {
    return (
      <div className={'ad ad-demo ' + className} style={{ minHeight }}>
        <span className="ad-label">Advertisement</span>
        <span>Ad space: {slot}</span>
      </div>
    );
  }
  return null;
}
