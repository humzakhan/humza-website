import type { TileSize } from "~/lib/bento";

export type CaseId =
  | "verstack"
  | "tca"
  | "dashboard"
  | "lookout"
  | "sorbet"
  | "syndic"
  | "provenant"
  | "fauxbooks"
  | "finlab"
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
  description: string;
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
    id: "verstack",
    slug: "verstack-issue-detection",
    org: "Verstack",
    meta: "Verstack · 2025–now",
    title: "92% of issues caught, up from 79%",
    description: "AI that turns a phone walk-through of a rental unit into repair findings with evidence.",
    size: "large",
    blurb: "A phone walk-through becomes repair findings with evidence. Pilot result.",
  },
  {
    id: "tca",
    slug: "revelate-trade-analytics",
    org: "Revelate",
    meta: "Revelate · 2019\u2060–\u20602022",
    title: "Analytics latency cut from 30 to 12 min",
    description: "How Humza Khan helped cut trade analytics delivery from 30 minutes to 12 at Revelate, over 200–400M messages a day from NYSE, NASDAQ and TSX.",
    size: "small",
    solid: true,
  },
  {
    id: "lookout",
    slug: "lookout-device-ingestion",
    org: "Lookout",
    meta: "Lookout · 2022\u2060–\u20602024",
    title: "$60K saved a year, with 55% less latency",
    description: "How Humza Khan redesigned the ingestion service behind 12 million phones at Lookout, saving $60K a year, and helped cut API latency by 55%.",
    size: "small",
  },
  {
    id: "dashboard",
    slug: "revelate-metrics-dashboard",
    org: "Revelate",
    meta: "Revelate · 2019\u2060–\u20602022",
    title: "Trading metrics, 7x faster and team by team",
    description: "How Humza Khan rebuilt a jQuery metrics app in React at Revelate, cutting load times from 40–70 seconds to under 10 and letting each team build its own view.",
    size: "wide",
  },
  {
    id: "provenant",
    slug: "provenant",
    org: "Provenant",
    meta: "Provenant · building",
    title: "Enforcing provenance in financial AI workflows",
    description: "A provenance layer for finance workflows, with evidence you can verify and replay.",
    size: "small",
  },
  {
    id: "fauxbooks",
    slug: "fauxbooks-synthetic-accounting-data",
    org: "Fauxbooks",
    meta: "Fauxbooks · building",
    title: "A whole company’s books, in one command",
    description: "An open-source Go CLI that generates synthetic accounting data that reconciles.",
    size: "small",
  },
  {
    id: "sorbet",
    slug: "sorbet-payments-mvp",
    org: "Sorbet",
    meta: "Sorbet",
    title: "A payments MVP in 8 weeks",
    description: "A payments MVP that let freelancers get paid through one link, settled in USDC.",
    size: "small",
  },
  {
    id: "syndic",
    slug: "syndic",
    org: "Syndic",
    meta: "Syndic · 2026",
    title: "An early bet on coding agents from your phone",
    description: "How Humza Khan built a phone app for running coding agents on your own server in 2026, and why the project ended.",
    size: "small",
  },
  {
    id: "finlab",
    slug: "statement-extraction",
    org: "Extraction",
    meta: "Extraction · building",
    title: "Bank statements read without leaving your machine",
    description: "Fine-tuning small open models to read bilingual bank statements locally.",
  },
  {
    id: "blockunion",
    slug: "blockunion-review-rewards",
    org: "BlockUnion",
    meta: "BlockUnion · 2018",
    title: "Paid reviews, from idea to public beta",
    description: "The first version of a reputation platform that rewarded reviews with tokens.",
  },
  {
    id: "mtm",
    slug: "mtm-student-funding",
    org: "MTM",
    meta: "MTM",
    title: "A student funding app, from idea to build-ready plan",
    description: "Platform architecture for a startup making scholarships, grants and loans easier to find.",
  },
];

export const workPath = (work: Work) => `/works/${work.slug}`;
