// ============================================================
//  ALL SITE CONTENT LIVES HERE. Edit this file only.
// ============================================================
window.PROFILE = {
  name: "Sahil Grover",
  headline: "Analytics Lead · Data Monetisation, ML & AI-assisted Analytics",
  tagline:
    "9 years turning large-scale behavioural data into revenue: DaaS platforms, predictive models and AI-driven data pipelines. IIT Kharagpur. Available for part-time AI / ML / Data Science projects, with free AI consulting on RAG, agents and AI workflows.",
  badge: "Top 40 Visionary Data Leader, Indian Startup Times 2024",
  location: "Gurugram, India · Working remotely with teams worldwide",
  availability: "Open to part-time projects · ~10–15 hrs/week",

  contact: {
    email: "nav.sahilgrover@gmail.com",
    linkedin: "https://www.linkedin.com/in/s1g9",
    github: "https://github.com/s1g9",
    calendar: "https://calendar.app.google/fWBPS1BfHVTfP876A",
    resumePdf: "", // optional: e.g. "resume.pdf" (drop the file in this folder)
  },

  stats: [
    { value: "9 yrs", label: "analytics & data leadership" },
    { value: "45M+", label: "mobile ad IDs processed / day" },
    { value: "$217K+", label: "incremental ARR generated" },
    { value: "83%", label: "cut in BigQuery spend" },
  ],

  freeProjects: {
    title: "Free AI consulting",
    body: "Not sure where AI fits, or whether your idea is feasible? I offer free consulting to assess the use case, recommend an approach and outline a delivery plan. If you decide to go ahead, I can build it with you as a paid project.",
    areas: [
      { name: "RAG systems", desc: "Is RAG right for your docs, tickets or data? Architecture, retrieval strategy and evaluation plan." },
      { name: "Agent harnesses", desc: "Which tasks suit agents, plus the tools, guardrails, evals and monitoring they need." },
      { name: "AI workflows", desc: "Where LLM automation saves real time in reporting, ETL, triage and back-office work." },
    ],
    note: "Consulting is free. Building the solution is a paid engagement, scoped and quoted once we agree on the plan.",
  },

  services: [
    {
      title: "GenAI: RAG, Agents & AI Workflows",
      body: "Retrieval-augmented assistants, agent harnesses with tools and evals, and LLM workflows that automate real business processes end to end.",
    },
    {
      title: "Predictive & ML Models",
      body: "Lead scoring, pricing, propensity and optimisation models (from GA/PSO to gradient boosting), built to plug straight into sales and product decisions.",
    },
    {
      title: "AI-assisted Analytics Engineering",
      body: "Ship SQL pipelines, ETL, data cleaning and automated reports in days, not weeks, using Claude Code and Copilot workflows I already run in production.",
    },
    {
      title: "Data Platform & Cloud Cost Optimisation",
      body: "Audit BigQuery / Redshift / Snowflake spend, restructure datasets and queries, tier cold storage and set up pipeline monitoring and alerting.",
    },
    {
      title: "Growth & Product Analytics",
      body: "Channel attribution, ROAS optimisation, funnel and clickstream analysis, and the dashboards and warehouse behind them.",
    },
    {
      title: "Market & Trend Intelligence",
      body: "Device-level behavioural signals turned into enterprise-grade market reports and trend analyses that win press and pipeline.",
    },
  ],

  projects: [
    {
      title: "Trends360.ai: DaaS platform",
      tags: ["DaaS", "BigQuery", "Audience Cohorts"],
      problem: "Monetise Android keyboard and app signals for advertisers and market-intelligence buyers.",
      built: "Platform processing 45M+ MAIDs/day across 10K+ apps into 175 audience cohorts, plus identity linkage and real-time enrichment APIs.",
      result: "100+ enterprise clients in 8 months · $217K+ incremental ARR · Fortune 500 users.",
    },
    {
      title: "83% BigQuery cost reduction",
      tags: ["GCP", "SQL", "FinOps"],
      problem: "Warehouse costs growing faster than data revenue.",
      built: "Re-designed dataset granularity, restructured heavy queries, tiered cold storage and added daily alerting.",
      result: "₹40L → ₹6L per year (~$41K saved) with no loss of capability.",
    },
    {
      title: "AI-driven analytics engineering",
      tags: ["Claude Code", "Copilot", "ETL"],
      problem: "A small team, and a backlog of pipelines and recurring reports.",
      built: "LLM-assisted workflows that automate SQL pipelines, ETL, data cleaning and report generation.",
      result: "Covered the work of 3–4 hires · 10+ projects delivered in days instead of weeks.",
    },
    {
      title: "Self-adjusting lead-scoring model",
      tags: ["ML", "Python", "Growth"],
      problem: "Sales spending time on low-intent leads while ad spend scaled.",
      built: "Real-time lead-scoring model plus a central warehouse feeding BI and sales tooling.",
      result: "Shorter sales cycles · part of a 3.3x ARR run ($0.6M → $2M) and ROAS lift from 0.9x to 1.5x.",
    },
    {
      title: "Predictive pricing for car auctions",
      tags: ["Predictive Modelling", "Clickstream"],
      problem: "Low conversion in C2B used-car auctions at Cars24.",
      built: "Predictive pricing models and near-real-time clickstream pipelines.",
      result: "+3% auction conversion · ₹6 Cr annualised revenue uplift · 5x faster analysis TAT.",
    },
    {
      title: "GenAI consumer features",
      tags: ["GenAI", "Computer Vision", "Product"],
      problem: "Drive engagement and upgrades in a health app.",
      built: "Image-based calorie tracking and GenAI-personalised reminders and checkout flows.",
      result: "+63% user engagement · +40% upgrade rate · thousands of DAUs.",
    },
  ],

  experience: [
    {
      role: "Analytics Lead",
      company: "Bobble AI",
      period: "Jan 2025 – Present",
      points: [
        "Architected Trends360.ai: 45M+ MAIDs/day, 100+ enterprise clients in 8 months",
        "$157K+ incremental ARR from multi-country expansion, upsells and renegotiations; 20% DaaS revenue uplift",
        "On-prem Docker stack processing 10+ TB of sensitive data for CDP profiling, at zero cloud cost",
      ],
    },
    {
      role: "Head of Analytics & Growth PM",
      company: "Breathe Well-Being",
      period: "Nov 2022 – Jan 2025",
      points: [
        "Grew ARR from $0.6M to $2M in 12 months; ROAS from 0.9x to 1.5x while scaling monthly spend from ₹40L to ₹1.5Cr",
        "Built the company's first analytics function; grew the team from 2 to 9",
        "Shipped GenAI features that lifted engagement 63%; NPS 65",
      ],
    },
    {
      role: "Co-Founder",
      company: "Navyankar Fashion",
      period: "Aug 2019 – Nov 2022",
      points: [
        "Bootstrapped a D2C fashion brand to $1M ARR, built around rural women's empowerment",
        "Built Android and web apps for stock management and bot marketing (30% YoY growth)",
      ],
    },
    {
      role: "Senior Manager, Product Analytics",
      company: "Cars24",
      period: "Jul 2018 – Aug 2019",
      points: ["Predictive pricing models: ₹6 Cr annualised uplift; clickstream pipelines: 5x faster insights"],
    },
    {
      role: "Business Analyst",
      company: "American Express",
      period: "Jul 2016 – Aug 2018",
      points: ["Income data accuracy for ~4M US consumers; Analyst of the Quarter within 6 months"],
    },
  ],

  skills: {
    "Languages & Warehouses": ["Python", "SQL", "R", "SAS", "BigQuery", "Redshift", "Snowflake", "Hive", "PostgreSQL", "dbt"],
    "Cloud & Infra": ["GCP (Dataflow, GKE)", "AWS (S3, Glue, Athena, Lambda)", "Airflow", "Kafka", "Docker"],
    "AI & Automation": ["Claude Code", "GitHub Copilot", "LLM-assisted pipelines", "GenAI features", "Automated reporting"],
    "Data Products": ["DaaS", "MAIDs", "Audience cohorts", "Identity resolution", "Location intelligence", "CDP profiling"],
    "Privacy": ["GDPR", "DPDP", "Data clean rooms"],
  },

  education: [
    {
      degree: "Dual Degree: B.Tech + M.Tech",
      school: "IIT Kharagpur",
      period: "2012 – 2017",
      note: "M.Tech thesis: hybrid Genetic Algorithm + PSO optimisation tool",
    },
  ],

  engagement: [
    "Fixed-scope projects (2–8 weeks) or ongoing part-time retainers",
    "Async-first, with a weekly demo and written update",
    "NDA-friendly; I work inside your cloud and repo",
    "Free 30-minute intro call and AI consulting; builds are paid, scoped engagements",
  ],
};
