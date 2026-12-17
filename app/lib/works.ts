import type { CaseId } from "~/components/works/caseStudies";

export interface Work {
  id: CaseId;
  /** Page lives at /works/<slug>. */
  slug: string;
  name: string;
  /** \u2060 keeps a date range on one line. */
  meta: string;
  title: string;
  /** Number drawn large on the works page, so its title there leaves it out. */
  number?: string;
  description: string;
}

/** Most to least impact. "Next" on each page follows this order. */
export const WORKS: Work[] = [
  {
    id: "verstack",
    slug: "verstack",
    name: "Verstack",
    meta: "Verstack · 2025–now",
    number: "92%",
    title: "of issues caught, up from 79%",
    description: "AI that turns a phone walk-through of a rental unit into repair findings with evidence.",
  },
  {
    id: "tca",
    slug: "revelate",
    name: "Revelate",
    meta: "Revelate · 2019\u2060–\u20602022",
    number: "12 minutes, down from 30,",
    title: "to deliver trade analytics",
    description: "How Humza Khan helped cut trade analytics delivery from 30 minutes to 12 at Revelate, over 200–400M messages a day from NYSE, NASDAQ and TSX.",
  },
  {
    id: "lookout",
    slug: "lookout",
    name: "Lookout",
    meta: "Lookout · 2022\u2060–\u20602024",
    number: "$60K",
    title: "saved a year, with 55% less latency",
    description: "Redesigning the ingestion service behind 12 million mobile devices at Lookout.",
  },
  {
    id: "syndic",
    slug: "syndic",
    name: "Syndic",
    meta: "Syndic · live",
    title: "Run coding agents from your phone",
    description: "A mobile-first control plane for AI coding agents, on the subscriptions you already pay for.",
  },
  {
    id: "provenant",
    slug: "provenant",
    name: "Provenant",
    meta: "Provenant · building",
    title: "Every number comes with its source",
    description: "A provenance layer for finance workflows, with evidence you can verify and replay.",
  },
  {
    id: "sorbet",
    slug: "sorbet",
    name: "Sorbet",
    meta: "Sorbet",
    title: "A payments MVP in 8 weeks",
    description: "A payments MVP that let freelancers get paid through one link, settled in USDC.",
  },
  {
    id: "fauxbooks",
    slug: "fauxbooks",
    name: "Fauxbooks",
    meta: "Fauxbooks · building",
    title: "Test books that balance",
    description: "An open-source Go CLI that generates synthetic accounting data that reconciles.",
  },
  {
    id: "finlab",
    slug: "statement-extraction",
    name: "Extraction",
    meta: "Extraction · building",
    title: "Bank statements, read on your own machine",
    description: "Fine-tuning small open models to read bilingual bank statements locally.",
  },
  {
    id: "blockunion",
    slug: "blockunion",
    name: "BlockUnion",
    meta: "BlockUnion · 2018",
    title: "Rewards for honest reviews",
    description: "The first version of a reputation platform that rewarded reviews with tokens.",
  },
  {
    id: "mtm",
    slug: "mtm",
    name: "MTM",
    meta: "MTM",
    title: "Student funding, easier to find",
    description: "Platform architecture for a startup making scholarships, grants and loans easier to find.",
  },
];

export const workPath = (work: Work) => `/works/${work.slug}`;
export const fullTitle = (work: Work) => [work.number, work.title].filter(Boolean).join(" ");
