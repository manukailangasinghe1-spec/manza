import { useEffect, useRef, useState } from 'react';
import { ADSTERRA_SLOTS, CONFIG, type AdSlotName } from '../config';

declare global { interface Window { adsbygoogle?: unknown[] } }

const isLocal = () =>
  /^(localhost|127\.0\.0\.1|)$/.test(location.hostname) || /ads=preview/.test(location.search);

/** Ads run only on the real site, so local testing and pages.dev previews never count fake views. */
const isLive = () => /(^|\.)manza\.online$/.test(location.hostname);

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

const useAdsterra = () => !CONFIG.adsense.client;

/** Popunder and Social Bar: one script each for the whole site, added once. */
let globalsAdded = false;
export function loadAdsterraGlobals() {
  if (globalsAdded || !useAdsterra() || !isLive()) return;
  globalsAdded = true;
  for (const src of [CONFIG.adsterra.popunder, CONFIG.adsterra.socialBar]) {
    if (!src) continue;
    const s = document.createElement('script');
    s.src = src;
    s.async = true;
    s.setAttribute('data-cfasync', 'false');
    document.body.appendChild(s);
  }
}

/** The key Adsterra puts at the end of its script address, e.g. https://host/22/9ef7e1fc... (or .../key/invoke.js). */
const keyOf = (src: string) => (src.match(/\/([0-9a-f]{20,})(?:\/invoke\.js)?\/?$/i) || [])[1] || '';

/**
 * Adsterra banners set a global (atOptions) and write into the page where they run, so two on one page
 * would fight. Each one runs in its own small frame instead.
 */
function frameDoc(kind: 'wide' | 'box' | 'native', phone: boolean) {
  const a = CONFIG.adsterra;
  if (kind === 'native') {
    if (!a.native) return null;
    return {
      w: '100%', h: 300,
      html: `<script async data-cfasync="false" src="${a.native}"></script><div id="container-${keyOf(a.native)}"></div>`
    };
  }
  const pick = kind === 'box' ? { src: a.banner300, w: 300, h: 250 }
    : phone || !a.banner728 ? { src: a.banner320, w: 320, h: 50 } : { src: a.banner728, w: 728, h: 90 };
  if (!pick.src) return null;
  return {
    w: pick.w, h: pick.h,
    html: `<script>atOptions={'key':'${keyOf(pick.src)}','format':'iframe','height':${pick.h},'width':${pick.w},'params':{}};</script>` +
      `<script data-cfasync="false" src="${pick.src}"></script>`
  };
}

function AdsterraUnit({ slot, className = '', minHeight }: Props) {
  const kind = ADSTERRA_SLOTS[slot];
  const [phone] = useState(() => window.matchMedia('(max-width: 760px)').matches);
  const doc = frameDoc(kind, phone);
  const ref = useRef<HTMLIFrameElement>(null);

  // Native ads choose their own height: grow the frame to fit.
  useEffect(() => {
    if (kind !== 'native') return;
    const t = setInterval(() => {
      const b = ref.current?.contentDocument?.body;
      if (b && ref.current) ref.current.style.height = Math.max(120, b.scrollHeight) + 'px';
    }, 1000);
    return () => clearInterval(t);
  }, [kind]);

  if (!doc) return null;
  const body = `<!doctype html><html><head><base target="_blank"><style>html,body{margin:0;padding:0;background:transparent;overflow:hidden}</style></head><body>${doc.html}</body></html>`;
  return (
    <div className={'ad ' + className} style={{ minHeight }}>
      <span className="ad-label">Advertisement</span>
      <iframe ref={ref} title="Advertisement" srcDoc={body} scrolling="no"
        style={{ width: doc.w, maxWidth: '100%', height: doc.h, border: 0, display: 'block', margin: '0 auto' }} />
    </div>
  );
}

/** A clearly labelled sponsored link (Adsterra Direct Link). Shows nothing until one is set. */
export function SponsoredLink({ className = '' }: { className?: string }) {
  const url = CONFIG.adsterra.directLink;
  if (!url || !useAdsterra() || !isLive()) return null;
  return (
    <p className={'sponsored ' + className}>
      <span className="ad-label">Sponsored</span>{' '}
      <a href={url} target="_blank" rel="sponsored noopener">See today's offer from our sponsor</a>
    </p>
  );
}

type Props = { slot: AdSlotName; className?: string; minHeight?: number };

/** One ad unit: AdSense when configured, else Adsterra, a labelled box while testing locally, nothing otherwise. */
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
  if (!client && isLive()) return <AdsterraUnit slot={slot} className={className} minHeight={minHeight} />;
  if (!client && isLocal()) {
    return (
      <div className={'ad ad-demo ' + className} style={{ minHeight }}>
        <span className="ad-label">Advertisement</span>
        <span>Ad space: {slot} ({ADSTERRA_SLOTS[slot]})</span>
      </div>
    );
  }
  return null;
}
