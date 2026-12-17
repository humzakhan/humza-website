import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

export const vars = (values: Record<`--${string}`, string | number>) => values as CSSProperties;

function figureAnimations(figure: HTMLElement) {
  return figure
    .getAnimations({ subtree: true })
    .filter((animation) => animation instanceof CSSAnimation);
}

// Plays once, when first seen, and again when a mouse enters the figure, or the
// tile around it on the works page.
export function Animated({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const figure = ref.current;
    if (!figure) return;
    const target = figure.closest(".work") ?? figure;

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
    target.addEventListener("pointerenter", onEnter);

    return () => {
      observer.disconnect();
      target.removeEventListener("pointerenter", onEnter);
    };
  }, []);

  return <div className="fig" ref={ref}>{children}</div>;
}

// Illustrations with made-up content, not screenshots.

/** Verstack: the agent proposes, the manager approves, and it can be undone. */
export function AgentAsk() {
  return (
    <div className="ask">
      <p className="ask-said">The kitchen faucet in 204 is leaking.</p>
      <div className="ask-card">
        <small>AI agent suggests</small>
        <b>Open an urgent work order for unit 204</b>
        <div><span className="yes">Approve</span><span>Not now</span></div>
      </div>
      <p className="ask-done">✓ Done, receipt saved <u>Undo</u></p>
    </div>
  );
}

/** Verstack: a unit filmed offline, with one room still to do. */
export function UnitWalk() {
  return (
    <div className="walk">
      <p><b>Unit 204</b><span>No signal</span></p>
      <div><span>Kitchen</span><i>0:42</i></div>
      <div><span>Bathroom</span><i>0:31</i></div>
      <div><span>Bedroom</span><i>0:38</i></div>
      <div className="missed"><span>Hallway</span><i>Missed</i></div>
    </div>
  );
}

/** Verstack: what a vendor sees when they open the link. */
export function VendorLink() {
  return (
    <div className="ask-card">
      <small>Private link · no account needed</small>
      <b>Kitchen faucet leaking, unit 204</b>
      <div><span className="yes">Accept</span><span>Send a bid</span><span>Ask</span><span>Decline</span></div>
    </div>
  );
}

export interface Stat { value: string; label: string }

/** Two or three numbers in a row. */
export function Stats({ stats }: { stats: Stat[] }) {
  return (
    <div className="stats">
      {stats.map(({ value, label }) => <p key={label}><b>{value}</b> {label}</p>)}
    </div>
  );
}

/** Verstack: arranging a repair the usual way, and with the steps taken out. */
export function TwoPaths() {
  return (
    <div className="walk two-paths">
      <small>The usual way</small>
      <ol>{["Call", "Voicemail", "Text", "Email", "Invoice"].map((step) => <li key={step}>{step}</li>)}</ol>
      <small>With Verstack</small>
      <ol className="on">{["Send", "Choose", "Done"].map((step) => <li key={step}>{step}</li>)}</ol>
    </div>
  );
}

/** Verstack: one finding, pinned to its frame. */
export function VideoFrames() {
  return (
    <div className="frames">
      <div>{Array.from({ length: 7 }, (_, frame) => <i className={frame === 4 ? "on" : undefined} key={frame} />)}</div>
      <p className="frames-label"><b>Faucet leaking</b><small>Kitchen · 1:42</small></p>
    </div>
  );
}

export function AgentPhone() {
  return (
    <div className="phone">
      <div className="phone-bar"><span>Agents</span><span>2 running</span></div>
      <div className="phone-task">Fix login redirect<small>Ready to review <b>Merge</b></small></div>
      <div className="phone-task">Speed up search<small>Running tests</small></div>
      <div className="phone-task">Update the docs<small>Writing</small></div>
      <div className="phone-task">Fix flaky test<small>Merged</small></div>
      <div className="phone-task">Add dark mode<small>Queued</small></div>
    </div>
  );
}

export function TracedNumber() {
  return (
    <div className="traced">
      Revenue grew to <mark>$4.2M</mark> this quarter.
      <div className="traced-source">
        <div><b>↳</b> q3-ledger.csv, row 118</div>
        <div><b>↳</b> checked, and can be replayed</div>
      </div>
    </div>
  );
}

/** Fauxbooks: the real command, and some of the files it writes. */
export function OneCommand() {
  return (
    <div className="command">
      <code><b>$</b> fbx gen monthly-close</code>
      <div>{["Ledger", "Bank", "Invoices", "Reports"].map((file) => <span key={file}>{file}</span>)}</div>
    </div>
  );
}

/** Two bars to scale. `share` is what is left, as a percentage of before. */
export function BeforeAfter({ before, after, share }: { before: string; after: string; share: number }) {
  return (
    <div className="before-after">
      <i /><span>{before}</span>
      <i className="after" style={vars({ "--share": `${share}%` })} /><span>{after}</span>
    </div>
  );
}

export function EightWeeks() {
  return (
    <div className="weeks">
      {[1, 2, 3, 4, 5, 6, 7].map((week) => <i key={week}>{week}</i>)}
      <i className="done">MVP</i>
    </div>
  );
}

// A table where the Spread column has been dragged to second place.
const COLUMNS = ["Symbol", "Spread", "Volume", "Price", "Fill rate"];
const CELLS = [52, 78, 40, 66, 88, 47, 71];

export function DraggedColumn({ rows }: { rows: number }) {
  return (
    <div className="columns">
      {COLUMNS.map((name, column) => (
        <div key={name}>
          <b>{name}</b>
          {Array.from({ length: rows }, (_, row) => (
            <i style={vars({ "--width": `${CELLS[(row * 2 + column * 3) % CELLS.length]}%` })} key={row} />
          ))}
        </div>
      ))}
    </div>
  );
}
