# Masjid As-Siddiq portal

High-fidelity prototype of the Masjid As-Siddiq website: a public portal for the qariah and an admin portal for the mosque committee (AJK). It is a single self-contained HTML file with no build step, bilingual in Bahasa Melayu (default) and English.

Open `index.html` in a browser to view it. Fonts load from Google Fonts. The logo and icons are embedded in the file.

## Public portal

- Prayer times with a next-prayer countdown, Gregorian and Hijri dates
- Announcements
- Activities & classes, filterable by type
- e-Khairat membership info (enquiries go to WhatsApp, no online registration)
- Donation section with a DuitNow QR card and campaign progress
- Complaints & feedback form
- Social media hub (WhatsApp, TikTok, Facebook, Instagram, YouTube) and share buttons
- About, committee and contact details
- Floating WhatsApp button

## Admin portal (AJK)

Open it with the **AJK** button in the header, or go to `index.html#admin`.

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
- Prayer times are static samples. The live site should take them from JAKIM e-Solat for the mosque's zone.
