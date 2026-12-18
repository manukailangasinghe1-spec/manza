# MANZA STUDIO aluth version ekak release karana guide eka

Udaharanayata aluth version eka **2.9.2** kiyala hithamu. Obe version eka anuwa number eka maaru karanna.

## Meka wada karana widiha (mulinma kiyawanna)

```
MANZA-STUDIO-Setup.exe ──► GitHub Release (v2.9.2, "Latest")
                                  │
manza.online Download button ─────┘  (hamawitama "latest" release eke file eka gannawa)

Website code (src/...) ──► GitHub "manza" repo eke main branch ──► Cloudflare Pages auto deploy ──► manza.online
```

- Website eke download link eka:
  `https://github.com/manukailangasinghe1-spec/manza/releases/latest/download/MANZA-STUDIO-Setup.exe`
  E nisa **aluth release eka "Latest" kalama, download eka auto aluth version ekata maaru wenawa.**
  Eka wada karanne file name eka hariyatama **`MANZA-STUDIO-Setup.exe`** nam witharai.
- Website eke version number eka, size eka, "What's new" eka wage text **oba atha maaru karanna one.**
- GitHub repo ekata change ekak push/commit kalama, Cloudflare Pages eka **minute 1-2kin** manza.online auto update karanawa.
  Wena deploy button ekak obana one na.

---

## Step 1 — Aluth installer eka hadaganna

1. MANZA STUDIO software eke (Chalana folder) aluth version eka hadala, installer eka build karanna.
2. Hadena file eka **`MANZA-STUDIO-Setup.exe`** kiyala thiyenna one. Wena name ekak nam rename karanna.
3. Obe PC eke install karala test karanna: open wenawada, video ekak hadanawada.
4. File size eka balanna (Right click → Properties). Udaharana: 1.5 GB. Eka Step 3 dee one.

> GitHub eke ekama file ekaka uparima size eka **2 GB**. Installer eka 2 GB wada wadi nam mata kiyanna.

---

## Step 2 — GitHub Release eka hadanna (installer eka upload karanna)

**Browser eken (kisima tool ekak one na):**

1. **https://github.com/manukailangasinghe1-spec/manza/releases** ekata yanna (GitHub ekata log wela).
2. **Draft a new release** click karanna.
3. **Choose a tag** → `v2.9.2` type karala → **Create new tag: v2.9.2 on publish** click karanna.
4. **Release title:** `MANZA STUDIO 2.9.2`
5. **Description:** me version eke aluth dewal liyanna (udaharana: "Aluth templates 2k, Sinhala voice fix").
6. Yatin thiyena **Attach binaries by dropping them here** kotuwata `MANZA-STUDIO-Setup.exe` drag karanna.
   - 1.5 GB nisa upload wenna welawak yanawa (internet eka anuwa minute 10-40). **Tab eka close karanna epa.**
   - Upload iwara wenakan file eka laga progress bar eka balanna.
7. Yatin **Set as the latest release** tick wela thiyenawada balanna. (Wadagathma deya.)
8. **Publish release** click karanna.

**Check karanna:** Incognito window ekaka me link eka open karanna. Aluth file eka download wenna patan ganna one:
`https://github.com/manukailangasinghe1-spec/manza/releases/latest/download/MANZA-STUDIO-Setup.exe`
(Patan gaththama cancel karanna puluwan.)

> Parana releases (v2.9.1) delete karanna one na. Ewa "Latest" nemei nisa website eken ewa download wenne na.

---

## Step 3 — Website eke version text eka update karanna

Maaru karanna one files 2i:

### 3a. `src/config.ts`

```ts
  version: '2.9.2',          // aluth number eka
  size: '1.5 GB',            // Step 1 dee balapu size eka
  released: 'January 2027',  // release kala masaya
```

### 3b. `src/pages/News.tsx` ("What's new" page eka)

