import { useEffect, useState } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { CONFIG } from '../config';
import { AdSlot, SponsoredLink } from '../components/AdSlot';
import { DownloadIcon, usePage } from '../components/Layout';
import { TEMPLATES } from '../data/templates';

const R = 2 * Math.PI * 88;

/** What this page hands out: the app, or a style file when ?item=<template id>. */
function useItem() {
  const [q] = useSearchParams();
  const t = TEMPLATES.find(x => x.id === q.get('item') && x.file);
  if (t && t.file) {
    const fileName = t.file.split('/').pop() || 'style.mxstyle';
    return {
      title: `Download the ${t.name} style`, name: `${t.name} style file`, url: t.file, fileName, size: t.fileSize || '',
      info: ['Style file', t.fileSize || '', 'Needs MANZA STUDIO 2.9 or newer', 'Free'],
      steps: [<>Open MANZA STUDIO and go to <b>Create</b>.</>, <>Choose <b>Motion graphics</b>, then click <b>Import a style</b>.</>,
        <>Pick <b>{fileName}</b> from your downloads.</>, <>Type any topic and press <b>Create with AI</b>.</>]
    };
  }
  return {
    title: 'Download MANZA STUDIO for Windows', name: `MANZA STUDIO ${CONFIG.version} for Windows`, url: CONFIG.downloadUrl, fileName: 'MANZA-STUDIO-Setup.exe', size: CONFIG.size,
    info: [`Version ${CONFIG.version}`, CONFIG.size, 'Windows 10 and 11, 64-bit', 'Free'],
    steps: [<>Open <b>MANZA-STUDIO-Setup.exe</b> from your downloads.</>, <>If Windows shows "Windows protected your PC", click <b>More info</b>, then <b>Run anyway</b>.</>,
      <>Follow the installer. It takes a few minutes because the 3D and AI engines come inside.</>, <>Open MANZA STUDIO, type a topic and press <b>Create with AI</b>.</>]
  };
}

/** A new countdown for every item, even when only the ?item= part of the address changes. */
export function Download() { return <DownloadItem key={useLocation().search} />; }

function DownloadItem() {
  const item = useItem();
  usePage(item.title, 'Download Manza, the free AI video maker for Windows 10 and 11.');
  const total = Math.max(1, Math.floor(CONFIG.waitSeconds));
  const [left, setLeft] = useState(total);
  const done = left <= 0;

  // Counts down once a second. Pauses while the tab is hidden, so people see the full wait.
  useEffect(() => {
    if (done) return;
    const t = setInterval(() => { if (!document.hidden) setLeft(l => l - 1); }, 1000);
    return () => clearInterval(t);
  }, [done]);

  const [clicked, setClicked] = useState(false);

  return (
    <main id="main" className="dl">
      <div className="wrap ad-band dl-top"><AdSlot slot="downloadTop" className="ad-wide" /></div>
      <div className="wrap dl-grid">
        <div>
          <div className="dl-card">
            {!done ? (
              <div>
                <h1 className="dl-h">Your download is almost ready</h1>
                <p className="muted">{item.name} is being prepared. The download button appears when the timer ends.</p>
                <div className="ring" role="timer" aria-live="polite" aria-label={`${left} seconds left`}>
                  <svg viewBox="0 0 200 200" aria-hidden="true">
                    <circle className="bg" cx="100" cy="100" r="88" />
                    <circle className="fg" cx="100" cy="100" r="88" style={{ strokeDasharray: R, strokeDashoffset: R * (1 - left / total) }} />
                  </svg>
                  <div className="num">{left}</div>
                </div>
                <p className="muted">{left === 1 ? 'Second left' : 'Seconds left'}</p>
              </div>
            ) : (
              <div>
                {!clicked ? (
                  <>
                    <h1 className="dl-h">Your download is ready</h1>
                    <p className="muted">{item.name}{item.size ? `, ${item.size}` : ''}. Click the button to save {item.fileName}.</p>
                  </>
                ) : (
                  <>
                    <h1 className="dl-h">Your download has started</h1>
                    <p className="muted">Check the downloads bar of your browser. The file is called {item.fileName}. Didn't start? Click the button again.</p>
                  </>
                )}
                <a className="btn btn-main btn-xl" href={item.url} download={item.fileName} onClick={() => setClicked(true)}>
                  <DownloadIcon />Download now
                </a>
              </div>
            )}
            <div className="info">{item.info.filter(Boolean).map(x => <span key={x}>{x}</span>)}</div>
            <div className="after">
              <h2>After the download</h2>
              <ol>{item.steps.map((s, i) => <li key={i}>{s}</li>)}</ol>
              {item.url !== CONFIG.downloadUrl && <p className="muted">Don't have MANZA STUDIO yet? <Link to="/download">Download the app</Link> first.</p>}
            </div>
          </div>
          <div className="ad-band"><AdSlot slot="downloadBottom" /></div>
          <SponsoredLink />
        </div>
        <aside className="dl-side"><AdSlot slot="downloadSide" minHeight={600} /></aside>
      </div>
    </main>
  );
}
