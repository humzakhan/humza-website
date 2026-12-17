export function InterestsSection() {
  return (
    <section className="section" id="interests" aria-labelledby="interests-heading">
      <header className="section-heading">
        <h2 id="interests-heading">What I&apos;m into</h2>
        <p>Problems I want to spend the next years on.</p>
      </header>

      <ol className="interests-list" role="list">
        <li className="interest">
          <span className="interest-num" aria-hidden="true">01</span>
          <div>
            <h3 className="interest-title">Autonomous workflows with provenance</h3>
            <p className="interest-desc">
              Agents that execute multi-step business tasks while tracking what they used,
              what changed, what failed, and why the answer should be trusted.
            </p>
          </div>
          <div className="interest-side">
            <span className="home-status home-status--live">live</span>
            <a className="interest-proof" href="https://provenant.sh">
              provenant.sh <span aria-hidden="true">↗</span>
            </a>
          </div>
        </li>
        <li className="interest">
          <span className="interest-num" aria-hidden="true">02</span>
          <div>
            <h3 className="interest-title">Small models that run fully offline</h3>
            <p className="interest-desc">
              Classifiers, rerankers and small language models for specific business domains,
              measured honestly against frontier baselines.
            </p>
          </div>
          <div className="interest-side">
            <span className="home-status home-status--in-progress">in progress</span>
            <span className="interest-proof">financial statements first</span>
          </div>
        </li>
        <li className="interest">
          <span className="interest-num" aria-hidden="true">03</span>
          <div>
            <h3 className="interest-title">AI safety &amp; security for agents</h3>
            <p className="interest-desc">
              Agents that stay controllable when inputs are hostile: untrusted content treated
              as data, approvals bound to the exact action, evals that measure it.
            </p>
          </div>
          <div className="interest-side">
            <span className="home-status home-status--production">in production</span>
            <span className="interest-proof">injection-hardened pipeline</span>
          </div>
        </li>
      </ol>
    </section>
  );
}
