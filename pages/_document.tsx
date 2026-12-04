import { Html, Head, Main, NextScript } from "next/document";

/*
  type: service (a person who is hired), site-kind software (an AI subject: effects, a dark page)
  deal: hero split (the portrait, drawn as particles on the client's ask), nav nav-centre, close close-type,
        footer footer-dark, rhythm surface-pairs (#experience), buttons tonal, mark wordmark,
        palette blue-black-cornflower (the client asked for dark and electric; the dealt first, green-black-bone, reads muted),
        type familjen (Familjen Grotesk + IBM Plex Mono), radius soft, lit ground sky
  effect: grid-pulse in the hero's picture frame, the particle portrait over it (effects.mjs pick --slots hero)
  grounds: bg-halo on the hero (bg-field dealt to #contact-form moved its content off the page lines: left out)
  beats: the hero effect; the pipeline diagram pulsing (#pipeline, not a beat); word-highlight in #why;
         pinned-chapters in #how (four steps, live fragments)
  the client asked for three x-factor pieces at once (shader ground, particle portrait, live pipeline):
  the particle portrait goes past the skill's one-effect budget on that ask
*/

const ROOT = `:root {
  --p-bg: #0a0d14; --p-surface: #131824; --p-ink: #e9edf3; --p-muted: #8891a1;
  --p-accent: #5ab9fc; --p-accent-ink: #0a0d14; --p-action: #5ab9fc; --p-action-ink: #0a0d14;
  --p-inv-bg: #e9edf3; --p-inv-surface: #d7dbe1; --p-inv-ink: #0a0d14; --p-inv-muted: #54575f;
  --p-inv-accent: #0a0d14; --p-inv-accent-ink: #e9edf3; --p-inv-action: #0a0d14; --p-inv-action-ink: #e9edf3;
  --font-display: "Familjen Grotesk", system-ui, sans-serif;
  --font-text: "Familjen Grotesk", system-ui, sans-serif;
  --font-mono: "IBM Plex Mono", ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace;
  --display-weight: 400;
  --display-tracking: -0.03em;
  --display-tracking-xl: -0.04em;
}`;
/* page CSS: inside visuals (the particle portrait, the pipeline band, the step frames) and the form */
const PAGE = `
/* ---- spacing: sections sized to their content (the client asked for medium gaps, so the
   one-section-per-screen rule is off); the hero and the pinned process keep their screens ---- */
main > section.section:not(.hero):not([data-moment="pinned-chapters"]) { height: auto; min-height: 0; padding-block: 96px; }
main > section.statement { padding-block: 128px; }
footer.closing { height: auto; min-height: 0; padding-block: 64px 40px; }
footer.closing > .wrap { gap: 0; }
@media (max-width: 639px) {
  main > section.section:not(.hero):not([data-moment="pinned-chapters"]) { padding-block: 72px; }
  main > section.statement { padding-block: 88px; }
  footer.closing { padding-block: 72px calc(32px + var(--bar)); }
}

/* ---- data rain: the page's background, behind every section ---- */
.rain { position: fixed; inset: 0; width: 100%; height: 100%; z-index: 0; pointer-events: none; }
body > header.nav { z-index: 10; }
body > main, body > footer { position: relative; z-index: 1; }
main > section.section:not(.ground-surface):not(.hero) { background: transparent; }
#experience { background: color-mix(in oklab, var(--p-surface) 82%, transparent); }

/* ---- hero: the particle portrait over the grid ---- */
.hero__media[data-particles] { background: var(--surface); isolation: isolate; }
.hero__media[data-particles] > img { transition: opacity 1.2s cubic-bezier(.22,1,.36,1); }
.hero__media.has-particles > img { opacity: .14; }
.hero__media .particles { position: absolute; inset: 0; z-index: 1; pointer-events: none; }

/* ---- the live pipeline ---- */
#pipeline .frame--band { height: 460px; padding: var(--s-5); background: color-mix(in oklab, var(--surface) 88%, transparent); border-radius: var(--r-lg); border: 1px solid var(--line); }
#pipeline .frame--band .dg { width: 100%; height: 100%; }
#pipeline .pipeline__label { display: inline-flex; align-items: center; gap: var(--s-2); color: var(--accent); font-family: var(--font-mono); }
#pipeline .pipeline__label .dot { width: 8px; height: 8px; border-radius: 50%; background: var(--accent); box-shadow: 0 0 0 4px color-mix(in oklab, var(--accent) 25%, transparent); }
.stats { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--gutter); margin: var(--s-6) 0 0; }
.stats > div { display: flex; flex-direction: column-reverse; gap: var(--s-1); }
.stats dd { margin: 0; font: var(--display-weight) var(--t-stat)/1.1 var(--font-display); letter-spacing: var(--display-tracking); color: var(--accent); }
.stats dt { color: var(--muted); font-size: var(--t-small); }

/* ---- process steps ---- */
#how .mo-pc__visual--lit { background: var(--surface); }
#how .mo-pc__visual .dg { width: 100%; }
#how .mo-pc__visual .ui { width: min(100%, 420px); }

/* ---- case studies ---- */
.cases { row-gap: var(--gutter); }
.case { display: flex; flex-direction: column; gap: var(--s-4); padding: var(--s-6); background: color-mix(in oklab, var(--surface) 92%, transparent); border: 1px solid var(--line); border-radius: var(--r-lg); transition: border-color .3s, transform .5s cubic-bezier(.22,1,.36,1); }
.case:hover { border-color: color-mix(in oklab, var(--accent) 55%, transparent); transform: translateY(-2px); }
.case h3 { font: 500 var(--t-card)/1.3 var(--font-text); }
.case__result { display: flex; align-items: baseline; gap: var(--s-3); flex-wrap: wrap; }
.case__value { font: var(--display-weight) 44px/1 var(--font-display); letter-spacing: var(--display-tracking); color: var(--accent); }
.case__label { color: var(--muted); font-size: var(--t-small); }
.case__body { display: grid; gap: var(--s-3); margin: 0; }
.case__body dt { font: 500 13px/1.4 var(--font-mono); color: var(--accent); }
.case__body dd { margin: 2px 0 0; }
.case__stack { display: flex; flex-wrap: wrap; gap: var(--s-2); margin-top: auto; padding-top: var(--s-2); }

/* ---- more projects: filter chips and compact cards ---- */
.filters { display: flex; flex-wrap: wrap; gap: var(--s-2); margin-bottom: var(--s-6); }
.filter { display: inline-flex; align-items: center; gap: var(--s-2); height: 40px; padding: 0 var(--s-4); border-radius: 999px; border: 1px solid var(--line); background: color-mix(in oklab, var(--surface) 80%, transparent); color: var(--ink); font: 500 14px/1 var(--font-text); cursor: pointer; transition: border-color .3s, background-color .3s, color .3s; }
.filter:hover { border-color: color-mix(in oklab, var(--accent) 60%, transparent); }
.filter[aria-pressed="true"] { background: var(--accent); color: var(--accent-ink); border-color: var(--accent); }
.filter__n { font: 500 12px/1 var(--font-mono); opacity: .75; }
.projs { row-gap: var(--gutter); }
.proj { display: flex; flex-direction: column; gap: var(--s-3); padding: var(--s-5); background: color-mix(in oklab, var(--surface) 92%, transparent); border: 1px solid var(--line); border-radius: var(--r-lg); transition: opacity .3s, transform .5s cubic-bezier(.22,1,.36,1); }
.proj[hidden] { display: none; }
.proj.is-in { animation: proj-in .5s cubic-bezier(.22,1,.36,1) both; }
@keyframes proj-in { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
.proj__tag { font: 500 12px/1.4 var(--font-mono); color: var(--accent); }
.proj h3 { font: 500 18px/1.35 var(--font-text); }
.proj__body { color: color-mix(in oklab, var(--ink) 82%, var(--bg)); font-size: 15px; line-height: 1.6; }
.proj__fact { font: 500 14px/1.4 var(--font-mono); color: var(--ink); border-left: 2px solid var(--accent); padding-left: var(--s-3); }
.proj__stack { display: flex; flex-wrap: wrap; gap: var(--s-2); margin-top: auto; padding-top: var(--s-2); }
.proj__t { padding-inline: 12px; }

/* ---- cursor spotlight on every card: a glow that follows the pointer along the border ---- */
.case, .proj, .skill, #contact-form .form { position: relative; }
.case::before, .proj::before, .skill::before, #contact-form .form::before {
  content: ""; position: absolute; inset: -1px; border-radius: inherit; padding: 1px; pointer-events: none;
  background: radial-gradient(240px circle at var(--mx, -999px) var(--my, -999px), color-mix(in oklab, var(--accent) 90%, transparent), transparent 70%);
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite: xor; mask-composite: exclude;
  opacity: 0; transition: opacity .3s;
}
.case::after, .proj::after, .skill::after {
  content: ""; position: absolute; inset: 0; border-radius: inherit; pointer-events: none;
  background: radial-gradient(360px circle at var(--mx, -999px) var(--my, -999px), color-mix(in oklab, var(--accent) 9%, transparent), transparent 70%);
  opacity: 0; transition: opacity .3s;
}
:is(.case, .proj, .skill, #contact-form .form):hover::before, :is(.case, .proj, .skill):hover::after { opacity: 1; }

/* ---- motion toggle (WCAG 2.2.2: moving background content can be paused) ---- */
.motion-toggle { position: fixed; left: 16px; bottom: calc(16px + var(--bar, 0px)); z-index: 9; display: inline-flex; align-items: center; gap: 8px; height: 36px; padding: 0 14px; border-radius: 999px; border: 1px solid var(--line); background: color-mix(in oklab, var(--bg) 88%, transparent); color: var(--ink); font: 500 13px/1 var(--font-mono); cursor: pointer; }
.motion-toggle:hover { border-color: color-mix(in oklab, var(--accent) 60%, transparent); }
.motion-toggle .mt-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--accent); }
html.motion-paused .motion-toggle .mt-dot { background: var(--muted); }
html.motion-paused .rain { opacity: .35; }
.hp { position: absolute; left: -9999px; width: 1px; height: 1px; overflow: hidden; }

/* ---- privacy page ---- */
.legal__body { max-width: 720px; display: grid; gap: var(--s-4); }
.legal__body h1 { font: var(--display-weight) clamp(40px, 5vw, 64px)/1.05 var(--font-display); letter-spacing: var(--display-tracking); }
.legal__body h2 { font: 500 var(--t-card)/1.3 var(--font-text); margin-top: var(--s-5); }
.legal__body a:not(.link) { color: var(--accent); text-decoration: underline; text-underline-offset: 3px; }
.legal__date { color: var(--muted); font: 400 14px/1.5 var(--font-mono); }
.legal__back { margin-top: var(--s-6); }
main > section.legal { padding-top: 160px; }
.link-inline { color: var(--accent); text-decoration: underline; text-underline-offset: 3px; }

/* ---- experience ---- */
.roles { list-style: none; margin: 0; padding: 0; }
.role { padding-block: var(--s-6); border-top: 1px solid var(--line); }
.role:first-child { border-top: 0; padding-top: 0; }
.role__head h3 { font: 500 var(--t-card)/1.3 var(--font-text); }
.role__where { margin-top: var(--s-2); }
.role__when { margin-top: var(--s-1); color: var(--accent); font: 400 14px/1.5 var(--font-mono); }
.role__points { margin: 0; padding: 0; list-style: none; display: grid; gap: var(--s-3); }
.role__points li { position: relative; padding-left: var(--s-5); }
.role__points li::before { content: ""; position: absolute; left: 0; top: .7em; width: 8px; height: 2px; background: var(--accent); }

/* ---- skills matrix ---- */
.skills { row-gap: var(--gutter); }
.skill { display: flex; flex-direction: column; gap: var(--s-3); padding: var(--s-6); background: color-mix(in oklab, var(--surface) 92%, transparent); border: 1px solid var(--line); border-radius: var(--r-lg); }
.skill h3 { font: 500 var(--t-card)/1.3 var(--font-text); }
.skill__icons { display: flex; gap: var(--s-2); flex-wrap: wrap; }
.skill__names { font-weight: 500; }
.skill__text { color: var(--muted); }

/* ---- contact ---- */
#contact-form .form { padding: var(--s-7); background: color-mix(in oklab, var(--surface) 92%, transparent); border: 1px solid var(--line); border-radius: var(--r-lg); }
#contact-form .facts { display: grid; gap: var(--s-4); margin: var(--s-4) 0 var(--s-3); }
#contact-form .facts dt { font: 500 13px/1.4 var(--font-mono); color: var(--accent); }
#contact-form .facts dd { margin: 2px 0 0; }
#contact-form .links { display: flex; flex-wrap: wrap; gap: var(--s-5); }
#contact-form .links .ic-row { border-top: 0; padding: 0; }

@media (max-width: 1023px) {
  .case, .skill { grid-column: 1 / -1; }
  .role__head, .role__points { grid-column: 1 / -1; }
  .role__points { margin-top: var(--s-4); }
  #how:not(.is-live) .mo-pc__step { grid-template-columns: minmax(0, 1fr); }
  #how:not(.is-live) .mo-pc__step .mo-pc__visual { grid-column: 1; grid-row: auto; margin-top: var(--s-4); aspect-ratio: 5 / 2; }
}
@media (min-width: 640px) and (max-width: 1023px) { .skill, .proj { grid-column: span 6; } }
@media (max-width: 639px) { .proj { grid-column: 1 / -1; } }
@media (max-width: 639px) {
  .case, .skill, #contact-form .form { padding: var(--s-5); }
  .case__value { font-size: 36px; }
  #pipeline .frame--band { height: 300px; padding: var(--s-3); }
  .stats { gap: var(--s-3); } .stats dd { font-size: 24px; }
}
`;

