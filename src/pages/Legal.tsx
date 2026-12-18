import { Link } from 'react-router-dom';
import { CONFIG } from '../config';
import { DocPage, usePage } from '../components/Layout';

const Mail = () => <a href={`mailto:${CONFIG.contactEmail}`}>{CONFIG.contactEmail}</a>;
const UPDATED = 'December 2026';

export function Privacy() {
  usePage('Privacy policy');
  return (
    <DocPage>
      <h1>Privacy policy</h1>
      <p className="muted">Last updated: {UPDATED}</p>
      <p>This policy explains what information this website and the Manza app collect, and how it is used.</p>
      <h2>The MANZA STUDIO app</h2>
      <p>MANZA STUDIO runs on your own computer. Your projects, videos, photos and recordings stay on your PC. The app does not send them to us.</p>
      <p>Some optional features connect to outside services when you use them, such as AI voices or an online AI you connect yourself (for example Google Gemini). When you use those features, the text you send goes to that service and is covered by its own privacy policy.</p>
      <h2>This website</h2>
      <p>We do not ask you to create an account and we do not collect your name or email on this site. Like most websites, our hosting provider may keep standard server logs (such as IP address, browser type and the pages visited) for security and to keep the site running.</p>
      <h2>Advertising and cookies</h2>
      <p>This website shows ads to keep Manza free. We use Google AdSense to show those ads.</p>
      <ul>
        <li>Third-party vendors, including Google, use cookies to serve ads based on a user's prior visits to this website or other websites.</li>
        <li>Google's use of advertising cookies enables it and its partners to serve ads to users based on their visit to this site and/or other sites on the Internet.</li>
        <li>You may opt out of personalised advertising by visiting <a href="https://www.google.com/settings/ads" rel="noopener">Google Ads Settings</a>. You can also opt out of some third-party vendors' use of cookies for personalised advertising at <a href="https://www.aboutads.info/choices/" rel="noopener">www.aboutads.info</a>.</li>
      </ul>
      <p>To learn more, read <a href="https://policies.google.com/technologies/partner-sites" rel="noopener">how Google uses information from sites that use its services</a>. Visitors in the European Economic Area, the UK and Switzerland are shown a consent message before personalised ads are used.</p>
      <h2>Children</h2>
      <p>This website is not directed at children under 13, and we do not knowingly collect information from them.</p>
      <h2>Changes</h2>
      <p>If this policy changes, the new version will be posted on this page with a new date.</p>
      <h2>Contact</h2>
      <p>Questions about this policy: <Mail /></p>
    </DocPage>
  );
}

export function Terms() {
  usePage('Terms of use');
  return (
    <DocPage>
      <h1>Terms of use</h1>
      <p className="muted">Last updated: {UPDATED}</p>
      <h2>Free to use</h2>
      <p>Manza is free. You may download it, install it on your own computers and use it for personal and commercial videos. You may not sell the app itself, or share a changed copy of it as Manza.</p>
      <h2>Your videos</h2>
      <p>The videos you make belong to you. You are responsible for what you publish, including any music, images, clips, names or facts you add. Check facts that the AI writes before you post them.</p>
      <h2>Outside services</h2>
      <p>Some features use outside services, such as AI voices or an AI you connect yourself. Your use of those services follows their own terms.</p>
      <h2>No warranty</h2>
      <p>Manza is provided "as is", without any warranty. We are not liable for any loss or damage that comes from using the app or this website, to the extent the law allows.</p>
      <h2>Downloads</h2>
      <p>Only download Manza from this website. Copies from other places may be changed or unsafe.</p>
      <h2>Contact</h2>
      <p><Mail /></p>
    </DocPage>
  );
}

export function About() {
  usePage('About');
  return (
    <DocPage>
      <h1>About Manza</h1>
      <p className="lead">Manza started with a simple idea: anyone with a normal Windows PC should be able to make good short videos, without paying for credits or a subscription.</p>
      <p>It was built and tested on an ordinary office PC (an Intel Core i3 with 8 GB of RAM), so it runs on the computers most people already have. The 3D engine, the AI writer and the caption engine are all inside the app, and most of the work happens offline.</p>
      <p>Manza is free. The ads on this website pay for hosting and for the time spent building new styles and features.</p>
      <h2>What is next</h2>
      <p>New video styles, more languages and more templates arrive with each update. The current version is {CONFIG.version}, released {CONFIG.released}.</p>
      <h2>Get in touch</h2>
      <p>Ideas, bug reports and questions are welcome on the <Link to="/contact">contact page</Link>.</p>
    </DocPage>
  );
}

export function Contact() {
  usePage('Contact');
  return (
    <DocPage>
      <h1>Contact</h1>
      <p className="lead">Found a bug, have an idea for a new style, or need help installing? Send an email.</p>
      <p className="big-mail"><Mail /></p>
      <h2>Help us help you</h2>
      <ul>
        <li>Your Manza version (shown at the bottom left of the app).</li>
        <li>What you clicked, and what happened.</li>
        <li>A screenshot, if something looks wrong.</li>
      </ul>
      <p>For install problems, the <Link to="/guides/install-help">install help guide</Link> answers the most common questions.</p>
    </DocPage>
  );
}

export function NotFound() {
  usePage('Page not found');
  return (
    <DocPage>
      <h1>Page not found</h1>
      <p className="lead">This page does not exist. It may have moved.</p>
      <p><Link className="btn btn-main" to="/">Go to the home page</Link></p>
    </DocPage>
  );
}
