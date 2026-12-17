import { Bars, Partitions, Rows } from "./Drawings";
import { vars } from "./Figures";
import { ProjectPage } from "./ProjectPage";
import type { Step } from "./Steps";
import { Tenure } from "./Tenure";

// Many phones on the left, one service on the right.
const PHONES = Array.from({ length: 13 }, (_, index) => 22 + index * 38);

function Funnel() {
  return (
    <svg className="funnel" viewBox="0 0 1200 500">
      {PHONES.map((y, index) => (
        <g key={y}>
          <path pathLength={1} d={`M130 ${y}C520 ${y} 480 250 800 250`} style={vars({ "--delay": `${(0.3 + (index % 5) * 0.12).toFixed(2)}s` })} />
          <rect x="106" y={y - 13} width="16" height="26" rx="4" />
        </g>
      ))}
      <rect className="funnel-end" x="800" y="160" width="290" height="180" rx="26" />
      <text x="945" y="278">12M</text>
    </svg>
  );
}

function Batches() {
  return (
    <div className="batches">
      <div>{Array.from({ length: 12 }, (_, index) => <i key={index} />)}</div>
      <small>One at a time</small>
      <div>{[0, 1, 2].map((batch) => <span key={batch}>{[0, 1, 2, 3].map((item) => <i className="on" key={item} />)}</span>)}</div>
      <small>In batches</small>
    </div>
  );
}

const STEPS: Step[] = [
  {
    title: "Redesigned how data comes in",
    body: [
      "Data from about 12 million phones fed the graph Lookout used to spot threats. The service taking it in was expensive to run and hard to debug.",
      "I redesigned it to do more work per machine, handling data in batches. It kept up with the same 12 million devices and cost $60K a year less.",
    ],
    drawing: <Batches />,
  },
  {
    title: "Cut API latency by 55%",
    body: [
      "Nothing exotic here. We grouped calls that had been made one by one, split the biggest tables so the busy parts stayed small, and stored some data together so it no longer had to be joined.",
      "The hard part was the order: making all three changes without breaking anything customers were using.",
    ],
    drawing: <Partitions />,
  },
  {
    title: "Automated the compliance work",
    body: [
      "Engineers spent most of a day each week sorting alerts, gathering logs for audits and writing routine reports.",
      "We built tools that picked up the signals we already had in Datadog and produced those reports on their own.",
    ],
    drawing: (
      <Rows rows={[
        { label: "Sort the alerts", value: "Automatic", on: true },
        { label: "Gather logs for audits", value: "Automatic", on: true },
        { label: "Write the report", value: "Automatic", on: true },
      ]} />
    ),
  },
  {
    title: "Made problems easier to see",
    body: [
      "You can’t fix what you can’t see. I set up Datadog across the critical systems, with alerts that reached people in the channels they used.",
      "By our measure, that made 35 to 45% more of the system visible.",
    ],
    drawing: <Bars bars={[{ label: "Visible before", size: 69 }, { label: "Visible after", size: 97, on: true }]} />,
  },
];

export function LookoutPage() {
  return (
    <ProjectPage
      title="$60K a year saved on data from 12M phones, with 55% less API latency"
      hero={<Funnel />}
      role={<Tenure role="Senior software engineer" org="Lookout" from={[2022, 8]} to={[2024, 2]} />}
      facts={[
        { label: "The problem", text: <>The service that took in phone data was <b>costly to run</b> and <b>hard to debug</b>. Compliance work took another <b>6 to 8 hours a week</b> from each engineer.</> },
        { label: "What I helped with", text: <>Redesigning <b>the way data came in</b>, speeding up <b>the API customers used</b>, and <b>automating the compliance work</b>.</> },
        { label: "What changed", text: <><b>$60K a year</b> saved, <b>30% less</b> spent on infrastructure, and <b>55% less latency</b> on the API.</> },
      ]}
      outcome={{
        label: "What it meant for the team",
        lead: "6 to 8 hours a week back for each engineer.",
        text: "Time that went to audits and reports went back into the product, and customers got their answers in about half the time.",
      }}
      steps={STEPS}
      credit={{
        title: "What was already there, and what I added",
        text: (
          <>
            The phones were already sending data, and the service and API were already running.
            I <mark>redesigned the service</mark> and <mark>set up Datadog</mark>, and worked with the team to{" "}
            <mark>cut the API’s latency</mark> and <mark>automate compliance</mark>.
          </>
        ),
      }}
      stack="Scala, Kafka, Postgres, AWS, Terraform and Datadog"
    />
  );
}
