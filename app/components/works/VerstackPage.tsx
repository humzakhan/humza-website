import { Bars, Rows } from "./Drawings";
import { IssuesCaught, vars } from "./Figures";
import { ProjectPage } from "./ProjectPage";
import type { Step } from "./Steps";
import { Tenure } from "./Tenure";

function VideoFrames() {
  return (
    <div className="frames">
      <div>{Array.from({ length: 7 }, (_, frame) => <i className={frame === 4 ? "on" : undefined} key={frame} />)}</div>
      <p style={vars({ "--at": "64.3%" })}><b>Faucet leaking</b><small>Kitchen · 1:42</small></p>
    </div>
  );
}

function Approval() {
  return (
    <div className="approval">
      <p>“When a leak is reported, book a plumber.”</p>
      <div><span>Find the unit</span><span>Pick a plumber</span><span className="on">Ask the manager</span></div>
    </div>
  );
}

const STEPS: Step[] = [
  {
    title: "Pinned every finding to a place and a moment",
    body: [
      "Someone walks through a unit and films it on their phone. The AI looks for things that need fixing.",
      "Each finding is tied to its room, its time in the video and the exact frame, so a manager can look at the problem instead of taking the AI’s word for it.",
    ],
    drawing: <VideoFrames />,
  },
  {
    title: "Threw out anything it couldn’t prove",
    body: [
      "A model can sound sure and still be wrong. If a finding can’t point to a time and a place, it’s dropped.",
      "The video and records it reads are treated as information, never as instructions, so nothing in them can tell the AI what to do.",
    ],
    drawing: (
      <Rows rows={[
        { label: "Faucet leaking", value: "Kitchen · 1:42", on: true },
        { label: "Door won’t latch", value: "Hallway · 0:18", on: true },
        { label: "Worn carpet", value: "No evidence", off: true },
      ]} />
    ),
  },
  {
    title: "Checked it against people",
    body: [
      "I measured the AI against walk-throughs that people had labelled by hand, so we knew what it caught and what it missed.",
      "That’s where the 79% and the 92% come from. Both are from a pilot.",
    ],
    drawing: <Bars bars={[{ label: "Before · 79%", size: 79 }, { label: "Now · 92%", size: 92, on: true }]} />,
  },
  {
    title: "Turned one sentence into the follow-up",
    body: [
      "Finding a problem is only useful if someone fixes it. A manager can describe what should happen in plain English, and it becomes a checked, scheduled workflow.",
      "Risky steps wait for the manager to say yes.",
    ],
    drawing: <Approval />,
  },
];

export function VerstackPage() {
  return (
    <ProjectPage
      title="92% of repair issues caught on a phone walk-through, up from 79%"
      hero={<IssuesCaught />}
      heroClass="work-hero--dots"
      role={<Tenure role="Founding engineer" org="Verstack" from={[2025, 10]} />}
      link={{ href: "https://verstack.ai", label: "verstack.ai" }}
      facts={[
        { label: "The problem", text: <>Property managers still inspect units <b>on paper</b> and chase repairs <b>by hand</b>. Problems get lost between the walk-through, the manager and the person who fixes them.</> },
        { label: "What I’m building", text: <>AI that turns <b>a phone video of a unit</b> into a list of repairs, each with <b>the evidence attached</b>.</> },
        { label: "What changed", text: <>In a pilot, issues caught went from <b>79% to 92%</b>.</> },
      ]}
      outcome={{
        label: "What it means for managers",
        lead: "They act on evidence, not on notes.",
        text: "Every repair comes with the room, the moment and the picture that show why it’s needed.",
      }}
      steps={STEPS}
      credit={{
        title: "What I’ve built",
        text: (
          <>
            I’m the founding engineer, and I lead engineering end to end. I built{" "}
            <mark>the pipeline that reads the video</mark>, <mark>the automations</mark> and{" "}
            <mark>the agent that answers questions</mark> about work orders, vendors, inspections and quotes.
          </>
        ),
      }}
      also={{
        title: "Also at Verstack",
        items: [
          { title: "An app that opens in 1.7 seconds, not 3.7", text: "I cut the mobile app’s launch time by 54%." },
          { title: "48% less latency for managers", text: "Measured at p95 on the manager API, so it counts the slow requests too." },
          { title: "Works without signal", text: "The app is offline-first for every role, so an inspection doesn’t stop in a basement." },
        ],
      }}
      stack="Python, TypeScript, React and Postgres"
    />
  );
}
