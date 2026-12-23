# Landing page motion: design

**Why.** The home page should make a good first impression, and today's prayer times should be easy to reach.

## What was decided (23 Dec 2026)

- The real photo stays at the top. A 3D model of the mosque was offered and turned down.
- A gold 3D star screen over the photo (three.js) was built and removed at the owner's request.
- A gold line star behind the donation section was built and removed: it looked tangled.

## What visitors see

1. **First screen.** Today's prayer times fit on desktop. On phones and tablets the countdown comes right after the mosque's name.
2. **Scroll.** Photo bands open from a pointed arch, like the mosque's entrance, to full width. The browser ties this to the scroll position; there is no script and scrolling is never locked.
3. **Activities.** The latest four are picture cards. Those with a date (`iso`) say "Telah berlangsung" or "Akan datang".
4. **Activity cards.** They are dealt onto the page one by one. With a mouse, a card tilts towards the pointer with a soft gold light under it.
5. **Gallery.** Each photo opens from a pointed arch, then drifts gently inside its frame while scrolling.
6. **Aktiviti filters.** The gold background glides to the chosen filter. Cards that stay slide to their new place and the others fade in.
7. **One tent band fewer.** `band-night` showed almost the same scene as `band-roof`.

## Rules

- With reduced motion, or in browsers without scroll-driven animations, the bands and gallery photos show in full. With reduced motion the cards and filters do not move.
- Hero text contrast stays at 4.5:1 or better (3:1 for large text).
- No build step. Bahasa Melayu only. AJK, Aduan, Tadarus and the admin portal do not change; Aktiviti only gets the card and filter motion.
