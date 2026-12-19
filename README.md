<a href="https://cale.xyz">
  <img src="docs/readme-hero.png" alt="cale.xyz: 'Cale Corwin. Product manager' set in huge black grotesk type on a 12-column grid, with a flat blue disc" width="100%">
</a>

<p align="center">
  <a href="https://cale.xyz"><img alt="Live at cale.xyz" src="https://img.shields.io/badge/live-cale.xyz-0098cf?style=flat-square&labelColor=0d0d0d"></a>
  <img alt="Astro 5" src="https://img.shields.io/badge/astro-5-0d0d0d?style=flat-square&labelColor=0d0d0d&color=f1f0ec">
  <img alt="Static output" src="https://img.shields.io/badge/output-static-0d0d0d?style=flat-square&labelColor=0d0d0d&color=f1f0ec">
  <img alt="Deployed on Netlify" src="https://img.shields.io/badge/deploy-netlify-0d0d0d?style=flat-square&labelColor=0d0d0d&color=f1f0ec">
  <img alt="MIT license" src="https://img.shields.io/badge/license-MIT-0d0d0d?style=flat-square&labelColor=0d0d0d&color=f1f0ec">
</p>

<p align="center"><b>The source for <a href="https://cale.xyz">cale.xyz</a>, the personal site of Cale Corwin, product manager.</b><br>
One typeface, one grid, one color. Everything else is a conversation.</p>

---

## 01 &nbsp; Idea

The site is designed like a Swiss poster: a strict 12-column grid, a single grotesk set very large, and one blue signal color. It says just enough. The work is anonymized and kept brief on purpose. The details are for an actual conversation.

**The hero re-sets itself.** As you move the pointer across the page, each line of the name snaps from grid column to grid column in alternating directions. The blue disc moves against the lines, and a caption reads out the current column. On a phone, scrolling does the same in four steps. With reduced motion turned on, everything holds still.

<table>
  <tr>
    <td width="68%"><img src="docs/readme-work.png" alt="The Selected work section: a large numeral 02, the heading, and three anonymized work items separated by black rules"></td>
    <td width="32%"><img src="docs/readme-mobile.png" alt="The hero on a phone, with the name stacked over the blue disc"></td>
  </tr>
</table>

## 02 &nbsp; System

| Token | Value | Used for |
|---|---|---|
| Ground | `#f1f0ec` | Page background |
| Ink | `#0d0d0d` | Type, rules, borders |
| Signal | `#0098cf` | The disc, the full stops, hover and focus states. Nothing else. |
| Type | Schibsted Grotesk (variable, self-hosted) | Everything, from 272px display down to 11px captions |
| Grid | 12 columns, fluid gutters | Every section snaps to it |

Ground rules: no gradients, no glows, no glass and no emoji.

## 03 &nbsp; Sections

| # | Section | What it holds |
|---|---|---|
| — | Hero | Name, role and a one-line position. This is the grid re-set described above. |
| 01 | About | Two short paragraphs and three working principles. |
| 02 | Selected work | Three anonymized pieces of work, each marked *In conversation*. |
| 03 | Side project | **GrantsNotes**, hosted on this site at [`/grantsnotes/`](https://cale.xyz/grantsnotes/). |
| 04 | Contact | LinkedIn and GitHub. |

Section numerals slide into their column as each section scrolls into view.

## 04 &nbsp; Stack

- **[Astro 5](https://astro.build)** with static output. There's no client framework, just one small inline script for the grid re-set and the section reveals.
- **Fontsource** self-hosts the font, so no request goes to a font CDN.
- **Netlify** builds and serves the site. The config is in [`netlify.toml`](netlify.toml): build command `npm run build`, publish directory `dist`, Node 22, and long-term caching for hashed assets.
- **Prebuilt apps** in `public/` are served as they are:
  - [`/grantsnotes/`](https://cale.xyz/grantsnotes/) is a collaborative rich-text notes app built with React, Slate and Material UI. It runs entirely in the browser.
  - `/presentations/` holds slide decks rendered with Marp. They aren't linked from the homepage.

## 05 &nbsp; Run it

Requires Node 20 or newer.

```sh
npm install
npm run dev        # dev server on http://localhost:4321
npm run build      # static site in dist/
npm run preview    # serve the built dist/
```

| Script | What it does |
|---|---|
| `dev` | Starts the Astro dev server with hot reload |
| `build` | Builds the production site into `dist/` |
| `preview` | Serves `dist/` locally |
| `presentations` | Re-renders the Marp decks in `public/presentations/` |

There's no test suite. A clean `npm run build`, plus a look at desktop and phone widths, is the check.

## 06 &nbsp; Layout

```text
.
├── src/
│   ├── layouts/Base.astro    # <head>, meta and OG tags, font import, service-worker cleanup
│   ├── pages/index.astro     # all homepage content and the grid re-set script
│   ├── pages/404.astro       # "Off the grid."
│   └── styles/global.css     # design tokens, grid and every style
├── public/
│   ├── grantsnotes/          # prebuilt GrantsNotes app
│   ├── presentations/        # Marp slide decks
│   ├── _redirects            # retired /hero-association/ links go home
│   ├── sw.js                 # removes the old Gatsby offline cache
│   └── og.png, favicon.svg …
├── docs/                     # README images
├── astro.config.mjs
└── netlify.toml
```

### Notes

- **Retired service worker.** The previous version of this site, a Gatsby build, installed an offline service worker. `public/sw.js` and a small inline script in `Base.astro` unregister it and clear its caches, so returning visitors get the current site.
- **Content rules.** No employer names, metrics or dates, and nothing that repeats LinkedIn. AI gets one plain line and no process detail. See [`AGENTS.md`](AGENTS.md) for the rules that coding agents follow in this repo.

---

<p align="center"><sub>Set in Schibsted Grotesk on a twelve-column grid · <a href="LICENSE">MIT</a></sub></p>
