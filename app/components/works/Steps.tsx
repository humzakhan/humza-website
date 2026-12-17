import type { ReactNode } from "react";

export interface Step { title: string; body: string[]; drawing: ReactNode }

export function Steps({ title = "How I did it", steps }: { title?: string; steps: Step[] }) {
  return (
    <section className="work-section">
      <h2>{title}</h2>
      {steps.map((step) => (
        <div className="work-step" key={step.title}>
          <div>
            <h3>{step.title}</h3>
            {step.body.map((text) => <p key={text}>{text}</p>)}
          </div>
          <div className="work-drawing" aria-hidden="true">{step.drawing}</div>
        </div>
      ))}
    </section>
  );
}
