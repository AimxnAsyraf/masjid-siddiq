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
4. **One tent band fewer.** `band-night` showed almost the same scene as `band-roof`.

## Rules

- With reduced motion, or in browsers without scroll-driven animations, the bands show in full.
- Hero text contrast stays at 4.5:1 or better (3:1 for large text).
- No build step. Bahasa Melayu only. Aktiviti, AJK, Aduan, Tadarus and the admin portal do not change.
