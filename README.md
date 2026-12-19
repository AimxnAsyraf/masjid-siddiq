# Masjid As-Siddiq portal

High-fidelity prototype of the Masjid As-Siddiq website: a public portal for the qariah and an admin portal for the mosque committee (AJK). It is a single self-contained HTML file with no build step, bilingual in Bahasa Melayu (default) and English.

Open `index.html` in a browser to view it. Fonts load from Google Fonts. The logo and icons are embedded in the file.

`package.json` lists [three.js](https://threejs.org/) 0.187.0 for upcoming 3D work; run `npm install` to fetch it. The page does not use it yet, and a bundler (such as Vite) will be needed before three.js can reach the browser.

## Public portal

The design pairs a dark "night at the mosque" hero on every page (deep green-black, lamp-gold accents, a mosque silhouette drawn after the logo's two-tier roof and minaret) with light content sections below. Headings use Plus Jakarta Sans, body text Source Sans 3, Arabic Amiri. A floating dark navigation bar carries four items: **Utama, Aktiviti, AJK Masjid, Aduan**, plus BM/EN and AJK sign-in.

| Route | Page |
|---|---|
| `#utama` | Home: hero with next-prayer countdown, prayer times, quick access (Derma & QR, Hubungi Kami, Arah & peta, e-Khairat), news, this week's activities, e-Khairat, donation QR, contact, map, feedback call-out, social media, about |
| `#aktiviti` | Activities: an animated featured-activities slideshow that moves to the next activity every 5 seconds with a 0.6 s transition (the Bootstrap carousel defaults) and loops. When someone picks a slide (arrows, dots, swipe or arrow keys) it jumps there, waits 8 seconds, then carries on looping. A pause button stops it. The timings are `AUTO` and `HUMAN` in the script, then every activity as a card with category filters |
| `#tadarus` | Tadarus Challenge: rules, schedule, how to join, registration link, and a 30-juz reading tracker saved on the device |
| `#ajk` | AJK Masjid: the committee as an organisation tree (photo, name, post), with the mosque officers below it. On phones the tree becomes a vertical outline |
| `#aduan` | Cadangan/Aduan: link to the official form (opens in a new tab) and an in-page form that feeds the admin complaints list |

Derma & QR, Hubungi Kami and Arah & peta are not in the menu. They sit on the home page (`#derma`, `#hubungi`, `#peta`), in the home quick-access row and in the footer. Other home sections can be linked directly too: `#berita`, `#khairat`, `#sosial`, `#tentang`; and `#jadual` opens the activity list.

Motion respects `prefers-reduced-motion`: with it on, the slideshow does not autoplay and the page shows everything without entrance animations.

### Updating content

Phone numbers, WhatsApp, email, address, map coordinates (`lat`, `lng`), prayer zone (`prayerZone`), form links, the QR image, social links and the committee are in the `SITE` object at the top of the first `<script>` in `index.html`. Change a value there; nothing else needs editing. Put the official QR image URL in `qrImage` to replace the sample pattern.

- **Committee (`SITE.ajk`, `SITE.officers`, `SITE.session`):** each person has a name `n`, a post `r` in English and Malay, `g` (`m` or `f`, which picks the stand-in portrait) and `photo`. Put an `https://` image URL in `photo` to show a real photo; a square, head-and-shoulders crop works best. `c` lists the posts under that person, and a `group` entry draws a boxed set of members.
- **Activities (`ACT`, just below the announcements in the same script):** `hero: 1` puts an activity in the slideshow, with its `badge`, two-line heading `h`, `desc`, buttons and the `stat` card. `sky` picks the background scene (`night`, `dusk`, `dawn`, `gold`, `deep`); an `img` URL replaces it with a photo.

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

Still samples, because no public source was found: WhatsApp number, email, office hours, committee and officer names, activities and their schedule, news, e-Khairat rates, bank account and QR.

## Prototype limits

- All names, committee portraits, numbers, prayer times, the QR code, links and financial figures are **sample data**. Replace them with the mosque's official details before launch.
- The admin sign-in is front end only: it accepts any non-empty input and checks nothing. A real deployment needs a server with proper authentication (hashed passwords, two-factor sign-in) and role-based access.
- Admin changes live in memory and reset on reload. Feedback sent from the public form shows up in the admin complaints list in the same browser tab only.
- Form links point to a placeholder Google Forms address until the mosque supplies its own.
- Prayer times come live from JAKIM e-Solat (zone PRK05); if the API cannot be reached the page shows the stored 19 Dec 2026 times and says so.
