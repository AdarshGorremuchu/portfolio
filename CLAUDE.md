# CLAUDE.md

Portfolio site for Adarsh Gorremuchu, live at https://www.adarshgorremuchu.com (Vercel builds `main`).

## Commands

```bash
npm run dev      # build, then serve out/ at http://localhost:3000 (PORT=3001 npm run dev for another port)
npm run build    # next build (static export to out/), then scripts/unwrap.mjs
npm start        # serve the last build
```

Never use `next dev` for checking: in development Next runs React in the browser and its hydration
fights the Taste kit's scripts ("Hydration failed"). The built page ships no React.

## Architecture

- `pages/index.tsx` renders to static HTML with `unstable_runtimeJS: false`; `pages/_document.tsx`
  holds the palette, fonts and all page CSS. All copy lives in `lib/data.ts`.
- Browser scripts: the Taste kit in `public/assets/` (do not edit), plus `public/portrait.js`
  (particle portrait), `public/rain.js` (binary data rain background), `public/interact.js`
  (project filter, card spotlight).
- `scripts/unwrap.mjs` removes Next's `#__next` wrapper after the build.

## Content rules

- Nothing invented: every number, project and date comes from Adarsh's resume or his project
  write-up. Projects whose details are missing stay off the page; never make up a metric.
- No company or client names anywhere on the page (employers, clients, programs, product names).
  The M.S. at George Mason University stays. The resume PDF may keep names.
- No dashes inside sentences in copy; ranges read "70 to 85%".
