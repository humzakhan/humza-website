import type { ReactNode } from "react";
import { Link } from "react-router";
import { Animated } from "./Figures";
import { Steps, type Step } from "./Steps";

interface Fact { label: string; text: ReactNode }

interface Props {
  /** The outcome. It is the biggest thing on the page. */
  title: string;
  /** A small drawing of that outcome, beside the title. */
  hero: ReactNode;
  heroClass?: string;
  /** <Tenure> when the dates are known, <Role> when they aren't. */
  role: ReactNode;
  link?: { href: string; label: string };
  facts: Fact[];
  /** What it meant for the people who used it. `lead` is set larger. */
  outcome: { label: string; lead: string; text: ReactNode };
  stepsTitle?: string;
  steps: Step[];
  /** What I added (wrapped in <mark>), or where the work stands now. */
  credit: { title: string; text: ReactNode };
  also?: { title: string; items: { title: string; to?: string; text: string }[] };
  stack: string;
}

/** The format every project page shares: outcome first, then how it happened. */
export function ProjectPage({ title, hero, heroClass, role, link, facts, outcome, stepsTitle, steps, credit, also, stack }: Props) {
  return (
    <>
      <div className="work-top">
        <div className={heroClass ? `work-hero ${heroClass}` : "work-hero"} aria-hidden="true"><Animated>{hero}</Animated></div>

        <header className="work-header">
          <h1>{title}</h1>
          {role}
          {link && <a className="work-link" href={link.href} target="_blank" rel="noopener noreferrer">{link.label} ↗</a>}
        </header>
      </div>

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

      <section className="work-section">
        <h2>{credit.title}</h2>
        <p className="work-credit">{credit.text}</p>
      </section>

      {also && (
        <section className="work-section">
          <h2>{also.title}</h2>
          <div className="work-also">
            {also.items.map((item) => (
              <div key={item.title}>
                <h3>{item.to ? <Link to={item.to}>{item.title} →</Link> : item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      <p className="work-stack">Worked with {stack}.</p>
    </>
  );
}
