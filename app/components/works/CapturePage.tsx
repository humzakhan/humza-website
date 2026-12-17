import { Bars, Flow, Rows } from "./Drawings";
import { UnitWalk } from "./Figures";
import { ProjectPage } from "./ProjectPage";
import type { Step } from "./Steps";
import { Tenure } from "./Tenure";
import { workPathById } from "~/lib/works";

const STEPS: Step[] = [
  {
    title: "One take, one clip per room",
    body: [
      "Stopping and starting the camera in every room is slow, and it’s how rooms get missed.",
      "Now the inspector keeps filming, through one unit or several. The phone cuts the video into a clip for each room, which is what the AI needs to say where a problem is.",
    ],
    drawing: <Flow items={[{ label: "One take" }, { label: "A clip per room", detail: "cut on the phone", on: true }, { label: "AI report" }]} />,
  },
  {
    title: "Pointed out what was missed",
    body: [
      "Finding out back at the office that nobody filmed the bathroom means another trip.",
      "Before finishing, the app lists the rooms that weren’t filmed, while the inspector is still standing there.",
    ],
    drawing: (
      <Rows rows={[
        { label: "Kitchen", value: "Filmed", on: true },
        { label: "Bathroom", value: "Filmed", on: true },
        { label: "Hallway", value: "Missed" },
      ]} />
    ),
  },
  {
    title: "Made it work without signal",
    body: [
      "Basements and empty buildings often have no connection. Everything is saved on the phone first, and uploads wait in line until there’s signal.",
      "If a save fails or the app restarts, the original recording is kept so it can be recovered.",
    ],
    drawing: <Flow items={[{ label: "Film" }, { label: "Saved on the phone", detail: "no signal needed", on: true }, { label: "Upload later" }]} />,
  },
  {
    title: "Got the app out of the way",
    body: [
      "An inspector opens this app many times a day, so waiting adds up.",
      "I cut the time from tapping the icon to a usable home screen from 3.7 seconds to 1.7, measured on Android with a slow connection.",
    ],
    drawing: <Bars bars={[{ label: "Before · 3.7 seconds", size: 100 }, { label: "Now · 1.7 seconds", size: 46, on: true }]} />,
  },
];

export function CapturePage() {
  return (
    <ProjectPage
      title="AI inspections filmed in one take, even with no signal"
      hero={<UnitWalk />}
      heroClass="work-hero--card"
      role={<Tenure role="Founding engineer" org="Verstack" from={[2025, 10]} />}
      link={{ href: "https://verstack.ai", label: "verstack.ai" }}
      facts={[
        { label: "The problem", text: <>AI can only find what was filmed. Units often have <b>bad signal</b>, and a lost video or a missed room means <b>a second trip</b>.</> },
        { label: "What I built", text: <>A phone app that films <b>a whole unit in one take</b>, sorts it by room and <b>works offline</b>.</> },
        { label: "What changed", text: <>Inspectors <b>film once</b>, see <b>what they missed</b> before they leave, and don’t need a connection to finish.</> },
      ]}
      outcome={{
        label: "What it means for inspectors",
        lead: "They walk, film and leave.",
        text: "The sorting and uploading happen without them, and the AI starts when the video arrives.",
      }}
      steps={STEPS}
      credit={{
        title: "Who did what",
        text: (
          <>
            A teammate designed the screens. I built <mark>the app</mark>, <mark>the one-take recording</mark> and{" "}
            <mark>the offline storage and uploads</mark>.
          </>
        ),
      }}
      also={{
        title: "Also at Verstack",
        items: [
          { title: "Spatial data into real-world repairs", to: workPathById("verstack"), text: "What happens to the video next: a list of repairs, each with the frame that shows it." },
          { title: "The AI agent that does the follow-up", to: workPathById("agent"), text: "It proposes the next step, works within limits the manager sets, and leaves a receipt." },
        ],
      }}
      stack="React Native, TypeScript, Python and Postgres"
    />
  );
}
