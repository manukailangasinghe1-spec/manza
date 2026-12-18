import { Link } from 'react-router-dom';
import { AdSlot } from '../components/AdSlot';
import { usePage } from '../components/Layout';

type Release = { v: string; title: string; items: string[]; latest?: boolean };

const RELEASES: Release[] = [
  { v: '2.9.1', latest: true, title: 'A new name, and more life in Stick Comedy', items: [
    'The app is now called MANZA STUDIO (it was MANUX STUDIO). Installing it removes the old version, and your projects move to Documents\\MANZA STUDIO by themselves.',
    'Smooth pose changes, squash and stretch on surprises, and mouths shaped by the word being said.',
    'Soft shading, floor shadows, window light and a blurred background on close-ups.',
    'Sound effects placed automatically on smoke, sparks, shocks and other cartoon effects.',
    'Characters sitting on the sofa now stay seated while they talk.'] },
  { v: '2.9', title: 'Stick Comedy style', items: [
    'A new style for stickman skits: six character types, fourteen faces, fourteen poses and eight places.',
    'Wide, close, extreme close-up and push-in camera shots.',
    'Style files can carry their own cast, place and caption look.',
    'Edit every line of a skit: who speaks, face, pose, camera and effect.'] },
  { v: '2.8', title: 'Viral formats', items: [
    'Myth vs fact, polls, mystery reveals, rankings and more, with a different format each time.',
    'Six new motion scenes and twelve new 3D moments.',
    'The app remembers recent videos so new ones do not repeat the same ideas.'] },
  { v: '2.7', title: 'Smart tools', items: [
    'Background remover, auto reframe and silence cut.',
    'Long video to Shorts: one recording becomes several tall clips with captions.',
    'Film-style colour looks and ready text templates.'] },
  { v: '2.6', title: 'Generate tab', items: [
    'A Generate tab that opens online AI picture and video tools in a side browser, so you can make art for a scene without leaving the app.'] },
  { v: '2.5', title: 'AI on your PC', items: [
    'A built-in AI writer that works offline, with no account or key.',
    'AI Coach for ideas, hooks and titles.',
    'Short facts from Wikipedia for your topic.'] },
  { v: '2.4', title: 'Your voice, your clips', items: [
    'Word-by-word captions for your own recordings.',
    'Use your own photos and video clips in any video.',
    'Platform endings that ask viewers to follow on the right app.'] }
];

export function News() {
  usePage("What's new", 'Every Manza update: new styles, tools and fixes.');
  return (
    <main id="main" className="doc">
      <div className="wrap">
        <h1>What's new</h1>
        <p className="lead">Every update is free. Install the newest version over the old one and your projects stay.</p>
        <div className="ad-band"><AdSlot slot="newsTop" className="ad-wide" /></div>
        <ol className="releases">
          {RELEASES.map(r => (
            <li key={r.v}>
              <div className="rel-v">{r.v}{r.latest && <span className="tpl-new">Latest</span>}</div>
              <div>
                <h2>{r.title}</h2>
                <ul>{r.items.map(x => <li key={x}>{x}</li>)}</ul>
              </div>
            </li>
          ))}
        </ol>
        <p><Link className="btn btn-main" to="/download">Download the latest version</Link></p>
      </div>
    </main>
  );
}
