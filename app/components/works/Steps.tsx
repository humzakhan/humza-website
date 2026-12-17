import type { ReactNode } from "react";

export interface Step { title: string; body: string[]; drawing: ReactNode }

export function Steps({ steps }: { steps: Step[] }) {
  return (
    <section className="work-section">
      <h2>How I did it</h2>
      {steps.map(({ title, body, drawing }) => (
        <div className="work-step" key={title}>
          <div>
            <h3>{title}</h3>
            {body.map((text) => <p key={text}>{text}</p>)}
          </div>
          <div className="work-drawing" aria-hidden="true">{drawing}</div>
        </div>
      ))}
    </section>
  );
}
