import { Flow, Rows } from "./Drawings";
import { vars } from "./Figures";
import { ProjectPage } from "./ProjectPage";
import type { Step } from "./Steps";
import { Role } from "./Tenure";

const LINES = [[46, 18], [34, 24], [52, 15], [40, 21]];

function Statement() {
  return (
    <div className="statement">
      {LINES.map(([label, amount], index) => (
        <p key={label}><i style={vars({ "--size": `${label}%` })} /><i className="read" style={vars({ "--size": `${amount}%`, "--delay": `${0.5 + index * 0.25}s` })} /></p>
      ))}
    </div>
  );
}

const STEPS: Step[] = [
  {
    title: "Made statements where I know the answers",
    body: [
      "Real statements are private, so I generate fake ones in English and French. I know every figure in them, which means I can tell exactly what a model got right.",
    ],
    drawing: (
      <Rows rows={[
        { label: "Solde d’ouverture", value: "1,204.50", on: true },
        { label: "Deposit", value: "350.00", on: true },
        { label: "Closing balance", value: "1,554.50", on: true },
      ]} />
    ),
  },
  {
    title: "Set the bar before training",
    body: [
      "A trained model is only worth it if it beats the easy options. So first I’ll test plain rules, a small model with no training, and one already made for data extraction.",
      "Then I’ll train my own and see how much it improves as it gets more examples.",
    ],
    drawing: <Rows rows={[{ label: "Plain rules", value: "Next" }, { label: "Qwen3.5-4B, untrained", value: "Next" }, { label: "NuExtract3", value: "Next" }, { label: "My model", value: "Then this", on: true }]} />,
  },
  {
    title: "Locked down everything around it",
    body: [
      "Files are read inside a sealed sandbox, and if the sandbox isn’t there, nothing runs. Error messages are cleaned so private details can’t slip out.",
      "Text in a PDF is treated as data, even if it’s written like an instruction.",
    ],
    drawing: <Flow items={[{ label: "PDF" }, { label: "Sandbox", detail: "nothing gets out", on: true }, { label: "Figures" }]} />,
  },
];

export function StatementPage() {
  return (
    <ProjectPage
      title="Bank statements read by a small AI model, without leaving your machine"
      hero={<Statement />}
      heroClass="work-hero--card"
      role={<Role role="Independent research" detail="In progress · no results yet" />}
      facts={[
        { label: "The problem", text: <>Bank statements are <b>private</b>, <b>messy</b> and, in Canada, often in <b>English and French</b>. Most AI tools need you to <b>send them away</b> to be read.</> },
        { label: "What I’m building", text: <>A <b>small open model</b> trained for this one job, that runs <b>locally, on your own computer</b>.</> },
        { label: "Where it is", text: <>The <b>data</b> and the <b>tests</b> are built. The first training run is next.</> },
      ]}
      outcome={{
        label: "What it would mean",
        lead: "Get the numbers out of a statement without showing it to anyone.",
        text: "That’s the goal. I’ll measure it against strong alternatives before I claim it works.",
      }}
      stepsTitle="How I’m doing it"
      steps={STEPS}
      credit={{
        title: "What’s done, and what’s next",
        text: (
          <>
            I’ve built <mark>the data pipeline</mark> and <mark>the tests</mark>. Next I’ll score the models that already exist, then train
            mine and compare.
          </>
        ),
      }}
      stack="Python, Qwen3.5-4B, NuExtract3, LoRA and Temporal"
    />
  );
}
