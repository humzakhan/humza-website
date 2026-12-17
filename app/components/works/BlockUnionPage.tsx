import { Flow, Rows } from "./Drawings";
import { ProjectPage } from "./ProjectPage";
import type { Step } from "./Steps";
import { Role } from "./Tenure";
import { workPathById } from "~/lib/works";

// Made-up reviews, adding up to one app's record.
function AppRecord() {
  return (
    <div className="walk">
      <p><b>A blockchain app</b><span>3 reviews</span></p>
      <div><span>Did what it said</span><i>Good</i></div>
      <div><span>Support replied</span><i>Good</i></div>
      <div className="missed"><span>Slow to confirm</span><i>Mixed</i></div>
    </div>
  );
}

const STEPS: Step[] = [
  {
    title: "Turned experiences into a reputation",
    body: [
      "People were already talking about blockchain apps, but it was scattered across the web and hard to use.",
      "The platform brought those experiences together. Each one counts towards an app’s public record, so the next person can see how it went for others.",
    ],
    drawing: <Flow items={[{ label: "Try an app" }, { label: "Share it", detail: "what worked, what didn’t", on: true }, { label: "Public record" }]} />,
  },
  {
    title: "Encouraged people to contribute",
    body: [
      "A record like this is only useful if enough people add to it, and most people don’t write things down for strangers.",
      "So contributors got tokens as a thank-you. I connected the app to the Ethereum smart contracts that sent them, so anyone could see where they went.",
    ],
    drawing: (
      <Rows rows={[
        { label: "App", value: "Reviews and accounts" },
        { label: "Smart contracts", value: "Thank-you tokens", on: true },
        { label: "Ethereum", value: "Public record" },
      ]} />
    ),
  },
  {
    title: "Built the services behind it",
    body: [
      "I chose the stack and built the backend: C# services with a SQL database for accounts, reviews and reputation, and REST APIs for the app to talk to.",
      "The business side came to me as needs, not specs. Part of the job was turning those into a system someone could run.",
    ],
    drawing: <Flow items={[{ label: "App" }, { label: "REST APIs", detail: "C# services", on: true }, { label: "SQL", detail: "database" }]} />,
  },
  {
    title: "Set it up to grow",
    body: [
      "A launch can be quiet or very busy. I ran it on AWS in a way that could add capacity when it was needed, and it stayed up around 99.9% of the time, which was the target.",
    ],
    drawing: <div className="grow">{[1, 2, 3, 5].map((count) => <div key={count}>{Array.from({ length: count }, (_, index) => <i className={count === 5 ? "on" : undefined} key={index} />)}</div>)}</div>,
  },
];

export function BlockUnionPage() {
  return (
    <ProjectPage
      title="Helping people find blockchain apps they could trust, in 2018"
      hero={<AppRecord />}
      heroClass="work-hero--card"
      role={<Role role="Contract engineer" detail="BlockUnion · 2018" />}
      facts={[
        { label: "The problem", text: <>Blockchain was new and <b>no app had a track record</b>. The only way to find out if one worked was to <b>try it yourself</b>.</> },
        { label: "What I did", text: <>Designed and built <b>the first version</b>, from the servers to the smart contracts.</> },
        { label: "What changed", text: <>It launched as <b>a public beta</b>, with fewer than 1,000 people and <b>first-hand experience</b> in one place.</> },
      ]}
      outcome={{
        label: "What it meant for people",
        lead: "A first foundation of trust.",
        text: "They could check what others found before trying an app themselves.",
      }}
      steps={STEPS}
      credit={{
        title: "What I was responsible for",
        text: (
          <>
            There was an idea and a set of business needs. I <mark>chose the technology</mark>, <mark>designed the system</mark> and{" "}
            <mark>built the first version</mark>.
          </>
        ),
      }}
      also={{
        title: "The same job, for another startup",
        items: [{
          title: "A student funding app, from idea to build-ready plan",
          to: workPathById("mtm"),
          text: "I used the same approach to plan the first version of an app for scholarships, grants and loans.",
        }],
      }}
      stack="Ethereum, Web3, smart contracts, REST APIs, C#, SQL and AWS"
    />
  );
}
