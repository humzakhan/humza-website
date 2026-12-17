import type { ReactNode } from "react";
import { type MetaFunction, Link } from "react-router";
import { PERSON_ID, WEBSITE_ID, jsonLd, pageMeta } from "~/lib/seo";
import { AsciiBackground } from "~/components/AsciiBackground";
import { Clock } from "~/components/Clock";
import { ThemeToggle } from "~/components/ThemeToggle";
import type { CaseId } from "~/components/works/caseStudies";
import { AgentPhone, EightWeeks, IssuesCaught, TracedNumber } from "~/components/works/Figures";
import { OpenSourceTools } from "~/components/works/OpenSourceTools";
import { WORKS, workPath, type Work } from "~/lib/works";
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

// Every tile shows its project in a different way, and only Verstack moves.
const FIGURES: Partial<Record<CaseId, ReactNode>> = {
  verstack: <IssuesCaught />,
  tca: <><s>30 min</s><strong>12 min</strong></>,
  lookout: <strong>$60K</strong>,
  syndic: <AgentPhone />,
  provenant: <TracedNumber />,
  sorbet: <EightWeeks />,
};

const TILES = WORKS.filter(({ id }) => FIGURES[id]);
const LIST = WORKS.filter(({ id }) => !FIGURES[id]);

function WorkTile({ work }: { work: Work }) {
  const { id, title, number, meta } = work;
  return (
    <article className={`work work--${id}`}>
      <h2>
        <Link to={workPath(work)}>
          {number && <span className="sr-only">{number} </span>}
          {title}
        </Link>
      </h2>
      <p className="work-meta">{meta}</p>
      {FIGURES[id] && <div className="work-figure" aria-hidden="true">{FIGURES[id]}</div>}
      {id === "verstack" && (
        <p className="work-blurb">A phone walk-through becomes repair findings with evidence. Pilot result.</p>
      )}
    </article>
  );
}

export default function Works() {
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

        <div className="work-row">
          {TILES.map((work) => <WorkTile work={work} key={work.id} />)}
        </div>

        <div className="work-more">
          <div className="work-list">
            {LIST.map((work) => <WorkTile work={work} key={work.id} />)}
          </div>
          <OpenSourceTools />
        </div>

        <footer className="footer">
          <span className="footer-copyright">© 2026 <a href="mailto:hello@humza.io">Humza Khan</a></span>
        </footer>

      </div>
    </div>
  );
}
