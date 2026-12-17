import { Flow, Rows } from "./Drawings";
import { ProjectPage } from "./ProjectPage";
import type { Step } from "./Steps";
import { Role } from "./Tenure";

function SourceCard() {
  return (
    <div className="source-card">
      <p>Revenue was <mark>$395,061</mark></p>
      <small>↳ q1-ledger.csv, row 118</small>
    </div>
  );
}

function Chain() {
  return (
    <div className="chain">
      <span>Read</span><span>Number</span><span className="on">Changed</span><span className="broken">Broken</span>
    </div>
  );
}

const STEPS: Step[] = [
  {
    title: "No source, no number",
    body: [
      "When an agent reads a file, Provenant records exactly what it read. A number only gets through if it traces back to one of those reads.",
      "There’s no way around the check.",
    ],
    drawing: (
      <Rows rows={[
        { label: "$395,061", value: "Row 118", on: true },
        { label: "$12,400", value: "Row 42", on: true },
        { label: "$88,000", value: "No source", off: true },
      ]} />
    ),
  },
  {
    title: "If anything looks wrong, it stops",
    body: [
      "Files are checked before they’re used. If something doesn’t match, you get an error, not a best guess.",
    ],
    drawing: <Flow items={[{ label: "File" }, { label: "Stopped", detail: "doesn’t match", on: true }, { label: "Answer" }]} />,
  },
  {
    title: "Nobody can quietly change the record",
    body: [
      "Each entry is locked to the one before it. Change one, and every entry after it stops matching.",
    ],
    drawing: <Chain />,
  },
  {
    title: "Anyone can check it later",
    body: [
      "The answer and its evidence go into one file. An auditor can run it again, offline and without the original setup, and get the same result.",
    ],
    drawing: (
      <Rows rows={[
        { label: "March, finance team", value: "$395,061", on: true },
        { label: "October, auditor", value: "$395,061", on: true },
      ]} />
    ),
  },
];

export function ProvenantPage() {
  return (
    <ProjectPage
      title="Every number an AI gives a finance team, traced to its source"
      hero={<SourceCard />}
      heroClass="work-hero--card"
      role={<Role role="Creator" detail="Provenant · open source, in development" />}
      link={{ href: "https://github.com/humzakhan/provenant", label: "GitHub" }}
      facts={[
        { label: "The problem", text: <>Finance teams ask AI things like “what was revenue in Q1?” The answer can be <b>right and still be useless</b>, because <b>nobody can prove where it came from</b>.</> },
        { label: "What I’m building", text: <>A layer between <b>the files</b> and <b>the final answer</b> that records the source of every number.</> },
        { label: "What changes", text: <>An answer comes with <b>evidence you can check and run again</b>.</> },
      ]}
      outcome={{
        label: "What it means for finance teams",
        lead: "When an auditor asks where a number came from, you can show them.",
        text: "It’s designed for teams whose work gets reviewed by controllers, auditors and compliance.",
      }}
      stepsTitle="How it works"
      steps={STEPS}
      credit={{
        title: "Where it is now",
        text: (
          <>
            It’s early. <mark>The core</mark>, <mark>the command line tool</mark> and <mark>the Claude Code integration</mark> work
            today, and it connects to Cursor, Codex and other tools. It can’t answer questions over just any CSV yet.
          </>
        ),
      }}
      stack="Go and MCP"
    />
  );
}
