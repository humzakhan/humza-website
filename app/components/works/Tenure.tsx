import { vars } from "./Figures";

// The bar runs from my first client work to now.
const CAREER = { start: 2016, end: 2027 };

const plural = (count: number, unit: string) => `${count} ${unit}${count === 1 ? "" : "s"}`;

/** `from` and `to` are the first and last months worked, as [year, month]. */
export function Tenure({ role, org, from, to }: {
  role: string;
  org: string;
  from: [number, number];
  to: [number, number];
}) {
  const months = (to[0] - from[0]) * 12 + to[1] - from[1] + 1;
  const length = [
    months >= 12 && plural(Math.floor(months / 12), "year"),
    months % 12 > 0 && plural(months % 12, "month"),
  ].filter(Boolean).join(" ");

  const career = CAREER.end - CAREER.start;
  const start = (from[0] + (from[1] - 1) / 12 - CAREER.start) / career;
  const years = `${from[0]} – ${to[0]}`;

  return (
    <div className="tenure" style={vars({ "--start": `${start * 100}%`, "--length": `${(months / 12 / career) * 100}%` })}>
      <p><b>{role}</b> {org} · {length}<span className="sr-only">, {years}</span></p>
      <div aria-hidden="true">
        <div className="tenure-bar"><i /></div>
        <div className="tenure-years"><span>{CAREER.start}</span><b>{years}</b><span>Now</span></div>
      </div>
    </div>
  );
}
