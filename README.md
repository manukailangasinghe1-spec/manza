# Manza website (React + TypeScript + Vite)

## Change the settings
Everything you need to change is in `src/config.ts`:
- `downloadUrl`: the direct link to `MANZA-STUDIO-Setup.exe` (for example a GitHub Release file).
- `version`, `size`, `released`
- `waitSeconds`: the countdown on the download page (10).
- `contactEmail`
- `adsense.client` and `adsense.slots`: fill these after AdSense approves the site.

Also change:
- `public/ads.txt`: put your `pub-…` number in place of `pub-0000000000000000`.
- `public/robots.txt` and `public/sitemap.xml`: replace `your-domain.com` with your domain.

## Run and build
You need Node.js 20 or newer (https://nodejs.org).

```
npm install
npm run dev      # test on http://localhost:8791
npm run build    # makes the dist folder
```

Upload the **dist** folder to your host.

## Hosting (free)
**Cloudflare Pages** or **Netlify**: create a project, then either
- upload the `dist` folder, or
- connect a GitHub repository with this code, with build command `npm run build` and output folder `dist`.

`public/_redirects` makes links like `/guides/hooks` work when someone opens them directly.

## Pages
- `/` home, `/download` countdown page, `/guides` and `/guides/<name>` (13 guides),
  `/about`, `/contact`, `/privacy`, `/terms`.
- Guides are in `src/data/guides.ts`. Home page text is in `src/data/site.ts`.

## Ads
`src/components/AdSlot.tsx` shows:
- the real AdSense unit when `adsense.client` and that slot id are filled in,
- a dashed "Ad space" box when you test on your own PC,
- nothing online until AdSense is set up.

## New pages

- /templates: all 15 styles with live clips (public/clips/tpl-*.mp4). Style files go in public/templates and are listed in src/data/templates.ts.
- /screenshots: app screenshots (public/shots), listed in src/data/screens.ts.
- /whats-new: the update list in src/pages/News.tsx.
