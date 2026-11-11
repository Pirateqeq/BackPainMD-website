# Back Pain MD — Website

Marketing site for **Back Pain MD**, an interventional pain management clinic in
Duluth, GA specializing in personal injury and car accident care.

The site is fully static: `next build` exports plain HTML, CSS, and JS to
`out/`, with no server or database.

## Tech stack

| Tool                                                      | Version |
| --------------------------------------------------------- | ------- |
| [Next.js](https://nextjs.org) (App Router, static export) | 16.3    |
| React                                                     | 19.2    |
| TypeScript                                                | 5       |
| [Tailwind CSS](https://tailwindcss.com)                   | 4       |
| ESLint (`eslint-config-next`)                             | 9       |

Requires **Node.js 20.9 or newer**.

> This Next.js version has breaking changes from older releases. Before
> changing framework-level code, read the bundled guides in
> `node_modules/next/dist/docs/` (see `AGENTS.md`).

## Getting started

Install dependencies:

```bash
npm install
```

Start the dev server at <http://localhost:3000>:

```bash
npm run dev
```

## Scripts

| Command         | What it does                                      |
| --------------- | ------------------------------------------------- |
| `npm run dev`   | Start the local dev server with hot reload        |
| `npm run build` | Build and export the static site to `out/`        |
| `npm run start` | Not used — static export has no Node server (see [Deployment](#deployment)) |
| `npm run lint`  | Run ESLint                                        |

## Project structure

```
app/
  layout.tsx          Root layout: font, site-wide metadata, header
  globals.css         Tailwind import and theme (colors, font)
  page.tsx            Home — full-screen hero and physician card
  about/page.tsx      About — mission, approach, partner providers
  services/page.tsx   Services — procedures and conditions treated
  location/page.tsx   Location — address, phone, fax, email, hours, map
  not-found.tsx       "Page not found" screen (exported as 404.html)
  sitemap.ts          sitemap.xml, built from the navigation links
  robots.ts           robots.txt
  icon.svg            Browser-tab icon
  apple-icon.png      Home-screen icon for iPhone and iPad
  opengraph-image.jpg Preview image for shared links (+ .alt.txt)
components/           Reusable UI pieces (header, footer, buttons, lists, hero)
lib/site.ts           All site text, contact details, and the site's URL
assets/               Images imported by components
```

## Editing content

All copy and contact details live in **`lib/site.ts`**. Pages and components
read from it, so most text changes need no edits anywhere else.

| Export            | Used for                                           |
| ----------------- | -------------------------------------------------- |
| `site`            | Name, tagline, live URL, services, address, phone, fax, email, hours, highlights |
| `nav`             | Header navigation links                            |
| `about`           | About page text                                    |
| `procedures`      | Services page — procedures with descriptions       |
| `otherProcedures` | Services page — shorter procedure list             |
| `conditionGroups` | Services page — conditions treated, grouped        |
| `physician`       | Physician name, shown on the Home and About pages  |

Adding a page means creating `app/<route>/page.tsx` (wrap it in
`components/PageShell.tsx` to match the other inner pages) and adding it to
`nav` in `lib/site.ts`.

## Styling

Colors and the font are defined as Tailwind theme tokens in `app/globals.css`:

- `sand-50`, `sand-100`, `sand-300`, `sand-500`, `sand-700` — warm neutral palette
- `ink` — body text color
- `font-sans` — Roboto, loaded in `app/layout.tsx` via `next/font`

Use these tokens (e.g. `bg-sand-50`, `text-ink/80`) rather than hard-coded
hex values.

## Images

Put images in `assets/` and import them, as `components/HeroBackground.tsx`
does. Imported images get a content-hashed URL, so browsers can cache them
safely. If you add a `public/` folder, its files are copied as-is, so don't
keep a second copy of an imported image there.

Image optimization is turned off (`images.unoptimized` in `next.config.ts`,
required for static export), so every visitor downloads the original file.
Compress images before committing them; the hero is a WebP of about 180 KB.

## Deployment

`next.config.ts` sets `output: 'export'`, so the build is a folder of static
files that any static host can serve. To host it as a
[Render](https://render.com) static site, use:

- **Build command:** `npm install && npm run build`
- **Publish directory:** `out`
