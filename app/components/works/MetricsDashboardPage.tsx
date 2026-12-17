import { DraggedColumn } from "./Figures";
import { ProjectPage } from "./ProjectPage";
import type { Step } from "./Steps";
import { Tenure } from "./Tenure";
import { workPathById } from "~/lib/works";

function Parts() {
  return (
    <div className="split-up">
      <div><span>One big page</span><small>jQuery</small></div>
      <div><span className="on">Table</span><span className="on">Pages</span><span className="on">Columns</span><span className="on">Views</span><small>React</small></div>
    </div>
  );
}

function Pages() {
  return (
    <div className="pages">
      {Array.from({ length: 9 }, (_, row) => <i className={row < 3 ? "on" : undefined} key={row} />)}
      <small>Loaded now</small>
      <small>Waits until you ask</small>
    </div>
  );
}

function Reorder() {
  return (
    <div className="reorder">
      {[["Symbol", "Volume", "Price", "Spread"], ["Symbol", "Spread", "Volume", "Price"]].map((columns) => (
        <div key={columns.join()}>
          {columns.map((name) => <span className={name === "Spread" ? "on" : undefined} key={name}>{name}</span>)}
        </div>
      ))}
    </div>
  );
}

// Which of the same nine metrics each team picked.
const TEAMS = [[0, 1, 4], [2, 4, 5, 8], [0, 3, 6, 7]];

function TeamViews() {
  return (
    <div className="teams">
      {TEAMS.map((picked, team) => (
        <div key={team}>
          <div>{Array.from({ length: 9 }, (_, metric) => <i className={picked.includes(metric) ? "on" : undefined} key={metric} />)}</div>
          <small>Team {team + 1}</small>
        </div>
      ))}
    </div>
  );
}

const STEPS: Step[] = [
  {
    title: "Rebuilt the page in React",
    body: [
      "The old app was one big jQuery page. In code like that, everything can touch everything else, so each new feature is a risk.",
      "I migrated it to React and split it into parts that each do one job. That made the next three changes much easier to add.",
    ],
    drawing: <Parts />,
  },
  {
    title: "Loaded a page at a time",
    body: [
      "The old app loaded everything before you could use any of it, including rows you might never look at.",
      "I added pagination, so it only loads the rows you’re looking at. The rest wait until you ask for them.",
    ],
    drawing: <Pages />,
  },
  {
    title: "Let people move the columns",
    body: [
      "Everyone used to get the same columns in the same order. The numbers you cared about could be far apart.",
      "I made the columns drag and drop, so you can put the ones you compare next to each other.",
    ],
    drawing: <Reorder />,
  },
  {
    title: "Let each team build its own view",
    body: [
      "Teams read the same metrics for different reasons. One fixed page can’t suit all of them.",
      "With custom views, each team could choose the metrics it needed and build a dashboard around them.",
    ],
    drawing: <TeamViews />,
  },
];

export function MetricsDashboardPage() {
  return (
    <ProjectPage
      title="Trading metrics, 7x faster and team by team"
      hero={<DraggedColumn rows={11} />}
      heroClass="work-hero--table"
      role={<Tenure role="Full stack engineer" org="Revelate" from={[2019, 3]} to={[2022, 7]} />}
      facts={[
        { label: "The problem", text: <>Teams read their metrics in an old jQuery app. It loaded everything at once, which could take <b>40 to 70 seconds</b>, and there was <b>only one way to see it</b>.</> },
        { label: "What I helped with", text: <>Rebuilding it <b>in React</b>, loading <b>a page at a time</b>, and letting people <b>arrange the metrics themselves</b>.</> },
        { label: "What changed", text: <>It loads in <b>under 10 seconds</b>, and each team has <b>its own dashboard</b>.</> },
      ]}
      outcome={{
        label: "What it meant for each team",
        lead: "A dashboard they had built for themselves.",
        text: "As soon as new metrics were processed, every team could see them in its own view.",
      }}
      steps={STEPS}
      credit={{
        title: "What was already there, and what I added",
        text: (
          <>
            The metrics were already being worked out, and the jQuery app was already there to show them.
            I <mark>rebuilt it in React</mark>, <mark>added pagination</mark>, <mark>made the columns drag and drop</mark> and{" "}
            <mark>added custom views</mark>.
          </>
        ),
      }}
      also={{
        title: "Also at Revelate",
        items: [{
          title: "Trade analytics in 12 minutes, not 30",
          to: workPathById("tca"),
          text: "How I cut the time it took for trade metrics to reach clients.",
        }],
      }}
      stack="React, JavaScript and jQuery"
    />
  );
}
