import type { ReactNode } from "react";
import { Link } from "react-router";
import { Animated, Stats, type Stat } from "./Figures";
import { Steps, type Step } from "./Steps";

interface Fact { label: string; text: ReactNode }

interface Items { title: string; items: { title: string; to?: string; text: string }[] }

interface Props {
  /** The outcome. It is the biggest thing on the page. */
  title: string;
  /** One line under the title. */
  tagline?: string;
  /** A small drawing of that outcome, beside the title. */
  hero: ReactNode;
  heroClass?: string;
  /** <Tenure> when the dates are known, <Role> when they aren't. */
  role: ReactNode;
  link?: { href: string; label: string };
  /** Up to three numbers, under the title. */
  stats?: Stat[];
  facts: Fact[];
  /** What it meant for the people who used it. `lead` is set larger. */
  outcome: { label: string; lead: string; text: ReactNode };
  stepsTitle?: string;
  steps: Step[];
  /** Short points after the steps, such as what I left out. */
  notes?: Items;
  /** What I added (wrapped in <mark>), or where the work stands now. */
  credit: { title: string; text: ReactNode };
  also?: Items;
  stack: string;
}

function ItemsSection({ title, items }: Items) {
  return (
    <section className="work-section">
      <h2>{title}</h2>
      <div className="work-also">
        {items.map((item) => (
          <div key={item.title}>
            <h3>{item.to ? <Link to={item.to}>{item.title} →</Link> : item.title}</h3>
            <p>{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/** The format every project page shares: outcome first, then how it happened. */
export function ProjectPage({ title, tagline, hero, heroClass, role, link, stats, facts, outcome, stepsTitle, steps, notes, credit, also, stack }: Props) {
  return (
    <>
      <div className="work-top">
        <div className={heroClass ? `work-hero ${heroClass}` : "work-hero"} aria-hidden="true"><Animated>{hero}</Animated></div>

        <header className="work-header">
          <h1>{title}</h1>
          {tagline && <p className="work-tagline">{tagline}</p>}
          {role}
          {link && <a className="work-link" href={link.href} target="_blank" rel="noopener noreferrer">{link.label} ↗</a>}
        </header>
      </div>

      {stats && <Stats stats={stats} />}

      <dl className="work-facts">
        {facts.map(({ label, text }) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{text}</dd>
          </div>
        ))}
        <div className="work-fact--outcome">
          <dt>{outcome.label}</dt>
          <dd><b>{outcome.lead}</b> {outcome.text}</dd>
        </div>
      </dl>

      <Steps title={stepsTitle} steps={steps} />

      {notes && <ItemsSection {...notes} />}

      <section className="work-section">
        <h2>{credit.title}</h2>
        <p className="work-credit">{credit.text}</p>
      </section>

      {also && <ItemsSection {...also} />}

      <p className="work-stack">Worked with {stack}.</p>
    </>
  );
}
