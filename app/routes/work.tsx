import type { ComponentType } from "react";
import { Link } from "react-router";
import { AsciiBackground } from "~/components/AsciiBackground";
import { Clock } from "~/components/Clock";
import { ThemeToggle } from "~/components/ThemeToggle";
import { BlockUnionPage } from "~/components/works/BlockUnionPage";
import { FauxbooksPage } from "~/components/works/FauxbooksPage";
import { LookoutPage } from "~/components/works/LookoutPage";
import { MetricsDashboardPage } from "~/components/works/MetricsDashboardPage";
import { MtmPage } from "~/components/works/MtmPage";
import { ProvenantPage } from "~/components/works/ProvenantPage";
import { SorbetPage } from "~/components/works/SorbetPage";
import { StatementPage } from "~/components/works/StatementPage";
import { SyndicPage } from "~/components/works/SyndicPage";
import { TradeAnalyticsPage } from "~/components/works/TradeAnalyticsPage";
import { VerstackPage } from "~/components/works/VerstackPage";
import { absoluteUrl } from "~/lib/blog";
import { PERSON_ID, jsonLd, ogImage, pageMeta } from "~/lib/seo";
import { WORKS, workPath, type CaseId } from "~/lib/works";
import type { Route } from "./+types/work";
import "~/styles/works.css";
import "~/styles/work.css";

const PAGES: Record<CaseId, ComponentType> = {
  verstack: VerstackPage,
  tca: TradeAnalyticsPage,
  lookout: LookoutPage,
  dashboard: MetricsDashboardPage,
  syndic: SyndicPage,
  provenant: ProvenantPage,
  sorbet: SorbetPage,
  fauxbooks: FauxbooksPage,
  finlab: StatementPage,
  blockunion: BlockUnionPage,
  mtm: MtmPage,
};

export function loader({ params }: Route.LoaderArgs) {
  const index = WORKS.findIndex(({ slug }) => slug === params.slug);
  if (index === -1) throw new Response("Not Found", { status: 404 });
  return { work: WORKS[index], next: WORKS[(index + 1) % WORKS.length] };
}

const REPOS: Partial<Record<CaseId, string>> = {
  provenant: "https://github.com/humzakhan/provenant",
  fauxbooks: "https://github.com/humzakhan/fauxbooks",
};

export const meta: Route.MetaFunction = ({ loaderData }) => {
  if (!loaderData) return [];
  const { work } = loaderData;
  const path = workPath(work);
  const url = absoluteUrl(path);
  const image = ogImage(`works/${work.id}`, `${work.org}: ${work.title}`);
  const repo = REPOS[work.id];

  return [
    ...pageMeta({
      path,
      title: work.seoTitle,
      socialTitle: `${work.org}: ${work.title} | Humza Khan`,
      description: work.description,
      keywords: work.keywords,
      image,
      type: "article",
    }),
    jsonLd(
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
          { "@type": "ListItem", position: 2, name: "Works", item: absoluteUrl("/works") },
          { "@type": "ListItem", position: 3, name: work.title, item: url },
        ],
      },
      {
        "@type": repo ? "SoftwareSourceCode" : "CreativeWork",
        "@id": `${url}#work`,
        url,
        mainEntityOfPage: url,
        name: work.title,
        description: work.description,
        keywords: work.keywords,
        image: image.url,
        author: { "@id": PERSON_ID },
        creator: { "@id": PERSON_ID },
        ...(repo && { codeRepository: repo, programmingLanguage: "Go" }),
      },
    ),
  ];
};

export default function WorkPage({ loaderData }: Route.ComponentProps) {
  const { work, next } = loaderData;
  const Page = PAGES[work.id];

  return (
    <div className="works-page work-page">
      <AsciiBackground />
      <div className="content">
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

        <Link className="work-back" to="/works">← Works</Link>
        <main>
          <Page />
        </main>

        <Link className="work-next" to={workPath(next)}>
          <span>Next: {next.org}</span>
          {next.title} →
        </Link>

        <footer className="footer">
          <span className="footer-copyright">© 2026 <a href="mailto:hello@humza.io">Humza Khan</a></span>
        </footer>
      </div>
    </div>
  );
}
