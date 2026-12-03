# Natalia Gajewska, portfolio

One static page for a junior Rails developer in Kraków: her own app, the healthcare platform she worked on at Visuality, what her team says about her, and how to reach her. Built with the Hallmark design skill in the palette of her CV.

No build step, no frameworks: HTML, CSS and a little JavaScript.

```sh
python3 -m http.server 8000
# then open http://localhost:8000
```

Open it through the server, not by double-clicking `index.html`: browsers refuse to load web fonts from `file://`, so the page would fall back to system fonts.

## What is on the page, top to bottom

| Section | What it holds |
|---|---|
| Start | The name, one sentence, two actions: write, or open the app |
| Recording | Six seconds of OscarsMates, recorded from the live app |
| OscarsMates | A chapter that holds still while four screens take turns: films, mates ranking, nominations, the timeline of mates' reviews |
| How I built it | Five facts about the app: tests, CI, security, upgrades, stack |
| What I work with | One figure and the tools, on ink |
| My experience | CloseKnit at Visuality, and the QA stint at Agency Toolchest |
| What my team says | Four recommendations from LinkedIn, quoted in full sentences |
| I learned by building | A statement and a dated record that draws itself as you scroll |
| Write to me | The address, where she is, GitHub and LinkedIn |

## Files

| Path | Role |
|---|---|
| `index.html` | All the content. Text is edited here |
| `styles.css` | Layout and motion. The Hallmark stamp at the top records the decisions and the waivers |
| `tokens.css` | The palette in OKLCH, the type and spacing scale, the durations, and the four `@font-face` rules |
| `base.css` | Reset and defaults |
| `motion.js` | The reveal, the canvas tint, the figures that count, the phone slider, the recording's pause control. No libraries |
| `fonts/` | Archivo and Lato as woff2, under the SIL Open Font License in `licenses/` |
| `img/` | The four OscarsMates screens as WebP, and `og-cover.jpg` for link previews |
| `media/` | The recording: WebM, MP4 and a poster |
| `.hallmark/` | The build log and preflight record; screenshots and comparison pages stay local |

## Editing

- **Text.** Edit `index.html`. Leave `data-reveal`, `data-rise` and `style="--i: n"` as they are: `motion.js` wraps the rising lines itself.
- **CSS or JavaScript.** Raise the `?v=` number on `styles.css` and `motion.js` in `index.html`, and on the `tokens.css` import at the top of `styles.css`. Browsers cache those files, and nothing at the server busts the cache for you.
- **A fifth OscarsMates screen.** Four places carry it: the step in `.case__steps`, the pane in `.case__media`, the slide and the tab in the phone slider. Then re-time the `case-step-*` and `case-screen-*` keyframes in `styles.css`, which share the chapter in equal parts.
- **A recommendation.** Quote complete sentences, word for word, with the author, their role at the time, how they relate to her, and the date.
- **A figure.** Only a number that says something about how she works and can be checked: test counts, months on a team. Pull-request counts from hobby repositories read as less than they are.

## How it moves

- **Lines rise.** Headings, the claim, the facts and the address start below a mask and rise into place once, when they arrive.
- **The chapter pins.** For about 2.6 screens the OscarsMates stage stays put while four steps and four screens take turns in quarters of the scroll. It is CSS scroll-driven animation inside `@supports (animation-timeline: view())`. Where a browser lacks it, the chapter stands as rows, step beside screen.
- **On a phone the chapter is a slider.** One screen at a time under its step, moved by swipe or by four tabs, with a line that fills as it goes.
- **The canvas tints.** Paper turns toward indigo while the chapter fills the screen, and back again.
- **The record draws itself.** A spine grows down the dated list as it passes through the screen, and each date lights as the spine reaches it.
- **Figures count** from zero to their value once, when mostly on screen.
- **Everything stops** under `prefers-reduced-motion: reduce`, stands visible without JavaScript, and prints whole.

## Checks before a change goes out

```sh
node ~/.agents/skills/hallmark/scripts/sloplint.mjs index.html styles.css tokens.css --url http://localhost:8000/ --render
```

Expect `0 FAIL` and one `WARN` from the render tier: the linter also photographs `index.html` straight from disk, where browsers refuse web fonts, so those shots show a fallback face. The copy served over HTTP, which is what ships, carries the real one. The stamp at the top of `styles.css` answers the two findings that are deliberate: a second scroll pattern on the record, and the recording's posters reading as accent colour on the first screen.

Accessibility: `axe` reports no violations. Focus rings are on every control, contrast is 4.5:1 or better on every canvas, and the one silent video carries a label.

## Deploy

Static files. Point a server at the folder and cache by kind:

```nginx
server {
    server_name portfolio.example;
    root /var/www/portfolio;
    index index.html;

    location = /index.html { add_header Cache-Control "no-cache"; }
    location ~* \.(css|js)$  { add_header Cache-Control "max-age=604800"; }
    location ~* \.(woff2|webp|jpg|png|webm|mp4)$ { add_header Cache-Control "max-age=1209600"; }
    location / { try_files $uri $uri/ =404; }
}
```

The CSS and JavaScript carry a `?v=` number, so a new number is a new URL. Fonts and pictures are never edited in place, so they can cache for two weeks.

Once the address is final, add to `index.html`: `<link rel="canonical">`, `og:url`, and `og:image` pointing at `img/og-cover.jpg` (1200 by 630). Then link the page from the CV.

## Credits

- Type: Archivo and Lato, SIL Open Font License, in `licenses/`.
- Screens and recording: OscarsMates, her own app, captured signed out.
- Recommendations: quoted from LinkedIn, November 2026.
