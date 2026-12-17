import type { ComponentType } from "react";
import { Link } from "react-router";
import { AsciiBackground } from "~/components/AsciiBackground";
import { Clock } from "~/components/Clock";
import { ThemeToggle } from "~/components/ThemeToggle";
import { CASE_STUDIES, type CaseId } from "~/components/works/caseStudies";
import { MetricsDashboardPage } from "~/components/works/MetricsDashboardPage";
import { TradeAnalyticsPage } from "~/components/works/TradeAnalyticsPage";
import { pageMeta } from "~/lib/seo";
import { WORKS, fullTitle, workPath } from "~/lib/works";
import type { Route } from "./+types/work";
import "~/styles/works.css";
import "~/styles/work.css";

// Projects with a designed page. The rest show their original write-up.
const PAGES: Partial<Record<CaseId, ComponentType>> = {
  tca: TradeAnalyticsPage,
  dashboard: MetricsDashboardPage,
};

export function loader({ params }: Route.LoaderArgs) {
  const index = WORKS.findIndex(({ slug }) => slug === params.slug);
  if (index === -1) throw new Response("Not Found", { status: 404 });
  return { work: WORKS[index], next: WORKS[(index + 1) % WORKS.length] };
}

export const meta: Route.MetaFunction = ({ loaderData }) =>
  loaderData
    ? pageMeta({
        path: workPath(loaderData.work),
        title: `${loaderData.work.org}: ${fullTitle(loaderData.work)} | Humza Khan`,
        description: loaderData.work.description,
        type: "article",
      })
    : [];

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
          {Page ? (
            <Page />
          ) : (
            <>
              <header className="work-header">
                <h1>{fullTitle(work)}</h1>
                <p className="work-meta">{work.meta}</p>
              </header>
              {CASE_STUDIES[work.id]}
            </>
          )}
        </main>

        <Link className="work-next" to={workPath(next)}>
          <span>Next: {next.org}</span>
          {fullTitle(next)} →
        </Link>

        <footer className="footer">
          <span className="footer-copyright">© 2026 <a href="mailto:hello@humza.io">Humza Khan</a></span>
        </footer>
      </div>
    </div>
  );
}
