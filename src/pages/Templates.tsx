import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AdSlot, SponsoredLink } from '../components/AdSlot';
import { LiveClip } from '../components/LiveClip';
import { usePage } from '../components/Layout';
import { TEMPLATES, clip, type Template } from '../data/templates';

export function TemplateCard({ t }: { t: Template }) {
  const c = clip(t.id);
  return (
    <article className="tpl" id={`tpl-${t.id}`}>
      <LiveClip src={c.src} poster={c.poster} label={`${t.name} template preview`} />
      <div className="tpl-body">
        <div className="tpl-top">
          <h3>{t.name}</h3>
          {t.since && <span className="tpl-new">New in {t.since}</span>}
        </div>
        <p>{t.desc}</p>
        <p className="tpl-best"><b>Best for</b> {t.best}</p>
        {t.file
          ? <Link className="btn btn-main btn-sm" to={`/download?item=${t.id}`}>Download style file</Link>
          : <span className="tpl-in">Built into the app</span>}
      </div>
    </article>
  );
}

export function Templates() {
  usePage('Templates', 'Every Manza video style, playing live: 2D explainer, kinetic text, 3D, neon, retro, pixel, Stick Comedy and more.');
  const moods = useMemo(() => ['All', ...Array.from(new Set(TEMPLATES.map(t => t.mood)))], []);
  const [mood, setMood] = useState('All');
  const list = mood === 'All' ? TEMPLATES : TEMPLATES.filter(t => t.mood === mood);
  return (
    <main id="main" className="guides">
      <div className="wrap">
        <div className="sec-head">
          <h1>Templates</h1>
          <p>Every style in Manza, playing live. Each clip was made by the app from one line of text. Pick a style on the Create page and your video comes out in that look.</p>
        </div>
        <div className="chips" role="group" aria-label="Filter templates by feel">
          {moods.map(m => <button key={m} className={m === mood ? 'on' : ''} aria-pressed={m === mood} onClick={() => setMood(m)}>{m}</button>)}
        </div>
        <div className="ad-band"><AdSlot slot="templatesTop" className="ad-wide" /></div>
        <div className="tpl-grid">{list.map(t => <TemplateCard key={t.id} t={t} />)}</div>
        <SponsoredLink />
        <div className="how-import">
          <h2>How to use a style file</h2>
          <ol>
            <li>Download the style file. It ends in <code>.mxstyle</code>.</li>
            <li>In MANZA STUDIO, open Create, choose Motion graphics and click <b>Import a style</b>.</li>
            <li>Pick the file. The style appears in your style list, ready for any topic.</li>
          </ol>
          <p className="muted">Style files need MANZA STUDIO 2.9 or newer.</p>
        </div>
      </div>
    </main>
  );
}
