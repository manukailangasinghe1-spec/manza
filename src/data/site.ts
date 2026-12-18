// Home page content: example frames, feature groups, steps, requirements and questions.

export const GALLERY = [
  { img: 'skit2', title: 'Stick Comedy', text: 'Talking characters, funny faces', alt: 'Angry genie close-up from a stickman comedy' },
  { img: 'explainer', title: '2D Explainer', text: 'Big words, icons, charts', alt: 'Bold text explainer about sleep' },
  { img: 'engine3d', title: '3D Animation', text: 'Real 3D scenes with Blender', alt: '3D engine with a small character' },
  { img: 'tech', title: 'Night Tech', text: 'Neon numbers and diagrams', alt: 'Neon tech style showing 2.4 GHz' },
  { img: 'moon3d', title: '3D Story', text: 'Characters and objects in 3D', alt: 'Gold 3D rocket' },
  { img: 'myth', title: 'Myth vs fact', text: 'Viral formats built in', alt: 'Myth versus fact card' },
  { img: 'quiz', title: 'Poll and quiz', text: 'Viewers guess, then see', alt: 'Quiz poll asking which one is faster' },
  { img: 'engine', title: 'Timeline', text: 'History told year by year', alt: 'Engine history video with year 2007' },
  { img: 'story', title: 'Your clips', text: 'Mix in your own photos and videos', alt: 'Man shrunk inside an engine' }
];

type Item = [string, string];
export const FEATURES: { title: string; note: string; items: Item[] }[] = [
  { title: 'Create', note: 'From a single line to a full video.', items: [
    ['Create with AI', 'Type a topic and choose a length from 5 seconds to 30 minutes.'],
    ['30+ motion graphic scenes', 'Titles, lists, charts, chat messages, countdowns, before and after.'],
    ['3D animation', 'Real 3D scenes and characters, rendered on your PC.'],
    ['Stick Comedy', 'Stickman skits with talking characters, reactions and sound effects.'],
    ['Viral formats', 'Myth vs fact, polls, mystery reveals, rankings, a different one each time.'],
    ['Import styles', 'Load a style file and every new video follows that look.']
  ] },
  { title: 'Voice and captions', note: 'Sounds finished before you touch it.', items: [
    ['AI voice-over', 'English, Sinhala and more, with a choice of voices.'],
    ['Use your own voice', 'Record yourself; scenes and captions are timed to your words.'],
    ['Word-by-word captions', 'The spoken word lights up, the way viewers expect on Reels.'],
    ['Music and sound effects', 'Picked for the mood and placed on the right moments.']
  ] },
  { title: 'Edit', note: 'Change anything after the AI is done.', items: [
    ['Timeline editor', 'Scenes, text, stickers, filters, effects and transitions.'],
    ['Edit by typing', 'Tell the app what to change in plain words.'],
    ['Colour looks', 'Film-style LUT filters and ready text templates.'],
    ['Reels check', 'See which parts the app buttons will cover before you post.']
  ] },
  { title: 'Smart tools', note: 'The boring jobs, done for you.', items: [
    ['Long video to Shorts', 'A podcast or vlog becomes several tall clips with captions.'],
    ['Background remover', 'Cut a person out of a photo or video.'],
    ['Auto reframe', 'Turns a wide video tall and follows the person.'],
    ['Silence cut', 'Removes the pauses from your recordings.']
  ] },
  { title: 'AI that runs on your PC', note: 'No internet needed to write scripts.', items: [
    ['Built-in AI writer', 'A small AI model ships with the app and works offline.'],
    ['AI Coach', 'Ideas, hooks and titles for your next video.'],
    ['Connect a bigger AI', 'Optionally link Gemini or paste answers from any chatbot.'],
    ['Fact help', 'Pulls short facts from Wikipedia for your topic.']
  ] },
  { title: 'Export', note: 'Ready for every platform.', items: [
    ['Every shape', '9:16 Reels, 16:9 YouTube, 1:1 and 4:5 feed posts.'],
    ['Platform endings', 'The last scene asks viewers to follow on Facebook, YouTube, TikTok or Instagram.'],
    ['Captions and hashtags', 'A post caption and hashtags written for each video.'],
    ['MP4 export', 'Draft for a quick check, full quality for posting.']
  ] }
];

export const STEPS: Item[] = [
  ['Install', 'Download the setup file and run it. Everything the app needs comes inside.'],
  ['Type a topic', 'One line is enough, like "What happens inside a car engine".'],
  ['Pick a style', '2D explainer, 3D, Stick Comedy, moving text or your own photos.'],
  ['Edit and export', 'Change what you like, then export an MP4 and post it.']
];

export const FAQ: Item[] = [
  ['Is Manza really free?', 'Yes. The whole app is free to download and use, with no account and no paid version. The website shows ads, which keeps the app free.'],
  ['Can I use the videos on my monetised channel?', 'Yes, the videos you make are yours. If you add music, photos or clips from somewhere else, check that you have the right to use them.'],
  ['Do I need to be online?', 'No for writing scripts, animating and exporting. The built-in AI runs on your PC. AI voices and the optional online AI need internet.'],
  ['Windows says "Windows protected your PC". Is it safe?', 'That message appears for new apps that are not yet widely downloaded. Click More info, then Run anyway. Only download Manza from this website.'],
  ['Does it work on Mac or phones?', 'Not yet. Manza is for Windows 10 and 11 PCs.'],
  ['Why is the download so big?', 'The 3D engine, the offline AI, the caption engine and the video tools all come inside, so nothing else has to be installed.'],
  ['Which languages does it support?', 'Scripts, voices and captions work in English and Sinhala, and many other languages through the AI voice options.']
];
