import Head from "next/head";
import type { CSSProperties, ReactNode } from "react";
import {
  site, nav, hero, pipeline, statement, process, projects, moreProjects, experience, skills, faq, message, footer, ICONS,
} from "@/lib/data";

/* No client runtime: Next renders this page to plain HTML and the Taste kit's own
   scripts (system.js, motion.js, the moments) are the only JavaScript on it. They
   move nodes and set classes, which React hydration would fight. */
export const config = { unstable_runtimeJS: false };

type Vars = CSSProperties & Record<`--${string}`, string | number>;

const Arrow = () => (
  <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
    <path className="m-arrow__stem" d="M1 6h8" />
    <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
  </svg>
);

function Ic({ id, size = 24 }: { id: string; size?: number }) {
  const i = ICONS[id];
  const scale = size / 40;
  return (
    <img
      className={`ic ic-${size}${i.cls ? ` ${i.cls}` : ""}`}
      src={`/assets/icons/${id}.svg`}
      alt={i.alt}
      width={Math.round(i.w * scale)}
      height={Math.round(i.h * scale)}
      data-icon={["apache-spark", "aws-lambda", "aws-redshift"].includes(id) ? `logos:${id}` : id}
    />
  );
}

const Json = ({ data }: { data: unknown }) => (
  <script type="application/json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
);

/* ---------- the three drawn visuals of the process steps ---------- */

const agentDiagram = {
  layout: "lanes",
  alt: "An incoming request goes to the triage agent, which classifies it, retrieves its context from OpenSearch and routes it.",
  input: { label: "Incoming request", icon: "ui:inbox" },
  core: { label: "Triage agent", icon: "ui:bot" },
  lanes: [
    { label: "Classified", icon: "ui:tags", done: true },
    { label: "Context retrieved", icon: "opensearch", done: true, sub: "OpenSearch" },
    { label: "Routed", icon: "ui:git-branch", done: true, sub: "To the right team" },
  ],
};

/* the x factor: the whole agent system, pulses running from the sources through the orchestrator */
const pipelineDiagram = {
  layout: "bowtie",
  size: "band",
  ground: "dots",
  alt: "Requests, documents and data go into the agent orchestrator, which classifies them, retrieves context from OpenSearch, routes them through Step Functions and reports in Power BI.",
  sources: [
    { label: "Requests", icon: "ui:inbox", sub: "Triage queue" },
    { label: "Documents", icon: "ui:file-text", sub: "Policies, reports" },
    { label: "Data", icon: "databricks", sub: "Azure Databricks" },
  ],
  core: { label: "Agent orchestrator", icon: "ui:bot" },
  targets: [
    { label: "Classified", icon: "ui:tags", sub: "Sub-agent" },
    { label: "Context retrieved", icon: "opensearch", sub: "OpenSearch" },
    { label: "Routed", icon: "logos:aws-step-functions", sub: "Step Functions" },
    { label: "Reported", icon: "power-bi", sub: "Power BI" },
  ],
};

function Tools() {
  return (
    <div className="ui ui-panel ui-apps" data-ui="integrations" role="img" aria-label="The delivery tools: Jira, Confluence, GitHub and Power BI">
      <div className="ui-head">
        <div className="ui-title">Delivery tools</div>
        <span className="ui-spacer" />
        <div className="ui-meta" data-apps-count>{process.tools.length} in use</div>
      </div>
      <ul className="ui-apps__list">
        {process.tools.map((t) => (
          <li className="ui-app is-on" key={t.id}>
            <span className="ui-logo ui-logo--sm"><img src={`/assets/icons/${t.id}.svg`} alt="" /></span>
            <span className="ui-app__text"><span className="ui-app__name">{t.name}</span><span className="ui-app__sub">{t.sub}</span></span>
            <span className="ui-app__state"><span className="ui-chip ui-app__on">In use</span></span>
          </li>
        ))}
      </ul>
    </div>
  );
}

const Check = () => (
  <span className="ui-check__box">
    <svg viewBox="0 0 16 16"><path d="m4.5 8.2 2.3 2.3 4.7-5" /></svg>
  </span>
);

