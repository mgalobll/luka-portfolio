# lukamgaloblishvili.com

Next.js 14 (App Router) + Tailwind, statically generated, deployed on Vercel.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

## Where things live

| What | Where |
|---|---|
| All page copy (bio, roles, projects, education, links) | `content/site.ts` |
| Dev notes (markdown + frontmatter) | `content/notes/*.md`, see `_example.md` |
| Design tokens (colours) | CSS variables in `app/globals.css`, mapped in `tailwind.config.ts` |
| Fonts | `app/layout.tsx` (`next/font`: IBM Plex Mono, VT323) |
| OG image | `app/opengraph-image.tsx` (generated at build) |

Copy edits should only ever touch `content/`.

## Dev notes

Add `content/notes/my-slug.md`:

```md
---
title: My post
date: 2026-12-14
summary: optional, shown on /notes
draft: true   # optional: visible in `npm run dev` only
---
```

Files starting with `_` are ignored.

## Photo

`public/photo-dither.png` is pre-dithered in the site palette. To regenerate from a new source photo:

```bash
node scripts/dither-photo.mjs path/to/photo.jpg
```

Crop band and contrast are constants at the top of the script.

## Light mode

Not designed yet. Add a `[data-theme="light"]` block overriding the variables in `app/globals.css`.
