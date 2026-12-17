const TOOLS = [
  {
    name: "lumi",
    description: "Visually learn any concept.",
    icon: <><circle className="hi" cx="16" cy="16" r="5" /><path d="M16 4v4M16 24v4M4 16h4M24 16h4" /></>,
  },
  {
    name: "repomap",
    description: "Navigate any GitHub repo visually and cut onboarding time.",
    icon: <><path d="M16 8v10M8 22v-4h16v4" /><circle className="hi" cx="16" cy="6" r="3" /><circle cx="8" cy="25" r="3" /><circle cx="24" cy="25" r="3" /></>,
  },
  {
    name: "recap",
    description: "Extract targeted insights from any content on the web.",
    icon: <><path d="M5 7h22M5 25h16" /><rect className="hi" x="4" y="13" width="22" height="6" rx="3" /></>,
  },
  {
    name: "stellar",
    description: "Explore 120K catalogued stars in a gamified way.",
    icon: <><path d="M8 9l6 11 10-13M14 20l11 4" /><circle className="hi" cx="24" cy="7" r="3.5" /><circle className="hi" cx="14" cy="20" r="3" /></>,
  },
  {
    name: "hone",
    description: "Harden project specs through adversarial critique loops.",
    icon: <><path d="M25 12a10 10 0 1 0 1 6" /><path className="hi-line" d="M26 5v7h-7" /></>,
  },
];

export function OpenSourceTools() {
  return (
    <section className="tools" aria-labelledby="tools-heading">
      <h2 id="tools-heading">Small tools</h2>
      <ul role="list">
        {TOOLS.map(({ name, description, icon }) => (
          <li key={name}>
            <a href={`https://github.com/humzakhan/${name}`} title={description} target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 32 32" aria-hidden="true">{icon}</svg>
              {name}
              <span className="sr-only">: {description}</span>
            </a>
          </li>
        ))}
        <li>
          <a className="tools-all" href="https://github.com/humzakhan" target="_blank" rel="noopener noreferrer">More on GitHub ↗</a>
        </li>
      </ul>
    </section>
  );
}
