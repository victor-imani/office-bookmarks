# Cult of the Office — Bookmark Set (Next.js)

An interactive, web version of the printable "Cult of the Office" bookmark set.
Every bookmark floats gently in place, and clicking (or tapping) one flips it
over in 3D to reveal the episode it's from — no scrolling between a "fronts"
sheet and a "backs" sheet required.

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Project structure

- `app/page.js` — intro copy + the bookmark grid
- `app/layout.js` — loads the three Google fonts (Special Elite, IBM Plex Sans,
  IBM Plex Mono) used in the original design
- `components/Bookmark.js` — the flip-card component (front quote / back
  episode info) with an idle floating animation
- `components/Bookmark.module.css` — all of the card styling: the torn
  memo-pad edge, punch hole, color tab, and the 3D flip
- `data/bookmarks.js` — the eight quotes, attributions, episode codes, and
  icon paths, carried over from the original HTML

## Notes

- The flip uses CSS 3D transforms (`perspective` / `rotateY` /
  `backface-visibility`), not a library — so it's easy to retune the timing
  or easing in `Bookmark.module.css`.
- The floating animation is staggered per-card and pauses on hover, and is
  disabled automatically for users with `prefers-reduced-motion` set.
- The original print-ready `Bookmark.html` still works as-is if you want a
  physical set — this app is a separate, browsable presentation of the same
  content.