const ENTER =
  "document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700)";
const MOMENTS =
  "document.documentElement.classList.add('mo-js');setTimeout(()=>document.documentElement.classList.add('mo-safe'),2500)";

export default function Document() {
  return (
    <Html lang="en" data-type="service" data-radius="soft" data-buttons="tonal" data-ground="sky" data-motion="">
      <Head>
        <meta name="site-kind" content="software" />
        <meta name="page-type" content="service" />
        <meta name="theme-color" content="#0a0d14" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="stylesheet" href="/fonts/fonts.css" />
        <link rel="stylesheet" href="/assets/system.css" />
        <link rel="stylesheet" href="/assets/ui/cards.css" />
        <link rel="stylesheet" href="/assets/motion/motion.css" />
        <link rel="stylesheet" href="/assets/backgrounds/backgrounds.css" />
        <link rel="stylesheet" href="/assets/layout/layout.css" />
        <link rel="stylesheet" href="/assets/icons/icon.css" />
        <style dangerouslySetInnerHTML={{ __html: ROOT }} />
        <link rel="stylesheet" href="/assets/ui/base.css" />
        <link rel="stylesheet" href="/assets/ui/checklist/fragment.css" />
        <link rel="stylesheet" href="/assets/ui/terminal-run/fragment.css" />
        <link rel="stylesheet" href="/assets/ui/integrations/fragment.css" />
        <link rel="stylesheet" href="/assets/diagrams/diagram.css" />
        <link rel="stylesheet" href="/assets/moments/pinned-chapters/moment.css" />
        <link rel="stylesheet" href="/assets/moments/word-highlight/moment.css" />
        <style dangerouslySetInnerHTML={{ __html: PAGE }} />
        <script dangerouslySetInnerHTML={{ __html: ENTER }} />
        <script src="/assets/backgrounds/backgrounds.js" />
        <script dangerouslySetInnerHTML={{ __html: MOMENTS }} />
        <link rel="modulepreload" href="/assets/moments/moments.js" />
        <link rel="modulepreload" href="/assets/moments/lib.js" />
        <link rel="modulepreload" href="/assets/moments/pinned-chapters/moment.js" />
        <link rel="modulepreload" href="/assets/moments/word-highlight/moment.js" />
      </Head>
      <body>
        <canvas className="rain" aria-hidden="true" />
        <button className="motion-toggle" type="button" aria-pressed="false" data-motion-toggle=""><span className="mt-dot" aria-hidden="true" /><span data-motion-label="">Pause motion</span></button>
        <Main />
        <nav className="actionbar" aria-label="Quick actions">
          <a className="btn btn--primary" href="/#contact-form">Send a message</a>
        </nav>
        <NextScript />
        <script type="module" src="/assets/system.js" />
        <script type="module" src="/assets/motion/motion.js" />
        <script type="module" src="/assets/layout/layout.js" />
        <script type="module" src="/assets/diagrams/mount.js" />
        <script type="module" src="/portrait.js" />
        <script type="module" src="/rain.js" />
        <script type="module" src="/interact.js" />
      </body>
    </Html>
  );
}
