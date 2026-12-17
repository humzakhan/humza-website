import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

const vars = (values: Record<`--${string}`, string | number>) => values as CSSProperties;

function figureAnimations(figure: HTMLElement) {
  return figure
    .getAnimations({ subtree: true })
    .filter((animation) => animation instanceof CSSAnimation);
}

// Plays once, when first seen, and again when a mouse enters the tile.
function Animated({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const figure = ref.current;
    const tile = figure?.closest(".work");
    if (!figure || !tile) return;

    // CSS starts the animations on load. Below the fold, hold them at the
    // first frame until the figure scrolls into view.
    const observer = new IntersectionObserver(
      ([entry]) => {
        for (const animation of figureAnimations(figure)) {
          if (entry.isIntersecting) {
            animation.play();
          } else {
            animation.pause();
            animation.currentTime = 0;
          }
        }
        if (entry.isIntersecting) observer.disconnect();
      },
      { threshold: 0.6 },
    );
    observer.observe(figure);

    function onEnter(event: Event) {
      if (!figure || (event as PointerEvent).pointerType !== "mouse") return;
      const animations = figureAnimations(figure);
      if (animations.some((animation) => animation.playState !== "finished")) return;
      for (const animation of animations) {
        animation.currentTime = 0;
        animation.play();
      }
    }
    tile.addEventListener("pointerenter", onEnter);

    return () => {
      observer.disconnect();
      tile.removeEventListener("pointerenter", onEnter);
    };
  }, []);

  return <div className="fig" ref={ref}>{children}</div>;
}

interface CountProps {
  from?: number;
  to: number;
  seconds: number;
  delay: number;
  unit: string;
  className?: string;
}

function Count({ from = 0, to, seconds, delay, unit, className = "" }: CountProps) {
  return (
    <b
      className={`fig-count ${className}`}
      data-unit={unit}
      style={vars({ "--from": from, "--count": to, "--time": `${seconds}s`, "--delay": `${delay}s` })}
    />
  );
}

// One dot per issue in every hundred: 79 caught before, 13 more now, 8 missed.
const CAUGHT_BEFORE = 79;
const CAUGHT_NOW = 92;

export function VerstackFigure() {
  return (
    <Animated>
      <div className="fig-headline">
        <Count className="fig-count--big" from={CAUGHT_BEFORE} to={CAUGHT_NOW} seconds={1.5} delay={1.1} unit="%" />
        of issues caught
      </div>
      <div className="fig-dots">
        {Array.from({ length: 100 }, (_, index) => {
          if (index >= CAUGHT_NOW) return <i className="fig-dot--missed" key={index} />;
          if (index >= CAUGHT_BEFORE) {
            const delay = 1.1 + (index - CAUGHT_BEFORE) * 0.115;
            return <i className="fig-dot--new" key={index} style={vars({ "--delay": `${delay.toFixed(2)}s` })} />;
          }
          return <i key={index} style={vars({ "--delay": `${(index * 0.008).toFixed(3)}s` })} />;
        })}
      </div>
    </Animated>
  );
}

// Both bars grow at the same speed, a tenth of a second per minute.
const DELIVERY = [
  { label: "Before", minutes: 30 },
  { label: "After", minutes: 12 },
];

export function TradeFigure() {
  return (
    <Animated>
      {DELIVERY.map(({ label, minutes }) => (
        <div className="fig-race" key={label}>
          <span>{label}</span>
          <div className="fig-race-track">
            <i style={vars({ "--size": minutes / 30, "--time": `${minutes / 10}s`, "--delay": "0.2s" })} />
            <Count to={minutes} seconds={minutes / 10} delay={0.2} unit=" min" />
          </div>
        </div>
      ))}
    </Animated>
  );
}

const SAVINGS = [
  { label: "API latency", cut: 55, delay: 0.4 },
  { label: "Infra cost", cut: 30, delay: 0.8 },
];

export function IngestionFigure() {
  return (
    <Animated>
      {SAVINGS.map(({ label, cut, delay }) => (
        <div className="fig-cut" key={label}>
          <span>{label}</span>
          <div className="fig-cut-track">
            <i style={vars({ "--size": `${100 - cut}%`, "--delay": `${delay}s` })} />
          </div>
          <Count className="fig-count--cut" to={cut} seconds={1.2} delay={delay} unit="%" />
        </div>
      ))}
      <p className="fig-note">12M devices feeding it</p>
    </Animated>
  );
}

// Still line drawings, one per project. `hi` marks the part that matters.
const SKETCHES = {
  sorbet: (
    <>
      {Array.from({ length: 8 }, (_, week) => (
        <rect className={week === 7 ? "hi" : undefined} key={week} x={6 + week * 8.5} y="14" width="6.5" height="13" rx="1.5" />
      ))}
    </>
  ),
  syndic: (
    <>
      <path d="M28 41V9a4 4 0 0 1 4-4h16a4 4 0 0 1 4 4v32" />
      <rect x="32" y="11" width="16" height="4" rx="1.5" />
      <rect x="32" y="18" width="16" height="4" rx="1.5" />
      <rect className="hi" x="32" y="25" width="16" height="5" rx="1.5" />
    </>
  ),
  provenant: (
    <>
      <rect className="hi" x="8" y="7" width="26" height="9" rx="1.5" />
      <path d="M14 16v6h6M26 25v7h6" />
      <rect x="22" y="19" width="28" height="5" rx="1.5" />
      <rect x="34" y="29" width="30" height="5" rx="1.5" />
    </>
  ),
  fauxbooks: (
    <>
      {[8, 18, 28].map((y) => (
        <g key={y}>
          <rect x="8" y={y} width="42" height="5" rx="1.5" />
          <path className="hi" d={`M58 ${y + 2}l3 3 6-6`} />
        </g>
      ))}
    </>
  ),
  finlab: (
    <>
      <rect x="8" y="8" width="62" height="4" rx="1.5" />
      <path d="M40 15v6" />
      <rect x="8" y="25" width="18" height="9" rx="1.5" />
      <rect x="30" y="25" width="18" height="9" rx="1.5" />
      <rect className="hi" x="52" y="25" width="18" height="9" rx="1.5" />
    </>
  ),
  blockunion: (
    <>
      <rect x="6" y="15" width="16" height="11" rx="1.5" />
      <path d="M24 20.5h6M52 20.5h5" />
      <rect x="32" y="15" width="18" height="11" rx="1.5" />
      <circle className="hi" cx="66" cy="20.5" r="6.5" />
    </>
  ),
  mtm: (
    <>
      <circle className="hi" cx="16" cy="20.5" r="6" />
      <path d="M24 20.5h14M42 9h-4v23h4" />
      {[5, 16.5, 28].map((y) => (
        <rect key={y} x="42" y={y} width="28" height="8" rx="1.5" />
      ))}
    </>
  ),
};

export function SketchFigure({ name }: { name: keyof typeof SKETCHES }) {
  return <svg className="sketch" viewBox="0 0 78 41">{SKETCHES[name]}</svg>;
}
