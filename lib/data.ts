/**
 * Every string on the page lives here. Nothing is invented: each number,
 * employer and date comes from Adarsh's resume, by way of the first
 * portfolio (../portfolio/lib/data.ts). No dashes inside sentences; ranges
 * read "70 to 85%".
 *
 * Voice: technical-dry. First person, sentences of 8 to 16 words, the tools
 * by name, one number per claim. No virtue words, no jokes.
 */

export const site = {
  name: "Adarsh Gorremuchu",
  title: "Adarsh Gorremuchu: AI/ML engineer and data scientist in Virginia",
  description:
    "Agent workflows, production RAG and model validation for enterprise and federal clients. Open to AI/ML engineering and data science roles.",
  linkedin: "https://linkedin.com/in/adarsh-gorremuchu",
  github: "https://github.com/AdarshGorremuchu",
  resume: "/resume.pdf",
  /** Formspree endpoint carried over from the first portfolio. */
  formEndpoint: "https://formspree.io/f/mwvzvlkz",
  mainAction: "Send a message",
};

export const nav = [
  { label: "Pipeline", href: "#pipeline" },
  { label: "Projects", href: "#projects" },
  { label: "Process", href: "#how" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
];

export const hero = {
  kicker: "Tysons, Virginia. In my current AI/ML role since June 2025",
  h1: "AI/ML engineer and data scientist",
  lead:
    "I take AI projects from the first stakeholder call to production: agent workflows, retrieval systems and the models behind them, tested for accuracy and fairness.",
  secondary: "Download my resume",
  floatRow: ["Current role", "In production"],
  floatTitle: "Analysis turnaround down 35% with automated classification and summarization",
};

/** The x factor under the hero: the agent system as a live diagram, pulses running along it. */
export const pipeline = {
  label: "Live",
  h2: "The agent pipeline I build in production",
  lead: "Requests, documents and data go into one orchestrator. Sub-agents classify, retrieve, route and report, and every step is traced.",
  facts: [
    { value: "70 to 85%", label: "manual triage removed" },
    { value: "45%", label: "more throughput from the sub-agents" },
    { value: "40%", label: "better retrieval relevance" },
  ],
};

/** The one statement (word-highlight). 12 to 40 words; <strong> takes the accent. */
export const statement = {
  label: "Why I work this way",
  before:
    "Most AI pilots stall before anyone depends on them. I build the models, the retrieval and the evidence that they are fair, so the work reaches",
  strong: "production",
  after: "and stays there.",
};

/** pinned-chapters: three steps, each with its drawn visual. */
export const process = {
  h2: "My delivery process, end to end",
  steps: [
    {
      title: "Data and goals, scoped with stakeholders",
      body: "Requirements come from the business owners, compliance and legal. Sprints live in Jira and the scope in Confluence.",
    },
    {
      title: "AI agents and retrieval, built and traced",
      body: "LLM sub-agents classify, plan, retrieve and return structured outputs on OpenSearch and Pinecone, with every step traced.",
    },
    {
      title: "Data science checks before release",
      body: "Hypothesis tests, cross validation and disparate impact analysis run before a model ships, with trace logging after.",
    },
    {
      title: "Engineering handover after launch",
      body: "Serverless on AWS with Docker and Terraform, documented so the next engineer can own it, and mentored through it.",
    },
  ],
  tools: [
    { id: "jira", name: "Jira", sub: "Sprints and the backlog" },
    { id: "confluence", name: "Confluence", sub: "Scope and handover docs" },
    { id: "github", name: "GitHub", sub: "Code review" },
    { id: "power-bi", name: "Power BI", sub: "Reporting to stakeholders" },
  ],
  checklist: {
    title: "Release review",
    items: [
      "Hypothesis test on a holdout",
      "Cross validation",
      "Disparate impact analysis",
      "Evaluation checks and trace logs",
      "Lifecycle documentation",
    ],
  },
};

/** Case studies: problem, what was built, the stack, the measured result. All from the resume. */
export const projects = {
  h2: "AI and data projects",
  lead: "Featured: four builds that reached production or a real decision, each with the number it moved.",
  cases: [
    {
      name: "Fairness review pipeline for model governance",
      problem: "Models cleared technical review, then stalled in compliance because nobody had measured disparate impact.",
      built: "A review pipeline on Azure Databricks that tests model inputs, assumptions and outcomes, with findings written up for compliance and legal.",
      value: "30%",
      label: "less rework from model errors",
      stack: ["python", "databricks", "apache-spark"],
    },
    {
      name: "Predictive ranking and campaign outcome model",
      problem: "Campaign planning ran on gut feel, with no forecast anyone outside the data team could read.",
      built: "A predictive model with tuned feature selection, served over REST, read in Power BI and extended with an LLM workflow on AWS.",
      value: "10+",
      label: "stakeholders deciding from it",
      stack: ["python", "aws", "power-bi"],
    },
    {
      name: "Serverless semantic search and analytics",
      problem: "Retrieval returned plausible passages instead of the right ones, and nobody measured the difference.",
      built: "A RAG style pipeline with OpenSearch retrieval, schema validation and tuned queries, containerized for Kubernetes.",
      value: "40%",
      label: "better relevance, answers in under a second",
      stack: ["opensearch", "databricks", "docker", "terraform", "kubernetes"],
    },
    {
      name: "EPCIS supply chain inbound tracking",
      problem: "Admins tracked supplier shipments by hand, and the records did not follow the traceability standard.",
      built: "An EPCIS compliant inbound module with order creation, live shipment visibility and standardized supplier events.",
      value: "40%",
      label: "fewer manual tracking errors",
      stack: ["aws", "python", "postgres"],
    },
  ],
};

/**
 * More work, from the client's own project write-up (Dec 2026). Labels as that write-up sets them.
 * Federal client work is anonymised as that write-up advises: no client or program names, no release
 * dates or internal figures. Projects whose details are still marked [ADD] there are left out.
 */
export const moreProjects = {
  h2: "More projects",
  lead: "Client work, case studies, personal builds and research. Each carries its label so you know what it was.",
  filters: [
    { id: "all", label: "All" },
    { id: "client", label: "Client work" },
    { id: "case", label: "Case studies" },
    { id: "personal", label: "Personal" },
    { id: "academic", label: "Academic" },
  ],
  items: [
    {
      kind: "client", tag: "Client work",
      name: "Portfolio dashboard and reporting pipeline",
      body: "A Python pipeline that pulls project status from Excel and builds the leadership deck with python-pptx, with the same data in Power BI. It turned a manual reporting cycle into an automated, repeatable leadership view of the modernization portfolio.",
      fact: "For a federal housing finance client",
      icons: ["python", "power-bi"], tags: ["pandas", "python-pptx"],
    },
    {
      kind: "client", tag: "Client work",
      name: "Architecture review alerts",
      body: "An automated report and alert system that gives leadership a forward view of upcoming architecture reviews, each enriched with its project, owner, date and status.",
      fact: "6 to 9 month forward view",
      icons: [], tags: ["Process automation", "Reporting"],
    },
    {
      kind: "client", tag: "Client work",
      name: "Release schedule impact analysis",
      body: "When a federal modernization release moved, I classified the dependent projects into three exposure tiers, found the riskiest test environment collision and framed the go live decision for executives.",
      fact: "9 dependent projects triaged",
      icons: ["power-bi"], tags: ["Portfolio analysis", "Executive decks"],
    },
    {
      kind: "client", tag: "Client work",
      name: "AI compliance assistant, re-architected for cost",
      body: "I questioned the cost of Bedrock with OpenSearch Serverless at low query volume, compared it against a FAISS index on S3, and moved retrieval there while keeping the GenAI layer, removing the standing vector database cost.",
      fact: "OpenSearch Serverless to FAISS on S3",
      icons: ["aws", "python"], tags: ["Bedrock", "FAISS", "RAG"],
    },
    {
      kind: "client", tag: "Client work",
      name: "Enterprise GenAI on AWS briefing",
      body: "An executive briefing on Bedrock AgentCore, SageMaker, LLMOps and GovCloud, ending in five recommendations for the company's client AI offerings.",
      fact: "5 recommendations",
      icons: ["aws"], tags: ["Bedrock AgentCore", "LLMOps", "GovCloud"],
    },
    {
      kind: "case", tag: "Case study",
      name: "AI strategy for a healthcare group",
      body: "I reframed a CEO's 20% visit growth goal around no shows and referrals, then specified LLM assisted prior authorization on HIPAA covered infrastructure, with source citations and clinician attestation.",
      fact: "31,900 more visits a year, sized",
      icons: [], tags: ["FHIR", "HIPAA", "LLMs", "CEO deck"],
    },
    {
      kind: "case", tag: "Case study",
      name: "Idempotent orders ELT pipeline",
      body: "Python ingestion with checksum idempotency and an audit trail, dbt marts on DuckDB, CI on GitHub Actions, Docker and Terraform, and a README on scaling to ten times the volume.",
      fact: "67 tests, all passing",
      icons: ["python", "github-actions", "docker", "terraform"], tags: ["dbt", "DuckDB"],
    },
    {
      kind: "personal", tag: "Personal build",
      name: "Lantern Row, an invoice fraud game",
      body: "An installable puzzle game that trains players to catch fake bank change requests before a 5:00 PM cutoff. Every seeded night has exactly one perfect route, verified over thousands of seeds.",
      fact: "64 automated tests",
      icons: [], tags: ["PWA", "JavaScript", "Procedural generation"],
    },
    {
      kind: "personal", tag: "Personal venture",
      name: "Daytime depot for intercity buses",
      body: "A business model and CEO pitch for a multi operator bus depot in Hyderabad: operator pain point research, three service tiers, unit economics and a 30 day pilot.",
      fact: "65 to 70% gross margin modelled",
      icons: [], tags: ["Unit economics", "Market research", "Pitch deck"],
    },
    {
      kind: "personal", tag: "Research",
      name: "Enterprise AI governance research",
      body: "Mapped where bank model risk guidance and federal oversight leave generative and agentic AI uncovered, and wrote a go to market plan for an AI deployment and assurance venture.",
      fact: "Go to market plan",
      icons: [], tags: ["Model risk", "AI assurance", "Strategy"],
    },
    {
      kind: "academic", tag: "Academic, George Mason University",
      name: "Airline stock and fuel forecasting",
      body: "Stacked LSTM and ARIMA models on US DOT airline filings and quarterly stock prices for headcount, fuel gallons and fuel cost, producing a 12 quarter forecast for 2022 to 2024 from models trained on data before 2022.",
      fact: "Stock price, headcount and fuel per carrier type",
      icons: ["python", "tensorflow"], tags: ["LSTM", "ARIMA", "scikit-learn"],
    },
  ],
};

export const experience = {
  h2: "Experience since 2020",
  roles: [
    {
      role: "AI/ML Engineer and Data Scientist",
      where: "IT consulting firm, Virginia",
      when: "Jun 2025 to now",
      points: [
        "Architected autonomous agent workflows with LLMs, tool use and decision logic, cutting manual triage and routing by 70 to 85%.",
        "Engineered production RAG on OpenSearch and Pinecone, raising retrieval relevance by 40%.",
        "Ran disparate impact analysis and bias assessment on high risk workflows, cutting rework from model errors by 30%.",
        "Deployed serverless services on AWS Lambda, SQS and Step Functions with Docker and Terraform.",
      ],
    },
    {
      role: "Cloud Data Engineer and ML Developer",
      where: "University research lab, Fairfax, VA",
      when: "May 2024 to Nov 2024",
      points: [
        "Built and evaluated ML pipelines in PyTorch and TensorFlow across more than twenty projects, lifting benchmark performance by 35%.",
        "Ran PySpark and SparkSQL pipelines on Databricks 55% faster at 99.9% data reliability.",
        "Designed a multi cloud data foundation on Snowflake, BigQuery and NoSQL with governed schemas.",
      ],
    },
    {
      role: "Data Engineer and BI Developer",
      where: "Technology services firm, Hyderabad, India",
      when: "Dec 2020 to Dec 2022",
      points: [
        "Improved KPI forecasting accuracy by 20% with predictive models in Python and TensorFlow.",
        "Built ETL on Databricks, Spark, Redshift, Snowflake and BigQuery, cutting reporting latency by 55%.",
        "Shipped executive Power BI dashboards on standardized KPI definitions, raising adoption by 30%.",
      ],
    },
  ],
  education: {
    degree: "M.S. Data Analytics Engineering",
    where: "George Mason University, Fairfax, VA",
    when: "Jan 2023 to Dec 2024",
    focus: "Machine learning, statistics, data engineering and cloud computing.",
  },
};

/** The stack, grouped the way a recruiter scans for it. Every tool here is on the resume. */
export const skills = {
  h2: "Skills and tools",
  lead: "What I use in production, grouped the way job descriptions ask for it.",
  groups: [
    { name: "AI and ML", icons: ["pytorch", "tensorflow", "hugging-face", "langchain"], text: "LLMs, RAG, LangGraph, Semantic Kernel, NLP, prompt engineering" },
    { name: "Agents and retrieval", icons: ["opensearch", "pinecone", "azure"], text: "Multi agent orchestration, tool use, FAISS, Azure OpenAI, Copilot Studio" },
    { name: "Data engineering", icons: ["databricks", "apache-spark", "snowflake", "airflow"], text: "PySpark, SparkSQL, dbt, BigQuery, Redshift, Azure Data Factory" },
    { name: "Cloud and MLOps", icons: ["aws", "docker", "kubernetes", "terraform", "github-actions"], text: "Bedrock, Lambda, SQS, Step Functions, SageMaker, CI/CD, IaC" },
    { name: "Statistics and responsible AI", icons: ["python"], text: "Hypothesis testing, cross validation, disparate impact analysis, bias assessment" },
    { name: "BI and delivery", icons: ["power-bi", "tableau", "jira", "confluence"], text: "DAX, data storytelling, Agile sprints, stakeholder reporting" },
  ],
};

export const faq = {
  h2: "Questions",
  lead: "What recruiters and hiring managers ask first.",
  link: "Ask a question",
  items: [
    { q: "Do you run projects end to end?", a: "Yes. I work with clients and stakeholders on scope, run delivery in Agile sprints in Jira, and lead and mentor other engineers through the build." },
    { q: "Are you an engineer or a data scientist?", a: "Both. I build and deploy the systems, and I do the statistics that decide whether a model belongs in one.", phone: false },
    { q: "What are you working on now?", a: "Autonomous agent workflows and production RAG in my current role, with the model validation and responsible AI reviews that go with them." },
    { q: "Which tools do you use most?", a: "Python and SQL for analysis, PySpark on Azure Databricks for scale, AWS Lambda and Step Functions for serving, Terraform for infrastructure and Power BI for reporting.", wide: true },
  ],
};

export const message = {
  h2: "Contact me about a role",
  lead: "The form goes straight to my inbox, with no recruiter in the middle.",
  facts: [
    { label: "Open to", value: "AI/ML engineer, data scientist, ML platform and MLOps roles" },
    { label: "Where", value: "Remote, hybrid or onsite across DC, Maryland and Virginia; relocation for the right role" },
    { label: "Authorization", value: "Authorized to work in the United States" },
  ],
  sent: "Your message is in my inbox.",
  after: "If the role is not a fit, I will say so plainly.",
};

export const close = {
  h2: "Open to AI/ML and data science roles",
  line: "Remote, hybrid in the DC area, or relocation for the right role.",
};

export const footer = {
  lede: "AI/ML engineer and data scientist in Tysons, Virginia.",
  trademark: "Product names and logos are trademarks of their owners.",
};

/** Icon files written by icons.mjs fetch, with the size and shape class it printed. */
export const ICONS: Record<string, { alt: string; w: number; h: number; cls?: string }> = {
  python: { alt: "Python", w: 40, h: 40 },
  pytorch: { alt: "PyTorch", w: 33, h: 40 },
  tensorflow: { alt: "TensorFlow", w: 37, h: 40 },
  langchain: { alt: "LangChain", w: 40, h: 40, cls: "ic-ink" },
  opensearch: { alt: "OpenSearch", w: 40, h: 40 },
  pinecone: { alt: "Pinecone", w: 36, h: 40, cls: "ic-ink" },
  databricks: { alt: "Databricks", w: 37, h: 40 },
  snowflake: { alt: "Snowflake", w: 40, h: 40 },
  terraform: { alt: "Terraform", w: 35, h: 40 },
  docker: { alt: "Docker", w: 40, h: 29, cls: "ic-land" },
  kubernetes: { alt: "Kubernetes", w: 40, h: 39 },
  airflow: { alt: "Airflow", w: 40, h: 40 },
  "power-bi": { alt: "Power BI", w: 30, h: 40, cls: "ic-tall" },
  azure: { alt: "Azure", w: 40, h: 38 },
  aws: { alt: "AWS", w: 40, h: 24, cls: "ic-land" },
  "google-cloud": { alt: "Google Cloud", w: 40, h: 32 },
  "aws-lambda": { alt: "AWS Lambda", w: 40, h: 40 },
  "aws-redshift": { alt: "Amazon Redshift", w: 40, h: 40 },
  "apache-spark": { alt: "Apache Spark", w: 40, h: 21, cls: "ic-wide" },
  jira: { alt: "Jira", w: 40, h: 40 },
  confluence: { alt: "Confluence", w: 40, h: 38 },
  github: { alt: "GitHub", w: 40, h: 39, cls: "ic-ink" },
  "hugging-face": { alt: "Hugging Face", w: 40, h: 37 },
  "github-actions": { alt: "GitHub Actions", w: 40, h: 40 },
  postgres: { alt: "PostgreSQL", w: 39, h: 40 },
  tableau: { alt: "Tableau", w: 40, h: 39 },
};
