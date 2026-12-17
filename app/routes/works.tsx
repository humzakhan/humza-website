import { useEffect, useRef, useState, type ReactNode } from "react";
import { type MetaFunction, Link } from "react-router";
import { PERSON_ID, WEBSITE_ID, jsonLd, pageMeta } from "~/lib/seo";
import { AsciiBackground } from "~/components/AsciiBackground";
import { Clock } from "~/components/Clock";
import { ThemeToggle } from "~/components/ThemeToggle";
import { CASE_STUDIES, type CaseId } from "~/components/works/caseStudies";
import { AgentPhone, EightWeeks, IssuesCaught, TracedNumber } from "~/components/works/Figures";
import { OpenSourceTools } from "~/components/works/OpenSourceTools";
import "~/styles/works.css";

export const meta: MetaFunction = () => [
  ...pageMeta({
    path: "/works",
    title: "Works: AI Agents, Evals & Data Systems | Humza Khan",
    description:
      "Projects by Humza Khan, an AI engineer in Montréal: agent safeguards, LLM evaluation, trade analytics at 200–400M msgs/day, and open-source Go tools.",
  }),
  jsonLd({
    "@type": "CollectionPage",
    "@id": "https://humza.io/works#page",
    url: "https://humza.io/works",
    name: "Works",
    description:
      "Projects by Humza Khan, an AI engineer in Montréal: agent safeguards, LLM evaluation, trade analytics, and open-source Go tools.",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": PERSON_ID },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Real-Time Trade Analytics", description: "Sub-15-minute analytics over every trade on NYSE, NASDAQ, and TSX." },
        { "@type": "ListItem", position: 2, name: "Ingestion Redesign", description: "Rebuilt the pipeline feeding a mobile security graph for 12M devices." },
        { "@type": "ListItem", position: 3, name: "Crypto-Native Payments", description: "A neobank MVP that let freelancers get paid through a single link, settled on-chain in USDC." },
        { "@type": "ListItem", position: 4, name: "Verstack", url: "https://verstack.ai", description: "Inspection and maintenance coordination for residential property operators, with AI findings pinned to room, time and video frame." },
        { "@type": "ListItem", position: 5, name: "Syndic", url: "https://syndic.dev", description: "Mobile control plane for AI coding agents, running on the subscriptions you already pay for." },
        {
          "@type": "ListItem",
          position: 6,
          item: {
            "@type": "SoftwareSourceCode",
            name: "Provenant",
            description: "Provenance for finance workflows, with evidence you can verify and replay.",
            codeRepository: "https://github.com/humzakhan/provenant",
            programmingLanguage: "Go",
          },
        },
        {
          "@type": "ListItem",
          position: 7,
          item: {
            "@type": "SoftwareSourceCode",
            name: "Fauxbooks",
            description: "Deterministic, reconcilable synthetic double-entry accounting datasets.",
            codeRepository: "https://github.com/humzakhan/fauxbooks",
            programmingLanguage: "Go",
          },
        },
        { "@type": "ListItem", position: 8, name: "Fine-Tuned Statement Extraction", description: "Fine-tuning small open models to read bilingual bank statements." },
        { "@type": "ListItem", position: 9, name: "BlockUnion Architecture", description: "First-version architecture and platform build for a token-incentivized reputation network." },
        { "@type": "ListItem", position: 10, name: "MTM Infrastructure Strategy", description: "Platform architecture for a student opportunity app connecting qualified students to scholarships, grants, and loans." },
      ],
    },
    inLanguage: "en-CA",
  }),
];

interface Work {
  id: CaseId;
  title: string;
  meta: string;
  blurb?: string;
  // The number drawn large in the tile. `spoken` puts it back in the title for
  // screen readers and the Markdown version, which skip the figure.
  spoken?: string;
  figure?: ReactNode;
}

