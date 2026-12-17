import { useEffect, useRef, useState, type ReactNode } from "react";
import { type MetaFunction, Link } from "react-router";
import { PERSON_ID, WEBSITE_ID, jsonLd, pageMeta } from "~/lib/seo";
import { AsciiBackground } from "~/components/AsciiBackground";
import { Clock } from "~/components/Clock";
import { ThemeToggle } from "~/components/ThemeToggle";
import { CASE_STUDIES, type CaseId } from "~/components/works/caseStudies";
import { IngestionFigure, SketchFigure, TradeFigure, VerstackFigure } from "~/components/works/Figures";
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
  figure: ReactNode;
  blurb?: string;
}

// Rows run from most to least impact, and each row is drawn smaller than the
// one above it. Only the first two rows have measured results, so only those
// figures are animated.
const ROWS: { size: "lead" | "major" | "minor" | "small"; works: Work[] }[] = [
  {
    size: "lead",
    works: [
      {
        id: "verstack",
        title: "Catching 92% of issues, up from 79%",
        meta: "Verstack · 2025–now",
        blurb: "AI that turns a phone walk-through into repair findings with evidence. Pilot result.",
        figure: <VerstackFigure />,
      },
    ],
  },
  {
    size: "major",
    works: [
      {
        id: "tca",
        title: "Trade analytics in 12 minutes, not 30",
        meta: "Revelate · 2019–2022",
        figure: <TradeFigure />,
      },
      {
        id: "lookout",
        title: "55% less latency, $60K a year saved",
        meta: "Lookout · 2022–2024",
        figure: <IngestionFigure />,
      },
    ],
  },
  {
    size: "minor",
    works: [
      { id: "sorbet", title: "Nothing to MVP in 8 weeks", meta: "Sorbet", figure: <SketchFigure name="sorbet" /> },
      { id: "syndic", title: "Coding agents from your phone", meta: "Syndic · live", figure: <SketchFigure name="syndic" /> },
      { id: "provenant", title: "A source for every number", meta: "Provenant · building", figure: <SketchFigure name="provenant" /> },
    ],
  },
  {
    size: "small",
    works: [
      { id: "fauxbooks", title: "Test books that balance", meta: "Fauxbooks · building", figure: <SketchFigure name="fauxbooks" /> },
      { id: "finlab", title: "Bank statements, read locally", meta: "Extraction · building", figure: <SketchFigure name="finlab" /> },
      { id: "blockunion", title: "Rewards for honest reviews", meta: "BlockUnion · 2018", figure: <SketchFigure name="blockunion" /> },
      { id: "mtm", title: "Student funding, easier to find", meta: "MTM", figure: <SketchFigure name="mtm" /> },
    ],
  },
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

        {ROWS.map(({ size, works }) => (
          <section className="work-section" key={size}>
            <div className={`work-row work-row--${size}`}>
              {works.map(({ id, title, meta, blurb, figure }) => (
                <article className="work" key={id}>
                  <div className="work-figure" aria-hidden="true">{figure}</div>
                  <div className="work-text">
                    <h2>
                      <button
                        id={`open-${id}`}
                        type="button"
                        aria-expanded={openCase === id}
                        aria-controls={`case-${id}`}
                        onClick={() => setOpenCase(openCase === id ? null : id)}
                      >
                        {title}
                      </button>
                    </h2>
                    <p className="work-meta">{meta}</p>
                    {blurb && <p className="work-blurb">{blurb}</p>}
                    {size === "lead" && <div className="work-more" aria-hidden="true">Read how I built it →</div>}
                  </div>
                </article>
              ))}
            </div>

            {works.map(({ id }) => (
              <div
                className="case"
                id={`case-${id}`}
                key={id}
                hidden={openCase !== id}
                ref={openCase === id ? panelRef : undefined}
              >
                <button className="case-close" type="button" onClick={() => closeCase(id)} aria-label="Close case study">×</button>
                {CASE_STUDIES[id]}
              </div>
            ))}
          </section>
        ))}

        <OpenSourceTools />

        <footer className="footer">
          <span className="footer-copyright">© 2026 <a href="mailto:hello@humza.io">Humza Khan</a></span>
        </footer>

      </div>
    </div>
  );
}
