import { Flow, Rows } from "./Drawings";
import { AgentAsk } from "./Figures";
import { ProjectPage } from "./ProjectPage";
import type { Step } from "./Steps";
import { Tenure } from "./Tenure";
import { workPathById } from "~/lib/works";

const STEPS: Step[] = [
  {
    title: "Let managers choose how much it does alone",
    body: [
      "Trust isn’t all or nothing. A manager can have the agent ask every time, ask only about the bigger steps, or just get on with it.",
      "The setting is separate for each kind of work, and the company’s owner sets the upper limit for everyone.",
    ],
    drawing: (
      <Rows rows={[
        { label: "Ask me every time", value: "Every change" },
        { label: "Ask about big steps", value: "Messages, access", on: true },
        { label: "Just do it", value: "Within the limit" },
      ]} />
    ),
  },
  {
    title: "Left a receipt for every action",
    body: [
      "When an assistant changes something, you should be able to see what, when and on whose say-so.",
      "So every action leaves a receipt, and the ones that can be reversed have an undo.",
    ],
    drawing: <Flow items={[{ label: "Approve" }, { label: "Receipt", detail: "what, when, who", on: true }, { label: "Undo" }]} />,
  },
  {
    title: "Stopped it when the approval no longer holds",
    body: [
      "Suppose a manager approves something and then loses access while the agent is still working. The system checks again before each change, and stops.",
      "Text inside notes, quotes and files is treated as information, so a line in a document can’t give the agent orders.",
      "I tested this with 90 approval checks, run twice. All of them passed both times.",
    ],
    drawing: (
      <Rows rows={[
        { label: "Approver still has access", value: "Continues", on: true },
        { label: "Approver lost access", value: "Stops" },
        { label: "Order hidden in a file", value: "Ignored", off: true },
      ]} />
    ),
  },
  {
    title: "Turned plain words into automations",
    body: [
      "Managers repeat the same chasing every week. They can type a rule in their own words, and it’s read back as when, if and then, with each part checked.",
      "They can try it on a past job before saving it. One switch pauses every automation in the company.",
    ],
    drawing: (
      <Rows rows={[
        { label: "When", value: "A job goes quiet", on: true },
        { label: "If", value: "It’s been three days", on: true },
        { label: "Then", value: "Draft a reminder", on: true },
      ]} />
    ),
  },
];

export function AgentPage() {
  return (
    <ProjectPage
      title="An AI agent that does the work, within limits the manager sets"
      hero={<AgentAsk />}
      heroClass="work-hero--card"
      role={<Tenure role="Founding engineer" org="Verstack" from={[2025, 10]} />}
      link={{ href: "https://verstack.ai", label: "verstack.ai" }}
      facts={[
        { label: "The problem", text: <>Property managers want help that <b>actually does things</b>. They don’t want it <b>messaging a vendor or changing access</b> by mistake.</> },
        { label: "What I’m building", text: <>An AI agent that knows their <b>work orders, vendors, inspections and quotes</b>. It answers questions, and proposes the next step.</> },
        { label: "What changed", text: <>The agent can now <b>make changes itself</b>, with <b>approvals, receipts and undo</b> around them.</> },
      ]}
      outcome={{
        label: "What it means for managers",
        lead: "They hand over the chasing, not the control.",
        text: "They decide what it may do alone, and can always see what it did.",
      }}
      steps={STEPS}
      credit={{
        title: "What I’ve built",
        text: (
          <>
            I’m the founding engineer, and I lead engineering end to end. Here I built <mark>the agent</mark>,{" "}
            <mark>its approvals and receipts</mark>, <mark>the safeguards</mark> and <mark>the automations</mark>.
          </>
        ),
      }}
      also={{
        title: "Also at Verstack",
        items: [
          { title: "AI that finds repairs, with proof", to: workPathById("verstack"), text: "A phone video becomes a list of repairs, each with the frame that shows it." },
          { title: "AI inspections without signal", to: workPathById("capture"), text: "Film a whole unit in one take, even in a basement." },
          { title: "Vendors reply without an account", text: "A manager sends a private link. The vendor can bid, accept, ask or decline from their phone." },
          { title: "48% less latency for managers", text: "From 247 to 129 ms at p95, in a test with 500 work orders." },
        ],
      }}
      stack="TypeScript, Python, React and Postgres"
    />
  );
}
