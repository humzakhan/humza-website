import { Flow, Rows } from "./Drawings";
import { TwoPaths, VendorLink } from "./Figures";
import { ProjectPage } from "./ProjectPage";
import type { Step } from "./Steps";
import { Tenure } from "./Tenure";
import { workPathById } from "~/lib/works";

const STEPS: Step[] = [
  {
    title: "Vendors could answer right away",
    body: [
      "A plumber won’t sign up for another app to answer one question. So the manager calls, leaves a voicemail and waits.",
      "I removed the sign-up. The vendor opens a private link on their phone, sees only what the manager chose to share, and replies there.",
    ],
    drawing: <VendorLink />,
  },
  {
    title: "Managers could choose in one look",
    body: [
      "Bids arrive by text, email and phone, so comparing them becomes its own job.",
      "I put price and start date side by side, because those are the two things a manager weighs up. Each vendor sees only their own bid.",
    ],
    drawing: (
      <Rows rows={[
        { label: "Vendor A", value: "Lowest price" },
        { label: "Vendor B", value: "Earliest start", on: true },
        { label: "Vendor C", value: "Declined" },
      ]} />
    ),
  },
  {
    title: "A wrong tap stopped being a problem",
    body: [
      "People slow down when a mistake is awkward to take back. Telling the wrong vendor they got the job is one of those.",
      "So the choice waits 30 seconds before anyone hears about it. The manager can decide quickly and still change their mind.",
    ],
    drawing: <Flow items={[{ label: "Choose" }, { label: "30 seconds", detail: "to undo", on: true }, { label: "Vendors told" }]} />,
  },
  {
    title: "Silence got an explanation",
    body: [
      "Did the vendor ignore the job, or did the message never reach them? Not knowing is what makes people chase.",
      "The job says how long it has been waiting and whether delivery failed. The next step, sending the link again, is right beside it.",
    ],
    drawing: (
      <Rows rows={[
        { label: "Vendor A", value: "Waiting 16 min" },
        { label: "Vendor B", value: "Not delivered" },
        { label: "Next step", value: "Resend link", on: true },
      ]} />
    ),
  },
  {
    title: "Everything stayed in one place",
    body: [
      "Photos end up in one app, the bill in another, and the visit in somebody’s head.",
      "The vendor uses the same link to pick a visit, add photos and send the bill. It all stays on the job after the link closes.",
    ],
    drawing: <Flow items={[{ label: "Bid" }, { label: "One link", detail: "visit, photos, bill", on: true }, { label: "Job closed" }]} />,
  },
];

export function ExperiencePage() {
  return (
    <ProjectPage
      title="Taking the friction out of property repairs"
      tagline="Fewer steps between broken and fixed."
      hero={<TwoPaths />}
      heroClass="work-hero--card"
      role={<Tenure role="Founding engineer" org="Verstack" from={[2025, 10]} />}
      link={{ href: "https://verstack.ai", label: "verstack.ai" }}
      stats={[
        { value: "0", label: "accounts for a vendor to create" },
        { value: "1", label: "link for the whole job, from bid to bill" },
        { value: "30 sec", label: "to undo a choice before vendors hear about it" },
      ]}
      facts={[
        { label: "The problem", text: <>Fixing a faucet is quick. <b>Arranging it</b> is slow: calls, voicemails, scattered bids and bills that go missing.</> },
        { label: "How I approached it", text: <>I followed <b>one repair from start to finish</b>, found where people get stuck, and <b>removed that step</b>.</> },
      ]}
      outcome={{
        label: "What it means for customers",
        lead: "Less chasing, more fixing.",
        text: "Vendors answer from their phone, and managers see every reply in one place.",
      }}
      stepsTitle="Where people got stuck, and what I changed"
      steps={STEPS}
      notes={{
        title: "What I chose not to build",
        items: [
          { title: "A sign-up wall", text: "Vendors who work with a manager often can still sign in. Nobody should need an account to answer about one job." },
          { title: "A winner picked by the software", text: "The cheapest vendor isn’t always the right one. The product shows the facts, and the manager decides." },
        ],
      }}
      credit={{
        title: "Where it stands",
        text: (
          <>
            I made <mark>the product decisions</mark> and built <mark>the vendor link</mark>, <mark>the bid comparison</mark> and{" "}
            <mark>the faster pages</mark>. The link is built and tested end to end, and not switched on by default yet. In a test with
            200 jobs, the inspector’s schedule data now loads in 34 milliseconds, down from 1.5 seconds.
          </>
        ),
      }}
      also={{
        title: "Also at Verstack",
        items: [
          { title: "The AI agent that does the follow-up", to: workPathById("agent"), text: "It proposes the next step, works within limits the manager sets, and leaves a receipt." },
          { title: "Spatial data into real-world repairs", to: workPathById("verstack"), text: "A phone video becomes a list of repairs, each with the frame that shows it." },
          { title: "AI inspections without signal", to: workPathById("capture"), text: "Film a whole unit in one walk, even in a basement." },
        ],
      }}
      stack="TypeScript, React and Postgres"
    />
  );
}
