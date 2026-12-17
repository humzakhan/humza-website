import type { PointerEvent, ReactNode } from "react";

// Hovering a demo pauses its loop and hands its pointer to the visitor: the
// pointer follows the mouse and whichever [data-row] is under it lights up.
function trackPointer(event: PointerEvent<HTMLDivElement>) {
  if (event.pointerType !== "mouse") return;
  const demo = event.currentTarget;

  if (!("live" in demo.dataset)) {
    // Slide the open panel away from wherever the loop had left it.
    const panel = demo.querySelector<HTMLElement>(".vs-order");
    const from = panel && getComputedStyle(panel).transform;
    demo.dataset.live = "";
    if (panel && from && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      panel.animate([{ transform: from }, { transform: "translateX(105%)" }], {
        duration: 250,
        easing: "ease-out",
      });
    }
  }

  const bounds = demo.getBoundingClientRect();
  demo.style.setProperty("--x", `${event.clientX - bounds.left}px`);
  demo.style.setProperty("--y", `${event.clientY - bounds.top}px`);

  const active = event.target instanceof Element ? event.target.closest("[data-row]") : null;
  demo.querySelectorAll("[data-row]").forEach((row) => {
    row.toggleAttribute("data-active", row === active);
  });
}

function releasePointer(event: PointerEvent<HTMLDivElement>) {
  delete event.currentTarget.dataset.live;
}

function DemoWindow({ rail = false, children }: { rail?: boolean; children: ReactNode }) {
  return (
    <div className={rail ? "vs-window" : "vs-window fs-window"}>
      {rail && (
        <div className="vs-rail">
          {Array.from({ length: 5 }, (_, index) => <span key={index} />)}
        </div>
      )}
      <div className="vs-main" onPointerMove={trackPointer} onPointerLeave={releasePointer}>
        {children}
        <svg className="vs-pointer" viewBox="0 0 16 16">
          <path d="M2 1.5 14 7.2 8.6 8.8 6.4 14Z" />
        </svg>
      </div>
    </div>
  );
}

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
    <DemoWindow rail>
      <div className="vs-board">
        <span className="vs-title">Maintenance</span>
        <div className="vs-lanes">
          {LANES.map((lane) => (
            <div className="vs-lane" key={lane.name}>
              <span className="vs-lane-name">{lane.name}</span>
              {lane.jobs.map((job) => (
                <div className="vs-job" data-row key={job.title}>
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
    </DemoWindow>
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
    <DemoWindow>
      <div className="vs-board">
        <div className="fs-head">
          <span className="vs-title">Statement</span>
          <span className="fs-offline">offline</span>
        </div>
        <div className="fs-rows">
          <span className="fs-highlight" />
          {STATEMENT.map((row) => (
            <div className="fs-row" data-row key={row.line}>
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
    </DemoWindow>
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
            <h3 id="verstack-heading">Verstack</h3>
            <span className="building-arrow" aria-hidden="true">
              <svg viewBox="0 0 8 8"><path d="M1.5 6.5 6.5 1.5M2.5 1.5h4v4" /></svg>
            </span>
          </div>
          <p className="building-desc">Spatial intelligence meets autonomous maintenance. AI finds the issue, and agents coordinate the repair.</p>
          <ul className="building-kpis" role="list">
            <li><strong>79→92%</strong> issues caught in pilot</li>
            <li><strong>24/7</strong> maintenance agents</li>
          </ul>
        </a>

        <article className="building-tile">
          <div className="building-stage" aria-hidden="true">
            <StatementReader />
          </div>
          <div className="building-tile-heading">
            <h3>Small specialist models</h3>
          </div>
          <p className="building-desc">Post-training small open-weight models to match the performance of frontier models on hyperspecific tasks.</p>
          <ul className="building-kpis" role="list">
            <li><strong>CA + US</strong> public filings</li>
            <li><strong>0</strong> network calls</li>
          </ul>
        </article>
      </div>
    </section>
  );
}
