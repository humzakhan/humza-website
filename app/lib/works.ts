import type { CaseId } from "~/components/works/caseStudies";
import type { TileSize } from "~/lib/bento";

export interface Work {
  id: CaseId;
  /** Page lives at /works/<slug>. A company can have several works, so client
   *  and employer work is <company>-<project>. My own products use their name. */
  slug: string;
  /** Company or product. Several works can share one. */
  org: string;
  /** \u2060 keeps a date range on one line. */
  meta: string;
  title: string;
  /** Number drawn large on the works page, so its title there leaves it out. */
  number?: string;
  description: string;
  /** Tile size on the works page. Leave it out to show the work in the list.
   *  A tile needs a drawing (FIGURES in routes/works.tsx) or a stat, or it looks empty. */
  size?: TileSize;
  /** Drawn large on the tile when the work has no drawing of its own. */
  stat?: { value: string; from?: string };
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
    number: "92%",
    title: "of issues caught, up from 79%",
    description: "AI that turns a phone walk-through of a rental unit into repair findings with evidence.",
    size: "large",
    blurb: "A phone walk-through becomes repair findings with evidence. Pilot result.",
  },
  {
    id: "tca",
    slug: "revelate-trade-analytics",
    org: "Revelate",
    meta: "Revelate · 2019\u2060–\u20602022",
    number: "12 minutes, down from 30,",
    title: "to deliver trade analytics",
    description: "How Humza Khan helped cut trade analytics delivery from 30 minutes to 12 at Revelate, over 200–400M messages a day from NYSE, NASDAQ and TSX.",
    size: "small",
    stat: { value: "12 min", from: "30 min" },
    solid: true,
  },
  {
    id: "lookout",
    slug: "lookout-device-ingestion",
    org: "Lookout",
    meta: "Lookout · 2022\u2060–\u20602024",
    number: "$60K",
    title: "saved a year, with 55% less latency",
    description: "Redesigning the ingestion service behind 12 million mobile devices at Lookout.",
    size: "small",
    stat: { value: "$60K" },
  },
  {
    id: "dashboard",
    slug: "revelate-metrics-dashboard",
    org: "Revelate",
    meta: "Revelate · 2019\u2060–\u20602022",
    title: "A metrics dashboard in under 10 seconds, not 70",
    description: "How Humza Khan rebuilt a jQuery metrics app in React at Revelate, cutting load times from 40–70 seconds to under 10 and letting each team build its own view.",
    size: "wide",
  },
  {
    id: "syndic",
    slug: "syndic",
    org: "Syndic",
    meta: "Syndic · live",
    title: "Run coding agents from your phone",
    description: "A mobile-first control plane for AI coding agents, on the subscriptions you already pay for.",
    size: "tall",
  },
  {
    id: "provenant",
    slug: "provenant",
    org: "Provenant",
    meta: "Provenant · building",
    title: "Every number comes with its source",
    description: "A provenance layer for finance workflows, with evidence you can verify and replay.",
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
    id: "fauxbooks",
    slug: "fauxbooks",
    org: "Fauxbooks",
    meta: "Fauxbooks · building",
    title: "Test books that balance",
    description: "An open-source Go CLI that generates synthetic accounting data that reconciles.",
  },
  {
    id: "finlab",
    slug: "statement-extraction",
    org: "Extraction",
    meta: "Extraction · building",
    title: "Bank statements, read on your own machine",
    description: "Fine-tuning small open models to read bilingual bank statements locally.",
  },
  {
    id: "blockunion",
    slug: "blockunion-review-rewards",
    org: "BlockUnion",
    meta: "BlockUnion · 2018",
    title: "Rewards for honest reviews",
    description: "The first version of a reputation platform that rewarded reviews with tokens.",
  },
  {
    id: "mtm",
    slug: "mtm-student-funding",
    org: "MTM",
    meta: "MTM",
    title: "Student funding, easier to find",
    description: "Platform architecture for a startup making scholarships, grants and loans easier to find.",
  },
];

export const workPath = (work: Work) => `/works/${work.slug}`;
export const fullTitle = (work: Work) => [work.number, work.title].filter(Boolean).join(" ");