function Checklist() {
  const n = process.checklist.items.length;
  return (
    <div className="ui ui-panel ui-checks" data-ui="checklist" data-ui-loop="" role="img" aria-label="A release review with every check done">
      <div className="ui-checks__head">
        <div className="ui-title">{process.checklist.title}</div>
        <span className="ui-spacer" />
        <div className="ui-meta" data-checks-count>{n} of {n}</div>
      </div>
      <div className="ui-checks__bar"><i data-checks-bar style={{ "--k": 1 } as Vars} /></div>
      <ul className="ui-checks__list">
        {process.checklist.items.map((t) => (
          <li className="ui-check is-done" key={t}><Check /><span className="ui-check__label">{t}</span></li>
        ))}
      </ul>
    </div>
  );
}

const Tick = () => (
  <svg className="ui-term__tick" viewBox="0 0 16 16" aria-hidden="true"><path d="m3.5 8.4 2.8 2.8 6.2-6.4" /></svg>
);
const Cwd = () => (
  <span className="ui-term__cwd">~/<span className="ui-term__up">agents/</span>infra</span>
);

function Terminal() {
  const steps = [
    ["lambda/triage-agent", "Lambda"],
    ["sqs/intake", "SQS"],
    ["states/routing", "Step Functions"],
    ["ecr/retrieval-api", "Docker image"],
  ];
  return (
    <div className="ui ui-panel ui-term" data-ui="terminal-run" data-ui-loop="" role="img" aria-label="A terminal deploying the agent with Terraform: Lambda, SQS, Step Functions and a Docker image">
      <div className="ui-term__head">
        <span className="ui-dots" aria-hidden="true"><i /><i /><i /></span>
        <span className="ui-term__title">agents/infra</span>
        <span className="ui-meta">zsh</span>
        <span className="ui-spacer" />
      </div>
      <div className="ui-term__screen" data-term-screen>
        <div className="ui-term__track" data-term-track>
          <div className="ui-term__ln ui-term__cmd"><Cwd /><span className="ui-term__sig">$</span><span className="ui-term__typed" data-term-cmd>terraform apply</span></div>
          <div className="ui-term__ln ui-term__meter" data-term-out data-term-meter><span className="ui-term__bar" style={{ "--p": 1 } as Vars}><i /></span><span className="ui-term__count" data-term-count>4 of 4 resources</span></div>
          {steps.map(([path, n]) => (
            <div className="ui-term__ln ui-term__log" data-term-out data-term-step key={path}><Tick /><span className="ui-term__path">{path}</span><span className="ui-term__n">{n}</span></div>
          ))}
          <div className="ui-term__ln ui-term__gap" data-term-out aria-hidden="true" />
          <div className="ui-term__ln ui-term__sum" data-term-out><span className="ui-term__key">Resources</span><span className="ui-term__val">4 deployed</span></div>
          <div className="ui-term__ln ui-term__done" data-term-out data-term-done><span className="ui-term__ok"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4.5 8.3 2.4 2.4 4.6-5" /></svg></span><b>Done</b></div>
          <div className="ui-term__ln ui-term__cmd" data-term-next><Cwd /><span className="ui-term__sig">$</span><span className="ui-term__typed" /><i className="ui-term__caret" aria-hidden="true" /></div>
        </div>
      </div>
    </div>
  );
}

const visuals: ReactNode[] = [
  <Tools key="tl" />,
  <div className="dg" data-diagram="" key="dg"><Json data={agentDiagram} /></div>,
  <Checklist key="cl" />,
  <Terminal key="tr" />,
];

/* ---------- the page ---------- */

