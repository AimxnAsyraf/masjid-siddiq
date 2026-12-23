# Landing page motion: design

**Why.** The home page should impress people the moment they arrive. It already has parallax and fade-ins, so more of the same would not be noticed. The top of the page is where the change has to happen.

**Decided with the owner (23 Dec 2026).** The real photo stays at the top. No 3D model of the mosque.

## Approaches

| Approach | Trade-off | |
|---|---|---|
| 3D model of the mosque replaces the hero photo | Biggest change, but a stylised building instead of the real one | Turned down |
| **Gold 3D star screen that opens onto the photo** | Keeps the real photo and covers the tent on its right side | **Chosen** |
| Scroll effects only, no 3D | Lightest, but close to what the page already does | Not chosen |

## What visitors see

1. **Arrival.** A gold eight-point-star screen (the site's own pattern, in 3D) forms over the photo, then turns open from the text side. Part of it stays on the right, curving towards the viewer. The full opening plays once per browser session; later visits get a short version. Text, countdown and buttons are readable and usable throughout.
2. **Scroll.** The remaining stars turn edge-on and part as the hero scrolls away. Scrolling is never locked or slowed. With a mouse, stars near the pointer tilt slightly.
3. **Further down.** Photo bands open from a pointed arch, like the mosque's entrance, to full width. (A gold line rosette behind the donation section was tried and removed: it looked tangled.) Home activities become picture cards.
4. **Fixes.** Today's prayer times fit on the first desktop screen. On phones the countdown sits higher. Activities whose date has passed say so. One of the two near-identical tent bands (`band-night`) goes.

## Rules

- 3D code loads only after the page has loaded, and at most about 150 KB compressed.
- No 3D when the visitor prefers reduced motion, has data saver on, has a very low-memory device, or WebGL is missing or fails. A device that cannot draw it smoothly drops to less detail, then to the photo. They get the photo and the flat pattern, as before.
- Nothing moves on its own once the opening has finished; the 3D draws only while something changes.
- Text contrast stays at 4.5:1 or better over the photo and the stars (3:1 for large text).
- No build step to run or deploy the site. The trimmed three.js file is generated once and committed.
- Bahasa Melayu only. Aktiviti, AJK, Aduan, Tadarus and the admin portal do not change.
