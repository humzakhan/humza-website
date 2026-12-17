import { Flow, Rows } from "./Drawings";
import { AgentPhone } from "./Figures";
import { ProjectPage } from "./ProjectPage";
import type { Step } from "./Steps";
import { Role } from "./Tenure";

function Diff() {
  return (
    <div className="diff">
      <p>return redirect("/home")</p>
      <p className="out">− if (user) return next</p>
      <p className="in">+ if (user) return redirect(next)</p>
      <div><span>Comment</span><span className="on">Merge</span></div>
    </div>
  );
}

const STEPS: Step[] = [
  {
    title: "Give an agent a task from anywhere",
    body: [
      "You write what you want done on your phone and send it. There are templates for the goals you set often.",
    ],
    drawing: <Flow items={[{ label: "Your phone" }, { label: "Task", detail: "in plain words", on: true }, { label: "Agent" }]} />,
  },
  {
    title: "Let it run on your own server",
    body: [
      "The agents run on a cloud machine you control, not on your laptop. Closing the lid doesn’t stop them.",
      "They use the Claude Code and Codex plans you already have. Syndic doesn’t resell tokens, and your keys stay yours.",
    ],
    drawing: (
      <Rows rows={[
        { label: "Your laptop", value: "Closed", off: true },
        { label: "Your server", value: "3 agents running", on: true },
        { label: "Your plans and keys", value: "Yours" },
      ]} />
    ),
  },
  {
    title: "Review the code and merge it",
    body: [
      "You can watch progress, read the full diff, leave comments on a line, and merge when you’re happy.",
      "You decide what gets merged.",
    ],
    drawing: <Diff />,
  },
];

export function SyndicPage() {
  return (
    <ProjectPage
      title="Run coding agents, review their work and merge it from your phone"
      hero={<AgentPhone />}
      heroClass="work-hero--phone"
      role={<Role role="Built solo, end to end" detail="Syndic · in closed beta" />}
      link={{ href: "https://syndic.dev", label: "syndic.dev" }}
      facts={[
        { label: "The problem", text: <>AI coding agents live <b>on your computer</b>. When you step away from it, <b>the work stops</b>.</> },
        { label: "What I’m building", text: <>A phone app that <b>hands out work</b> to agents on your own server, and lets you <b>check what they did</b>.</> },
        { label: "What changes", text: <>You can go from <b>an idea to merged code</b> without opening a laptop.</> },
      ]}
      outcome={{
        label: "What it means for you",
        lead: "Work keeps moving when you’re not at your desk.",
        text: "Set the goal, check the result, and let the agents do the part in between.",
      }}
      stepsTitle="How it works"
      steps={STEPS}
      credit={{
        title: "Where it is now",
        text: (
          <>
            Syndic is in <mark>closed beta on iOS</mark>. I <mark>built the whole platform on my own</mark>, from the phone app to
            the part that runs the agents.
          </>
        ),
      }}
      stack="Claude Code and Codex"
    />
  );
}
