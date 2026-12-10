// All site text lives here. Edit this file; index.html and main.js only lay it out.
// Rules kept in this file: no invented clients, reviews or numbers. Demo work is labelled as demo.
window.SITE = {
  config: {
    // Turn on once you have at least 3 real video/thumbnail samples in Portfolio-Samples.
    showCreativeServices: false,
  },

  person: {
    name: "Chhatrapal Varma",
    shortName: "Chhatrapal",
    role: "Java Backend Developer",
    location: "India · works remotely",
    email: "chhatrapal.varma.dev@gmail.com",
    links: [
      { label: "LinkedIn", url: "https://www.linkedin.com/in/jay-varma-472615225" },
      { label: "GitHub", url: "https://github.com/cybertron1408" },
      // Add these once the profiles are live:
      { label: "Upwork", url: "" },
      { label: "Fiverr", url: "" },
      { label: "Topmate", url: "" },
    ],
  },

  hero: {
    eyebrow: "Freelance · Java & Spring Boot",
    title: "Backend fixes and APIs from an engineer who works on payment systems.",
    lead: "I spend my days on a cross-border remittance platform for a large Indian bank: Spring Boot, Java EE, Oracle and REST integrations where a wrong field means a rejected payment. I bring the same care to your bug, your API or your slow query.",
    facts: [
      { value: "3+ yrs", label: "on fintech backends" },
      { value: "Java 8–21", label: "Spring Boot · Java EE" },
      { value: "30%", label: "faster MySQL APIs after query and index work" },
    ],
    availability: "Taking on a small number of projects · evenings & weekends IST, which overlaps US-East mornings",
  },

  about: {
    paragraphs: [
      "I'm a Java backend engineer from Nagpur, working remotely. Right now I build features for a multi-bank cross-border remittance platform: ISO 20022 (SWIFT MX) message changes, payment tracking, UTR validation, IBAN/BIC lookups with fallbacks, and compliance flows with maker-checker approval.",
      "Before that I spent two years at a fintech solutions company building Spring Boot microservices for payments and user management (10K+ requests a day at 99.5% uptime), tuning MySQL, containerising services with Docker and GitHub Actions, and mentoring two junior developers.",
      "I use AI coding tools such as Claude Code every day to read large codebases and trace incidents faster. Every change I hand over is one I have read, tested and can explain.",
    ],
    principles: [
      { title: "Root cause, not just the symptom", text: "You get a short note on what broke, why, and how the fix prevents it coming back." },
      { title: "Tested before handover", text: "Fixes come with a test that would have caught the bug. New code comes with unit and API tests." },
      { title: "Clear scope and price up front", text: "Fixed price for defined work; hourly only when the problem is still unknown, with a cap you approve." },
    ],
  },

  services: [
    {
      id: "bugfix",
      title: "Java & Spring Boot bug fixing",
      text: "Production errors, failing builds, NullPointerExceptions, transaction and JPA issues, broken integrations. I find the root cause and fix it with a regression test.",
      tags: ["Spring Boot", "Java EE / EJB", "Hibernate / JPA", "Debugging"],
    },
    {
      id: "api",
      title: "REST API development",
      text: "New Spring Boot APIs or new endpoints on yours: validation, error handling, OpenAPI docs, database migrations and tests.",
      tags: ["Spring Boot", "PostgreSQL", "OpenAPI", "JUnit"],
    },
    {
      id: "integration",
      title: "Payment & third-party API integration",
      text: "Connect your backend to payment gateways and external APIs safely: webhooks with signature checks, retries, idempotency and fallbacks when the other side is down.",
      tags: ["Webhooks", "Idempotency", "Retry & fallback", "Payments"],
    },
    {
      id: "sql",
      title: "SQL performance tuning",
      text: "Slow pages and timeouts traced to the query. Execution plans, index design and query rewrites on Oracle, PostgreSQL or MySQL, with before-and-after timings.",
      tags: ["Oracle PL/SQL", "PostgreSQL", "MySQL", "Indexing"],
    },
    {
      id: "upgrade",
      title: "Java & Spring Boot upgrades",
      text: "Move from Java 8/11 to 17/21, or to a supported Spring Boot line, without breaking production. Legacy JSP/Servlet and Java EE code is welcome.",
      tags: ["Java 21", "Spring Boot 3/4", "JSP / Servlets", "Migration"],
    },
    {
      id: "devops",
      title: "Tests, Docker & CI/CD",
      text: "JUnit/Mockito tests for code that has none, Dockerfiles, and GitHub Actions pipelines that build and test every push.",
      tags: ["JUnit 5", "Mockito", "Docker", "GitHub Actions"],
    },
    {
      id: "react",
      title: "React front ends",
      text: "Admin panels, dashboards and forms in React + TypeScript on top of your API: role-based screens, the API's validation errors shown next to the right field, and tests in Vitest and Playwright.",
      tags: ["React", "TypeScript", "TanStack Query", "Playwright"],
    },
    {
      id: "python",
      title: "Python automation scripts",
      text: "Scripts that take a repetitive Excel or CSV job off your hands, such as bank reconciliation, report building or moving data between systems. They run on a schedule and list anything that needs a person, with the reason.",
      tags: ["Python", "Excel / openpyxl", "CSV", "Scheduled runs"],
    },
  ],

  creativeServices: [
    {
      id: "shorts",
      title: "Shorts & Reels from long videos",
      text: "AI-assisted cutting of long videos and podcasts into vertical clips with animated captions. New service, introductory rates.",
      tags: ["Shorts", "Reels", "Captions"],
    },
    {
      id: "thumbs",
      title: "YouTube thumbnails",
      text: "Readable-at-small-size thumbnails with A/B variants. New service, introductory rates.",
      tags: ["Thumbnails", "A/B variants"],
    },
  ],

  portfolioCategories: [
    { id: "java", label: "Java development" },
    { id: "api", label: "API integration" },
    { id: "sql", label: "SQL & databases" },
    { id: "web", label: "React & web development" },
    { id: "python", label: "Python automation" },
    { id: "video", label: "YouTube video editing", creative: true },
    { id: "shorts", label: "Shorts & Reels", creative: true },
    { id: "podcast", label: "Podcast clipping", creative: true },
    { id: "thumbs", label: "YouTube thumbnails", creative: true },
  ],

  portfolio: [
    {
      title: "Payment Workflow (Spring Boot + React)",
      kind: "Demo project",
      categories: ["java", "api", "web"],
      image: "assets/img/08-react-approval-queue.png",
      summary: "Full-stack demo: a Spring Boot 4 API that validates payment instructions (IBAN mod-97, BIC, ISO 4217, ISO 3166) and runs them through maker-checker approval, with a React + TypeScript front end.",
      points: [
        "Four-eyes rule enforced per payment, even for users holding both roles",
        "Idempotency-Key handling: retries return the original payment, never a duplicate",
        "RFC 9457 problem+json errors listing every invalid field at once, shown next to each field in the form",
        "51 API tests (passing on H2 and PostgreSQL), 41 front-end tests and 7 Playwright end-to-end tests, all in CI",
      ],
      tech: ["Java 21", "Spring Boot 4.2", "Spring Security", "Flyway", "PostgreSQL", "React 19", "TypeScript", "Playwright"],
      codeUrl: "https://github.com/cybertron1408/payment-workflow-api",
    },
    {
      title: "Razorpay & Stripe webhook handling",
      kind: "Demo project",
      categories: ["api", "java"],
      image: "assets/img/06-checkout-webhooks.png",
      summary: "Checkout backend that updates orders only from verified payment-gateway webhooks, handling the cases that cause real-world bugs: fake events, replays, redeliveries, events arriving out of order, underpayments and double charges.",
      points: [
        "HMAC-SHA256 signature checks on the raw body for both providers; Stripe replay window and secret rotation",
        "Inbox table makes every event apply exactly once, even when two copies arrive at the same moment",
        "Refunds driven by the provider's cumulative total, so arrival order does not matter",
        "Reconciliation endpoint for mismatches, unknown orders and unpaid checkouts; 49 automated tests, passing on H2 and PostgreSQL 17",
      ],
      tech: ["Java 21", "Spring Boot 4.2", "Razorpay", "Stripe", "JPA", "Flyway", "PostgreSQL", "Docker"],
      codeUrl: "https://github.com/cybertron1408/checkout-webhooks-demo",
    },
    {
      title: "SQL tuning case study",
      kind: "Demo project",
      categories: ["sql"],
      image: "assets/img/07-sql-tuning.png",
      summary: "Seven slow queries from a payments dashboard on PostgreSQL 17 with 2 million generated payments. Each one traced through its execution plan and fixed with an index, a query rewrite, or both, then measured again.",
      points: [
        "Support search from 567 ms to 0.25 ms: the planner had no statistics for lower(email) and read every row",
        "Keyset pagination instead of OFFSET, and a 32 kB partial index where a plain one would take 13 MB",
        "Every fixed query checked to return exactly the same rows; before and after plans for all seven",
        "Costs stated: 126 MB of new indexes, inserts 45% slower, and one tempting index rejected as not worth it",
      ],
      tech: ["PostgreSQL 17", "EXPLAIN ANALYZE", "Indexing", "Flyway", "Java 21", "JDBC"],
      codeUrl: "https://github.com/cybertron1408/sql-tuning-case-study",
    },
    {
      title: "Bank reconciliation script (Python)",
      kind: "Demo project",
      categories: ["python"],
      image: "assets/img/11-python-reconciliation.png",
      summary: "Command-line tool that matches bank statement receipts to open invoices and writes an Excel report. Whatever it can't match with confidence goes on a review sheet with the reason and the likely invoices.",
      points: [
        "Matches by invoice number, by amount plus customer name (even cut short or misspelt), or by one payment covering several invoices",
        "Bank charges, part payments, overpayments, double payments and overlapping statement exports are each recognised and flagged",
        "Excel Summary built from live formulas, aging of unpaid invoices, and a list of every bad input line with its line number",
        "New bank formats are added in a config file; 157 tests, strict type checks, CI on Linux and Windows",
      ],
      tech: ["Python 3.13", "openpyxl", "rich", "pytest", "mypy", "GitHub Actions"],
      codeUrl: "https://github.com/cybertron1408/bank-reconciliation-python",
    },
    {
      title: "Bulk payment-file pre-check",
      kind: "Demo project",
      categories: ["java", "api"],
      image: "assets/img/10-react-bulk-check.png",
      summary: "Upload a CSV of payments and get a row-by-row report before anything is created: checksum typos, wrong currency precision, non-ISO BIC countries, duplicate references.",
      points: [
        "Streams the file, so memory depends on the report, not the upload size",
        "Separates blocking errors from warnings a reviewer should look at",
      ],
      tech: ["Spring Boot", "Multipart upload", "CSV (RFC 4180)", "MockMvc tests"],
      codeUrl: "https://github.com/cybertron1408/payment-workflow-api",
    },
    {
      title: "React payment console",
      kind: "Demo project",
      categories: ["web"],
      image: "assets/img/09-react-validation.png",
      summary: "The React + TypeScript front end of the payment workflow demo: separate screens for makers and checkers, a create form that shows the API's validation errors next to each field, a bulk CSV check and a summary report.",
      points: [
        "Amounts kept as exact decimal text from the JSON to the screen, never as floats",
        "Retry-safe create: one Idempotency-Key per request, and a button that shows no duplicate is made",
        "TanStack Query keeps lists fresh after every approve or reject, including a 409 when another checker was first",
        "Vitest and Testing Library component tests, plus Playwright against the real API in CI",
      ],
      tech: ["React 19", "TypeScript", "Vite", "TanStack Query", "React Router", "Vitest", "Playwright"],
      codeUrl: "https://github.com/cybertron1408/payment-workflow-api/tree/main/frontend",
    },
    {
      title: "CSV Validator for bulk payment files",
      kind: "Personal project",
      categories: ["java"],
      image: "",
      summary: "Spring Batch service modelled on a finance team's workflow that validates bulk payment files of up to 1 GB, with custom validation rules and PostgreSQL storage.",
      points: ["Chunked Spring Batch processing for large files", "Custom validators with JUnit coverage"],
      tech: ["Spring Boot", "Spring Batch", "PostgreSQL", "JUnit"],
      codeUrl: "",
    },
    {
      title: "Payment microservices at scale",
      kind: "Professional experience",
      categories: ["java", "api"],
      image: "",
      summary: "Built 5+ Spring Boot microservices for payment processing and user management handling 10K+ API requests a day at 99.5% uptime. Query and index work cut MySQL response times by 30%.",
      points: ["Containerised with Docker; CI/CD on GitHub Actions", "Code reviews and mentoring for two junior developers"],
      tech: ["Spring Boot", "MySQL", "Docker", "GitHub Actions"],
      note: "Employer work: details limited by confidentiality.",
      codeUrl: "",
    },
    {
      title: "Resilient IBAN/BIC lookup integration",
      kind: "Professional experience",
      categories: ["api"],
      image: "",
      summary: "Integrated external IBAN/BIC lookup APIs with a retry and a fallback to an internal SWIFT master, so beneficiary validation keeps working during upstream outages.",
      points: ["Root-caused payout rejections to a non-ISO country code and fixed them by deriving the country from the BIC"],
      tech: ["Java EE", "JAX-RS", "Oracle", "REST"],
      note: "Employer work: details limited by confidentiality.",
      codeUrl: "",
    },
  ],

  // Prices in USD for international clients and INR for Indian clients. Platform fees are on top (see Pricing-Strategy).
  pricing: [
    {
      service: "Bug fix",
      packages: [
        { name: "Starter", usd: 40, inr: 3000, days: 2, items: ["1 clearly reproducible bug", "Root-cause note", "1 revision"] },
        { name: "Professional", usd: 120, inr: 9000, days: 4, items: ["Up to 3 related bugs or 1 complex issue", "Regression test for each fix", "Root-cause write-up", "2 revisions"], featured: true },
        { name: "Premium", usd: 280, inr: 20000, days: 7, items: ["Up to ~12 hours of fixing", "Tests plus logging improvements", "Short health report on the module", "3 revisions"] },
      ],
    },
    {
      service: "REST API",
      packages: [
        { name: "Starter", usd: 180, inr: 13500, days: 5, items: ["Up to 5 endpoints (CRUD)", "Validation and error handling", "Postman collection"] },
        { name: "Professional", usd: 450, inr: 34000, days: 8, items: ["Up to 12 endpoints", "PostgreSQL + Flyway migrations", "Swagger/OpenAPI docs", "Unit and API tests"], featured: true },
        { name: "Premium", usd: 900, inr: 68000, days: 14, items: ["Up to 20 endpoints", "Spring Security roles / JWT", "Docker + GitHub Actions CI", "Tests and handover call"] },
      ],
    },
    {
      service: "API / payment integration",
      packages: [
        { name: "Starter", usd: 150, inr: 11000, days: 5, items: ["1 gateway or API, one flow", "Sandbox to go-live checklist", "Error handling"] },
        { name: "Professional", usd: 400, inr: 30000, days: 8, items: ["Checkout plus webhooks", "Signature verification and idempotent handling", "Refunds", "Tests"], featured: true },
        { name: "Premium", usd: 800, inr: 60000, days: 14, items: ["Subscriptions or payouts", "Retry, fallback and reconciliation report", "Monitoring hooks", "Tests and docs"] },
      ],
    },
    {
      service: "SQL tuning",
      packages: [
        { name: "Starter", usd: 60, inr: 4500, days: 2, items: ["Up to 2 slow queries", "Execution-plan analysis", "Index or rewrite recommendations"] },
        { name: "Professional", usd: 180, inr: 13500, days: 4, items: ["Up to 6 queries", "Index plan with before/after timings", "Applied changes as migration scripts"], featured: true },
        { name: "Premium", usd: 400, inr: 30000, days: 7, items: ["Schema review", "Up to 15 queries", "Migration scripts and a written report"] },
      ],
    },
    {
      service: "Java / Spring upgrade",
      packages: [
        { name: "Starter", usd: 120, inr: 9000, days: 3, items: ["Upgrade assessment", "Dependency and breaking-change list", "Effort estimate"] },
        { name: "Professional", usd: 500, inr: 37500, days: 10, items: ["Small app, one major version step", "Build and tests passing", "Change log"], featured: true },
        { name: "Premium", usd: null, inr: null, days: null, items: ["Larger or multi-step upgrades", "Quoted after the assessment", "Hourly with an agreed cap"] },
      ],
    },
  ],

  process: [
    { step: "1", title: "Share the problem", text: "Error logs, a repo link or a short description. I reply within 24 hours with questions or a quote." },
    { step: "2", title: "Agree scope and price", text: "Fixed price for defined work, through the platform you prefer, so you're protected." },
    { step: "3", title: "Build and test", text: "Work on a branch you can see, with tests. I flag anything outside scope before doing it." },
    { step: "4", title: "Handover", text: "Pull request, a short note on what changed and why, and a revision round if something's off." },
  ],

  faq: [
    { q: "Do you sign NDAs?", a: "Yes. I also never ask for production credentials; a staging setup, logs or a read-only account is enough for most work." },
    { q: "Which time zone do you work in?", a: "IST. My evenings overlap US-East mornings and UK afternoons." },
    { q: "Can you work on PHP or Node.js projects?", a: "My strength is Java. For other stacks I'll tell you honestly if someone else is a better fit." },
    { q: "Who owns the code?", a: "You do, once the project is paid. I don't reuse client code in other work." },
  ],
};
