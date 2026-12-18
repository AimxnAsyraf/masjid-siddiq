# Masjid As-Siddiq portal

High-fidelity prototype of the Masjid As-Siddiq website: a public portal for the qariah and an admin portal for the mosque committee (AJK). It is a single self-contained HTML file with no build step, bilingual in Bahasa Melayu (default) and English.

Open `index.html` in a browser to view it. Fonts load from Google Fonts. The logo and icons are embedded in the file.

`package.json` lists [three.js](https://threejs.org/) 0.187.0 for upcoming 3D work; run `npm install` to fetch it. The page does not use it yet, and a bundler (such as Vite) will be needed before three.js can reach the browser.

## Public portal

The layout is a plain official mosque portal: a white masthead (logo, date in Gregorian and Hijri, AJK sign-in, BM/EN), one sticky menu bar, a prayer-time strip, then two columns with plain section headings and a sidebar of boxes. One typeface (Source Sans 3), one olive accent from the logo, and no decoration; the next prayer is the only highlighted element on the page.

| Route | Page |
|---|---|
| `#utama` | Home: prayer times, news, activities, e-Khairat, donation QR, Hubungi Kami, map, Cadangan/Aduan, social media, about |
| `#aktiviti` | Activities list with filters, featuring the Tadarus Challenge |
| `#tadarus` | Tadarus Challenge: rules, schedule, how to join, registration link, and a 30-juz reading tracker saved on the device |
| `#aduan` | Cadangan/Aduan: link to the official form (opens in a new tab) and an in-page form that feeds the admin complaints list |

Home sections can be linked directly: `#derma`, `#hubungi`, `#peta`, `#berita`, `#khairat`, `#sosial`, `#tentang`.

### Updating content

Phone numbers, WhatsApp, email, address, map location, form links, the QR image and social links are in the `SITE` object at the top of the first `<script>` in `index.html`. Change a value there; nothing else needs editing. Put the official QR image URL in `qrImage` to replace the sample pattern.

### Requirements covered

The FR/NFR document's items are covered as follows:

- **FR-01 to FR-05:** Aktiviti, QR, Hubungi Kami, Peta and Cadangan/Aduan are reachable from the menu on every page; the home page also links to the Aktiviti page from its activities section.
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

## Prototype limits

- All names, numbers, prayer times, the QR code, links and financial figures are **sample data**. Replace them with the mosque's official details before launch.
- The admin sign-in is front end only: it accepts any non-empty input and checks nothing. A real deployment needs a server with proper authentication (hashed passwords, two-factor sign-in) and role-based access.
- Admin changes live in memory and reset on reload. Feedback sent from the public form shows up in the admin complaints list in the same browser tab only.
- Form links point to a placeholder Google Forms address until the mosque supplies its own.
- Prayer times are static samples. The live site should take them from JAKIM e-Solat for the mosque's zone.
