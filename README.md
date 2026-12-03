# Portfolio

My page: OscarsMates, my own Rails app; CloseKnit, the healthcare platform I worked on at Visuality; what my team says about me; and how to reach me. One static page in the palette of my CV.

## Preview

```sh
python3 -m http.server 8000   # http://localhost:8000
```

Open it through the server. From `file://` browsers refuse web fonts, so the page falls back to system ones.

## Files

| Path | What it holds |
|---|---|
| `index.html` | The content |
| `styles.css` | Layout and motion; the stamp at the top records the design decisions |
| `tokens.css` | Palette, type and spacing scale, fonts |
| `base.css` | Reset |
| `motion.js` | Reveal, canvas tint, figures that count, the phone slider. No libraries |
| `fonts/` | Archivo and Lato, SIL Open Font License in `licenses/` |
| `img/`, `media/` | The OscarsMates screens, the link-preview image, the recording |

## Editing

- **Text:** in `index.html`. Leave `data-reveal`, `data-rise` and `--i` as they are.
- **CSS or JS:** raise `?v=` on `styles.css`, `motion.js` and the `tokens.css` import. Browsers cache them.
- **A new OscarsMates screen:** the step in `.case__steps`, the pane in `.case__media`, the slide and tab in `.case__slider`; then re-time the `case-step-*` and `case-screen-*` keyframes.
- **A recommendation:** complete sentences, word for word, with the author, their role, how they relate to me, and the date.

## Motion

Lines rise once on arrival. The OscarsMates chapter pins while four screens take turns (CSS scroll-driven animation; on a phone a slider with tabs; where unsupported, rows). The canvas tints toward indigo on that chapter. The dated record draws a spine as it passes. Figures count up once. Everything stands still under `prefers-reduced-motion` and without JavaScript.

## Checks

```sh
node ~/.agents/skills/hallmark/scripts/sloplint.mjs index.html styles.css tokens.css --url http://localhost:8000/ --render
```

`0 FAIL`. The one `WARN` is the file:// copy's fallback fonts. axe: no violations.

## Deploy

Static files behind nginx:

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

Once the address is final, add `canonical`, `og:url` and `og:image` (`img/og-cover.jpg`, 1200 by 630) to `index.html`, and link the page from the CV.
