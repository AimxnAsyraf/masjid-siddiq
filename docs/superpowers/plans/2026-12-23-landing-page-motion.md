# Landing page motion: implementation plan

> **For agentic workers:** use superpowers:executing-plans to work through this task by task.

**Goal:** A gold 3D star screen that opens onto the hero photo, scroll-driven reveals below it, and four usability fixes on the home page.

**Architecture:** `effects.js` decides whether 3D is allowed and lazily imports `hero3d.js`, which draws an instanced star-and-cross lattice on a transparent canvas above the photo. Reveals further down are CSS scroll-driven animations behind `@supports`. Cards are drawn by `site.js` as today.

**Tech stack:** Plain HTML/CSS/JS, three.js 0.188.0 (trimmed with esbuild in `tools/`).

**Spec:** `docs/superpowers/specs/2026-12-23-landing-page-motion-design.md` (its Rules apply to every task).

## Review focus

- Visitor opens the site on `#aktiviti`, then goes to Utama: the screen loads then, not before.
- `sessionStorage` blocked: the opening still plays and nothing throws.
- WebGL context lost, or the 3D file fails to load: photo and flat pattern stay, no error on screen.
- Window resized or phone rotated in the middle of the opening: the canvas refits without stretching.
- Browser without `animation-timeline`: photo bands and their text show in full.

## Tasks

- [x] **1. Trimmed three.js.** `tools/build-three.mjs` (`npm run three`) writes `assets/js/vendor/three-hero.js`, keeping the licence notice. Check: under 150 KB gzip.
- [x] **2. Star screen.** `assets/js/hero3d.js` exports `mount(host, { phone, full, onFail }) → { destroy() }`. `effects.js` holds the gate and the once-per-session flag (`msq-intro`). Check: canvas appears on `#utama`; absent with reduced motion, data saver, no WebGL; drawing stops at rest.
- [x] **3. Scroll reveals.** Arch opening on `.pband`, rosette in the donation section, all under `@supports (animation-timeline: view())` and `prefers-reduced-motion: no-preference`. Check: clip changes with scroll; full photo at mid-screen.
- [x] **4. Home content.** Picture cards from `ACT`, an `iso` last-day date with a "Telah berlangsung" / "Akan datang" tag, news in two columns, `band-night` markup removed. Check: four cards open the details dialog; 2024 cards are tagged as past.
- [x] **5. First screen.** Prayer times fully visible at 1440×900 and 1366×768; countdown fully visible at 390×844. Check: measured rectangles.
- [x] **6. Verify.** 375, 390, 768, 1024, 1440 px: no sideways scroll, no console errors, other pages unchanged, contrast 4.5:1. README updated.
