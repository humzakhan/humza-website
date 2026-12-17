import { Partitions } from "./Drawings";
import { vars } from "./Figures";
import { ProjectPage } from "./ProjectPage";
import type { Step } from "./Steps";
import { Tenure } from "./Tenure";
import { workPathById } from "~/lib/works";

// A half dial where the full sweep is 30 minutes. It starts full and closes to 12.
const DIAL = { x: 600, y: 468, radius: 400 };

function dialPoint(minute: number, radius: number) {
  const angle = Math.PI * (1 - minute / 30);
  return `${(DIAL.x + radius * Math.cos(angle)).toFixed(1)} ${(DIAL.y - radius * Math.sin(angle)).toFixed(1)}`;
}

function Clock() {
  const half = DIAL.radius / 2;
  return (
    <svg className="clock" viewBox="0 0 1200 500">
      <path className="clock-before" d={`M${dialPoint(0, DIAL.radius)}A${DIAL.radius} ${DIAL.radius} 0 0 1 ${dialPoint(30, DIAL.radius)}Z`} />
      {/* A thick stroke on a half-size arc draws the wedge, so its length can animate. */}
      <path
        className="clock-after"
        d={`M${dialPoint(0, half)}A${half} ${half} 0 0 1 ${dialPoint(30, half)}`}
        pathLength={30}
        strokeWidth={DIAL.radius}
      />
      {Array.from({ length: 31 }, (_, minute) => (
        <path
          className={minute <= 12 ? "clock-tick" : "clock-tick clock-tick--saved"}
          d={`M${dialPoint(minute, DIAL.radius + 13)}L${dialPoint(minute, DIAL.radius + (minute % 5 ? 23 : 32))}`}
          key={minute}
        />
      ))}
      <text x="330" y="405">12</text>
      <text className="clock-was" x="815" y="405">30</text>
    </svg>
  );
}

function QueryPath() {
  return (
    <div className="path">
      <span>Our query</span>
      <span className="on">Impala<small>open source, in C++</small></span>
      <span>Kudu</span>
    </div>
  );
}

function CachePath() {
  return (
    <div className="lookup">
      <div><span>Asked before</span><i style={vars({ "--size": "26%" })} /><b className="on">Redis</b></div>
      <div><span>First time</span><i style={vars({ "--size": "100%" })} /><b>Kudu</b></div>
    </div>
  );
}

const JOBS = [34, 26, 22, 18];

function SideBySide() {
  let start = 0;
  return (
    <div className="jobs">
      <div className="jobs-row">
        {JOBS.map((size) => {
          const left = start;
          start += size;
          return <i style={vars({ "--start": `${left}%`, "--size": `${size}%` })} key={size} />;
        })}
      </div>
      <small>One after another</small>
      <div className="jobs-stack">
        {JOBS.map((size) => <i style={vars({ "--start": "0%", "--size": `${size}%` })} key={size} />)}
      </div>
      <small>Side by side</small>
    </div>
  );
}

const STEPS: Step[] = [
  {
    title: "Read Impala’s source to find the slow part",
    body: [
      "We used Impala to query the data. From the outside you can see that a query is slow, but not why.",
      "Impala is open source, so I read the C++ behind it to see what it did with our queries. Once I knew where the time went, I could tune query performance and take some of it out.",
    ],
    drawing: <QueryPath />,
  },
  {
    title: "Split the data so each query reads less",
    body: [
      "The trades lived in a Kudu cluster. The more of a table a query has to read, the longer it takes, even when it only needs a small part.",
      "I added more partitions, which cut the tables into smaller pieces. A query could then go straight to the pieces it needed and skip the rest.",
    ],
    drawing: <Partitions />,
  },
  {
    title: "Kept repeat lookups in memory",
    body: [
      "The fastest query is the one you don’t run. I put a Redis cache in front of the cluster, so data we had already looked up came back from memory.",
      "That also left the cluster with less to do, and more room for the queries that did need it.",
    ],
    drawing: <CachePath />,
  },
  {
    title: "Ran the work side by side",
    body: [
      "Parts of the ingestion pipeline waited for each other when they didn’t have to. I ran those at the same time instead.",
      "It was the same cluster, doing more at once.",
    ],
    drawing: <SideBySide />,
  },
];

export function TradeAnalyticsPage() {
  return (
    <ProjectPage
      title="Analytics latency cut from 30 to 12 min at 400M messages/day"
      hero={<Clock />}
      role={<Tenure role="Full stack engineer" org="Revelate" from={[2019, 3]} to={[2022, 7]} />}
      facts={[
        { label: "The problem", text: <>Clients waited <b>30 minutes</b> to see how their trades had gone. By then it was often <b>too late to act</b>.</> },
        { label: "What I helped with", text: <>Finding where the time went, then cutting it from <b>the queries, the storage and the pipeline</b>.</> },
        { label: "What changed", text: <>The wait dropped to <b>12 minutes</b>, across <b>200&#8288;–&#8288;400 million messages</b> a day.</> },
      ]}
      outcome={{
        label: "What it meant for clients",
        lead: "275+ metrics on how their trades were executed, in time to use them.",
        text: "Clients made live trading decisions with these numbers. Getting them sooner helped them make better ones.",
      }}
      steps={STEPS}
      credit={{
        title: "What was already there, and what I added",
        text: (
          <>
            Trades already flowed in from NYSE, NASDAQ and TSX. The Kudu cluster was there to store them, and Impala to query them.
            I <mark>made the queries faster</mark>, <mark>added the partitions</mark>, <mark>introduced the Redis cache</mark> and{" "}
            <mark>ran the pipeline in parallel</mark>.
          </>
        ),
      }}
      also={{
        title: "Also at Revelate",
        items: [
          {
            title: "A dashboard each team could build",
            to: workPathById("dashboard"),
            text: "I rebuilt the page where teams read these metrics. It went from 40 to 70 seconds to load, to under 10.",
          },
          {
            title: "A time limit on every query",
            text: "Some questions took 200 milliseconds and others took minutes, so a few slow ones could block everyone. We stopped any query that ran over, and answered it from a smaller window worked out in advance.",
          },
          {
            title: "A live table for CME Group",
            text: "They could only get this data through an API. The table let them scroll and filter tens of thousands of rows in the browser, and it helped bring in new revenue.",
          },
        ],
      }}
      stack="Impala, Kudu, Redis, Kafka, Spark, Athena, Airflow, Java, Spring Boot, Datadog and React"
    />
  );
}
