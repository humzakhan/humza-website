import type { TileSize } from "~/lib/bento";

export type CaseId =
  | "agent"
  | "capture"
  | "verstack"
  | "experience"
  | "tca"
  | "dashboard"
  | "lookout"
  | "sorbet"
  | "syndic"
  | "provenant"
  | "fauxbooks"
  | "blockunion"
  | "mtm";

export interface Work {
  id: CaseId;
  /** Page lives at /works/<slug>. A company can have several works, so client
   *  and employer work is <company>-<project>. My own products use their name,
   *  plus what they do if the name alone says little. */
  slug: string;
  /** Company or product. Several works can share one. */
  org: string;
  /** \u2060 keeps a date range on one line. */
  meta: string;
  /** The outcome in one short line. It is the biggest thing on the tile. */
  title: string;
  /** The <title> tag: names the topic in the words people search, 60 characters or fewer. */
  seoTitle: string;
  /** Meta description, 110 to 160 characters. */
  description: string;
  /** Meta keywords, 4 to 7 phrases the page really covers. */
  keywords: string[];
  /** Tile size on the works page. Leave it out to show the work in the list.
   *  A tile needs a drawing (FIGURES in routes/works.tsx), or it looks empty. */
  size?: TileSize;
  /** One line under the title. Only fits a large tile. */
  blurb?: string;
  /** Fill the tile with the accent colour. Best kept to one tile. */
  solid?: boolean;
}

