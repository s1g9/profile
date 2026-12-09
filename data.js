// ============================================================
//  ALL SITE CONTENT LIVES HERE. Edit this file only.
//  Anything marked TODO should be replaced with your CV details.
// ============================================================
window.PROFILE = {
  name: "Sahil Grover",
  headline: "Data Scientist & ML Engineer",
  tagline:
    "I help teams turn messy behavioural data into models, insights and data products that ship. Available for part-time AI / ML / Data Science projects.",
  location: "India · Remote-friendly", // TODO: confirm
  availability: "Open to part-time engagements · ~10–15 hrs/week", // TODO: confirm hours

  contact: {
    email: "you@example.com", // TODO: your public email
    linkedin: "https://www.linkedin.com/in/your-handle", // TODO
    github: "https://github.com/s1g9",
    calendar: "", // optional: Calendly / Cal.com link for a 20-min intro call
    resumePdf: "", // optional: e.g. "resume.pdf" (drop the file in this folder)
  },

  stats: [
    // TODO: replace with real numbers from your CV
    { value: "X+", label: "years in data & ML" },
    { value: "XM+", label: "users' data modelled" },
    { value: "XX", label: "models / pipelines in production" },
  ],

  services: [
    {
      title: "Machine Learning Models",
      body: "Classification, ranking, propensity, churn and forecasting models: from feature engineering to a deployed, monitored service.",
    },
    {
      title: "GenAI & LLM Applications",
      body: "RAG assistants, intent classification, text extraction and evaluation harnesses built on modern LLM APIs.",
    },
    {
      title: "Data Science & Analytics",
      body: "Experiment design, A/B test readouts, cohort and retention analysis, and dashboards that leadership actually uses.",
    },
    {
      title: "Data Products & DaaS",
      body: "Designing privacy-aware data products from app installs, sessions, location and intent signals that partners can consume.",
    },
  ],

  projects: [
    // TODO: replace with 3–4 strongest projects from your CV (problem → what you built → result)
    {
      title: "Typing-Intent Classification",
      tags: ["NLP", "Python", "Classification"],
      problem: "Understand user intent from keyboard interactions at scale.",
      built: "Intent taxonomy and classification pipeline over high-volume text signals.",
      result: "TODO: quantify, e.g. +X% precision, used by N partners.",
    },
    {
      title: "Audience & Location Data Products",
      tags: ["Data Engineering", "SQL", "DaaS"],
      problem: "Package Android install, active-session and location signals for external partners.",
      built: "Aggregated, privacy-safe audience segments and delivery pipelines.",
      result: "TODO: quantify, e.g. revenue enabled, partners onboarded.",
    },
    {
      title: "TODO: Project 3",
      tags: ["ML", "TODO"],
      problem: "TODO",
      built: "TODO",
      result: "TODO",
    },
  ],

  experience: [
    // TODO: fill from CV, most recent first
    {
      role: "TODO: Role title",
      company: "TODO: Company",
      period: "20XX – Present",
      points: ["TODO: impact bullet with a number", "TODO: impact bullet"],
    },
    {
      role: "TODO: Role title",
      company: "TODO: Company",
      period: "20XX – 20XX",
      points: ["TODO: impact bullet"],
    },
  ],

  skills: {
    // TODO: trim / extend to match your CV
    "Languages": ["Python", "SQL"],
    "ML / AI": ["scikit-learn", "XGBoost", "PyTorch", "LLMs / RAG", "NLP"],
    "Data": ["Pandas", "Spark", "BigQuery", "Airflow"],
    "Analytics": ["A/B testing", "Statistics", "Dashboards"],
  },

  education: [
    // TODO
    { degree: "TODO: Degree", school: "TODO: Institution", period: "20XX – 20XX" },
  ],

  engagement: [
    "Fixed-scope projects (2–8 weeks) or ongoing part-time retainers",
    "Async-first; weekly demo + written update",
    "NDA-friendly; I work inside your cloud / repo",
    "Free 20-minute intro call to scope the problem",
  ],
};
