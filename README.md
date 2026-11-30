# Portfolio page

One static page for Natalia Gajewska, in the palette of her CV, built with Hallmark (a full redesign of the first page, 2026-11-30).

- `index.html` and `styles.css` are the page. `tokens.css` holds the CV's palette and fonts (Lato from the CV and Archivo, embedded as data URLs so the page opens straight from disk), `base.css` the base rules.
- `motion.js` adds three things, no libraries: a single reveal on arrival, the canvas tint while the OscarsMates chapter is on screen, and the pause control on the recording. Without it the page is complete and still.
- `img/` holds three OscarsMates screens taken from the live app, signed out. `media/` holds a 6.7 s recording of the movies index (WebM VP9 and H.264 MP4, with a poster).
- `licenses/` carries the SIL Open Font License for both fonts.

## How it moves

- The OscarsMates chapter pins for two screens while its three steps and three screens take turns. It is CSS only, inside `@supports (animation-timeline: view())`: Chromium and Edge run it; browsers without scroll-driven animations, narrow screens and reduced motion show the same chapter as three still rows.
- The canvas tints toward indigo while that chapter fills the screen. `motion.js` sets it as a threshold state, never a scrub.
- Every moving thing stops under `prefers-reduced-motion: reduce`.

Preview: run `python3 -m http.server 8000` here and open http://localhost:8000.

Not deployed yet.
