const TOOLS = [
  { name: "lumi", description: "Visually learn any concept." },
  { name: "repomap", description: "Navigate any GitHub repo visually and cut onboarding time." },
  { name: "recap", description: "Extract targeted insights from any content on the web." },
  { name: "stellar", description: "Explore 120K catalogued stars in a gamified way." },
  { name: "hone", description: "Harden project specs through adversarial critique loops." },
];

export function OpenSourceTools() {
  return (
    <section className="tools" aria-labelledby="tools-heading">
      <h2 id="tools-heading">Small tools</h2>
      <ul role="list">
        {TOOLS.map(({ name, description }) => (
          <li key={name}>
            <a href={`https://github.com/humzakhan/${name}`} title={description} target="_blank" rel="noopener noreferrer">
              {name}
              <span className="sr-only">: {description}</span>
            </a>
          </li>
        ))}
      </ul>
      <a className="tools-all" href="https://github.com/humzakhan" target="_blank" rel="noopener noreferrer">More on GitHub ↗</a>
    </section>
  );
}
