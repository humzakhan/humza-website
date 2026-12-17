import { Bars, Flow, Rows } from "./Drawings";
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

const STEPS: Step[] = [
  {
    title: "Redesigned ingestion around Kafka",
    body: [
      "Telemetry from about 12 million phones fed the security graph Lookout used to spot threats. The service taking it in was expensive to run and hard to debug.",
      "I redesigned it as an event-driven pipeline. Kafka sits between the phones and the processing, with the work split across more queues, so a spike in traffic waits in a topic and doesn’t overwhelm the services behind it. Consumers read in batches and scale out separately from the intake.",
      "It kept up with the same 12 million devices and cost $60K a year less.",
    ],
    drawing: (
      <Flow items={[
        { label: "12M phones" },
        { label: "Kafka", detail: "Holds the spikes, feeds consumers in batches", on: true },
        { label: "Security graph" },
      ]} />
    ),
  },
  {
    title: "Made sure no message was lost",
    body: [
      "At this volume some messages will always fail. One malformed event, a poison message, can hold up everything queued behind it or get dropped without anyone knowing.",
      "I added dead letter queues. A message that can’t be processed moves to its own queue, where we can inspect it, and the rest of the stream keeps moving.",
    ],
    drawing: (
      <Rows rows={[
        { label: "Message processed", value: "Security graph" },
        { label: "Message failed", value: "Dead letter queue", on: true },
        { label: "Message dropped", value: "Never", on: true },
      ]} />
    ),
  },
  {
    title: "Cut API latency by 55%",
    body: [
      "Too many requests went all the way to the database. I designed more caching layers between it and the API, so repeated reads are answered from memory.",
      "For the reads that still reach the database, I partitioned the largest tables. Partition pruning means a query scans only the slice it needs. We also batched calls that had been made one by one, and denormalized data that was always read together to avoid the joins.",
    ],
    drawing: (
      <Flow items={[
        { label: "API" },
        { label: "Cache", detail: "Answers repeated reads", on: true },
        { label: "Database" },
      ]} />
    ),
  },
  {
    title: "Made every stage observable",
    body: [
      "A pipeline with more queues has more places to go wrong. I set up detailed Datadog monitoring across the critical systems, with alerts that reached people in the channels they used.",
      "By our measure, that made 35 to 45% more of the system visible.",
    ],
    drawing: <Bars bars={[{ label: "Visible before", size: 69 }, { label: "Visible after", size: 97, on: true }]} />,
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
];

export function LookoutPage() {
  return (
    <ProjectPage
      title="$60K a year saved on data from 12M phones, with 55% less API latency"
      hero={<Funnel />}
      role={<Tenure role="Senior software engineer" org="Lookout" from={[2022, 8]} to={[2024, 2]} />}
      facts={[
        { label: "The problem", text: <>The service that took in phone data was <b>costly to run</b> and <b>hard to debug</b>. Compliance work took another <b>6 to 8 hours a week</b> from each engineer.</> },
        { label: "What I designed", text: <>A <b>Kafka ingestion pipeline</b> with dead letter queues, the <b>caching and partitioning</b> behind the API, and the <b>Datadog monitoring</b> across both.</> },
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
            I designed the <mark>Kafka pipeline</mark>, the <mark>dead letter queues</mark>, the{" "}
            <mark>caching and partitioning</mark> and the <mark>Datadog monitoring</mark>, and worked with the team to
            build it and to <mark>automate compliance</mark>.
          </>
        ),
      }}
      stack="Scala, Kafka, Postgres, AWS, Terraform and Datadog"
    />
  );
}
