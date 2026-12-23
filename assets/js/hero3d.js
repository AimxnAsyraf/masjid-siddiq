/* =====================================================================
   Masjid As-Siddiq · gold star screen over the hero photo (three.js)
   ---------------------------------------------------------------------
   effects.js loads this file after the page is ready, and only when the
   visitor's device and settings allow it. Without it the hero is the photo
   with the flat pattern.

   The screen is the site's star-and-cross pattern in 3D. Each tile has an
   "open" value: 0 = facing the visitor, 1 = turned edge-on and gone.
     opening   tiles form over the photo, then open from the text side
     at rest   a part of the screen stays on the right (REST)
     scrolling the remaining tiles open, nearest the centre first
   It draws only while something changes, so a still page costs nothing.
   ===================================================================== */
import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Object3D, InstancedMesh, Shape, Path, ExtrudeGeometry,
  MeshMatcapMaterial, MeshBasicMaterial, CanvasTexture, Color, SRGBColorSpace, DynamicDrawUsage,
} from './vendor/three-hero.js';

const FOV = 30;
const clamp = x => Math.min(1, Math.max(0, x));
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const easeOut = t => 1 - Math.pow(1 - clamp(t), 3);

/* How open a tile is once the opening has finished. fx, fy: position in the hero, −1…1 (right and top are +1) */
const REST = {
  wide: (fx, fy) => 1 - smooth(0.12, 0.72, fx + fy * 0.22),
  stacked: (fx, fy) => 1 - smooth(0.55, 1.3, fx * 0.55 + fy * 0.95),
};

/* ---------- tile shapes: one star and one cross per 1 × 1 cell ---------- */
const STAR = Array.from({ length: 16 }, (_, i) => {
  const r = i % 2 ? 0.5 * Math.SQRT1_2 / Math.cos(Math.PI / 8) : 0.5, a = i * Math.PI / 8;
  return [r * Math.cos(a), r * Math.sin(a)];
});
/* the cross fills the gap between four stars: a quarter of a star's outline, turned four times */
const CROSS = [0, 1, 2, 3].flatMap(q => STAR.slice(0, 4).map(([x, y]) => {
  let p = [x - 0.5, y - 0.5];
  for (let i = 0; i < q; i++) p = [p[1], -p[0]];
  return p;
})).reverse();

/* move every edge of a counter-clockwise outline inwards by d */
const inset = (pts, d) => pts.map((p, i) => {
  const a = pts[(i + pts.length - 1) % pts.length], b = pts[(i + 1) % pts.length];
  const normal = (u, v) => { const x = v[0] - u[0], y = v[1] - u[1], l = Math.hypot(x, y); return [-y / l, x / l]; };
  const m = normal(a, p), n = normal(p, b), k = d / (1 + m[0] * n[0] + m[1] * n[1]);
  return [p[0] + (m[0] + n[0]) * k, p[1] + (m[1] + n[1]) * k];
});
const trace = (path, pts) => { pts.forEach(([x, y], i) => i ? path.lineTo(x, y) : path.moveTo(x, y)); path.closePath(); return path; };
const solid = pts => trace(new Shape(), pts);
const ring = (pts, from, to) => { const s = solid(inset(pts, from)); s.holes.push(trace(new Path(), inset(pts, to).reverse())); return s; };
const extrude = shapes => new ExtrudeGeometry(shapes, { depth: 0.03, bevelThickness: 0.014, bevelSize: 0.012, bevelSegments: 1, curveSegments: 1 }).translate(0, 0, -0.015);

/* polished gold, as a picture of a lit ball: tiles catch the light as they turn */
function goldTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const g = c.getContext('2d');
  const paint = (x, y, r, stops) => { const f = g.createRadialGradient(x, y, 0, x, y, r); stops.forEach(([o, col]) => f.addColorStop(o, col)); g.fillStyle = f; g.fillRect(0, 0, 256, 256); };
  paint(84, 72, 210, [[0, '#fffaf0'], [0.14, '#f6dfa4'], [0.38, '#d0a94f'], [0.68, '#8d6a26'], [1, '#2b2412']]);
  paint(196, 206, 70, [[0, 'rgba(240, 214, 150, .75)'], [1, 'rgba(240, 214, 150, 0)']]);
  const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace;
  return t;
}

/* host: empty box covering the hero. Options: stacked (phone and tablet layout, where text fills
   the width: smaller tiles, no shadow), full (play the whole opening), onReady (about to draw),
   onFail (3D stopped; show the plain hero). */
