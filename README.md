# Portfolio v2

A from-scratch rebuild of the portfolio, made with the Taste skill (`~/.claude/skills/taste-skill`).
The original site in `../portfolio` is untouched.

## Commands

```bash
npm run dev      # build, then serve out/ at http://localhost:3000 (PORT=3001 npm run dev for another port)
npm run build    # static export to out/, then scripts/unwrap.mjs
npm start        # serve the last build without rebuilding
```

Do not use `next dev` (kept as `npm run next-dev`): in development Next always runs React in the
browser, and its hydration fights the Taste kit's scripts ("Hydration failed" errors). The built
page ships no React, so the error cannot happen there. After an edit, run `npm run dev` again.

```bash
```

## How it is built

- **Next.js static export, no client React.** `pages/index.tsx` sets `unstable_runtimeJS: false`, so
  Next renders the TSX to plain HTML and ships none of its own JavaScript. The only scripts on the
  page are the Taste kit's (`public/assets/system.js`, `motion/motion.js`, `layout/layout.js`,
  `diagrams/mount.js` and the two moments). They move nodes and set classes, which React hydration
  would fight.
- `scripts/unwrap.mjs` runs after the build and removes Next's `<div id="__next">` wrapper, so
  `body` holds only the nav, `main`, the footer and the phone action bar, as the kit expects.
- **All copy lives in `lib/data.ts`.** Every number, employer and date comes from the resume, by way
  of the first portfolio's data file. Nothing is invented.
- `public/assets/` is the Taste kit, copied in. Do not edit those files; page CSS lives in
  `pages/_document.tsx`.

## The deal

Type service, site-kind software (an AI subject, so effects and a dark page are allowed). Hero
`split`: the portrait drawn as particles (`public/portrait.js`) over the `grid-pulse` effect in its
frame, with the `bg-halo` glow behind the words. Under it the live agent pipeline (a pulsing bowtie
diagram). Nav `nav-centre`, close `close-type`, footer `footer-dark`, buttons `tonal`, palette
`blue-black-cornflower`, type Familjen Grotesk with IBM Plex Mono. Moments: `word-highlight` on the
statement, `pinned-chapters` on the four-step delivery process.

The light version is git commit `8cbf02c` (`git checkout 8cbf02c -- .` to look at it again).

## Checks

```bash
K=~/.claude/skills/taste-skill
node $K/scripts/copy-lint.mjs out/index.html --kind software
node $K/assets/layout/check.mjs --url out/index.html --root out --profile .taste-skill/chrome-check \
  --sizes 1440x900,1024x768,820x1180,768x1024,390x844 --shots shots/layout
node $K/scripts/gate.mjs out/index.html --root out
```

Waivers, each with its reason, are in `.taste-skill/waivers.json`.

## Deploying

The form posts to the same Formspree endpoint as the first site. To ship, point Vercel at this
folder (build `npm run build`, output `out`) or push it over the old repository once you are happy
with it.

## Security

See the Security and compliance section of `CLAUDE.md`: headers and CSP in `vercel.json`, a
build-time CSP hash check, self-hosted fonts, a privacy page at `/privacy/`, and a motion pause.
