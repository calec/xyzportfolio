# cale.xyz

Personal site of Cale Corwin, product manager.

The design is a Swiss-style poster: one grotesk (Schibsted Grotesk) on a strict 12-column grid, off-white ground, black
ink and a single blue signal color. Moving the pointer across the hero re-sets the type from column to column (on phones,
scrolling does it). Selected work is anonymized and kept brief on purpose; the rest is for conversation.

## Stack

- [Astro](https://astro.build) static site, no client framework. One small script handles the grid re-set and the
  section reveals.
- Schibsted Grotesk, self-hosted via Fontsource.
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
- `src/styles/global.css` holds all styles and design tokens.
- `public/` is served as-is. It also hosts the live demos (`/hero-association/`, `/grantsnotes/`) and the
  presentations (`/presentations/`).
- `public/sw.js` replaces the old Gatsby offline service worker so returning visitors don't get the cached old site.
