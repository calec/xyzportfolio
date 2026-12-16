# AGENTS.md

Static Astro site for cale.xyz. No backend, database or environment variables.

- Node 20 or newer. `npm install`, then `npm run dev` (port 4321) or `npm run build` (output in `dist/`).
- There is no test suite. `npm run build` is the correctness check. Check visual changes in a browser at desktop
  and phone widths.
- Content lives in `src/pages/index.astro`. Keep it free of employer names, metrics, dates and anything that duplicates
  LinkedIn. Selected work stays anonymized.
- Design rules: paper `#ECE8DF`, ink `#191815`, one accent (redline `#C5361B`). No gradients, glows, glassmorphism,
  purple/blue "AI" palettes, emoji icons or sparkles.
- `public/` is copied verbatim. The demos under `public/hero-association/` and `public/grantsnotes/` are prebuilt; don't edit them by hand.
