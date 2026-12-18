// Every video style in the app, each with a real clip made by the app.
export type Template = {
  id: string;
  name: string;
  desc: string;
  mood: 'Explain' | 'Bold' | 'Calm' | 'Fun' | '3D';
  best: string;
  file?: string;      // a style file people can download and import
  fileSize?: string;
  since?: string;     // app version that has it
};

export const TEMPLATES: Template[] = [
  { id: 'toon', name: 'Stick Comedy', mood: 'Fun', desc: 'Round-head stickman skits: characters talk, big funny faces, cartoon rooms, smoke and sparks.', best: 'Comedy skits, relatable moments, short stories', file: '/templates/stick-comedy-skit.mxstyle', fileSize: '83 KB', since: '2.9' },
  { id: 'flat', name: '2D Explainer', mood: 'Explain', desc: 'Flat vector shapes, a cartoon presenter and friendly colours.', best: 'Science facts, how things work, lessons' },
  { id: 'kinetic', name: 'Kinetic Typography', mood: 'Bold', desc: 'Huge words that slam, stretch and roll with the voice.', best: 'Motivation, quotes, strong opinions' },
  { id: 'cgi', name: '3D Motion & CGI', mood: '3D', desc: 'Real 3D letters, objects and charts with studio light.', best: 'Tech, cars, products, big numbers' },
  { id: 'info', name: 'Infographics & Data', mood: 'Explain', desc: 'Charts, counters and diagrams that build themselves.', best: 'Statistics, comparisons, money topics' },
  { id: 'sketch', name: 'Hand-Drawn Sketch', mood: 'Calm', desc: 'Pencil lines that draw themselves on paper.', best: 'Ideas, study tips, storytelling' },
  { id: 'ui', name: 'UI Micro-Animation', mood: 'Explain', desc: 'App screens, taps, chats and soft cards.', best: 'Apps, social media tips, chat stories' },
  { id: 'collage', name: 'Paper Collage', mood: 'Fun', desc: 'Cut-out pictures, tape and torn paper with a stop-motion feel.', best: 'History, travel, scrapbook stories' },
  { id: 'brutal', name: 'Neo-Brutalist', mood: 'Bold', desc: 'Thick borders, hard shadows and loud colours.', best: 'Lists, mistakes, hot takes' },
  { id: 'liquid', name: 'Liquid Gradient', mood: 'Calm', desc: 'Flowing colour and glass cards.', best: 'Wellness, mindset, calm explainers' },
  { id: 'neon', name: 'Neon Tech HUD', mood: 'Bold', desc: 'Glowing outlines, scan lines and glitches.', best: 'Tech, gaming, internet facts' },
  { id: 'retro', name: 'Retro 70s', mood: 'Fun', desc: 'Warm stripes, sunbursts and groovy letters.', best: 'Nostalgia, music, pop culture' },
  { id: 'pixel', name: 'Pixel Arcade', mood: 'Fun', desc: 'An 8-bit game look with levels and points.', best: 'Gaming, habits as levels, challenges' },
  { id: 'lux', name: 'Elegant Editorial', mood: 'Calm', desc: 'Serif letters, thin gold lines and a calm pace.', best: 'Quotes, luxury, life lessons' },
  { id: 'papercut', name: 'Layered Paper', mood: 'Calm', desc: 'Stacked paper layers with soft shadows.', best: 'Nature, ocean, kids topics' }
];

export const clip = (id: string) => ({ src: `/clips/tpl-${id}.mp4`, poster: `/clips/tpl-${id}.jpg` });
