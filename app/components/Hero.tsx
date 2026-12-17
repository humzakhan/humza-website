// Vertical slices of the flag. Each one bobs slightly later than the last.
const FLAG_STRIPS = 10;

function WavingFlag() {
  return (
    <span className="flag" aria-hidden="true">
      {Array.from({ length: FLAG_STRIPS }, (_, index) => (
        <span
          key={index}
          style={{
            backgroundPositionX: `${index * -2}px`,
            animationDelay: `${index * -0.2}s`,
          }}
        />
      ))}
    </span>
  );
}

export function Hero() {
  return (
    <section className="hero home-hero">
      <p className="eyebrow hero-location">
        <WavingFlag />
        Montréal, Canada
      </p>
      <h1 className="hero-heading">Sr. Product Engineer</h1>
      <p className="hero-text">
        AI and product engineer building data infrastructure and long-running agents across
        enterprise, productivity and fintech, with the safeguards that keep AI useful and safe.
        Lately I&apos;m training small models to beat frontier models on specialised business
        tasks, starting with finance.
      </p>
      <p className="hero-text">
        I dropped out of college in my freshman year and learned engineering by building. I still
        do, with occasional detours into physics and arguments with my own agents.
      </p>
    </section>
  );
}
