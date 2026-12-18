import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CONFIG } from '../config';
import { AdSlot, SponsoredLink } from '../components/AdSlot';
import { DownloadIcon, JsonLd, usePage } from '../components/Layout';
import { LiveClip } from '../components/LiveClip';
import { FAQ, FEATURES, GALLERY, STEPS } from '../data/site';
import { SCREENS } from '../data/screens';
import { TEMPLATES, clip } from '../data/templates';
import { GUIDES } from '../data/guides';
import { GuideCard } from './Guides';

const WORDS = ['Type', 'a', 'topic.', null, 'Get', 'a', 'finished', null, 'video.'] as const;
const LAST = WORDS.length - 1;

/** The headline plays once like the app's captions: each word lights up, then "video." stays lit. */
function CaptionHeadline() {
  const reduce = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [lit, setLit] = useState(reduce ? LAST : 0);
  useEffect(() => {
    if (lit >= LAST) return;
    const t = setTimeout(() => setLit(i => (WORDS[i + 1] === null ? i + 2 : i + 1)), 330);
    return () => clearTimeout(t);
  }, [lit]);
  return (
    <h1 aria-label="Type a topic. Get a finished video.">
      {WORDS.map((w, i) => w === null
        ? <br key={i} />
        : <span key={i}><span className={'w' + (i === lit ? ' hl' : '')} aria-hidden="true">{w}</span>{' '}</span>)}
    </h1>
  );
}

const goDownload = () => document.getElementById('download')?.scrollIntoView({ behavior: 'smooth' });

/** Three real outputs. The topic box types each topic, then that video comes to the front. */
const DEMOS = [
  { id: 'toon', style: 'Stick Comedy', topic: 'A genie grants three wishes' },
  { id: 'kinetic', style: 'Kinetic Typography', topic: 'Stop scrolling and start today' },
  { id: 'cgi', style: '3D Motion', topic: 'A car engine fires 50 times a second' }
];

function useDemo() {
  const reduce = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [at, setAt] = useState(0);
  const [typed, setTyped] = useState(reduce ? DEMOS[0].topic.length : 0);
  const full = DEMOS[at].topic;
  useEffect(() => {
    if (reduce) return;
    if (typed < full.length) { const t = setTimeout(() => setTyped(n => n + 1), 55); return () => clearTimeout(t); }
    const t = setTimeout(() => { setAt(i => (i + 1) % DEMOS.length); setTyped(0); }, 5200);
    return () => clearTimeout(t);
  }, [typed, full, reduce]);
  return { at, text: full.slice(0, typed), done: typed >= full.length, reduce };
}

function HeroDemo() {
  const { at, text, done } = useDemo();
  return (
    <>
      <div className="topic-box" aria-hidden="true">
        <span className="tb-label">Topic</span>
        <span className="tb-text">{text}<i className={'caret' + (done ? ' off' : '')} /></span>
        <span className={'tb-go' + (done ? ' on' : '')}>Create with AI</span>
      </div>
      <div className="stage">
        {DEMOS.map((d, i) => {
          const pos = (i - at + DEMOS.length) % DEMOS.length;      // 0 front, 1 right, 2 left
          const c = clip(d.id);
          return (
            <div key={d.id} className={'phone p' + pos}>
              <LiveClip src={c.src} poster={c.poster} label={`${d.style} video made in Manza`} />
              {pos === 0 && <div className="tag">{d.style}<small>made from one line</small></div>}
            </div>
          );
        })}
      </div>
    </>
  );
}

