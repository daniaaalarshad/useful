# Useful tools

Lightweight Next.js app with numbered utility tools.

## Stack

- Next.js (App Router) + JavaScript
- Tailwind CSS
- mammoth + Puppeteer (DOCX → PDF)
- pdf-lib (Image → PDF)
- ffmpeg-static (Video → audio)

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## SEO / production URL

Set your public site URL so canonical links, Open Graph, sitemap, and robots resolve correctly:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

On Vercel, production URL fallback uses `VERCEL_PROJECT_PRODUCTION_URL` when that env var is unset.

## Adding a tool

1. Register it in `src/lib/tools.js`
2. Add a page/UI under `src/app/tools/[slug]` (or branch in the existing page)
3. Add an API route under `src/app/api` if server processing is needed
