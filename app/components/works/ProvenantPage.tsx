import { Animated } from "./Figures";
import { Rows } from "./Drawings";
import { Steps, type Step } from "./Steps";
import { Role } from "./Tenure";

// Not finished, so there are no outcomes to lead with. This page makes the
// argument for it instead of using the shared ProjectPage format.

function Chain() {
  return (
    <div className="chain">
      <span>Read</span><span>Number</span><span className="on">Changed</span><span className="broken">Broken</span>
    </div>
  );
}

const READERS = [
  { who: "Controllers and audit leads", why: "You’ve been told to use AI, and you still have to answer for every number it gives you." },
  { who: "Engineers building finance agents", why: "You’d otherwise write your own checks, audit log and replay tools, and then maintain them." },
  { who: "Compliance reviewers", why: "You need evidence you can check yourself before you approve anything." },
];

const STEPS: Step[] = [
  {
    title: "No source, no number",
    body: [
      "When an agent reads a file, Provenant captures exactly what it read. Each number gets a token tied to that read. No read means no token, and the answer is stopped.",
      "When Provenant runs the agent, that’s the only way out. Inside a tool like Cursor, the agent can still type whatever it likes, but that text won’t carry Provenant’s proof.",
    ],
    drawing: (
      <Rows rows={[
        { label: "$185,951.48", value: "January export", on: true },
        { label: "$84,784.44", value: "February export", on: true },
        { label: "$88,000.00", value: "No source", off: true },
      ]} />
    ),
  },
  {
    title: "If it can’t be sure, it stops",
    body: [
      "Provenant fails closed. Files are checked against a schema before they’re used, and if something doesn’t match you get an error, not a best guess.",
    ],
    drawing: (
      <Rows rows={[
        { label: "File matches its schema", value: "Read", on: true },
        { label: "File doesn’t match", value: "Stopped", off: true },
      ]} />
    ),
  },
  {
    title: "Edits to the record show up",
    body: [
      "The audit trail is a hash-chained log: each entry is locked to the one before it. Change one, and every entry after it stops matching.",
    ],
    drawing: <Chain />,
  },
  {
    title: "Anyone can run it again",
    body: [
      "The answer and its evidence go into one file. A reviewer can replay it offline, without the original setup, and get the same result.",
    ],
    drawing: (
      <Rows rows={[
        { label: "Finance team", value: "$395,061.13", on: true },
        { label: "Auditor, months later", value: "$395,061.13", on: true },
      ]} />
    ),
  },
];

export function ProvenantPage() {
  return (
    <>
      <div className="work-top">
        <div className="work-hero work-hero--card" aria-hidden="true">
          <Animated>
            <div className="source-card">
              <p>Revenue was <mark>$395,061.13</mark></p>
              <small>↳ 3 monthly exports</small>
            </div>
          </Animated>
        </div>
        <header className="work-header">
          <h1>If an AI can’t prove a number, it shouldn’t be allowed to say it</h1>
          <Role role="Creator" detail="Provenant · open source, in development" />
          <a className="work-link" href="https://github.com/humzakhan/provenant" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
        </header>
      </div>

      <section className="work-section">
        <h2>The thesis</h2>
        <p className="work-thesis">
          Most AI tools treat provenance as logging: the agent answers, and you keep a record of what it did.{" "}
          <b>I think it has to be enforced. If a number has no source, it shouldn’t get out at all.</b>
        </p>
        <div className="versus">
          <div>
            <h3>What the agent gives you</h3>
            <ul>
              <li>“Cash unreconciled is $237.42.”</li>
              <li>It sounds right.</li>
              <li>It cites a document.</li>
            </ul>
          </div>
          <div>
            <h3>What an auditor asks</h3>
            <ul>
              <li>Where did $237.42 come from?</li>
              <li>Who worked it out, and how?</li>
              <li>Can you run it again and get the same answer?</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="work-section">
        <h2>Who it’s for</h2>
        <dl className="work-facts work-facts--in">
          {READERS.map(({ who, why }) => <div key={who}><dt>{who}</dt><dd>{why}</dd></div>)}
        </dl>
      </section>

      <section className="work-section">
        <h2>What that looks like</h2>
        <div className="work-step">
          <div>
            <h3>“What was revenue for Q1?”</h3>
            <p>I gave Claude three monthly exports from a made-up company and asked it that. It answered $395,061.13, and Provenant tied each part of the total to the file it came from.</p>
            <p>The test also tried an answer Provenant couldn’t back up. It was blocked.</p>
          </div>
          <div className="work-drawing">
            <Rows rows={[
              { label: "January", value: "$185,951.48" },
              { label: "February", value: "$84,784.44" },
              { label: "March", value: "$124,325.21" },
              { label: "Q1 revenue", value: "$395,061.13", on: true },
            ]} />
          </div>
        </div>
      </section>

      <Steps title="How it works" steps={STEPS} />

      <section className="work-section">
        <h2>Why I’m building it</h2>
        <p className="work-credit">
          I don’t think agents will be trusted with serious work until they can show their proof. Finance is where I’m
          starting, because there someone always has to answer for the number.
        </p>
      </section>

      <section className="work-section">
        <h2>Where it is now</h2>
        <p className="work-credit">
          It’s early. <mark>The core</mark>, <mark>the command line tool</mark> and <mark>the Claude Code integration</mark> work
          today, and it connects to Cursor, Codex and other tools. It can’t answer questions over just any CSV yet.
        </p>
      </section>

      <p className="work-stack">Worked with Go and MCP.</p>
    </>
  );
}
