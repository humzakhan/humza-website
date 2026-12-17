// Miniature of the maintenance board demo on verstack.ai/demo.
const LANES = [
  {
    name: "Needs decision",
    jobs: [
      { title: "Replace door closer", place: "Lobby · General", urgency: "medium" },
      { title: "Kitchen faucet leaking", place: "109 · Plumbing", urgency: "high" },
    ],
  },
  {
    name: "Approved",
    jobs: [
      { title: "Water heater leaking", place: "214 · Plumbing", urgency: "high" },
      { title: "Clean kitchen", place: "318 · General", urgency: "medium" },
    ],
  },
];

function VerstackBoard() {
  return (
    <div className="vs-window">
      <div className="vs-rail">
        {Array.from({ length: 5 }, (_, index) => <span key={index} />)}
      </div>
      <div className="vs-main">
        <div className="vs-board">
          <span className="vs-title">Maintenance</span>
          <div className="vs-lanes">
            {LANES.map((lane) => (
              <div className="vs-lane" key={lane.name}>
                <span className="vs-lane-name">{lane.name}</span>
                {lane.jobs.map((job) => (
                  <div className="vs-job" key={job.title}>
                    <span className={`vs-job-title vs-urgency--${job.urgency}`}>{job.title}</span>
                    <span className="vs-job-place">{job.place}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
        <div className="vs-order">
          <span className="vs-job-title vs-urgency--high">Kitchen faucet leaking</span>
          <div className="vs-order-row"><span>Stage</span>Needs decision</div>
          <div className="vs-order-row"><span>Unit</span>109 · Kitchen</div>
          <div className="vs-order-row"><span>Trade</span>Plumbing</div>
          <div className="vs-order-row"><span>Source</span>Inspection</div>
        </div>
        <svg className="vs-pointer" viewBox="0 0 16 16">
          <path d="M2 1.5 14 7.2 8.6 8.8 6.4 14Z" />
        </svg>
      </div>
    </div>
  );
}

// Illustrative figures. They balance: 420 + 980 = 310 + 1,090.
const STATEMENT = [
  { line: "Trade receivables", amount: "420", label: "Current assets" },
  { line: "Plant & equipment", amount: "980", label: "Fixed assets" },
  { line: "Accounts payable", amount: "310", label: "Current liabilities" },
  { line: "Retained earnings", amount: "1,090", label: "Equity" },
];

function StatementReader() {
  return (
    <div className="vs-window fs-window">
      <div className="vs-main">
        <div className="vs-board">
          <div className="fs-head">
            <span className="vs-title">Statement</span>
            <span className="fs-offline">offline</span>
          </div>
          <div className="fs-rows">
            <span className="fs-highlight" />
            {STATEMENT.map((row) => (
              <div className="fs-row" key={row.line}>
                <span className="fs-line">{row.line}</span>
                <span className="fs-amount">{row.amount}</span>
                <span className="fs-label">{row.label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="vs-order">
          <span className="fs-summary-title">Balance sheet</span>
          <div className="fs-total"><span>Assets</span>1,400</div>
          <div className="fs-total"><span>Liabilities</span>310</div>
          <div className="fs-total"><span>Equity</span>1,090</div>
          <div className="fs-total fs-total--check"><span>Balanced</span>✓</div>
        </div>
      </div>
    </div>
  );
}

export function BuildingSection() {
  return (
    <section className="section" id="building" aria-labelledby="building-heading">
      <header className="section-heading">
        <h2 id="building-heading">What I&apos;m building</h2>
        <p>Two things, in production and in training.</p>
      </header>

      <div className="building-grid">
        <a
          className="building-tile"
          href="https://verstack.ai"
          target="_blank"
          rel="noreferrer"
          aria-labelledby="verstack-heading"
        >
          <div className="building-stage" aria-hidden="true">
            <VerstackBoard />
          </div>
          <div className="building-tile-heading">
            <h3 id="verstack-heading">Verstack <span aria-hidden="true">↗</span></h3>
            <span className="home-status home-status--live">live</span>
          </div>
          <p className="building-desc">Spatial intelligence meets autonomous maintenance. AI finds the issue, and agents run the repair.</p>
          <ul className="building-kpis" role="list">
            <li><strong>56→92%</strong> issues caught</li>
            <li><strong>Agentic</strong> from finding to work order</li>
          </ul>
        </a>

        <article className="building-tile">
          <div className="building-stage" aria-hidden="true">
            <StatementReader />
          </div>
          <div className="building-tile-heading">
            <h3>Small specialist models</h3>
            <span className="home-status home-status--in-progress">training</span>
          </div>
          <p className="building-desc">Small open models that beat frontier models on one task. First: reading financial statements.</p>
          <ul className="building-kpis" role="list">
            <li><strong>CA + US</strong> public filings</li>
            <li><strong>0</strong> network calls</li>
          </ul>
        </article>
      </div>
    </section>
  );
}