// \u2060 keeps a date range on one line.
// Rows run from most to least impact. Every tile shows its project in a
// different way, and only Verstack moves.
const ROWS: Work[][] = [
  [
    {
      id: "verstack",
      spoken: "92%",
      title: "of issues caught, up from 79%",
      meta: "Verstack · 2025–now",
      blurb: "A phone walk-through becomes repair findings with evidence. Pilot result.",
      figure: <IssuesCaught />,
    },
    {
      id: "tca",
      spoken: "12 minutes, down from 30,",
      title: "to deliver trade analytics",
      meta: "Revelate · 2019\u2060–\u20602022",
      figure: <><s>30 min</s><strong>12 min</strong></>,
    },
    {
      id: "lookout",
      spoken: "$60K",
      title: "saved a year, with 55% less latency",
      meta: "Lookout · 2022\u2060–\u20602024",
      figure: <strong>$60K</strong>,
    },
  ],
  [
    { id: "syndic", title: "Run coding agents from your phone", meta: "Syndic · live", figure: <AgentPhone /> },
    { id: "provenant", title: "Every number comes with its source", meta: "Provenant · building", figure: <TracedNumber /> },
  ],
  [{ id: "sorbet", title: "A payments MVP in 8 weeks", meta: "Sorbet", figure: <EightWeeks /> }],
];

const MORE_WORK: Work[] = [
  { id: "fauxbooks", title: "Test books that balance", meta: "Fauxbooks · building" },
  { id: "finlab", title: "Bank statements, read on your own machine", meta: "Extraction · building" },
  { id: "blockunion", title: "Rewards for honest reviews", meta: "BlockUnion · 2018" },
  { id: "mtm", title: "Student funding, easier to find", meta: "MTM" },
];

export default function Works() {
  const [openCase, setOpenCase] = useState<CaseId | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  function closeCase(id: CaseId) {
    setOpenCase(null);
    document.getElementById(`open-${id}`)?.focus();
  }

  useEffect(() => {
    if (!openCase) return;

    const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
    panelRef.current?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" && openCase) closeCase(openCase);
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [openCase]);

  function renderWork({ id, title, spoken, meta, blurb, figure }: Work) {
    return (
      <article className={`work work--${id}`} key={id}>
        <h2>
          <button
            id={`open-${id}`}
            type="button"
            aria-expanded={openCase === id}
            aria-controls={`case-${id}`}
            onClick={() => setOpenCase(openCase === id ? null : id)}
          >
            {spoken && <span className="sr-only">{spoken} </span>}
            {title}
          </button>
        </h2>
        <p className="work-meta">{meta}</p>
        {figure && <div className="work-figure" aria-hidden="true">{figure}</div>}
        {blurb && <p className="work-blurb">{blurb}</p>}
      </article>
    );
  }

  function renderCase({ id }: Work) {
    return (
      <div
        className="case"
        id={`case-${id}`}
        key={`case-${id}`}
        hidden={openCase !== id}
        ref={openCase === id ? panelRef : undefined}
      >
        <button className="case-close" type="button" onClick={() => closeCase(id)} aria-label="Close case study">×</button>
        {CASE_STUDIES[id]}
      </div>
    );
  }

  return (
    <div className="works-page">
      <AsciiBackground />
      <div className="content">

        {/* Nav */}
        <nav className="nav">
          <Link className="nav-name" to="/" style={{ textDecoration: "none", color: "var(--ink)" }}>
            humza k<span className="nav-dot">.</span>
          </Link>
          <div className="nav-links">
            <Link to="/">home</Link>
            <Link to="/works" className="active">works</Link>
            <Link to="/resume">resume</Link>
            <a href="/blog/">blog</a>
            <Clock />
            <ThemeToggle />
          </div>
        </nav>

        <header className="works-header">
          <h1>Things I built, and what changed.</h1>
        </header>

        {ROWS.map((works) => (
          <section className="work-section" key={works[0].id}>
            <div className="work-row">{works.map(renderWork)}</div>
            {works.map(renderCase)}
          </section>
        ))}

        <div className="work-more">
          <section className="work-list">
            {MORE_WORK.map((work) => (
              <div key={work.id}>
                {renderWork(work)}
                {renderCase(work)}
              </div>
            ))}
          </section>
          <OpenSourceTools />
        </div>

        <footer className="footer">
          <span className="footer-copyright">© 2026 <a href="mailto:hello@humza.io">Humza Khan</a></span>
        </footer>

      </div>
    </div>
  );
}
