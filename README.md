# Masjid As-Siddiq portal

High-fidelity prototype of the Masjid As-Siddiq website: a public portal for the qariah and an admin portal for the mosque committee (AJK). It is a static site with no build step, served by Cloudflare Pages, in Bahasa Melayu only.

## Preview locally

```sh
node tools/serve.mjs          # then open http://localhost:8080
```

The server is a small, dependency-free script that serves the site as Cloudflare Pages would, with gzip. Opening `index.html` directly from disk also works, but the live prayer times and some browsers' image loading need a real server.

## Files

| Path | What it is |
|---|---|
| `index.html` | All public pages and the admin shell (one page, hash routes) |
| `assets/css/site.css` | Public design: colour tokens, glass cards, hero, parallax bands, gallery, lightbox |
| `assets/css/admin.css` | Admin portal styles (loaded without blocking the public page) |
| `assets/js/site.js` | Content (`SITE`, `ACT`) and the public pages: prayer times, routing, slideshow, gallery |
| `assets/js/effects.js` | Parallax, the navbar that turns to glass on scroll, and the check that decides whether to load the 3D screen |
| `assets/js/hero3d.js` | Gold 3D star screen over the home hero photo |
| `assets/js/vendor/three-hero.js` | The parts of three.js that `hero3d.js` uses (generated, see [3D star screen](#3d-star-screen)) |
| `assets/js/admin.js` | Admin portal; `site.js` loads it once the page is idle, or at once for `#admin…` routes |
| `assets/images/` | Optimised WebP images (see [Images](#images)) |
| `assets/images/raw/` | Original photos you supply (not committed) |
| `docs/` | Design notes and plans |
| `tools/` | Developer scripts: image optimiser, three.js trimmer, local server. Never deployed or installed by Cloudflare |
| `_headers` | Cloudflare Pages security and cache headers |

`package.json` lists [three.js](https://threejs.org/) 0.188.0. The page never loads that package directly; it uses the trimmed copy in `assets/js/vendor/`.

## Public portal

Design:

- **Colours:** emerald `#0F3D2E`, night green `#082A20`, gold `#C9A24A` and cream `#F7F3EA`, as CSS variables at the top of `site.css`.
- **Fonts** (Google Fonts, `display=swap`): Plus Jakarta Sans for text, Playfair Display for large headings, Amiri for Arabic only.
- **Pattern:** a hand-drawn eight-point-star geometric SVG on dark sections, at low opacity.
- **Glass cards** on the next-prayer widget, prayer times, quick links, activity cards, donation card and scrolled navbar. Browsers without `backdrop-filter` get solid cards instead.
- **Star screen:** a gold 3D screen of eight-point stars opens onto the hero photo. See [3D star screen](#3d-star-screen).
- **Parallax:** a photo hero and two full-width photo bands use slow parallax. It is weaker on phones and off with `prefers-reduced-motion`.
- **Reveal:** sections fade in as they scroll into view. The photo bands open from a pointed arch, and a gold rosette draws itself in the donation section. Both use CSS scroll-driven animations; browsers without them show the finished picture.

The navigation bar carries four items, **Utama, Aktiviti, AJK Masjid, Aduan**, plus AJK sign-in.

| Route | Page |
|---|---|
| `#utama` | Home: hero with next-prayer countdown, prayer times, quick access (Derma & QR, Hubungi Kami, Arah & peta, e-Khairat), news, the latest activities as picture cards, e-Khairat, donation QR, contact, map, feedback call-out, photo gallery with lightbox, social media, about |
| `#aktiviti` | Activities: an animated featured-activities slideshow that moves to the next activity every 5 seconds with a 0.6 s transition (the Bootstrap carousel defaults) and loops. When someone picks a slide (arrows, dots, swipe or arrow keys) it jumps there, waits 8 seconds, then carries on looping. Keyboard focus on a link inside a slide holds it there, and the pause button stops it. The timings are `AUTO` and `HUMAN` in `site.js`. Below it, every activity as a card with category filters. **Lihat butiran** on a card, a slide or a home-page row opens a details dialog with the original poster or photo, full details and the Facebook source date |
| `#tadarus` | Tadarus Challenge: rules, schedule, how to join, registration link, and a 30-juz reading tracker saved on the device |
| `#ajk` | AJK Masjid: the committee as an organisation tree (photo, name, post), with the mosque officers below it. On phones the tree becomes a vertical outline |
| `#aduan` | Cadangan/Aduan: link to the official form (opens in a new tab) and an in-page form that feeds the admin complaints list |

Derma & QR, Hubungi Kami and Arah & peta are not in the menu. They sit on the home page (`#derma`, `#hubungi`, `#peta`), in the home quick-access row and in the footer. Other home sections can be linked directly too: `#berita`, `#khairat`, `#galeri`, `#sosial`, `#tentang`; and `#jadual` opens the activity list.

Motion respects `prefers-reduced-motion`: with it on, there is no 3D screen or parallax, the slideshow does not autoplay and the page shows everything without entrance animations.

### 3D star screen

`effects.js` loads `hero3d.js` once the page has finished loading and the hero is on screen. The full opening plays once per browser session; after that a short version plays. As the visitor scrolls, the stars turn edge-on and part. It draws only while something changes.

Visitors get the plain photo instead when they prefer reduced motion, have data saver on, are on a 2G connection, have a device with 2 GB of memory or less, or have no WebGL. A device that cannot draw it smoothly drops to less detail, then to the plain photo.

How much of the screen stays after opening is set by `REST` at the top of `hero3d.js`. If you make more of it stay, check that the hero text is still easy to read.

To change the three.js version, or to use another part of it (add the name to `USED` in `tools/build-three.mjs`):

```sh
npm install three@<version> --save-exact
cd tools
npm install           # first time only
npm run three         # rewrites assets/js/vendor/three-hero.js
```

### Updating content

Phone numbers, WhatsApp, email, address, map coordinates (`lat`, `lng`), prayer zone (`prayerZone`), form links, the QR image, social links, gallery and the committee are in the `SITE` object at the top of `assets/js/site.js`. Change a value there; nothing else needs editing. Put the official QR image URL in `qrImage` to replace the sample pattern.

The site is in Bahasa Melayu only. Text in `index.html` is written in Malay directly. Text in the scripts is still written as `[en, ms]` pairs, and `L()` always shows the Malay one, so edit the second item.

- **Gallery (`SITE.gallery`):** each entry is `{img:'gallery-01', alt:[en, ms]}`, where `img` names a file pair `assets/images/gallery-01-600.webp` and `-1200.webp`. Update the alt text to describe the real photo.
- **Committee (`SITE.ajk`, `SITE.officers`, `SITE.session`):** each person has a name `n`, a post `r` (`[en, ms]`; the Malay is shown), `g` (`m` or `f`, which picks the stand-in portrait) and `photo`. Put an `https://` URL or a path such as `assets/images/ajk/ahmad.webp` in `photo` to show a real photo; a square, head-and-shoulders crop works best. `c` lists the posts under that person, and a `group` entry draws a boxed set of members.
- **Activities (`ACT`, just below the announcements in the same script):** ten real activities from the mosque's Facebook posts (2024), newest first, plus the sample Tadarus Challenge. The first four appear on the home page. Each has card fields (`day`, `time`, `loc`, `sub`), an optional `iso` (the last day, as `YYYY-MM-DD`, which labels the home card **Akan datang** or **Telah berlangsung**), a 1200×900 `img`, an optional full `poster`, `desc`, `info` rows for the details dialog and `fb`, the date of the source post. Anything the post did not say is filled in and marked **(contoh)**. `hero: 1` puts an activity in the slideshow, with its `badge`, two-line heading `h`, `desc`, buttons and the `stat` card; `bg` sets the slide background when `img` is a poster. `sky` picks a drawn scene (`night`, `dusk`, `dawn`, `gold`, `deep`) when there is no `img`.

## Images

The hero, the photo bands and the gallery use real photos from the mosque's own Facebook account ([facebook.com/masjidassiddiq.seriiskandar](https://www.facebook.com/masjidassiddiq.seriiskandar/)), taken in 2024. No high-resolution photo of the outside of the building was found there, so the hero shows the mosque at dusk during Ramadan iftar. Swap in a dedicated exterior photo when the mosque has one.

| Slot | Photo | Posted |
|---|---|---|
| `hero-exterior` | The mosque at dusk, qariah queueing for iftar | 19 Mar 2024 |
| `band-roof` | Grounds at dusk, iftar tent in front of the mosque | 17 Mar 2024 |
| `band-night` | Qariah gathering for iftar | 20 Mar 2024 |
| `band-interior` | Congregation in the main prayer hall | 3 May 2024 |
| `gallery-01` | Main entrance | 23 Jun 2024 |
| `gallery-02` | Congregation in the prayer hall | 3 May 2024 |
| `gallery-03` | Talk at the minbar after Friday prayer | 3 May 2024 |
| `gallery-04` | Friday congregation | 3 May 2024 |
| `gallery-05` | Children's class in the prayer hall | 29 Apr 2024 |
| `gallery-06` | Simulasi Haji Cilik | 23 Jun 2024 |
| `gallery-07` | Community iftar | 22 Mar 2024 |
| `gallery-08` | Volunteers serving iftar | 19 Mar 2024 |

Ask the committee to confirm the photos may be used on the website, in particular those that show children. To replace a photo:

1. Put the original photo in `assets/images/raw/`, named after its slot, for example `raw/hero-exterior.jpg` (JPG, PNG, WebP, TIFF or AVIF).
2. Run the optimiser once (it needs Node.js 18+):

   ```sh
   cd tools
   npm install           # first time only; installs sharp for this folder only
   npm run images        # all slots, or e.g. npm run images hero-exterior band-roof
   ```

   It crops each photo to its slot and writes resized WebP files, each under about 300 KB, into `assets/images/`. A slot with no photo in `raw/` gets a labelled placeholder.
3. Update the alt text in Malay: the `alt` attribute in `index.html` or, for the gallery, the second item of `alt` in `SITE.gallery`.

| Slot (file name in `raw/`) | Where it appears | Output size | Supply at least |
|---|---|---|---|
| `hero-exterior` | Home hero, full screen. A 3:4 crop is made for phones and tablets held upright | 2400×1350, plus 1200×1600 upright | 3000 px wide, landscape, subject centred |
| `band-roof` | Photo band before e-Khairat | 2400×1350 | 2400 px wide |
| `band-night` | Not shown at present (it repeated `band-roof`); the files are kept | 2400×1350 | 2400 px wide |
| `band-interior` | Photo band before About | 2400×1350 | 2400 px wide |
| `gallery-01` … `gallery-08` | Gallery grid and lightbox (01 shows largest) | 1200×900 | 1200 px wide, 4:3 |
| `aktiviti-<name>-1200` | Activity cards and slideshow, via `ACT[].img`. Photos are cropped to 4:3; posters sit whole on a blurred copy of themselves | 1200×900 | 1200 px wide |
| `aktiviti-<name>-poster` | The full poster in the details dialog, via `ACT[].poster` | up to 900×1200 | |
| Committee portraits (optional) | AJK tree, via `photo`, saved as `assets/images/ajk/<name>.webp` | 600×600 | 600 px square |
| `logo.webp`, `logo-nav.webp` | Footer and navbar logo (already from the real logo) | 341×200, 164×96 | |

The optimiser does not handle activity photos or committee portraits: save those as WebP at the size shown.

Activity images, from the mosque's Facebook (post date):

| Activity | Image | Post |
|---|---|---|
| Daurah Khas Maulidurrasul 1446H | poster | 4 Sep 2024 |
| Tazkirah Subuh Khas | poster | 3 Jul 2024 |
| Pelupusan al-Quran & kitab agama | poster | 21 Jun 2024 |
| Simulasi Haji Cilik | photo: tawaf around the Kaabah replica | 23 Jun 2024 |
| Kursus Umrah Khas | poster | 3 May 2024 |
| Solat Jumaat bersama PDRM | photo: Friday congregation | 3 May 2024 |
| Kunjungan Tadika Genius Aulad | photo: children seated in rows, wide shot | 29 Apr 2024 |
| Kuliah Ramadan: Zuhur & Asar | poster | 21 Mar 2024 |
| Iftar Ramadan di masjid | photo: qariah at the iftar tent | 22 Mar 2024 |
| Kaunter zakat fitrah | poster | 26 Mar 2024 |

The Pelupusan, Kursus Umrah and Zakat posters show the phone numbers of the imam, the head siak, the amil and a travel agent, as the mosque posted them. Ask the committee whether those can stay on the website.

## Quality checks

Checked on 20 December 2026 with Chrome, served by `tools/serve.mjs`:

- **Layout:** no horizontal scrolling at 360, 768 and 1280 px on any page, in both languages.
- **Language:** checked when the site had a BM/EN toggle; it is now Malay only. Every image has alt text.
- **Browser console:** no errors.
- **Keyboard:** works throughout, with a visible focus ring. The gallery lightbox takes arrow keys and closes with Esc.
- **Lighthouse mobile:**

  | Score | Result |
  |---|---|
  | Performance | 88–90 on every page |
  | Accessibility | 100 |
  | Best Practices | 100 |
  | SEO | 100 |

  These scores were measured with the earlier placeholder photos. Re-check now that real photos are in.

- **Trackers:** none. The only outside requests are Google Fonts, JAKIM e-Solat (prayer times) and the Google Maps embed.

### Requirements covered

The FR/NFR document's items are covered as follows:

- **FR-01 to FR-05:** Aktiviti and Cadangan/Aduan are in the menu on every page. QR, Hubungi Kami and Peta are one tap away from the home page's quick-access row and from the footer on every page.
- **FR-06 to FR-08:** the Aktiviti page features the Tadarus Challenge, opens its details, and has a breadcrumb and a back button.
- **FR-09 and FR-10:** the official form opens in a new tab.
- **NFR-02 and NFR-03:**
  - Tap targets are at least 44 px.
  - No horizontal scrolling at 360 px.
- **NFR-05:** external links use HTTPS with `rel="noopener noreferrer"`.
- **NFR-06:** content lives in the `SITE` object.

## Admin portal (AJK)

Open it with **Log masuk AJK** in the masthead, or go to `index.html#admin`.

| Route | Module |
|---|---|
| `#admin-dashboard` | KPIs, income vs spending chart, items needing action, activity log |
| `#admin-qariah` | Household records, e-Khairat status, record a contribution, add household, copy CSV |
| `#admin-aduan` | Complaints from the public form: status, priority, assignee, internal notes |
| `#admin-tuntutan` | Payment claims: approve, reject with reason, mark paid (posts to the ledger) |
| `#admin-kewangan` | Fund ledger with running balance, filters, category breakdowns, add transaction |

## Real vs sample content

Checked on 19 December 2026:

| Detail | Value | Source |
|---|---|---|
| Address | Taman Iskandar Perdana, Bandar Seri Iskandar, 32610 Seri Iskandar, Perak | [Portal Masjid JAKIM (SISMIM), code 0809127](https://masjid.islam.gov.my/maklumatDetailMS/1/0809127) |
| Phone | 019-292 9524 | same |
| History & facilities | built 17 May 2005; first Friday prayer 21 Jan 2011 (16 Safar 1432H) after the 183rd Perak Fatwa Committee meeting (6–8 Apr 2010); now being upgraded and expanded | same |
| Map coordinates | 4.352916, 100.9654364 | [Jejak Masjid](https://jejakmasjid.my/masjid/masjid-as-siddiq-perak-tengah) |
| Prayer times | zone PRK05 (Kg Gajah, Teluk Intan, Bagan Datuk, Seri Iskandar, …), fetched live from the e-Solat API each visit; stored 19 Dec 2026 times are the fallback | [JAKIM e-Solat](https://www.e-solat.gov.my/) |
| Facebook | facebook.com/masjidassiddiq.seriiskandar | given by the mosque |

Postcodes differ between sources: JAKIM lists 32610, map sites list 32600. The site uses JAKIM's.

Activities are real, taken from the mosque's Facebook posts in 2024; details the posts did not give are marked (contoh) on the page. They are past events, shown as examples of what the mosque runs.

Still samples, because no public source was found: WhatsApp number, email, office hours, committee and officer names, a weekly schedule, news, e-Khairat rates, bank account and QR.

## Prototype limits

- Photos come from the mosque's Facebook and still need the committee's go-ahead; see [Images](#images).
- All names, committee portraits, numbers, prayer times, the QR code, links and financial figures are **sample data**. Replace them with the mosque's official details before launch.
- The admin sign-in is front end only: it accepts any non-empty input and checks nothing. A real deployment needs a server with proper authentication (hashed passwords, two-factor sign-in) and role-based access.
- Admin changes live in memory and reset on reload. Feedback sent from the public form shows up in the admin complaints list in the same browser tab only.
- Form links point to a placeholder Google Forms address until the mosque supplies its own.
- Prayer times come live from JAKIM e-Solat (zone PRK05); if the API cannot be reached the page shows the stored 19 Dec 2026 times and says so.
