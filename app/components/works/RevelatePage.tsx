import { Animated, vars } from "./Figures";

// Both bars grow at the same speed, so the shorter wait finishes first.
function Race() {
  return (
    <Animated>
      <div className="race">
        {[30, 12].map((minutes) => (
          <div key={minutes} style={vars({ "--size": minutes / 30, "--time": `${minutes / 10}s` })}>
            <i />
            <b>{minutes} min</b>
          </div>
        ))}
      </div>
    </Animated>
  );
}

const PIPELINE = [
  { name: "NYSE, NASDAQ, TSX", job: "every trade" },
  { name: "Kafka", job: "carries the stream" },
  { name: "Kudu", job: "stores it" },
  { name: "Athena", job: "answers questions" },
  { name: "Clients", job: "API and live table" },
];

// Widths are percentages of the lane; the time limit sits at 64%.
const QUERIES = [
  { size: 22 },
  { size: 41 },
  { size: 64, stopped: true },
  { size: 30 },
];

function QuerySlots() {
  return (
    <Animated>
      <div className="slots">
        {QUERIES.map(({ size, stopped }, index) => (
          <div className="slot" key={index}>
            <i style={vars({ "--width": `${size}%`, "--time": `${size / 25}s` })} />
            {stopped && <span>answers from a smaller window</span>}
          </div>
        ))}
        <em>time limit</em>
      </div>
    </Animated>
  );
}

const TRADES = [
  ["09:41:07", "ES", "1,204"],
  ["09:41:07", "CL", "318"],
  ["09:41:08", "ES", "2,650"],
  ["09:41:08", "GC", "97"],
  ["09:41:09", "NQ", "843"],
  ["09:41:09", "ZN", "1,120"],
  ["09:41:10", "ES", "406"],
  ["09:41:10", "CL", "75"],
  ["09:41:11", "NQ", "2,011"],
];

function WindowedTable() {
  return (
    <div className="windowed">
      {TRADES.map((cells, index) => (
        <div className={index > 1 && index < 7 ? "drawn" : undefined} key={index}>
          {cells.map((cell) => <span key={cell}>{cell}</span>)}
        </div>
      ))}
    </div>
  );
}

export function RevelatePage() {
  return (
    <>
      <header className="work-header">
        <h1>Trade analytics in 12 minutes, not 30</h1>
        <p className="work-meta">Revelate · Full stack engineer · 2019–2022</p>
      </header>

      <div className="work-hero" aria-hidden="true"><Race /></div>

      <dl className="work-facts">
        <div>
          <dt>The problem</dt>
          <dd>Analytics on the day’s trades landed 30 minutes after the market closed. By then it was too late to act on them.</dd>
        </div>
        <div>
          <dt>What I built</dt>
          <dd>A streaming pipeline that reads every trade from three exchanges, and a live table for CME Group to explore the results.</dd>
        </div>
        <div>
          <dt>What changed</dt>
          <dd>Results arrive in 12 minutes, across 200–400 million messages a day. The table helped bring in new revenue.</dd>
        </div>
      </dl>

      <section className="work-wide">
        <h2>How a trade becomes an answer</h2>
        <ol className="pipeline" role="list">
          {PIPELINE.map(({ name, job }) => (
            <li key={name}><b>{name}</b> {job}</li>
          ))}
        </ol>
        <p className="work-note">Airflow keeps the jobs on schedule.</p>
      </section>

      <section className="work-split">
        <div>
          <p className="work-label">The hard part</p>
          <h2>One slow query could hold up every fast one.</h2>
          <p>Some questions took 200 milliseconds. Others took minutes. At peak hours, a few slow ones could block everyone else.</p>
          <p>So we gave every query a time limit. When one ran over, it was stopped and answered from a smaller window worked out in advance. Clients always got an answer, and we stopped paying for runaway queries.</p>
        </div>
        <div className="work-drawing" aria-hidden="true"><QuerySlots /></div>
      </section>

      <section className="work-split work-split--flip">
        <div>
          <p className="work-label">The other hard part</p>
          <h2>Tens of thousands of rows, in a browser.</h2>
          <p>CME Group could only get this data through an API. They wanted to scroll and filter it live.</p>
          <p>The table only draws the rows you can see, and remembers the work it has already done. It stays quick however far you scroll.</p>
        </div>
        <div className="work-drawing work-drawing--flush" aria-hidden="true"><WindowedTable /></div>
      </section>

      <p className="work-stack">Built with Java, Spring Boot, Kafka, Kudu, Spark, Athena, Airflow, Datadog and React.</p>
    </>
  );
}
