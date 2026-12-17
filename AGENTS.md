# AGENTS.md

Static Astro site for cale.xyz. No backend, database or environment variables.

- Node 20 or newer. `npm install`, then `npm run dev` (port 4321) or `npm run build` (output in `dist/`).
- There is no test suite. `npm run build` is the correctness check. Check visual changes in a browser at desktop
  and phone widths.
- Content lives in `src/pages/index.astro`. Keep it free of employer names, metrics, dates and anything that duplicates
  LinkedIn. Selected work stays anonymized.
- Design rules: Swiss poster style on a strict 12-column grid. Ground `#f1f0ec`, ink `#0d0d0d`, one signal color
  (blue `#0098cf`), Schibsted Grotesk only. No gradients, glows, glassmorphism, purple "AI" palettes, emoji or sparkles.
  Keep AI to one plain line; never describe AI workflows or process.
- `public/` is copied verbatim. The demos under `public/hero-association/` and `public/grantsnotes/` are prebuilt; don't edit them by hand.
