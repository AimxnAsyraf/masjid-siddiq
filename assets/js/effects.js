/* =====================================================================
   Masjid As-Siddiq · scroll effects (no libraries)
   ---------------------------------------------------------------------
   1. Navbar: transparent at the top of the page, frosted glass after scrolling.
   2. Parallax, set in the HTML with data attributes:
        data-parallax="0.12"        photo bands / decorative layers. The element
                                    drifts against its parent as the parent crosses
                                    the screen. The value is the share of the parent's
                                    height it may move (CSS gives it that much spare
                                    room above and below).
        data-parallax-scroll="0.35" hero layers. The element moves down at this share of
                                    the scroll distance, so it lags behind the text.
   Rules: transform: translate3d only (GPU friendly), one requestAnimationFrame per
   scroll burst, only elements on screen are measured. Off when the visitor prefers
   reduced motion; gentler on phones (< 768px).
   ===================================================================== */
(() => {
  const mast = document.querySelector('.mast');
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const phone = matchMedia('(max-width: 767px)');
  const PHONE_FACTOR = 0.4;           /* phones get 40% of the desktop movement */

  const bands = [...document.querySelectorAll('[data-parallax]')];
  const scrollers = [...document.querySelectorAll('[data-parallax-scroll]')];
  const onScreen = new Set();

  /* Only measure elements whose parent is on (or near) the screen.
     Elements in hidden pages never intersect, so they cost nothing. */
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
    for (const e of entries) {
      const els = e.target._px || [];
      for (const el of els) e.isIntersecting ? onScreen.add(el) : onScreen.delete(el);
    }
    queue();
  }, { rootMargin: '20% 0px' }) : null;

  for (const el of [...bands, ...scrollers]) {
    const host = el.parentElement;
    (host._px ||= []).push(el);
    if (io) io.observe(host); else onScreen.add(el);
  }

  let ticking = false;
  function queue() {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }

  function update() {
    ticking = false;
    const y = window.scrollY;
    if (mast) mast.classList.toggle('at-top', y < 24 && !document.body.classList.contains('is-admin'));
    if (calm.matches) return;
    const k = phone.matches ? PHONE_FACTOR : 1;
    const vh = window.innerHeight;

    /* read all positions first, then write, to avoid layout thrashing */
    const writes = [];
    for (const el of onScreen) {
      const host = el.parentElement.getBoundingClientRect();
      if (el.hasAttribute('data-parallax-scroll')) {
        const s = parseFloat(el.dataset.parallaxScroll) || 0;
        /* host.top is 0 at page top and goes negative as the hero scrolls away */
        const dist = Math.min(Math.max(-host.top, 0), host.height);
        writes.push([el, dist * s * k]);
      } else {
        const s = parseFloat(el.dataset.parallax) || 0;
        /* p: +1 when the host's centre is at the bottom of the screen, −1 at the top */
        const p = (host.top + host.height / 2 - vh / 2) / (vh / 2 + host.height / 2);
        const clamped = Math.max(-1, Math.min(1, p));
        writes.push([el, -clamped * s * host.height * k]);
      }
    }
    for (const [el, ty] of writes) el.style.transform = `translate3d(0, ${ty.toFixed(1)}px, 0)`;
  }

  function reset() {
    for (const el of [...bands, ...scrollers]) el.style.transform = '';
    queue();
  }

  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue, { passive: true });
  addEventListener('hashchange', () => requestAnimationFrame(queue));   /* page switches change layout */
  calm.addEventListener?.('change', reset);
  phone.addEventListener?.('change', queue);
  queue();
})();
