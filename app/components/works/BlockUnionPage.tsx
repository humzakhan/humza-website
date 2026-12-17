import { Flow, Rows } from "./Drawings";
import { ProjectPage } from "./ProjectPage";
import type { Step } from "./Steps";
import { Role } from "./Tenure";
import { workPathById } from "~/lib/works";

function Review() {
  return (
    <div className="pay-link">
      <p><span>★★★★☆</span><b>+ tokens</b></p>
      <small>Review shared, reward sent</small>
    </div>
  );
}

const STEPS: Step[] = [
  {
    title: "Turned a review into a reward",
    body: [
      "Someone shares their experience of a blockchain service, anywhere on the web. The platform counts it towards that service’s reputation, then pays the reviewer in tokens worth real money.",
      "That gave people a reason to write, and gave everyone else something to go on before trusting a service.",
    ],
    drawing: <Flow items={[{ label: "Review" }, { label: "Reputation", detail: "for the service", on: true }, { label: "Tokens" }]} />,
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
    title: "Connected the app to Ethereum",
    body: [
      "Rewards were paid on the blockchain, so anyone could see them. I connected the app to the smart contracts that sent them.",
      "The contracts were deployed and tokens moved during the beta, so the reward was real and not a points score.",
    ],
    drawing: (
      <Rows rows={[
        { label: "App", value: "Reviews and accounts" },
        { label: "Smart contracts", value: "Rewards", on: true },
        { label: "Ethereum", value: "Public record" },
      ]} />
    ),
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
      title="A platform that pays for honest reviews, taken from idea to public beta"
      hero={<Review />}
      heroClass="work-hero--card"
      role={<Role role="Contract engineer" detail="BlockUnion · 2018" />}
      facts={[
        { label: "The problem", text: <>It was hard to know <b>which blockchain services to trust</b>. People had <b>little reason to write</b> a useful review.</> },
        { label: "What I did", text: <>Designed and built <b>the first version</b>, from the servers to the token rewards.</> },
        { label: "What changed", text: <>It launched as <b>a public beta</b>, with fewer than 1,000 users and <b>rewards paid on the blockchain</b>.</> },
      ]}
      outcome={{
        label: "What it meant for the startup",
        lead: "A working product that people could try.",
        text: "They had gone from an idea to something real, with people using it and tokens moving.",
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
