# Karibu Website

Next.js landing page for **Karibu** — a Kenya travel, culture, and experiences brand.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS v4
- `next/image` with Unsplash photography

## Deploy on Netlify

Netlify auto-detects Next.js and applies the OpenNext adapter (SSR, image CDN, caching).

1. Push this repo to GitHub/GitLab/Bitbucket
2. In Netlify: **Add new site → Import an existing project**
3. Confirm build settings (already in `netlify.toml`):
   - **Build command:** `npm run build`
   - **Publish directory:** `.next`
   - **Node version:** `22`
4. Deploy

Local Netlify preview (optional):

```bash
npm install -g netlify-cli
netlify dev
```

## Structure

- `src/components/` — Header, Hero, Footer, and section components
- `src/lib/images.ts` — curated image URLs
- Magenta (`#B00058`) and teal (`#008CBA`) brand colours in `globals.css`
- `netlify.toml` — Netlify build configuration
