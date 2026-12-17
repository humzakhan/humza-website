import { Flow, Rows } from "./Drawings";
import { ProjectPage } from "./ProjectPage";
import type { Step } from "./Steps";
import { Role } from "./Tenure";

function Plan() {
  return (
    <div className="plan">
      <span>App</span>
      <span>Scholarships</span><span>Grants</span><span>Loans</span>
      <span>Cloud</span>
    </div>
  );
}

const STEPS: Step[] = [
  {
    title: "Drew how the pieces fit",
    body: [
      "I started with what a student needs to do, then worked out which parts the app needed, what each one is responsible for, and how they talk to each other.",
    ],
    drawing: <Flow items={[{ label: "Student" }, { label: "App and API", detail: "what talks to what", on: true }, { label: "Funding data" }]} />,
  },
  {
    title: "Chose the technology for each part",
    body: [
      "Every part got a choice that suited its job: where the data lives, what runs the app, and which cloud services hold it up.",
    ],
    drawing: (
      <Rows rows={[
        { label: "Storage", value: "Chosen", on: true },
        { label: "App and API", value: "Chosen", on: true },
        { label: "Cloud services", value: "Chosen", on: true },
      ]} />
    ),
  },
  {
    title: "Planned for running it, not just building it",
    body: [
      "Students would be trusting it with personal details. So the plan also covered security, testing, releases, and how the team would find out when something broke.",
    ],
    drawing: (
      <Rows rows={[
        { label: "Security", value: "Planned", on: true },
        { label: "Testing and releases", value: "Planned", on: true },
        { label: "Monitoring and alerts", value: "Planned", on: true },
      ]} />
    ),
  },
];

export function MtmPage() {
  return (
    <ProjectPage
      title="An app to help students find funding, taken from idea to a plan ready to build"
      hero={<Plan />}
      heroClass="work-hero--plan"
      role={<Role role="Principal solutions architect" detail="MinoritiesToMajorities (MTM)" />}
      facts={[
        { label: "The problem", text: <>Students who qualified for scholarships, grants and loans <b>had a hard time finding them</b>.</> },
        { label: "What I did", text: <>Turned the startup’s idea into <b>a complete technical plan</b> for its first version.</> },
        { label: "What changed", text: <>They had <b>the diagrams, the API design, and the storage, security and release plans</b> they needed to build.</> },
      ]}
      outcome={{
        label: "What it meant for the startup",
        lead: "The big technical decisions were settled.",
        text: "Whoever built the first version had a clear design to follow.",
      }}
      steps={STEPS}
      credit={{
        title: "What I was responsible for",
        text: (
          <>
            They had the idea. I <mark>designed the system architecture</mark>, <mark>chose the technology</mark> and{" "}
            <mark>planned how it would run</mark>.
          </>
        ),
      }}
      stack="Azure, AWS, Node.js, Java, Python and REST APIs"
    />
  );
}
