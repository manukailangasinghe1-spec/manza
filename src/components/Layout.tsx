import { useEffect, useState, type ReactNode } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { loadAdsterraGlobals } from './AdSlot';

export function DownloadIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3v12m0 0-5-5m5 5 5-5M4 20h16" />
    </svg>
  );
}

export function Logo() {
  return (
    <Link className="logo" to="/" aria-label="Manza home">
      <img src="/img/icon96.png" alt="" width={36} height={36} />
      <img className="word" src="/img/wordmark.png" alt="Manza" />
    </Link>
  );
}

/** Sets the browser tab title and the page description for each page. */
export function usePage(title: string | null, description?: string) {
  useEffect(() => {
    document.title = title ? `${title} | Manza` : 'Manza: free AI video maker for Windows';
    // One canonical address per page, so Google does not split it across pages.dev, www and query strings.
    let canon = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canon) { canon = document.createElement('link'); canon.rel = 'canonical'; document.head.appendChild(canon); }
    canon.href = 'https://manza.online' + (window.location.pathname === '/' ? '/' : window.location.pathname.replace(/\/$/, ''));
    if (description) document.querySelector('meta[name="description"]')?.setAttribute('content', description);
  }, [title, description]);
}

/** After each navigation: jump to #section if there is one, otherwise to the top. */
function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      // Images and fonts above the target can still be loading and push it down,
      // so jump again a little later until the user scrolls on their own.
      const go = () => document.getElementById(hash.slice(1))?.scrollIntoView();
      let stop = false;
      const cancel = () => { stop = true; };
      window.addEventListener('wheel', cancel, { once: true, passive: true });
      window.addEventListener('touchstart', cancel, { once: true, passive: true });
      const timers = [0, 150, 400, 900].map(ms => setTimeout(() => { if (!stop) go(); }, ms));
      return () => { timers.forEach(clearTimeout); window.removeEventListener('wheel', cancel); window.removeEventListener('touchstart', cancel); };
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  return (
    <header className="top">
      <div className="wrap">
        <Logo />
        <button className="nav-toggle" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(o => !o)}>Menu</button>
        <nav className={'nav-links' + (open ? ' open' : '')} id="nav" onClick={() => setOpen(false)}>
          <NavLink to="/templates">Templates</NavLink>
          <NavLink to="/screenshots">Screenshots</NavLink>
          <NavLink to="/guides">Guides</NavLink>
          <NavLink to="/whats-new">What's new</NavLink>
          <Link className="btn btn-main" to="/#download">Download free</Link>
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer>
      <div className="wrap">
        <Logo />
        <span>© {new Date().getFullYear()} Manza. Free video maker for Windows.</span>
        <nav aria-label="Footer">
          <Link to="/templates">Templates</Link>
          <Link to="/screenshots">Screenshots</Link>
          <Link to="/guides">Guides</Link>
          <Link to="/whats-new">What's new</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/privacy">Privacy policy</Link>
          <Link to="/terms">Terms</Link>
        </nav>
      </div>
    </footer>
  );
}

export function Layout() {
  useEffect(() => { loadAdsterraGlobals(); }, []);
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <ScrollManager />
      <Header />
      <Outlet />
      <Footer />
      <BackToTop />
    </>
  );
}

/** A small button that appears after scrolling down a long page. */
function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 1200);
    on(); window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  if (!show) return null;
  return <button className="to-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top">↑</button>;
}

/** Structured data for search engines (FAQ, articles). */
export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}

/** Plain reading page (privacy, terms, about, contact). */
export function DocPage({ children }: { children: ReactNode }) {
  return <main id="main" className="doc"><div className="wrap">{children}</div></main>;
}
