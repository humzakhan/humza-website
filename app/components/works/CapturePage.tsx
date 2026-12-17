import { Bars, Flow, Rows } from "./Drawings";
import { UnitWalk } from "./Figures";
import { ProjectPage } from "./ProjectPage";
import type { Step } from "./Steps";
import { Tenure } from "./Tenure";
import { workPathById } from "~/lib/works";

const STEPS: Step[] = [
  {
    title: "One walk, one clip per room",
    body: [
      "Naming and sorting videos afterwards is slow, and it’s how rooms get mixed up.",
      "Now the inspector taps the next room and keeps walking. The phone saves that room’s clip and starts the next one, so the AI always knows which room it’s looking at.",
    ],
    drawing: <Flow items={[{ label: "Tap a room" }, { label: "A clip per room", detail: "saved on the phone", on: true }, { label: "AI report" }]} />,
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
    title: "Saved on the phone first",
    body: [
      "Basements and empty buildings often have no signal, so recording can’t wait for a server. Video goes to the phone’s storage, and a SQLite journal tracks each clip and every change waiting to be sent.",
      "If a save is interrupted, the journal lets the app pick it up the next time it opens.",
      "Reading works offline too. The app downloads a copy of the day’s jobs, rooms and reports while it has signal.",
    ],
    drawing: (
      <Rows rows={[
        { label: "Film a room", value: "Works offline", on: true },
        { label: "Open a saved job", value: "Works offline", on: true },
        { label: "Get new work", value: "Needs signal" },
      ]} />
    ),
  },
  {
    title: "Resumed uploads instead of restarting them",
    body: [
      "Video files are big, and a weak signal drops often. So each clip goes up in parts, and the server confirms every part it receives.",
      "After a drop, the app asks the server what arrived and sends only the rest. Changes such as comments carry an idempotency key, so a retry doesn’t create a second copy.",
    ],
    drawing: (
      <Rows rows={[
        { label: "Parts 1 to 3", value: "Already there" },
        { label: "Part 4", value: "Resumes here", on: true },
        { label: "Part 5", value: "Next" },
      ]} />
    ),
  },
  {
    title: "Synced when there’s a reason to",
    body: [
      "Constant polling drains a battery and mostly finds nothing. The app syncs when it’s opened, when the signal returns and after signing in.",
      "While work is still waiting, it also retries on a short timer. Failed sends back off with some randomness, so phones don’t all retry at once.",
      "The phone can wake the app in the background too, but iOS and Android decide when. I treat that as a bonus, not a promise.",
    ],
    drawing: (
      <Rows rows={[
        { label: "Signal returns", value: "Sync", on: true },
        { label: "App opens", value: "Sync", on: true },
        { label: "Work still waiting", value: "Retry soon" },
      ]} />
    ),
  },
  {
    title: "Showed people where their work is",
    body: [
      "Offline apps lose trust when nobody can tell if their work is safe. Every recording says whether it’s on the phone, waiting, sending or sent.",
      "If the server refuses a change, the app doesn’t drop it or guess. It marks it as needing attention and keeps what the person wrote.",
    ],
    drawing: (
      <Rows rows={[
        { label: "Kitchen", value: "Sent" },
        { label: "Bathroom", value: "Sending", on: true },
        { label: "Bedroom", value: "On this phone" },
      ]} />
    ),
  },
  {
    title: "Got the app out of the way",
    body: [
      "An inspector opens this app many times a day, so waiting adds up.",
      "I cut the time from tapping the icon to a usable home screen from 3.7 seconds to 1.7, in an Android emulator on a slow connection.",
    ],
    drawing: <Bars bars={[{ label: "Before · 3.7 seconds", size: 100 }, { label: "Now · 1.7 seconds", size: 46, on: true }]} />,
  },
];

export function CapturePage() {
  return (
    <ProjectPage
      title="AI inspections filmed in one walk, even with no signal"
      hero={<UnitWalk />}
      heroClass="work-hero--card"
      role={<Tenure role="Founding engineer" org="Verstack" from={[2025, 10]} />}
      link={{ href: "https://verstack.ai", label: "verstack.ai" }}
      facts={[
        { label: "The problem", text: <>AI can only find what was filmed. Units often have <b>bad signal</b>, and a lost video or a missed room means <b>a second trip</b>.</> },
        { label: "What I built", text: <>A phone app that films <b>a whole unit in one walk</b>, sorts it by room and <b>keeps working offline</b>.</> },
        { label: "What changed", text: <>Inspectors <b>film once</b>, see <b>what they missed</b> before they leave, and <b>don’t need signal to film</b>.</> },
        { label: "What it means for managers", text: <>The video <b>arrives on its own</b>, already sorted by room. Nobody has to chase files or ask which unit a clip came from.</> },
      ]}
      outcome={{
        label: "What it means for inspectors",
        lead: "They walk, film and leave.",
        text: "The app sorts the rooms, finishes the uploads when there’s signal and shows what’s been sent.",
      }}
      steps={STEPS}
      credit={{
        title: "Who did what",
        text: (
          <>
            A teammate designed the screens. I built <mark>the app</mark>, <mark>the room-by-room recording</mark> and{" "}
            <mark>the offline storage, uploads and sync</mark>.
          </>
        ),
      }}
      also={{
        title: "Also at Verstack",
        items: [
          { title: "Spatial data into real-world repairs", to: workPathById("verstack"), text: "What happens to the video next: a list of repairs, each with the frame that shows it." },
          { title: "The AI agent that does the follow-up", to: workPathById("agent"), text: "It proposes the next step, works within limits the manager sets, and leaves a receipt." },
          { title: "No account for vendors, less latency", to: workPathById("experience"), text: "Vendors answer from a private link, and pages load faster for managers." },
        ],
      }}
      stack="React Native, TypeScript, SQLite, Python and Postgres"
    />
  );
}
