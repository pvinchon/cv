const cv = {
  name: "Philippe Hosey Vinchon",
  headline: "Staff Software Engineer | Product Engineering, Backend & AI | 18 years",
  location: "Kilkenny, Ireland",
  email: "p.vinchon@gmail.com",
  phone: "+353 85 117 4745",

  summary: [
    `I build software products and drive technical change across engineering teams, with experience at Intercom and Gilt.`,
    `At Spoak, I rebuilt search on embeddings, took AI features to production, and built the credit ledger that charges for them.`,
    `Before that, I led teams and introduced engineering standards and tools later adopted company-wide.`,
    `I also take my own products from user research to paying customers, using AI coding agents.`,
  ],

  skills: [
    ["Languages", "Scala, Kotlin, TypeScript, Go, Rust, Python, Ruby, PHP"],
    ["Frameworks & libraries", "Play, http4s, Cats, ZIO, Spring Boot, Arrow, Rails, SvelteKit, Vue, Angular"],
    ["APIs", "REST, GraphQL"],
    ["Data & storage", "PostgreSQL, Elasticsearch, Redis, MongoDB, Firestore, Spark"],
    ["AI", "LLMs, RAG, embeddings, evals, PyTorch"],
    ["Cloud & infrastructure", "GCP, AWS, Docker, Kubernetes"],
    ["Spoken", "English, French"],
  ],

  experience: {
    title: "Experience",
    entries: [
      {
        from: "Jan 2025",
        to: "Oct 2026",
        duration: "1 yr 10 mo",
        ending: "Redundancy",
        name: "Spoak",
        stack: ["Scala", "Play", "Cats", "Python", "PyTorch", "JavaScript", "Vue", "PostgreSQL", "Elasticsearch", "Docker", "GCP"],
        role: "Staff Software Engineer",
        bullets: [
          `Rebuilt product search independently using image and text embeddings, upgrading Elasticsearch, building a CLIP embedding service, and benchmarking models and GPU configurations to balance latency and cost.`,
          `Designed and built the async pipeline that brought AI image features (segmentation, object removal, inpainting) from prototype to production, capturing prompts and results for evaluation.`,
          `Proposed moving from monthly subscriptions to prepaid credits, then designed and built the ledger with personal and team wallets, per-AI-call charging and admin refunds. Migrated the existing billing system to it.`,
          `Rewrote the product import service from JavaScript to Scala, letting users add products from any shop by URL. Built price-drop emails on top of its periodic re-checks.`,
        ],
      },
      {
        from: "Oct 2023",
        to: "Jan 2025",
        duration: "1 yr 4 mo",
        name: "Utmost",
        stack: ["Kotlin", "Spring Boot", "GraphQL"],
        note: "(now Beeline)",
        role: "Senior Software Engineer",
        bullets: [
          `Standardised filtering, sorting and pagination across teams with a shared library spanning the UI, GraphQL and database layers, replacing independent implementations.`,
          `Built an image resizing proxy in a week, fixing slow pages caused by full-size images. It resizes on request, so the existing catalogue never needed reprocessing.`,
          `Led weekly discussions on splitting our monolith, evaluating trade-offs and defining service boundaries.`,
        ],
      },
      {
        from: "Dec 2021",
        to: "Jul 2023",
        duration: "1 yr 8 mo",
        name: "Thrive Global",
        stack: ["Kotlin", "Spring Boot", "Arrow", "GraphQL", "PostgreSQL", "Redis", "Docker"],
        role: "Senior Software Engineer | Team Lead",
        bullets: [
          `Designed video discovery as server-driven UI, where the backend sends the page layout and fills it per user and season, with genre, trending and personalised rows.`,
          `Introduced production synthetic checks with on-call alerting, rolling them out across every engineering team to detect outages before customers.`,
          `Automated weekly Kotlin dependency updates, filling a gap in Dependabot, and rolled them out to every team.`,
          `Led a team of four engineers, setting technical direction, planning work and running performance reviews.`,
        ],
      },
      {
        newPage: true,
        from: "Jun 2020",
        to: "Nov 2021",
        duration: "1 yr 6 mo",
        ending: "Contract",
        name: "TD Securities",
        stack: ["Scala", "Spark", "MongoDB"],
        role: "Senior Software Engineer",
        bullets: [
          `Contributed to a Spark framework that ran other teams’ daily aggregation jobs from their mappings.`,
          `Pushed typed errors over exceptions, so a bad field failed at compile time, not midway through a run.`,
          `Established functional programming practices through weekly training and talks, translating them into engineering standards adopted by the team.`,
        ],
      },
      {
        from: "Aug 2018",
        to: "May 2020",
        duration: "1 yr 10 mo",
        name: "Flow Commerce",
        stack: ["Scala", "Play", "Cats", "REST", "Docker", "Kubernetes", "AWS"],
        note: "(now Global-e)",
        role: "Senior Software Engineer | Team Lead",
        bullets: [
          `Built a crawler that checked each merchant’s site from several countries, flagging broken integrations so Customer Success knew whom to help.`,
          `Built one-click Google Shopping feeds so non-technical merchants could advertise abroad in local prices.`,
          `Led a team of five engineers, providing technical direction and coordinating project delivery and hiring.`,
        ],
      },
      {
        from: "Apr 2008",
        to: "Aug 2018",
        duration: "10 yrs",
        name: "Earlier",
        role: "Software Engineer",
        text: `Gilt, Intercom, Commodity Vectors, PropelAd, Wengo and PAP.fr. Lecturer at
               the National College of Ireland.`,
        stack: ["Scala", "Play", "http4s", "Cats", "Ruby", "Rails", "PHP", "JavaScript", "Angular", "REST", "Docker"],
      },
    ],
  },

  projects: {
    title: "Projects",
    entries: [
      {
        from: "Oct 2026",
        to: "now",
        duration: "2 mo",
        name: "BaaBaa.ie",
        stack: ["Rust", "Docker", "GCP"],
        url: "https://baabaa.ie",
        bullets: [
          `Built a map of every Tusla-registered childcare service in Ireland, with online waitlists that automatically expire stale applications. Shaped by research with 150+ parents and 20 providers.`,
          `Shipped the product in five weeks using Rust and AI coding agents working in parallel git worktrees, each from its own spec, across a web app and four scheduled Cloud Run jobs.`,
        ],
      },
      {
        from: "Sep 2025",
        to: "now",
        duration: "1 yr 3 mo",
        name: "LittleLamb.ie",
        stack: ["Go", "GraphQL", "TypeScript", "SvelteKit", "PostgreSQL", "Stripe", "Docker", "GCP"],
        url: "https://littlelamb.ie",
        bullets: [
          `Built childcare compliance software in Go and SvelteKit, covering children, staff, incidents, complaints, policies, fire drills and insurance, with a parent portal for signatures and acknowledgements.`,
          `Built a RAG system over Tusla documents and 7,800+ inspection reports, ranking features by historical inspection failures and extracting actionable checks with an LLM. Verified each check against its source.`,
          `Designed permissions, a database-enforced audit trail, Stripe billing and end-to-end tests.`,
        ],
      },
      {
        from: "Feb 2023",
        to: "Sep 2024",
        duration: "1 yr 8 mo",
        ending: "Discontinued, code public on GitHub",
        name: "Nok.ie",
        stack: ["Scala", "ZIO", "GraphQL", "TypeScript", "SvelteKit", "Firestore", "Docker", "GCP"],
        url: "https://github.com/nokdotie",
        bullets: [
          `Aggregated every Irish property for sale in Scala and ZIO, with energy ratings and past sale prices. Fetched tens of thousands of listings daily for thousands of monthly users, for under €25 a month.`,
        ],
      },
    ],
  },

  talks: {
    title: "Talks",
    entries: [
      {
        text: `“Starting a business alone, with nothing, using Scala, ZIO, GitHub and GCP”,
               Scala in the City, 2023`,
      },
      {
        text: `“Scala to Rust: one game at a time”, Rust GameDev WG, 2020`,
        url: "https://youtu.be/wvOb7StCYJw?t=3132",
      },
    ],
  },
};
