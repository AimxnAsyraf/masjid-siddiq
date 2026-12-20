/* =====================================================================
   Masjid As-Siddiq · image tool
   ---------------------------------------------------------------------
   Turns the photos in assets/images/raw/ into the optimised WebP files
   the site uses. For any slot without a photo yet, it draws a clearly
   labelled placeholder instead, so the page never shows a broken image.

   How to use (from the tools/ folder):
     npm install            (once: installs sharp, an image library)
     npm run images         (all slots)
     npm run images -- hero-exterior gallery-03   (only these slots)

   To supply a real photo: save it as  assets/images/raw/<slot>.jpg
   (or .jpeg / .png / .webp / .tif), using a slot name from SLOTS
   below, then run the command again. The output keeps the same file
   names, so index.html and assets/js/site.js need no changes.
   Then update that photo's alt text (BM and EN) where the slot is used.
   ===================================================================== */
import sharp from 'sharp';
import { readdir, mkdir, stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const RAW = path.join(ROOT, 'assets/images/raw');
const OUT = path.join(ROOT, 'assets/images');
const MAX_BYTES = 300 * 1024;               /* every output file stays under ~300 KB */

/* ---------------------------------------------------------------------
   Image slots. w × h is the master size (the crop every output keeps);
   widths are the files written for srcset. `crops` derive extra files
   from the same photo (the phone hero is a 3:4 crop of the hero photo).
   --------------------------------------------------------------------- */
const W16 = [800, 1280, 1600, 2400];        /* full-width photos (hero, bands) */
const WCARD = [600, 1200];                  /* cards and gallery */
export const SLOTS = [
  { slot: 'hero-exterior', w: 2400, h: 1350, widths: W16, art: 'exterior', labelAt: [0.72, 0.24],
    label: ['Hero: mosque exterior at sunset', 'Hero: masjid dari luar ketika senja'],
    crops: [{ slot: 'hero-exterior-portrait', w: 1200, h: 1600, widths: WCARD, labelAt: [0.5, 0.15] }] },
  { slot: 'band-roof', w: 2400, h: 1350, widths: W16, art: 'roof',
    label: ['Band 1: roof & minaret detail at dusk', 'Jalur 1: bumbung & menara ketika senja'] },
  { slot: 'band-night', w: 2400, h: 1350, widths: W16, art: 'night',
    label: ['Band 2: the mosque at night (or the upgrade works)', 'Jalur 2: masjid pada waktu malam (atau kerja naik taraf)'] },
  { slot: 'band-interior', w: 2400, h: 1350, widths: W16, art: 'interior',
    label: ['Band 3: main prayer hall interior', 'Jalur 3: ruang dalam dewan solat utama'] },
  ...[
    ['exterior', 'Front of the mosque by day', 'Hadapan masjid pada waktu siang'],
    ['interior', 'Main prayer hall', 'Dewan solat utama'],
    ['interior', 'Mihrab and minbar', 'Mihrab dan mimbar'],
    ['night', 'Friday congregation (wide shot)', 'Jemaah solat Jumaat (gambar luas)'],
    ['roof', 'Quran class or kuliah', 'Kelas al-Quran atau kuliah'],
    ['exterior', 'Gotong-royong day', 'Hari gotong-royong'],
    ['night', 'Iftar or community meal', 'Iftar atau jamuan qariah'],
    ['roof', 'The mosque lit up at night', 'Masjid bercahaya pada waktu malam'],
  ].map(([art, en, ms], i) => {
    const n = String(i + 1).padStart(2, '0');
    return { slot: `gallery-${n}`, w: 1200, h: 900, widths: WCARD, art, hue: i,
      label: [`Gallery ${n}: ${en}`, `Galeri ${n}: ${ms}`] };
  }),
];

/* ---------------------------------------------------------------------
   Placeholder art: tinted scene + Islamic geometric pattern + label.
   Drawn here (no copyrighted artwork). The mosque outline follows the
   logo: two-tier pyramid roof and a single minaret.
   --------------------------------------------------------------------- */
const MOSQUE = (win) => `<g fill="#04140f">
 <rect x="560" y="790" width="200" height="110"/><rect x="1430" y="770" width="170" height="130"/><rect x="1460" y="742" width="110" height="28"/>
 <rect x="770" y="470" width="34" height="430"/><rect x="756" y="540" width="62" height="14" rx="3"/><rect x="760" y="628" width="54" height="10" rx="3"/>
 <path d="M760 470h54l-27-58z"/><rect x="785" y="370" width="4" height="44"/>
 <rect x="890" y="700" width="520" height="200"/><path d="M850 704h600l-150-112H1000z"/><rect x="1010" y="566" width="280" height="30"/>
 <path d="M992 570h316l-96-74h-124z"/><rect x="1118" y="470" width="64" height="30"/><path d="M1108 474h84l-42-38z"/><rect x="1148" y="380" width="4" height="60"/>
 <path d="M0 900V872c120-10 260 8 420-6s300 6 470 2v32z"/></g>
 <g fill="${win}">${[0, 1, 2, 3, 4, 5].map(k => `<path d="M${935 + k * 78} 840v-52a14 14 0 0 1 28 0v52z"/>`).join('')}
 <rect x="1040" y="576" width="220" height="10" rx="3" opacity=".7"/>${[0, 1, 2].map(k => `<rect x="${1478 + k * 34}" y="800" width="16" height="30" rx="8"/>`).join('')}</g>`;

/* 8-point star lattice (two overlapping squares, joined by short bars) */
const star = (cx, cy, R) => {
  const pts = [];
  for (let k = 0; k < 16; k++) {
    const r = k % 2 ? R * 0.7654 : R, a = (Math.PI / 8) * k;
    pts.push(`${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`);
  }
  return `<polygon points="${pts.join(' ')}"/>`;
};
const PATTERN = (s, op) => `<pattern id="geo" width="${s}" height="${s}" patternUnits="userSpaceOnUse">
 <g fill="none" stroke="#E2C77F" stroke-width="${s / 100}" opacity="${op}">
  ${star(s / 2, s / 2, s * 0.3)}${star(0, 0, s * 0.3)}${star(s, 0, s * 0.3)}${star(0, s, s * 0.3)}${star(s, s, s * 0.3)}
  <circle cx="${s / 2}" cy="${s / 2}" r="${s * 0.08}"/>
  <path d="M${s * 0.8} ${s / 2}H${s}M0 ${s / 2}H${s * 0.2}M${s / 2} 0V${s * 0.2}M${s / 2} ${s * 0.8}V${s}"/>
 </g></pattern>`;

const PAL = [ /* gallery tints, so neighbouring tiles differ */
  ['#061d16', '#0F3D2E', '#b8823a'], ['#08251c', '#145040', '#8a6a2a'], ['#0a1f1a', '#1d4a3c', '#c9a24a'],
  ['#050f14', '#10303a', '#6a7fa0'], ['#14100a', '#3d3214', '#d9a441'], ['#061d16', '#24533f', '#b07a3a'],
  ['#100c08', '#4a2a1a', '#e0812f'], ['#040a10', '#0d1f30', '#c9a24a'],
];

function sceneArt(art, W, H, pal) {
  const [top, mid, hz] = pal;
  const sky = `<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset=".6" stop-color="${mid}"/><stop offset="1" stop-color="${hz}"/></linearGradient>
   <radialGradient id="glow" cx=".7" cy=".85" r=".6"><stop offset="0" stop-color="${hz}" stop-opacity=".6"/><stop offset="1" stop-color="${hz}" stop-opacity="0"/></radialGradient>`;
  const fit = `transform="scale(${W / 1600} ${H / 900})"`;
  if (art === 'interior') {
    const n = 7, aw = W / n;
    const arches = Array.from({ length: n }, (_, i) => {
      const x = i * aw, cx = x + aw / 2, y0 = H * 0.2, y1 = H * 0.78;
      return `<path d="M${x + aw * 0.12} ${y1}V${y0 + aw * 0.5}Q${x + aw * 0.12} ${y0} ${cx} ${y0 - aw * 0.12}Q${x + aw * 0.88} ${y0} ${x + aw * 0.88} ${y0 + aw * 0.5}V${y1}"/>`;
    }).join('');
    const rows = Array.from({ length: 6 }, (_, i) => `<path d="M0 ${H * (0.8 + i * 0.035)}H${W}"/>`).join('');
    return { defs: sky, body: `<rect width="${W}" height="${H}" fill="url(#sky)"/>
     <rect width="${W}" height="${H}" fill="url(#glow)"/>
     <g fill="none" stroke="#E2C77F" stroke-width="${W / 400}" opacity=".55">${arches}</g>
     <g stroke="#C9A24A" stroke-width="${W / 900}" opacity=".35">${rows}</g>` };
  }
  if (art === 'roof') {
    return { defs: sky, body: `<rect width="${W}" height="${H}" fill="url(#sky)"/><rect width="${W}" height="${H}" fill="url(#glow)"/>
     <g transform="translate(${W * 0.5} ${H * 1.05}) scale(${(W / 1600) * 2.2}) translate(-1150 -760)">${MOSQUE('#f3c76a')}</g>` };
  }
  const stars = art === 'night'
    ? Array.from({ length: 90 }, (_, i) => `<circle cx="${(i * 977) % 1600}" cy="${(i * 571) % 560}" r="${1 + (i % 3) * 0.5}" fill="#fff" opacity="${0.3 + (i % 5) * 0.12}"/>`).join('')
    : '';
  return { defs: sky, body: `<rect width="${W}" height="${H}" fill="url(#sky)"/><rect width="${W}" height="${H}" fill="url(#glow)"/>
   <g ${fit}>${stars}${MOSQUE(art === 'night' ? '#ffd27a' : '#f5b544')}</g>` };
}

function placeholderSVG(s) {
  const { w: W, h: H } = s;
  const pal = s.hue !== undefined ? PAL[s.hue % PAL.length]
    : { exterior: PAL[0], roof: PAL[6], night: PAL[7], interior: PAL[1] }[s.art];
  const { defs, body } = sceneArt(s.art, W, H, pal);
  /* Label size and box. Gallery tiles are shown small, so they get a short, large label.
     Tall (phone) crops are seen through a narrow window, so their box stays narrow. */
  const tall = H > W, gal = s.slot.startsWith('gallery-');
  const fs = Math.round(gal ? W / 16 : tall ? W / 34 : W / 50);
  const boxW = gal ? W * 0.82 : tall ? W * 0.5 : Math.min(W * 0.4, 1000), boxH = fs * 4.6;
  /* label position (fractions of the image), chosen per slot so it stays in view */
  const [lx, ly] = s.labelAt || (gal ? [0.5, 0.5] : [0.5, 0.75]);
  const cx = W * lx, bx = cx - boxW / 2, by = H * ly - boxH / 2;
  const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  /* shrink a line's font until it fits the box (approx. 0.56 em per character) */
  const fit = (text, size) => Math.min(size, (boxW * 0.92) / (text.length * 0.56)).toFixed(1);
  const n = gal ? s.slot.slice(-2) : '';
  const title = gal ? `Gallery ${n} · Galeri ${n}` : s.label[0];
  const sub = gal ? `${s.master || `${W}×${H}`} · raw/${s.slot}.jpg` : `${s.label[1]} · ${s.master || `${W}×${H}`}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>${defs}${PATTERN(Math.round(W / 14), 0.16)}</defs>
  ${body}
  <rect width="${W}" height="${H}" fill="url(#geo)"/>
  <rect width="${W}" height="${H}" fill="none" stroke="#C9A24A" stroke-width="${W / 300}" stroke-dasharray="${W / 60} ${W / 90}" opacity=".7"/>
  <rect x="${bx}" y="${by}" width="${boxW}" height="${boxH}" rx="${fs * 0.6}" fill="#082A20" fill-opacity=".82" stroke="#C9A24A" stroke-dasharray="${fs / 2} ${fs / 3}" stroke-width="${fs / 12}"/>
  <g font-family="Segoe UI, Arial, sans-serif" text-anchor="middle" fill="#fff">
   <text x="${cx}" y="${by + fs * 1.3}" font-size="${fit('PLACEHOLDER · GAMBAR CONTOH ++++++++++', fs * 0.62) /* extra length allows for letter-spacing */}" letter-spacing="${fs * 0.12}" fill="#E2C77F" font-weight="700">PLACEHOLDER · GAMBAR CONTOH</text>
   <text x="${cx}" y="${by + fs * 2.5}" font-size="${fit(title, fs)}" font-weight="700">${esc(title)}</text>
   <text x="${cx}" y="${by + fs * 3.6}" font-size="${fit(sub, fs * 0.7)}" fill="#dfe9e3">${esc(sub)}</text>
  </g></svg>`;
}

/* --------------------------------------------------------------------- */
async function findRaw(slot) {
  let files = [];
  try { files = await readdir(RAW); } catch { return null; }
  const f = files.find(n => new RegExp(`^${slot}\\.(jpe?g|png|webp|tiff?|avif)$`, 'i').test(n));
  return f ? path.join(RAW, f) : null;
}

async function writeWebp(input, w, h, file, position) {
  for (let q = 74; q >= 40; q -= 6) {
    const buf = await sharp(input).rotate().resize({ width: w, height: h, fit: 'cover', position })
      .webp({ quality: q, effort: 5, smartSubsample: true }).toBuffer();
    if (buf.length <= MAX_BYTES || q - 6 < 40) {
      await sharp(buf).toFile(file);
      return { bytes: buf.length, q };
    }
  }
}

async function run(only) {
  await mkdir(RAW, { recursive: true });
  const rows = [];
  for (const s of SLOTS) {
    const targets = [s, ...(s.crops || []).map(c => ({ ...c, parent: s }))];
    if (only.length && !targets.some(t => only.includes(t.slot))) continue;
    const raw = await findRaw(s.slot);
    for (const t of targets) {
      /* placeholder for a crop: draw it at its own shape so the label fits */
      const input = raw || Buffer.from(placeholderSVG(t.parent
        ? { ...t.parent, w: t.w, h: t.h, labelAt: t.labelAt, master: `${t.parent.w}×${t.parent.h}` } : t));
      const position = t.parent ? sharp.strategy.attention : 'centre';
      for (const w of t.widths) {
        const h = Math.round(w * t.h / t.w), file = path.join(OUT, `${t.slot}-${w}.webp`);
        const { bytes, q } = await writeWebp(input, w, h, file, position);
        rows.push({ file: path.relative(ROOT, file).replace(/\\/g, '/'), size: `${w}×${h}`, kb: (bytes / 1024).toFixed(0), q, source: raw ? path.basename(raw) : 'placeholder' });
      }
    }
  }
  console.table(rows);
  const over = rows.filter(r => r.kb * 1024 > MAX_BYTES);
  if (over.length) console.warn('Over 300 KB even at low quality:', over.map(r => r.file).join(', '));
}

run(process.argv.slice(2)).catch(e => { console.error(e); process.exit(1); });
