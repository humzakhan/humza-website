import { Bars, Flow, Rows } from "./Drawings";
import { VendorLink } from "./Figures";
import { ProjectPage } from "./ProjectPage";
import type { Step } from "./Steps";
import { Tenure } from "./Tenure";
import { workPathById } from "~/lib/works";

const STEPS: Step[] = [
  {
    title: "Let vendors answer from a link",
    body: [
      "A plumber won’t create an account to answer one question, so the manager ends up calling.",
      "Now the manager sends a private link. The vendor opens it on their phone, sees only what the manager chose to share, and can accept, bid, ask or decline.",
    ],
    drawing: (
      <Rows rows={[
        { label: "Account", value: "Not needed", on: true },
        { label: "App to install", value: "None", on: true },
        { label: "What they see", value: "What was shared" },
      ]} />
    ),
  },
  {
    title: "Kept the whole job on that link",
    body: [
      "The vendor goes back to the same link to pick a visit, add photos of the finished work and send the bill. If a photo fails to upload, it can be retried without sending a duplicate.",
      "Once the bill is settled, the link closes. The photos, messages and bill stay on the job.",
    ],
    drawing: <Flow items={[{ label: "Accept" }, { label: "One link", detail: "visit, photos, bill", on: true }, { label: "Job closed" }]} />,
  },
  {
    title: "Made choosing a bid simple",
    body: [
      "Quotes arrive by text, email and phone, so comparing them is its own job.",
      "Each vendor sees only their own bid. The manager sees price and start date side by side, picks one, and has 30 seconds to undo before any vendor is told.",
    ],
    drawing: (
      <Rows rows={[
        { label: "Vendor A", value: "Lowest price" },
        { label: "Vendor B", value: "Earliest start" },
        { label: "Vendor B chosen", value: "Undo", on: true },
      ]} />
    ),
  },
  {
    title: "Cut server latency by 48%",
    body: [
      "Managers move between work orders all day, so every slow page adds up.",
      "In a test with 500 work orders, I took p95 latency from 247 to 129 milliseconds. That means 95% of requests finish within that time.",
      "The inspector’s schedule improved most. With 200 jobs it went from 1.5 seconds to 34 milliseconds, by making about 20 database queries instead of 3,211.",
    ],
    drawing: <Bars bars={[{ label: "Before · 247 ms at p95", size: 100 }, { label: "Now · 129 ms at p95", size: 52, on: true }]} />,
  },
  {
    title: "Said so when a message didn’t arrive",
    body: [
      "Silence is confusing. Did the vendor ignore the job, or did the message never reach them?",
      "The job shows how long it has been waiting and whether delivery failed. The manager can resend the link, replace it or turn it off.",
    ],
    drawing: (
      <Rows rows={[
        { label: "Vendor A", value: "Waiting 16 min" },
        { label: "Vendor B", value: "Not delivered" },
        { label: "Next step", value: "Resend link", on: true },
      ]} />
    ),
  },
];

export function ExperiencePage() {
  return (
    <ProjectPage
      title="No account for vendors, 48% less latency for managers"
      hero={<VendorLink />}
      heroClass="work-hero--card"
      role={<Tenure role="Founding engineer" org="Verstack" from={[2025, 10]} />}
      link={{ href: "https://verstack.ai", label: "verstack.ai" }}
      facts={[
        { label: "The problem", text: <>A repair needs a manager and a vendor, and both lose time to the software: <b>one more login</b>, <b>one more slow page</b>.</> },
        { label: "What I built", text: <>A <b>private link</b> that lets a vendor do the whole job <b>without an account</b>, and <b>faster pages</b> for the people who work in Verstack all day.</> },
        { label: "What changed", text: <>Vendors can <b>bid, book, send photos and bill</b> from a phone. Server latency fell <b>48% at p95</b> in tests.</> },
      ]}
      outcome={{
        label: "What it means for customers",
        lead: "Less chasing, less waiting.",
        text: "Vendors answer where they already are, and managers see every reply in one place.",
      }}
      steps={STEPS}
      credit={{
        title: "Where it stands",
        text: (
          <>
            I built <mark>the vendor link</mark>, <mark>the bid comparison</mark> and <mark>the faster pages</mark>. The link is built
            and tested end to end, and not switched on by default yet. The speed numbers come from tests, not live traffic.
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
