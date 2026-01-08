# Luka Portfolio (Next.js v1)

Dark-theme personal portfolio site for **lukamgaloblishvili.com**.

## Getting started

1) Install dependencies
```bash
npm install
```

2) Run locally
```bash
npm run dev
```

Open http://localhost:3000

## Deploy (Vercel)

1) Push this repo to GitHub
2) Import into Vercel
3) Add your custom domain: **lukamgaloblishvili.com**
4) Follow Vercel’s DNS instructions (typically A/AAAA or CNAME records)

## Assets

- `public/headshot.png` — your hero headshot
- `public/resume.pdf` — your resume link used in the nav + contact section
- `public/og.svg` — OpenGraph image placeholder (optional: export to `og.png` and update metadata in `app/layout.tsx`)

## Customize

- Main content lives in `app/page.tsx`
- Theme tokens in `tailwind.config.ts`
