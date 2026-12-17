import { Bars, Rows } from "./Drawings";
import { VideoFrames } from "./Figures";
import { ProjectPage } from "./ProjectPage";
import type { Step } from "./Steps";
import { Tenure } from "./Tenure";
import { workPathById } from "~/lib/works";

const STEPS: Step[] = [
  {
    title: "Pinned every finding to a place and a moment",
    body: [
      "Someone walks through a unit and films it on their phone. The AI looks for things that need fixing.",
      "Each finding is tied to its room, its time in the video and the exact frame. Press play and the clip opens at the right second.",
    ],
    drawing: <VideoFrames />,
  },
  {
    title: "Picked the clearest frame, then checked it",
    body: [
      "A blurry still proves nothing. So the AI looks across the moment the damage is visible and keeps the sharpest frame.",
      "It draws a box around the damage only when a second check agrees the damage is inside it. If it can’t confirm, there’s no box.",
    ],
    drawing: (
      <Rows rows={[
        { label: "Sharpest frame", value: "Kept", on: true },
        { label: "Second check agrees", value: "Box drawn", on: true },
        { label: "Second check unsure", value: "No box" },
      ]} />
    ),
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
    title: "Made the analysis 40% faster",
    body: [
      "A manager is waiting for the report, so the AI now works on several parts of the video at once instead of one after another.",
      "In tests on three short clips, the typical time fell from 44 seconds to 26.",
    ],
    drawing: <Bars bars={[{ label: "Before · 44 seconds", size: 100 }, { label: "Now · 26 seconds", size: 60, on: true }]} />,
  },
  {
    title: "Taught it to spot what’s new",
    body: [
      "On a second inspection, the question is whether that scuff was already there. I built a comparison that lines up the same spot in both videos and says what changed, or that it can’t tell.",
      "A person decides every change, and nothing is charged to a tenant on its own. It’s built, and not switched on yet.",
    ],
    drawing: (
      <Rows rows={[
        { label: "Scuff by the door", value: "New", on: true },
        { label: "Cracked tile", value: "Same as before" },
        { label: "Stain under the sink", value: "Can’t tell" },
      ]} />
    ),
  },
];

export function VerstackPage() {
  return (
    <ProjectPage
      title="AI agent turning spatial data into real-world repairs"
      hero={<div className="still"><VideoFrames /></div>}
      heroClass="work-hero--card"
      role={<Tenure role="Founding engineer" org="Verstack" from={[2025, 10]} />}
      link={{ href: "https://verstack.ai", label: "verstack.ai" }}
      facts={[
        { label: "The problem", text: <>Property managers still inspect units <b>on paper</b>. Problems get lost, and a note that says “damaged” is <b>easy to argue with</b>.</> },
        { label: "What I’m building", text: <>AI that turns <b>a phone video of a unit</b> into a list of repairs, each with <b>the evidence attached</b>.</> },
        { label: "What changed", text: <>Every finding now shows <b>the clearest frame</b> of the damage, and the video analysis runs <b>40% faster</b> in tests.</> },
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
            I’m the founding engineer, and I lead engineering end to end. Here I built{" "}
            <mark>the pipeline that reads the video</mark>, <mark>the checks on its evidence</mark> and{" "}
            <mark>the comparison between inspections</mark>.
          </>
        ),
      }}
      also={{
        title: "Also at Verstack",
        items: [
          { title: "The AI agent that does the follow-up", to: workPathById("agent"), text: "It proposes the next step, works within limits the manager sets, and leaves a receipt." },
          { title: "AI inspections without signal", to: workPathById("capture"), text: "Film a whole unit in one walk. The phone does the rest when it’s back online." },
          { title: "No account for vendors, less latency", to: workPathById("experience"), text: "Vendors answer from a private link, and pages load faster for managers." },
        ],
      }}
      stack="Python, TypeScript, React and Postgres"
    />
  );
}
