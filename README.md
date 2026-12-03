# Shaswat · Azure & .NET Engineer

Single-page portfolio. Next.js 16 (App Router, Cache Components, fully prerendered), React 19,
Tailwind CSS 4, Motion and Lenis.

## Content

Everything on the page comes from [`content/profile.ts`](content/profile.ts), which follows the résumé.
Don't add metrics or dates that aren't on it.

Before publishing:
- set the real LinkedIn URL in `content/profile.ts`
- set `SITE_URL` (env) or the default domain in `content/profile.ts`

## Commands

```bash
npm run dev          # http://localhost:3000
npm run lint
npm run type-check
npm run build
npm test             # Playwright + axe against the production build (port 3100)
```

## How it's put together

- `app/globals.css`: OKLCH tokens for the Paper (light) and Ink (dark) themes, and all CSS motion
  (word-mask headings, scroll-driven wipes, figure draw-in, popover menu, theme blind transition).
- `components/fx/pipeline-canvas.tsx`: the hero canvas. Loaded after hydration, pauses off-screen,
  follows the theme, cursor acts as an inspection lens.
- `components/fx/medallion.tsx`, `components/fx/fanout-race.tsx`: the two project figures.
- Motion is progressive: content is in the server HTML and fully visible without JS or with
  reduced motion.
