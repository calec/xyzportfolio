# cale.xyz

Personal site of Cale Corwin, product manager.

The site is drawn as a technical drawing set: warm paper, graphite ink and one redline. Each section is a "sheet", the
selected work is shown as anonymized "details", and anything that belongs in a conversation (names, numbers, screens)
is deliberately withheld.

## Stack

- [Astro](https://astro.build) static site, no client framework. One small script handles the reveal animations,
  the exploded-view drawing, the crosshair and the sheet-zone markers.
- Self-hosted fonts via Fontsource: Archivo (variable width), Newsreader (italic) and IBM Plex Mono.
- Hosted on Netlify (`netlify.toml`). Builds with Node 22.

## Develop

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # static output in dist/
npm run preview
```

## Layout

- `src/pages/index.astro` holds the content and the page script.
- `src/components/ExplodedStack.astro` is the isometric hero drawing.
- `src/styles/global.css` holds all styles and design tokens.
- `public/` is served as-is. It also hosts the live demos (`/hero-association/`, `/grantsnotes/`) and the
  presentations (`/presentations/`).
- `public/sw.js` replaces the old Gatsby offline service worker so returning visitors don't get the cached old site.