export function Home() {
  usePage(null, 'Manza is a free Windows app that turns a topic into a finished short video: script, motion graphics, 3D animation, voice-over, captions and music.');
  return (
    <main id="main">
      <section className="hero">
        <div className="wrap">
          <div>
            <CaptionHeadline />
            <p className="lead">Manza is a free video maker for Windows. It writes the script, animates every scene, adds the voice-over, word-by-word captions and music, and exports a Reel, Short or TikTok ready to post.</p>
            <div className="hero-actions">
              <button className="btn btn-main btn-xl" onClick={goDownload}><DownloadIcon />Download free for Windows</button>
              <a className="btn btn-ghost btn-xl" href="#made">See what it makes</a>
            </div>
            <ul className="facts">
              <li>100% free, no account</li>
              <li>Built-in AI works offline</li>
              <li>Windows 10 and 11</li>
            </ul>
          </div>
          <div className="hero-demo"><HeroDemo /></div>
        </div>
      </section>

      <div className="wrap ad-band"><AdSlot slot="homeTop" className="ad-wide" /></div>

      <section id="made" aria-labelledby="made-h">
        <div className="wrap sec-head">
          <h2 id="made-h">Made in Manza</h2>
          <p>Every clip below came straight out of the app, playing live. Pick a style, type a topic, and it builds the whole video in that look.</p>
        </div>
        <div className="strip" tabIndex={0} aria-label="Live template previews, scroll sideways">
          {TEMPLATES.map(t => (
            <figure key={t.id}>
              <Link to={`/templates#tpl-${t.id}`} className="strip-link" aria-label={`${t.name} template`}>
                <LiveClip {...clip(t.id)} label={`${t.name} template preview`} />
              </Link>
              <figcaption><b>{t.name}</b>{t.best}</figcaption>
            </figure>
          ))}
          {GALLERY.filter(g => ['engine3d', 'moon3d', 'story'].includes(g.img)).map(g => (
            <figure key={g.img}>
              <img src={`/img/${g.img}.jpg`} alt={g.alt} loading="lazy" width={432} height={768} />
              <figcaption><b>{g.title}</b>{g.text}</figcaption>
            </figure>
          ))}
        </div>
        <div className="wrap strip-more"><Link className="btn btn-ghost" to="/templates">See all {TEMPLATES.length} templates live</Link></div>
      </section>

      <section id="features" aria-labelledby="feat-h">
        <div className="wrap">
          <div className="sec-head">
            <h2 id="feat-h">Everything a short video needs, in one app</h2>
            <p>No subscription, no credits, no paid version. The full app is free.</p>
          </div>
          <div className="groups">
            {FEATURES.map(f => (
              <div className="group" key={f.title}>
                <div><h3>{f.title}</h3><p>{f.note}</p></div>
                <ul>{f.items.map(([b, s]) => <li key={b}><b>{b}</b><span>{s}</span></li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="wrap ad-band"><AdSlot slot="homeMiddle" className="ad-wide" /></div>

      <section aria-labelledby="shot-h">
        <div className="wrap">
          <div className="sec-head">
            <h2 id="shot-h">One screen to start</h2>
            <p>Write what the video is about, choose the type and style, press Create with AI.</p>
          </div>
          <img className="shot" src="/img/app-home.png" alt="The Manza start screen with the topic box, video types and settings" loading="lazy" width={1440} height={900} />
          <div className="shot-row">
            {SCREENS.slice(1, 4).map(s => (
              <Link key={s.file} to="/screenshots" className="shot-mini">
                <img src={`/shots/${s.file}`} alt={s.alt} loading="lazy" width={1440} height={900} />
                <span>{s.title}</span>
              </Link>
            ))}
          </div>
          <p className="center"><Link className="btn btn-ghost" to="/screenshots">See all {SCREENS.length} screenshots</Link></p>
        </div>
      </section>

      <section id="how" aria-labelledby="how-h">
        <div className="wrap">
          <div className="sec-head"><h2 id="how-h">How it works</h2></div>
          <ol className="steps">{STEPS.map(([t, p]) => <li key={t}><h3>{t}</h3><p>{p}</p></li>)}</ol>
        </div>
      </section>

      <section aria-labelledby="guides-h">
        <div className="wrap">
          <div className="sec-head row-head">
            <h2 id="guides-h">Learn to make better videos</h2>
            <Link className="btn btn-ghost" to="/guides">All {GUIDES.length} guides</Link>
          </div>
          <div className="guide-grid">{GUIDES.slice(0, 3).map(g => <GuideCard key={g.slug} g={g} />)}</div>
        </div>
      </section>

      <section aria-labelledby="req-h">
        <div className="wrap narrow">
          <div className="sec-head"><h2 id="req-h">What your PC needs</h2></div>
          <table className="req"><tbody>
            <tr><th scope="row">System</th><td>Windows 10 or 11, 64-bit</td></tr>
            <tr><th scope="row">Memory</th><td>8 GB RAM (16 GB is smoother for 3D)</td></tr>
            <tr><th scope="row">Processor</th><td>Any Intel Core i3 or better. It was built and tested on an i3-2100.</td></tr>
            <tr><th scope="row">Disk space</th><td>About 4 GB free after install</td></tr>
            <tr><th scope="row">Download size</th><td>{CONFIG.size}</td></tr>
            <tr><th scope="row">Internet</th><td>Only for the download, AI voices and optional online AI. Scripts and animation work offline.</td></tr>
          </tbody></table>
        </div>
      </section>

      <section id="faq" aria-labelledby="faq-h">
        <div className="wrap narrow">
          <div className="sec-head"><h2 id="faq-h">Questions</h2></div>
          <div className="faq">{FAQ.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
          <JsonLd data={{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }} />
        </div>
      </section>

      <div className="wrap ad-band"><AdSlot slot="homeBottom" className="ad-wide" /></div>
      <div className="wrap"><SponsoredLink /></div>

      <section className="get" id="download" aria-labelledby="get-h">
        <div className="wrap">
          <img src="/img/icon96.png" alt="" width={80} height={80} style={{ margin: '0 auto 20px' }} />
          <h2 id="get-h">Get Manza</h2>
          <p>Free for Windows 10 and 11. Install it, type your first topic, and have a video in minutes.</p>
          <Link className="btn btn-main btn-xl" to="/download"><DownloadIcon />Download Manza</Link>
          <p className="meta">Version {CONFIG.version} · {CONFIG.size} · Windows 64-bit</p>
        </div>
      </section>
    </main>
  );
}
