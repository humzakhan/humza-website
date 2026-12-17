import type { CSSProperties, ReactNode } from "react";
import { type MetaFunction, Link } from "react-router";
import { absoluteUrl } from "~/lib/blog";
import { PERSON_ID, WEBSITE_ID, jsonLd, ogImage, pageMeta } from "~/lib/seo";
import { Bento } from "~/components/works/Bento";
import { AgentAsk, AgentPhone, Animated, BeforeAfter, DraggedColumn, EightWeeks, OneCommand, TracedNumber, Stats, UnitWalk, VideoFrames } from "~/components/works/Figures";
import { OpenSourceTools } from "~/components/works/OpenSourceTools";
import type { TileSize } from "~/lib/bento";
import { WORKS, workPath, type CaseId, type Work } from "~/lib/works";
import "~/styles/works.css";

export const meta: MetaFunction = () => [
  ...pageMeta({
    path: "/works",
    title: "Engineering Case Studies: AI, Data & Fintech | Humza Khan",
    description:
      "Projects by Humza Khan, an AI engineer in Montréal: agent safeguards, LLM evaluation, trade analytics at 200–400M msgs/day, and open-source Go tools.",
    keywords: ["engineering case studies", "AI agents", "data pipelines", "trade analytics latency", "Kafka ingestion", "open-source Go tools", "AI engineer portfolio"],
    image: ogImage("works", "Works by Humza Khan: Things I built, and what changed."),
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
      itemListElement: WORKS.map((work, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: work.title,
        url: absoluteUrl(workPath(work)),
        description: work.description,
      })),
    },
    inLanguage: "en-CA",
  }),
];

// Small drawings that back up each tile's outcome.
const FIGURES: Partial<Record<CaseId, ReactNode>> = {
  agent: <Animated><AgentAsk /></Animated>,
  capture: <UnitWalk />,
  verstack: <VideoFrames />,
  experience: <Stats stats={[{ value: "0", label: "vendor accounts" }, { value: "1", label: "link for the whole job" }, { value: "30 sec", label: "to undo a choice" }]} />,
  tca: <BeforeAfter before="30 min" after="12 min" share={40} />,
  lookout: <BeforeAfter before="Before" after="55% less" share={45} />,
  dashboard: <DraggedColumn rows={1} />,
  syndic: <AgentPhone />,
  provenant: <TracedNumber />,
  fauxbooks: <OneCommand />,
  sorbet: <EightWeeks />,
};

const TILES = WORKS.filter((work): work is Work & { size: TileSize } => Boolean(work.size));
const LIST = WORKS.filter((work) => !work.size);

function WorkTitle({ work }: { work: Work }) {
  return (
    <h2>
      <Link to={workPath(work)}>{work.title}</Link>
    </h2>
  );
}

function WorkTile({ work, style }: { work: Work; style: CSSProperties }) {
  return (
    <article className={`work tile tile--${work.size}${work.solid ? " tile--solid" : ""}`} style={style}>
      <WorkTitle work={work} />
      <p className="work-meta">{work.meta}</p>
      {work.blurb && <p className="tile-blurb">{work.blurb}</p>}
      <div className="tile-figure" aria-hidden="true">{FIGURES[work.id]}</div>
    </article>
  );
}

export default function Works() {
  return (
    <div className="works-page">
      <header className="works-header">
        <h1>Things I built, and what changed.</h1>
      </header>

      <Bento items={TILES}>
        {(work, style) => <WorkTile work={work} style={style} key={work.id} />}
      </Bento>

      <div className="work-more">
        <div className="work-list">
          {LIST.map((work) => (
            <article className="work" key={work.id}>
              <WorkTitle work={work} />
              <p className="work-meta">{work.meta}</p>
              {work.blurb && <p className="list-blurb">{work.blurb}</p>}
            </article>
          ))}
        </div>
        <OpenSourceTools />
      </div>

      <footer className="footer">
        <span className="footer-copyright">© 2026 <a href="mailto:hello@humza.io">Humza Khan</a></span>
      </footer>
    </div>
  );
}