export function mount(host, { stacked = false, full = true, onReady, onFail } = {}) {
  const renderer = new WebGLRenderer({ alpha: true, antialias: true });   /* throws when WebGL is missing */
  const canvas = renderer.domElement;
  const scene = new Scene(), camera = new PerspectiveCamera(FOV, 1, 0.1, 100), group = new Group();
  const gold = new MeshMatcapMaterial({ matcap: goldTexture() });
  const shade = stacked ? null : new MeshBasicMaterial({ color: 0x03140e, transparent: true, opacity: 0.34, depthWrite: false });
  const shapes = [
    extrude([ring(STAR, 0.02, 0.062), ring(STAR, 0.15, 0.178), solid(inset(STAR, 0.285))]),
    extrude([ring(CROSS, 0.02, 0.055)]),
  ];
  scene.add(group);
  host.append(canvas);

  let tiles = [[], []], meshes = [], dist = 1, w = 0, h = 0, lite = false;
  const o3 = new Object3D(), tint = new Color();

  function layout() {
    w = host.clientWidth; h = host.clientHeight;
    if (!w || !h) return;
    const cell = stacked ? 78 : Math.min(128, Math.max(92, w / 12.5));
    const W = w / cell, H = h / cell, rest = stacked ? REST.stacked : REST.wide;
    renderer.setPixelRatio(lite ? 1 : Math.min(devicePixelRatio || 1, stacked ? 1.5 : 2));
    renderer.setSize(w, h, false);
    dist = H / 2 / Math.tan(FOV * Math.PI / 360);
    camera.aspect = w / h; camera.updateProjectionMatrix();

    for (const m of meshes) { group.remove(m); m.dispose(); }
    meshes = []; tiles = [[], []];
    const nx = Math.ceil(W / 2) + 1, ny = Math.ceil(H / 2) + 1;
    for (let i = -nx; i <= nx; i++) for (let j = -ny; j <= ny; j++) for (const kind of [0, 1]) {
      const x = i + kind / 2, y = j + kind / 2, fx = x / (W / 2), fy = y / (H / 2);
      /* the right side curves towards the visitor, like a folding screen */
      const bend = stacked ? 0 : 2.6, u = Math.max(0, fx - 0.1);
      tiles[kind].push({
        x, y, z: bend * u * u, turn: -Math.atan(2 * bend * u / (W / 2)),
        rest: rest(fx, fy),
        form: clamp((1.1 - fx) / 2.2 * 0.75 + (1.1 - fy) / 2.2 * 0.25),   /* order of forming: from the top right */
        open: clamp((fx + 1.1) / 2.2),                                    /* order of opening: from the left */
        /* bright where there is no text, a faint bronze behind it so the text stays readable */
        light: stacked ? 0.07 + 0.83 * smooth(0.68, 1.05, fx * 0.3 + fy * 0.9) : 0.09 + 0.91 * smooth(-0.05, 0.5, fx),
      });
    }
    tiles.forEach((list, kind) => {
      const m = new InstancedMesh(shapes[kind], gold, list.length);
      m.instanceMatrix.setUsage(DynamicDrawUsage); m.frustumCulled = false;
      list.forEach((t, i) => m.setColorAt(i, tint.setScalar(t.light)));
      group.add(m); meshes.push(m);
      if (shade && !lite) {   /* soft shadow on the photo: the same tiles, dark and slightly offset */
        const s = new InstancedMesh(shapes[kind], shade, list.length);
        s.instanceMatrix = m.instanceMatrix; s.frustumCulled = false; s.renderOrder = -1; s.position.set(0.09, -0.12, -0.3);
        group.add(s); meshes.push(s);
      }
    });
    wake();
  }

  /* ---------- state, eased every frame ---------- */
  const OPEN_AT = full ? 1.15 : 0, LENGTH = full ? 3.1 : 1.5;
  let time = 0, scroll = 0, scrollTo = 0, px = 0, py = 0, pxTo = 0, pyTo = 0, near = 0, nearTo = 0;
  const readScroll = () => { scrollTo = h ? clamp(-host.getBoundingClientRect().top / (h * 0.7)) : 0; };

  function pose() {
    tiles.forEach((list, kind) => {
      const m = meshes.find(k => k.geometry === shapes[kind] && k.material === gold);
      list.forEach((t, i) => {
        const formed = easeOut((time - t.form * 0.7) / 0.8);
        const opened = full ? t.rest * smooth(0, 1, (time - OPEN_AT - t.open * 0.75) / 1.15) : t.rest;
        const left = 0.45 * t.open, scrolled = smooth(left, left + 0.55, scroll);
        const open = 1 - (1 - opened) * (1 - scrolled);
        const dx = t.x - px, dy = t.y - py, pull = near * Math.exp(-(dx * dx + dy * dy) / 2.6);
        o3.position.set(t.x, t.y, t.z + open * 1.1 - (1 - formed) * 1.6);
        o3.rotation.set(-dy * pull * 0.42, t.turn + open * Math.PI / 2 - (1 - formed) * 1.7 + dx * pull * 0.42, 0);
        o3.scale.setScalar(Math.max(1e-4, formed * (1 - smooth(0.6, 1, open))));
        o3.updateMatrix(); m.setMatrixAt(i, o3.matrix);
      });
      m.instanceMatrix.needsUpdate = true;
    });
    camera.position.set(0, 0, dist * (1 - 0.22 * scroll));
  }

  let raf = 0, last = 0, onScreen = false, ready = false, dead = false;
  function wake() { if (ready && onScreen && !raf && !dead) { last = 0; raf = requestAnimationFrame(frame); } }
  function frame(now) {
    raf = 0;
    if (dead) return;
    const gap = last ? (now - last) / 1000 : 1 / 60, dt = Math.min(0.25, gap);
    if (last && tooSlow(gap)) return;
    last = now;
    time = Math.min(LENGTH, time + dt);
    const k = 1 - Math.exp(-dt * 9);
    scroll += (scrollTo - scroll) * k; px += (pxTo - px) * k; py += (pyTo - py) * k; near += (nearTo - near) * k;
    const moving = Math.abs(scrollTo - scroll) + Math.abs(nearTo - near) + nearTo * Math.hypot(pxTo - px, pyTo - py) > 0.002;
    if (!moving) { scroll = scrollTo; near = nearTo; }
    pose();
    renderer.render(scene, camera);
    if ((time < LENGTH || moving) && onScreen) raf = requestAnimationFrame(frame);
  }

  /* Slow device: first draw with less detail; if that is not enough, go back to the plain photo. */
  let slow = 0;
  function tooSlow(gap) {
    if (gap > 1) return false;                            /* the tab was in the background */
    slow = Math.max(0, slow + (gap > 0.09 ? 1 : -1));
    if (slow < 8) return false;
    slow = 0;
    if (lite) { fail(); return true; }
    lite = true; layout();   /* also schedules the next frame, so this one stops here */
    return true;
  }
  function fail() {
    dead = true; host.classList.add('fade');
    setTimeout(() => { dead = false; destroy(); host.classList.remove('fade'); }, 500);
    onFail?.();
  }

  /* ---------- events ---------- */
  const off = new AbortController(), on = { signal: off.signal, passive: true };
  addEventListener('scroll', () => { readScroll(); wake(); }, on);
  if (!stacked && matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const hero = host.parentElement;
    hero.addEventListener('pointermove', e => {
      const r = host.getBoundingClientRect(), unit = 2 * dist * Math.tan(FOV * Math.PI / 360) / r.height;
      pxTo = (e.clientX - r.left - r.width / 2) * unit; pyTo = -(e.clientY - r.top - r.height / 2) * unit;
      if (!nearTo) { px = pxTo; py = pyTo; }
      nearTo = 1; wake();
    }, on);
    hero.addEventListener('pointerleave', () => { nearTo = 0; wake(); }, on);
  }
  canvas.addEventListener('webglcontextlost', () => { destroy(); onFail?.(); }, on);
  const sizes = new ResizeObserver(() => { if (host.clientWidth !== w || host.clientHeight !== h) { layout(); readScroll(); } });
  const views = new IntersectionObserver(es => { onScreen = es[es.length - 1].isIntersecting; readScroll(); wake(); });

  function destroy() {
    if (dead) return;
    dead = true; cancelAnimationFrame(raf); off.abort(); sizes.disconnect(); views.disconnect();
    for (const m of meshes) m.dispose();
    shapes.forEach(s => s.dispose()); gold.matcap.dispose(); gold.dispose(); shade?.dispose(); renderer.dispose(); canvas.remove();
  }

  layout(); readScroll(); scroll = scrollTo; pose();
  sizes.observe(host); views.observe(host);
  renderer.compileAsync(scene, camera).then(() => { if (!dead) { ready = true; onReady?.(); wake(); } }, () => { destroy(); onFail?.(); });
  return { destroy };
}
