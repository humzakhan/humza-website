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
          <div className="building-stage">
            <div className="building-room" aria-hidden="true">
              <span className="building-scan" />
              <span className="building-pin" />
              <span className="building-pin" />
              <span className="building-pin" />
            </div>
            <span className="building-finding">◆ Leak under sink · Kitchen · 0:42</span>
          </div>
          <div className="building-tile-heading">
            <h3 id="verstack-heading">Verstack <span aria-hidden="true">↗</span></h3>
            <span className="home-status home-status--live">live</span>
          </div>
          <p className="building-desc">Walk a unit with your phone. AI pins every issue to the room.</p>
          <ul className="building-kpis" role="list">
            <li><strong>56→92%</strong> issues caught</li>
            <li><strong>−54%</strong> launch time</li>
          </ul>
        </a>

        <article className="building-tile">
          <div className="building-stage">
            <div className="building-document" aria-hidden="true">
              <span className="building-highlight" />
              {Array.from({ length: 10 }, (_, index) => (
                <span className="building-document-line" key={index} />
              ))}
            </div>
            <span className="building-extraction-arrow" aria-hidden="true">→</span>
            <div className="building-table" aria-hidden="true">
              {Array.from({ length: 10 }, (_, index) => <span key={index} />)}
            </div>
            <span className="building-offline">offline · no API calls</span>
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
