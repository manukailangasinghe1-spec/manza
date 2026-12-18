import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AdSlot } from '../components/AdSlot';
import { usePage } from '../components/Layout';
import { SCREENS } from '../data/screens';

/** A grid of app screenshots; click one to see it large, then use the arrow keys. */
export function Screenshots() {
  usePage('Screenshots', 'See every part of Manza: the create screen, the timeline editor, captions, templates, AI Coach and more.');
  const [open, setOpen] = useState<number | null>(null);
  const close = useCallback(() => setOpen(null), []);
  const step = useCallback((d: number) => setOpen(i => (i === null ? i : (i + d + SCREENS.length) % SCREENS.length)), []);

  useEffect(() => {
    if (open === null) return;
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') close(); if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); };
    document.addEventListener('keydown', key);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', key); document.body.style.overflow = ''; };
  }, [open, close, step]);

  const s = open === null ? null : SCREENS[open];
  return (
    <main id="main" className="guides">
      <div className="wrap">
        <div className="sec-head">
          <h1>Screenshots</h1>
          <p>A look inside Manza, from the first screen to the finished export. Click any picture to see it full size.</p>
        </div>
        <div className="ad-band"><AdSlot slot="screensTop" className="ad-wide" /></div>
        <div className="shots">
          {SCREENS.map((x, i) => (
            <figure key={x.file}>
              <button onClick={() => setOpen(i)} aria-label={`Open screenshot: ${x.title}`}>
                <img src={`/shots/${x.file}`} alt={x.alt} loading="lazy" width={1440} height={900} />
              </button>
              <figcaption><b>{x.title}</b>{x.text}</figcaption>
            </figure>
          ))}
        </div>
        <p className="center"><Link className="btn btn-main btn-xl" to="/#download">Download Manza free</Link></p>
      </div>

      {s && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={s.title} onClick={close}>
          <figure onClick={e => e.stopPropagation()}>
            <img src={`/shots/${s.file}`} alt={s.alt} />
            <figcaption><b>{s.title}</b> {s.text}<span className="muted"> {open! + 1} of {SCREENS.length}</span></figcaption>
          </figure>
          <button className="lb-btn lb-prev" onClick={e => { e.stopPropagation(); step(-1); }} aria-label="Previous screenshot">‹</button>
          <button className="lb-btn lb-next" onClick={e => { e.stopPropagation(); step(1); }} aria-label="Next screenshot">›</button>
          <button className="lb-btn lb-close" onClick={close} aria-label="Close">×</button>
        </div>
      )}
    </main>
  );
}
