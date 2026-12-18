import { useEffect, useMemo, useState, type MouseEvent } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { AdSlot, SponsoredLink } from '../components/AdSlot';
import { JsonLd, usePage } from '../components/Layout';
import { GUIDES, guideBySlug, type Guide } from '../data/guides';
import { NotFound } from './Legal';

export function GuideCard({ g }: { g: Guide }) {
  return (
    <Link className="guide-card" to={`/guides/${g.slug}`}>
      <img src={g.img} alt="" loading="lazy" width={432} height={768} />
      <div>
        <span className="guide-meta"><span>{g.tag}</span><span>{g.minutes} min read</span></span>
        <h3>{g.title}</h3>
        <p>{g.desc}</p>
      </div>
    </Link>
  );
}

export function GuideList() {
  usePage('Guides', 'Step-by-step guides for making short videos with Manza: hooks, captions, styles, voice-over, formats and growing a channel.');
  const tags = useMemo(() => ['All', ...Array.from(new Set(GUIDES.map(g => g.tag)))], []);
  const [tag, setTag] = useState('All');
  const [q, setQ] = useState('');
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  const list = GUIDES.filter(g => (tag === 'All' || g.tag === tag) &&
    words.every(w => (g.title + ' ' + g.desc + ' ' + g.html.replace(/<[^>]+>/g, ' ')).toLowerCase().includes(w)));
  return (
    <main id="main" className="guides">
      <div className="wrap">
        <div className="sec-head">
          <h1>Guides</h1>
          <p>Short, practical guides for making videos people finish watching, with Manza and on any platform.</p>
        </div>
        <label className="search">
          <span className="sr">Search guides</span>
          <input type="search" placeholder="Search guides, like captions or 3D" value={q} onChange={e => setQ(e.target.value)} />
        </label>
        <div className="chips" role="group" aria-label="Filter guides by topic">
          {tags.map(t => <button key={t} className={t === tag ? 'on' : ''} aria-pressed={t === tag} onClick={() => setTag(t)}>{t}</button>)}
        </div>
        <div className="ad-band"><AdSlot slot="guidesTop" className="ad-wide" /></div>
        <div className="guide-grid">{list.map(g => <GuideCard key={g.slug} g={g} />)}</div>
        {!list.length && <p className="empty">No guide matches "{q}". Try a shorter word, or <button className="linklike" onClick={() => { setQ(''); setTag('All'); }}>show all guides</button>.</p>}
      </div>
    </main>
  );
}

export function GuidePage() {
  const { slug } = useParams();
  const g = guideBySlug(slug);
  const nav = useNavigate();
  usePage(g ? g.title : 'Page not found', g?.desc);
  if (!g) return <NotFound />;

  // Links inside the article text stay inside the app instead of reloading the page.
  const onClick = (e: MouseEvent<HTMLDivElement>) => {
    const a = (e.target as HTMLElement).closest('a');
    const href = a?.getAttribute('href');
    if (href && href.startsWith('/')) { e.preventDefault(); nav(href); }
  };
  const url = location.origin + '/guides/' + g.slug;
  const i = GUIDES.indexOf(g);
  const more = [1, 2, 3].map(k => GUIDES[(i + k) % GUIDES.length]);

  return (
    <main id="main" className="article">
      <ReadingBar />
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'Article', headline: g.title, description: g.desc, image: location.origin + g.img, publisher: { '@type': 'Organization', name: 'Manza' } }} />
      <div className="wrap">
        <nav className="crumbs" aria-label="Breadcrumb"><Link to="/guides">Guides</Link> / <span>{g.tag}</span></nav>
        <header className="article-head">
          <div>
            <h1>{g.title}</h1>
            <p className="lead">{g.desc}</p>
            <p className="guide-meta">{g.minutes} min read</p>
          </div>
          <img src={g.img} alt="" width={432} height={768} />
        </header>
        <AdSlot slot="guideTop" className="ad-wide" />
        <div className="prose" onClick={onClick} dangerouslySetInnerHTML={{ __html: g.html }} />
        <Share url={url} title={g.title} />
        <div className="ad-band"><AdSlot slot="guideBottom" className="ad-wide" /></div>
        <SponsoredLink />
        <aside className="cta-box">
          <div><h2>Try it yourself</h2><p>Manza is free for Windows 10 and 11.</p></div>
          <Link className="btn btn-main" to="/#download">Download free</Link>
        </aside>
        <section className="more" aria-labelledby="more-h">
          <h2 id="more-h">More guides</h2>
          <div className="guide-grid">{more.map(m => <GuideCard key={m.slug} g={m} />)}</div>
        </section>
      </div>
    </main>
  );
}

/** A thin bar under the header that fills as you read. */
function ReadingBar() {
  const [p, setP] = useState(0);
  useEffect(() => {
    const on = () => { const h = document.documentElement.scrollHeight - innerHeight; setP(h > 0 ? Math.min(1, scrollY / h) : 0); };
    on(); addEventListener('scroll', on, { passive: true }); addEventListener('resize', on);
    return () => { removeEventListener('scroll', on); removeEventListener('resize', on); };
  }, []);
  return <div className="readbar" style={{ transform: `scaleX(${p})` }} aria-hidden="true" />;
}

/** Share links. On phones with a share sheet, one more button opens it. */
function Share({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false);
  const u = encodeURIComponent(url), t = encodeURIComponent(title);
  const canShare = typeof navigator.share === 'function';
  const copy = async () => {
    try { await navigator.clipboard.writeText(url); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { /* copying blocked */ }
  };
  return (
    <div className="share">
      <span>Share this guide</span>
      {canShare && <button onClick={() => navigator.share({ title, url }).catch(() => {})}>Share</button>}
      <a href={`https://wa.me/?text=${t}%20${u}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>
      <a href={`https://www.facebook.com/sharer/sharer.php?u=${u}`} target="_blank" rel="noopener noreferrer">Facebook</a>
      <a href={`https://twitter.com/intent/tweet?text=${t}&url=${u}`} target="_blank" rel="noopener noreferrer">X</a>
      <button onClick={copy} aria-live="polite">{copied ? 'Link copied' : 'Copy link'}</button>
    </div>
  );
}