import { Rows } from "./Drawings";
import { ProjectPage } from "./ProjectPage";
import type { Step } from "./Steps";
import { Role } from "./Tenure";

/** A phone from Syndic's website, running off the foot of its frame. */
function Screen({ name }: { name: "templates" | "running" | "review" }) {
  return <img className="screen" src={`/works/syndic/${name}.webp`} alt="" width={616} height={1256} decoding="async" />;
}

const STEPS: Step[] = [
  {
    title: "Hand out work from your phone",
    body: [
      "You wrote what you wanted done and sent it to an agent. Goals you set often could be saved as templates, and repeat jobs could run on a schedule.",
      "A phone paired with the server by scanning a QR code that expired after five minutes.",
    ],
    drawing: <Screen name="templates" />,
  },
  {
    title: "Keep it running without a laptop",
    body: [
      "The agents ran on a cloud server you controlled, so closing your laptop didn’t stop them. Each task worked in its own git worktree, so agents didn’t get in each other’s way.",
      "Claude Code and Codex plugged in behind one interface, on the plans you already paid for. I wrote the server in Python first, then moved it to Go.",
    ],
    drawing: (
      <Rows rows={[
        { label: "Your laptop", value: "Closed", off: true },
        { label: "Your server", value: "Agents running", on: true },
        { label: "Claude Code and Codex", value: "Your own plans" },
      ]} />
    ),
  },
  {
    title: "Review the code and merge it",
    body: [
      "You could follow progress live, read the full diff, then approve, comment or reject. Nothing was merged until you said so.",
    ],
    drawing: <Screen name="review" />,
  },
];

export function SyndicPage() {
  return (
    <ProjectPage
      title="An early bet on running coding agents from your phone"
      hero={<Screen name="running" />}
      heroClass="work-hero--screen"
      role={<Role role="Built solo, end to end" detail="Syndic · started March 2026, no longer in development" />}
      facts={[
        { label: "The bet", text: <>Coding agents would soon <b>work for hours on their own</b>, and you’d need a way to manage them <b>away from your desk</b>. In March 2026, the first tools for that had only just appeared.</> },
        { label: "What I built", text: <>An iPhone app to <b>hand out work, review it and merge it</b>, and the server that ran the agents. It put <b>Claude Code and Codex in one place</b>.</> },
        { label: "What happened", text: <>The companies behind the agents <b>shipped their own</b>. Codex reached the ChatGPT app in May, <b>about seven weeks after I started</b>.</> },
      ]}
      outcome={{
        label: "Why I stopped",
        lead: "It was no longer the best use of my time.",
        text: "Better products were on the market before mine was ready, and more interesting projects had come my way.",
      }}
      stepsTitle="How it worked"
      steps={STEPS}
      credit={{
        title: "How far it got",
        text: (
          <>
            I <mark>built the iPhone app</mark>, <mark>the server</mark> and <mark>the command line tool</mark> on my own, and
            got it as far as a <mark>closed beta</mark>. The screens here come from its website and show example data.
          </>
        ),
      }}
      stack="React Native, TypeScript, Go, Python and SQLite"
    />
  );
}
