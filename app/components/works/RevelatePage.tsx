import type { ReactNode } from "react";
import { Animated, vars } from "./Figures";
import { Tenure } from "./Tenure";

// A half dial where the full sweep is 30 minutes. It starts full and closes to 12.
const DIAL = { x: 600, y: 468, radius: 400 };

function dialPoint(minute: number, radius: number) {
  const angle = Math.PI * (1 - minute / 30);
  return `${(DIAL.x + radius * Math.cos(angle)).toFixed(1)} ${(DIAL.y - radius * Math.sin(angle)).toFixed(1)}`;
}

function Clock() {
  const half = DIAL.radius / 2;
  return (
    <Animated>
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
    </Animated>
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

// Same table twice: a query reads all of it, then only the partition it needs.
function Partitions() {
  return (
    <div className="parts">
      {["Before", "After"].map((label) => (
        <div key={label}>
          <div className={label === "After" ? "parts-grid parts-grid--split" : "parts-grid"}>
            {Array.from({ length: 24 }, (_, cell) => (
              <i className={label === "Before" || cell % 6 === 3 ? "on" : undefined} key={cell} />
            ))}
          </div>
          <small>{label}</small>
        </div>
      ))}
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

const STEPS: { title: string; body: string[]; drawing: ReactNode }[] = [
  {
    title: "Read Impala’s source to find the slow part",
    body: [
      "We used Impala to query the data. From the outside you can see that a query is slow, but not why.",
      "Impala is open source, so I read the C++ behind it to see what it did with our queries. Once I knew where the time went, I could take some of it out.",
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

export function RevelatePage() {
  return (
    <>
      <div className="work-hero" aria-hidden="true"><Clock /></div>

      <header className="work-header">
        <h1>Trade analytics in 12 minutes, not 30</h1>
        <Tenure role="Full stack engineer" org="Revelate" from={[2019, 3]} to={[2022, 7]} />
      </header>

      <dl className="work-facts">
        <div>
          <dt>The problem</dt>
          <dd>Clients waited <b>30 minutes</b> to see how their trades had gone. By then it was often <b>too late to act</b>.</dd>
        </div>
        <div>
          <dt>What I helped with</dt>
          <dd>Finding where the time went, then cutting it from <b>the queries, the storage and the pipeline</b>.</dd>
        </div>
        <div>
          <dt>What changed</dt>
          <dd>The wait dropped to <b>12 minutes</b>, across <b>200&#8288;–&#8288;400 million messages</b> a day.</dd>
        </div>
      </dl>

      <section className="work-outcome">
        <h2>What it meant for clients</h2>
        <p className="outcome-lead">
          <strong>275+</strong> <span>metrics on how their trades were executed, 12 minutes after they happened</span>
        </p>
        <div className="outcome-bar" aria-hidden="true">
          <span>12 min wait</span>
          <span>18 more minutes to act</span>
          <div><b>Trade happens</b></div>
          <div><b>After<small>metrics ready</small></b><b>Before<small>metrics ready</small></b></div>
        </div>
        <p>Clients used these numbers to make live trading decisions. Getting them sooner helped them make better ones.</p>
      </section>

      <section className="work-section">
        <h2>How I did it</h2>
        {STEPS.map(({ title, body, drawing }) => (
          <div className="work-step" key={title}>
            <div>
              <h3>{title}</h3>
              {body.map((text) => <p key={text}>{text}</p>)}
            </div>
            <div className="work-drawing" aria-hidden="true">{drawing}</div>
          </div>
        ))}
      </section>

      <section className="work-section">
        <h2>What was already there, and what I added</h2>
        <p className="work-credit">
          Trades already flowed in from NYSE, NASDAQ and TSX. The Kudu cluster was there to store them, and Impala to query them.
          I <mark>made the queries faster</mark>, <mark>added the partitions</mark>, <mark>introduced the Redis cache</mark> and{" "}
          <mark>ran the pipeline in parallel</mark>.
        </p>
      </section>

      <section className="work-section">
        <h2>Also at Revelate</h2>
        <div className="work-also">
          <div>
            <h3>A time limit on every query</h3>
            <p>Some questions took 200 milliseconds and others took minutes, so a few slow ones could block everyone. We stopped any query that ran over, and answered it from a smaller window worked out in advance.</p>
          </div>
          <div>
            <h3>A live table for CME Group</h3>
            <p>They could only get this data through an API. The table let them scroll and filter tens of thousands of rows in the browser, and it helped bring in new revenue.</p>
          </div>
        </div>
      </section>

      <p className="work-stack">Worked with Impala, Kudu, Redis, Kafka, Spark, Athena, Airflow, Java, Spring Boot, Datadog and React.</p>
    </>
  );
}