/** Most to least impact. Tiles are placed, and "Next" links run, in this order. */
export const WORKS: Work[] = [
  {
    id: "agent",
    slug: "verstack-ai-agent-property-management",
    org: "Verstack",
    meta: "Verstack · AI agent",
    title: "AI agent running property repairs autonomously",
    seoTitle: "Verstack: An AI Agent for Property Management",
    description: "How I built an AI agent for property managers that proposes changes, asks for approval, leaves a receipt and can undo, with limits the manager sets.",
    keywords: ["AI agent for property management", "human approval for AI agents", "AI agent safeguards", "AI agent audit trail", "plain-English automations", "prompt injection protection"],
    size: "large",
    solid: true,
    blurb: "It proposes the next step, asks when you want it to, and leaves a receipt for what it did.",
  },
  {
    id: "capture",
    slug: "verstack-offline-ai-inspections",
    org: "Verstack",
    meta: "Verstack · AI inspections",
    title: "AI inspections filmed in one walk, even with no signal",
    seoTitle: "Verstack: AI Property Inspections That Work Offline",
    description: "How I built a phone app that films inspections offline in SQLite-backed storage, resumes dropped uploads and syncs for AI review when signal returns.",
    keywords: ["offline property inspection app", "AI property inspection app", "offline-first mobile app", "offline sync with SQLite", "resumable video uploads", "video inspection app", "React Native offline uploads", "mobile app launch time"],
    size: "tall",
  },
  {
    id: "verstack",
    slug: "verstack-property-inspection-ai",
    org: "Verstack",
    meta: "Verstack · AI video analysis",
    title: "AI agent turning spatial data into real-world repairs",
    seoTitle: "Verstack: AI Property Inspection From Phone Video",
    description: "AI turns a phone walk-through of a rental unit into repair findings, each shown on the clearest frame, with a box only when a second check agrees.",
    keywords: ["AI property inspection", "phone video inspection", "repair findings from video", "AI damage detection", "inspection findings with evidence", "video analysis AI"],
    size: "wide",
  },
  {
    id: "experience",
    slug: "verstack-vendor-portal-no-login",
    org: "Verstack",
    meta: "Verstack · Customer experience",
    title: "No account for vendors, 48% less latency for managers",
    seoTitle: "Verstack: A Vendor Portal With No Login",
    description: "How I built a private link that lets repair vendors bid, book, send photos and bill without an account, and cut server latency by 48% in tests.",
    keywords: ["vendor portal without login", "property maintenance vendors", "vendor bid comparison", "customer experience engineering", "p95 latency reduction", "property management software"],
    size: "wide",
  },
  {
    id: "tca",
    slug: "revelate-trade-analytics",
    org: "Revelate",
    meta: "Revelate · 2019\u2060–\u20602022",
    title: "Analytics latency cut from 30 to 12 min",
    seoTitle: "Trade Analytics With Impala and Kudu: 30 to 12 Minutes",
    description: "How I helped cut trade analytics delivery at Revelate from 30 minutes to 12, across 200–400 million messages a day, with Impala, Kudu and Redis.",
    keywords: ["Impala Kudu query performance tuning", "trade analytics latency", "Kudu partitioning", "Redis cache for analytics queries", "market data pipeline NYSE NASDAQ TSX", "reduce analytics latency"],
    size: "small",
  },
  {
    id: "lookout",
    slug: "lookout-kafka-ingestion",
    org: "Lookout",
    meta: "Lookout · 2022\u2060–\u20602024",
    title: "$60K saved a year, with 55% less latency",
    seoTitle: "Lookout: Kafka Ingestion Redesign, $60K a Year Saved",
    description: "How I redesigned ingestion for 12 million phones as an event-driven Kafka pipeline with dead letter queues, saving $60K a year. Caching cut API latency 55%.",
    keywords: ["Kafka ingestion pipeline", "dead letter queue", "event-driven ingestion", "Kafka ingestion cost reduction", "phone telemetry ingestion", "API latency reduction", "Datadog monitoring"],
    size: "small",
  },
  {
    id: "dashboard",
    slug: "revelate-jquery-react-migration",
    org: "Revelate",
    meta: "Revelate · 2019\u2060–\u20602022",
    title: "Trading metrics, 7x faster and team by team",
    seoTitle: "Migrating a jQuery Metrics Dashboard to React",
    description: "How I rebuilt a trading metrics app from jQuery to React, with pagination and drag-and-drop columns. Load time fell from 40–70 seconds to under 10.",
    keywords: ["migrate jQuery app to React", "jQuery to React migration", "React dashboard pagination", "drag and drop table columns React", "slow dashboard load time", "custom team dashboards"],
    size: "small",
  },
  {
    id: "provenant",
    slug: "provenant-ai-audit-trail",
    org: "Provenant",
    meta: "Provenant · building",
    title: "Enforcing provenance in financial AI workflows",
    seoTitle: "Provenant: Provenance and Audit Trails for Finance AI",
    description: "An open-source provenance layer that ties the numbers an AI agent reports to their source, with evidence auditors can verify and replay. In development.",
    keywords: ["AI audit trail", "finance AI agents", "provenance layer", "replayable AI answers", "verifiable AI numbers", "hash-chained audit log"],
    size: "small",
  },
  {
    id: "fauxbooks",
    slug: "fauxbooks-synthetic-accounting-data",
    org: "Fauxbooks",
    meta: "Fauxbooks · building",
    title: "A whole company’s books, in one command",
    seoTitle: "Fauxbooks: Synthetic Accounting Data That Balances",
    description: "Open-source Go CLI that generates a month of synthetic books: ledger, bank statement, invoices and reports that reconcile, identical on every run.",
    keywords: ["synthetic accounting data generator", "synthetic general ledger test data", "balanced ledger test data", "bank statement reconciliation test data", "deterministic test data", "Go CLI"],
    size: "small",
  },
  {
    id: "sorbet",
    slug: "sorbet-usdc-freelancer-payments",
    org: "Sorbet",
    meta: "Sorbet",
    title: "A payments MVP in 8 weeks",
    seoTitle: "Sorbet: Freelancers Get Paid in USDC Through One Link",
    description: "Freelancers shared one payment link and got paid in USDC, settled on-chain through Circle. I led engineering and built the first version solo in 8 weeks.",
    keywords: ["freelancer payment link", "get paid in USDC", "USDC payments for freelancers", "Circle USDC settlement", "cross-border freelancer payments", "freelancer profile page"],
    size: "small",
  },
  {
    id: "syndic",
    slug: "syndic-mobile-coding-agents",
    org: "Syndic",
    meta: "Syndic · 2026",
    title: "An early bet on coding agents from your phone",
    seoTitle: "Syndic: Running Coding Agents From Your Phone",
    description: "An iPhone app and self-hosted server for handing work to Claude Code and Codex, then reviewing and merging it. Started in 2026, no longer in development.",
    keywords: ["run coding agents from phone", "Claude Code from phone", "Codex from phone", "self-hosted coding agent server", "review agent diff and merge", "coding agents git worktree"],
    size: "small",
  },
  {
    id: "blockunion",
    slug: "blockunion-review-rewards",
    org: "BlockUnion",
    meta: "BlockUnion · 2018",
    title: "Paid reviews, from idea to public beta",
    blurb: "People reviewed blockchain services and got paid in tokens. I designed and built the first version, from the servers to the smart contract rewards.",
    seoTitle: "BlockUnion: Paying Tokens for Blockchain Reviews",
    description: "Designed and built the first version of a reputation platform that paid reviewers in tokens. It launched as a public beta on Ethereum, running on AWS.",
    keywords: ["blockchain service reviews paid in tokens", "review rewards platform", "Ethereum smart contract rewards", "blockchain reputation platform", "token rewards for reviews", "public beta"],
  },
  {
    id: "mtm",
    slug: "mtm-student-funding",
    org: "MTM",
    meta: "MTM",
    title: "A student funding app, from idea to build-ready plan",
    blurb: "A startup wanted to help students find scholarships, grants and loans. I turned the idea into a full plan: the system, the API, security and releases.",
    seoTitle: "Student Funding App: Architecture Plan for a Startup",
    description: "Architecture for a startup helping students find scholarships, grants and loans: diagrams, API design, storage, security and release plans, ready to build.",
    keywords: ["scholarship finder app architecture", "student funding platform", "scholarships grants and loans", "startup architecture plan", "API design", "storage security and release plans"],
  },
];

export const workPath = (work: Work) => `/works/${work.slug}`;

/** Path of a work by id, for links between works. */
export const workPathById = (id: CaseId) => workPath(WORKS.find((work) => work.id === id)!);