`const RELEASES` list eke **udinma** aluth version eka add karala, parana ekeka `latest: true` ain karanna:

```ts
const RELEASES: Release[] = [
  { v: '2.9.2', latest: true, title: 'Kota title ekak', items: [
    'Aluth deya 1.',
    'Aluth deya 2.'] },
  { v: '2.9.1', title: 'A new name, and more life in Stick Comedy', items: [   // <- latest: true ain kala
    ...
```

### Me files maaru karana widi dekak

**Widiha A — GitHub website eken (lesima, kisima install ekak one na)**

1. **https://github.com/manukailangasinghe1-spec/manza** open karanna.
2. `src` → `config.ts` click karanna → udin dakunu paththe **pencil (Edit)** icon eka click karanna.
3. Uda kiyapu lines maaru karanna.
4. **Commit changes...** → message: `Version 2.9.2` → **Commit directly to the main branch** → **Commit changes**.
5. `src/pages/News.tsx` ekath ehema maaru karanna.
6. Minute 1-2kin manza.online auto update wenawa (Step 4).

> Quote marks (`'`), comma (`,`), brackets (`[ ] { }`) hariyata thiyenna one. Ekak athaarunoth build eka fail wela
> site eka parana widihatama thiyenawa (site eka kadan wetenne na). Ehema unoth Step 4 eke "Failed" pennanawa.

**Widiha B — Obe PC eken (Git, Node.js install karala thiyenawa nam)**

```powershell
git clone https://github.com/manukailangasinghe1-spec/manza.git
cd manza
npm install
# src/config.ts saha src/pages/News.tsx maaru karanna (VS Code / Notepad)
npm run build          # errors nathnam "built in ..." enawa
npm run dev            # http://localhost:5173 eke balanna (Ctrl+C eken nawaththanna)
git add -A
git commit -m "Version 2.9.2"
git push
```

---

## Step 4 — Deploy eka check karanna

1. **https://dash.cloudflare.com** → **Workers & Pages** → **manza** → **Deployments**.
2. Udinma aluth deployment eka **Success** (kola) wenna one. Saamanyayen minute 1-2i.
3. **https://manza.online/whats-new** saha **/download** open karala (Ctrl+F5 eken refresh) aluth version number eka balanna.
4. Download page eke countdown eka iwara wela **Download now** button eka click karala aluth file eka enawada balanna.

### Deploy eka "Failed" nam

- Deployment eka click karala **build log** eka balanna. Saamanyayen typo ekak (quote/comma athaaruna).
- GitHub eke e file eka aye edit karala hadanna. Aluth commit ekak auto deploy wenawa.
- Fail una welawe manza.online **parana version eke ma thiyenawa**, visitors ta prashnayak na.

### Manual deploy (auto deploy wela nathnam)

- Cloudflare → **manza** → **Deployments** → udinma deployment eke `⋯` → **Retry deployment**.
- Kalin hari widihata thibba version ekakata aapahu yanna: hari deployment eka laga `⋯` → **Rollback to this deployment**.

---

## Step 5 — Release eken passe

- Google Search Console (**https://search.google.com/search-console**) → udin search box eke `https://manza.online/whats-new` → **Request indexing**. (Optional, Google ikmanata update wenna.)
- YouTube/TikTok/Facebook wala "MANZA STUDIO 2.9.2 out now – manza.online" kiyala post karanna.

---

## Quick checklist

- [ ] Installer eka build kala, test kala, name eka `MANZA-STUDIO-Setup.exe`
- [ ] GitHub Release `v2.9.2` hadala exe eka upload kala, **Latest** tick kala, Publish kala
- [ ] Incognito eken latest download link eka check kala
- [ ] `src/config.ts` → version, size, released
- [ ] `src/pages/News.tsx` → aluth version eka udinma, parana ekeka `latest: true` ain kala
- [ ] Cloudflare deployment eka **Success**
- [ ] manza.online/download saha /whats-new eke aluth number eka penawa