export default function Home() {
  return (
    <>
      <Head>
        <title>{site.title}</title>
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <meta name="description" content={site.description} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={site.title} />
        <meta property="og:description" content={site.description} />
        <meta property="og:url" content="https://www.adarshgorremuchu.com/" />
        <meta property="og:image" content="https://www.adarshgorremuchu.com/share.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <link rel="canonical" href="https://www.adarshgorremuchu.com/" />
      </Head>

      <header className="nav nav--centre">
        <div className="wrap nav__bar">
          <a className="skip-link" href="#top">Skip to content</a>
          <a className="nav__logo" href="#top">{site.name}</a>
          <nav className="nav__links" aria-label="Main">
            {nav.map((n) => (
              <div className="nav__item" key={n.href}><a className="nav__link" href={n.href}>{n.label}</a></div>
            ))}
          </nav>
          <div className="nav__actions">
            <a className="btn btn--primary" href="#contact-form">{site.mainAction}</a>
          </div>
          <button className="nav__toggle" type="button" aria-expanded="false" aria-label="Menu">
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
          </button>
        </div>
      </header>

      <main id="top">
        {/* HERO: split, the portrait on span-6 start-7 */}
        <section className="hero hero--split bg-halo" data-enter="" aria-labelledby="hero-h">
          <div className="wrap"><div className="hero-text grid hero__grid">
            <div className="hero__text span-5">
              <p className="hero__kicker"><span className="dot" aria-hidden="true" />{hero.kicker}</p>
              <h1 id="hero-h">{hero.h1}</h1>
              <p className="hero__lead">{hero.lead}</p>
              <div className="btn-row">
                <a className="btn btn--primary" href="#contact-form">{site.mainAction}<Arrow /></a>
                <a className="btn btn--secondary" href={site.resume}>{hero.secondary}</a>
              </div>
            </div>
            <div className="hero__media span-6 start-7" data-particles="" data-fx="grid-pulse" data-fx-seed="7" data-fx-params='{"cell":40,"pulses":8,"glow":0.85,"calm":0.2}'>
              <img src="/headshot.webp" alt="Adarsh Gorremuchu, portrait" style={{ "--ly-pos": "50% 30%" } as Vars} fetchPriority="high" data-source="client" data-subject="portrait of Adarsh Gorremuchu" />
            </div>
          </div></div>
        </section>

        {/* the x factor: the agent pipeline, live */}
        <section className="section" id="pipeline" aria-labelledby="pipeline-h">
          <div className="wrap">
            <div className="section-head section-head--row">
              <div>
                <p className="t-label pipeline__label"><span className="dot" aria-hidden="true" />{pipeline.label}</p>
                <h2 id="pipeline-h">{pipeline.h2}</h2>
                <p>{pipeline.lead}</p>
              </div>
            </div>
            <div className="frame frame--band" data-visual="">
              <div className="dg" data-diagram=""><Json data={pipelineDiagram} /></div>
            </div>
            <dl className="stats">
              {pipeline.facts.map((f) => (
                <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>
              ))}
            </dl>
          </div>
        </section>

        {/* word-highlight: the one statement */}
        <section className="section statement" id="why" data-moment="word-highlight" aria-label={statement.label}>
          <div className="wrap">
            <p className="t-label">{statement.label}</p>
            <h2 className="mo-wh__text">{statement.before} <strong>{statement.strong}</strong> {statement.after}</h2>
          </div>
        </section>

        {/* projects: four case studies, each with its measured result */}
        <section className="section" id="projects" aria-labelledby="projects-h">
          <div className="wrap">
            <div className="section-head">
              <h2 id="projects-h">{projects.h2}</h2>
              <p>{projects.lead}</p>
            </div>
            <div className="grid cases">
              {projects.cases.map((c) => (
                <article className="card case span-6" key={c.name}>
                  <div className="case__result"><span className="case__value">{c.value}</span><span className="case__label">{c.label}</span></div>
                  <h3>{c.name}</h3>
                  <dl className="case__body">
                    <div><dt>Problem</dt><dd>{c.problem}</dd></div>
                    <div><dt>Built</dt><dd>{c.built}</dd></div>
                  </dl>
                  <div className="case__stack" aria-label="Stack">
                    {c.stack.map((id) => <span className="ic-chip" key={id}><Ic id={id} size={24} />{ICONS[id].alt}</span>)}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* more projects: every labelled project from the write-up, filterable by kind */}
        <section className="section" id="more-projects" aria-labelledby="more-h">
          <div className="wrap">
            <div className="section-head">
              <h2 id="more-h">{moreProjects.h2}</h2>
              <p>{moreProjects.lead}</p>
            </div>
            <div className="filters" role="group" aria-label="Filter projects" data-filters="">
              {moreProjects.filters.map((f) => (
                <button type="button" className="filter" data-filter={f.id} aria-pressed={f.id === "all" ? "true" : "false"} key={f.id}>
                  {f.label}<span className="filter__n">{f.id === "all" ? moreProjects.items.length : moreProjects.items.filter((i) => i.kind === f.id).length}</span>
                </button>
              ))}
            </div>
            <div className="grid projs">
              {moreProjects.items.map((p) => (
                <article className="card proj span-4" data-kind={p.kind} key={p.name}>
                  <p className="proj__tag">{p.tag}</p>
                  <h3>{p.name}</h3>
                  <p className="proj__body">{p.body}</p>
                  <p className="proj__fact">{p.fact}</p>
                  <div className="proj__stack">
                    {p.icons.map((id) => <span className="ic-chip" key={id}><Ic id={id} size={24} />{ICONS[id].alt}</span>)}
                    {p.tags.map((t) => <span className="ic-chip proj__t" key={t}>{t}</span>)}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* pinned-chapters: four steps, one live visual each */}
        <section className="section" id="how" style={{ "--h": 2 } as Vars} data-moment="pinned-chapters" aria-labelledby="how-h">
          <div className="wrap mo-pc__grid">
            <div className="mo-pc__text">
              <h2 id="how-h">{process.h2}</h2>
              <ol className="mo-pc__steps">
                {process.steps.map((s, i) => (
                  <li className="mo-pc__step" key={s.title}>
                    <h3>{s.title}</h3>
                    <p>{s.body}</p>
                    <figure className="mo-pc__visual mo-pc__visual--lit">{visuals[i]}</figure>
                  </li>
                ))}
              </ol>
            </div>
            <div className="mo-pc__visuals frame" />
          </div>
        </section>

        {/* experience: each role with its measured achievements */}
        <section className="section ground-surface" id="experience" aria-labelledby="experience-h">
          <div className="wrap">
            <div className="section-head"><h2 id="experience-h">{experience.h2}</h2></div>
            <ol className="roles">
              {experience.roles.map((r) => (
                <li className="role grid" key={r.role}>
                  <div className="role__head span-4">
                    <h3>{r.role}</h3>
                    <p className="role__where">{r.where}</p>
                    <p className="role__when">{r.when}</p>
                  </div>
                  <ul className="role__points span-8">
                    {r.points.map((pt) => <li key={pt}>{pt}</li>)}
                  </ul>
                </li>
              ))}
              <li className="role grid">
                <div className="role__head span-4">
                  <h3>{experience.education.degree}</h3>
                  <p className="role__where">{experience.education.where}</p>
                  <p className="role__when">{experience.education.when}</p>
                </div>
                <ul className="role__points span-8"><li>{experience.education.focus}</li></ul>
              </li>
            </ol>
          </div>
        </section>

        {/* skills matrix: the stack grouped, with real logos */}
        <section className="section" id="skills" aria-labelledby="skills-h">
          <div className="wrap">
            <div className="section-head">
              <h2 id="skills-h">{skills.h2}</h2>
              <p>{skills.lead}</p>
            </div>
            <div className="grid skills">
              {skills.groups.map((g) => (
                <div className="card skill span-4" key={g.name}>
                  <h3>{g.name}</h3>
                  <div className="skill__icons">
                    {g.icons.map((id) => <span className="ic-tile ic-tile--40" key={id} title={ICONS[id].alt}><Ic id={id} size={24} /></span>)}
                  </div>
                  <p className="skill__names">{g.icons.map((id) => ICONS[id].alt).join(", ")}</p>
                  <p className="skill__text">{g.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* faq: every answer open */}
        <section className="section" id="faq" aria-labelledby="faq-h">
          <div className="wrap">
            <div className="grid grid--top">
              <div className="span-5 stack-4">
                <h2 id="faq-h">{faq.h2}</h2>
                <p className="muted">{faq.lead}</p>
                <p><a className="link" href="#contact-form">{faq.link}</a></p>
                <div className="ic-stack" role="img" aria-label="Python, Databricks, AWS, Terraform and Power BI">
                  {["python", "databricks", "aws", "terraform", "power-bi"].map((id) => (
                    <span className="ic-tile ic-tile--48" key={id}><Ic id={id} size={32} /></span>
                  ))}
                </div>
              </div>
              <div className="faq span-6 start-7">
                {faq.items.map((f) => (
                  <details open className={"wide" in f ? "faq__item--wide" : "phone" in f ? "faq__item--phone-off" : undefined} key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* the message form */}
        <section className="section" id="contact-form" aria-labelledby="contact-form-h">
          <div className="wrap">
            <div className="grid grid--top">
              <div className="span-5 stack-4">
                <h2 id="contact-form-h">{message.h2}</h2>
                <p>{message.lead}</p>
                <dl className="facts">
                  {message.facts.map((f) => <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}
                </dl>
                <div className="links">
                  <a className="ic-row" href={site.linkedin}><span className="ic-tile ic-tile--48"><img className="ic ic-32" src="/assets/icons/linkedin.svg" alt="" width="32" height="32" data-icon="linkedin" /></span><span className="ic-row__main"><span className="ic-row__title">LinkedIn</span></span></a>
                  <a className="ic-row" href={site.github}><span className="ic-tile ic-tile--48"><img className="ic ic-32 ic-ink" src="/assets/icons/github.svg" alt="" width="32" height="31" data-icon="github" /></span><span className="ic-row__main"><span className="ic-row__title">GitHub</span></span></a>
                  <a className="ic-row" href={site.resume}><span className="ic-tile ic-tile--48"><img className="ic ic-32" src="/assets/icons/pdf.svg" alt="" width="32" height="32" data-icon="pdf" /></span><span className="ic-row__main"><span className="ic-row__title">Resume PDF</span></span></a>
                </div>
              </div>
              <form className="form span-6 start-7" action={site.formEndpoint} method="post" data-endpoint={site.formEndpoint} data-sent={message.sent} noValidate>
                <div className="field"><label htmlFor="f-name">Name</label>
                  <input id="f-name" name="name" type="text" autoComplete="name" required aria-describedby="f-name-err" />
                  <p className="field__error" id="f-name-err" hidden>Write your name.</p></div>
                <div className="field"><label htmlFor="f-email">Email</label>
                  <input id="f-email" name="email" type="email" autoComplete="email" inputMode="email" required aria-describedby="f-email-err" />
                  <p className="field__error" id="f-email-err" hidden>Write an email address with an @, like name@example.com.</p></div>
                <div className="field field--full"><label htmlFor="f-msg">The role or the problem</label>
                  <textarea id="f-msg" name="message" rows={5} required aria-describedby="f-msg-err" />
                  <p className="field__error" id="f-msg-err" hidden>Write a few lines about the role or the problem.</p></div>
                <div className="hp" aria-hidden="true"><label htmlFor="f-gotcha">Leave this empty</label><input id="f-gotcha" type="text" name="_gotcha" tabIndex={-1} autoComplete="off" /></div>
                <div className="btn-row"><button className="btn btn--primary" type="submit">{site.mainAction}</button></div>
                <p className="form__status" role="status" data-form-status />
                <p className="t-small">{message.after} Your message is handled as the <a className="link-inline" href="/privacy/">privacy notice</a> says.</p>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer closing footer--dark ground-inverse" id="contact" aria-label="Footer">
        <div className="wrap">
          <div className="closing__links">
            <div className="grid">
              <div className="span-6 stack-4">
                <a className="nav__logo" href="#top">{site.name}</a>
                <p className="footer__lede">{footer.lede}</p>
              </div>
              <div className="span-2 footer__col"><h3>Work</h3><ul>
                <li><a href="#how">Services</a></li><li><a href="#projects">Projects</a></li>
              </ul></div>
              <div className="span-2 footer__col"><h3>Background</h3><ul>
                <li><a href="#experience">Experience</a></li><li><a href="#skills">Skills</a></li><li><a href="#faq">Questions</a></li>
              </ul></div>
              <div className="span-2 footer__col"><h3>Elsewhere</h3><ul>
                <li><a href={site.linkedin}>LinkedIn</a></li><li><a href={site.github}>GitHub</a></li><li><a href={site.resume}>Resume PDF</a></li>
              </ul></div>
            </div>
            <div className="footer__legal">
              <span>&copy; 2026 {site.name} &nbsp; <a href="/privacy/">Privacy</a></span>
              <span>{footer.trademark}</span>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
