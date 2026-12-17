import type { ReactNode } from "react";
import { vars } from "./Figures";

// Step drawings used by more than one project page. `on` marks the part the
// step is about. Names and numbers inside them are made up unless the text
// beside them says otherwise.

export function Flow({ items }: { items: { label: string; detail?: string; on?: boolean }[] }) {
  return (
    <div className="path">
      {items.map(({ label, detail, on }) => (
        <span className={on ? "on" : undefined} key={label}>{label}{detail && <small>{detail}</small>}</span>
      ))}
    </div>
  );
}

export function Rows({ rows }: { rows: { label: ReactNode; value: string; on?: boolean; off?: boolean }[] }) {
  return (
    <div className="rows">
      {rows.map(({ label, value, on, off }, index) => (
        <div className={off ? "off" : undefined} key={index}><span>{label}</span><b className={on ? "on" : undefined}>{value}</b></div>
      ))}
    </div>
  );
}

/** Bars to scale. `size` is a percentage of the full width. */
export function Bars({ bars }: { bars: { label: string; size: number; on?: boolean }[] }) {
  return (
    <div className="bars">
      {bars.map(({ label, size, on }) => (
        <div key={label}><small>{label}</small><i className={on ? "on" : undefined} style={vars({ "--size": `${size}%` })} /></div>
      ))}
    </div>
  );
}

// Same table twice: a query reads all of it, then only the partition it needs.
export function Partitions() {
  return (
    <div className="parts">
      {["Before", "After"].map((label) => (
        <div key={label}>
          <div className={label === "After" ? "parts-grid parts-grid--split" : "parts-grid"}>
            {Array.from({ length: 24 }, (_, cell) => (
              <i className={label === "Before" || cell % 6 === 3 ? "on" : undefined} key={cell} />
            ))}
          </div>
          <small>{label}</small>
        </div>
      ))}
    </div>
  );
}
