import { Flow, Rows } from "./Drawings";
import { ProjectPage } from "./ProjectPage";
import type { Step } from "./Steps";
import { Role } from "./Tenure";

function PayLink() {
  return (
    <div className="pay-link">
      <p><span>Your payment link</span><b>Paid</b></p>
      <small>Settled in USDC</small>
    </div>
  );
}

function Blocks() {
  return (
    <div className="split-up blocks">
      <div><span className="on">Profile</span><span className="on">Prices</span><span className="on">Payout</span></div>
      <div><span>One page, one link</span></div>
    </div>
  );
}

const STEPS: Step[] = [
  {
    title: "Put everything behind one link",
    body: [
      "A freelancer shares a link and the client pays. That’s all either of them sees.",
      "Behind it, the system looks after the wallet, the payment and the payout.",
    ],
    drawing: <Flow items={[{ label: "Client" }, { label: "One link", detail: "pay here", on: true }, { label: "Freelancer" }]} />,
  },
  {
    title: "Settled payments in digital dollars",
    body: [
      "Sending money across borders was slow and expensive. I connected payment processors to Circle, so payments settled in USDC, a digital currency tied to the US dollar.",
    ],
    drawing: (
      <Rows rows={[
        { label: "Client pays", value: "Stripe" },
        { label: "Payment settles", value: "USDC, through Circle", on: true },
        { label: "Freelancer gets paid", value: "Payout" },
      ]} />
    ),
  },
  {
    title: "Built it from a few reusable parts",
    body: [
      "A freelancer’s profile, their prices and their payouts were all made from the same building blocks. That kept a small codebase able to do a lot.",
    ],
    drawing: <Blocks />,
  },
  {
    title: "Handed it to a team",
    body: [
      "Once the first version was out, I hired and trained the first designer and the first developer, then passed the code and the design of the system on to them.",
    ],
    drawing: <Flow items={[{ label: "Me" }, { label: "The product", detail: "code and design", on: true }, { label: "The team" }]} />,
  },
];

export function SorbetPage() {
  return (
    <ProjectPage
      title="A way for freelancers to get paid through one link, shipped in 8 weeks"
      hero={<PayLink />}
      heroClass="work-hero--card"
      role={<Role role="Engineering lead" detail="Sorbet · built the first version solo" />}
      link={{ href: "https://mysorbet.io", label: "mysorbet.io" }}
      facts={[
        { label: "The problem", text: <>Freelancers <b>waited too long to get paid</b>. Cross-border payments were slow and expensive, and there was <b>no simple way to use crypto</b> instead.</> },
        { label: "What I did", text: <>Built the first version <b>on my own</b>, then <b>hired and trained</b> the people who took it further.</> },
        { label: "What changed", text: <>The product went from <b>nothing to shipped in 8 weeks</b>, and businesses started getting in touch.</> },
      ]}
      outcome={{
        label: "What it meant for freelancers",
        lead: "Share one link and get paid.",
        text: "The wallet, the settlement and the payout all happened behind it.",
      }}
      steps={STEPS}
      credit={{
        title: "What I built, and what came after",
        text: (
          <>
            I <mark>designed the system</mark>, <mark>built the first version</mark> and <mark>hired the first two people</mark>.
            The team carried it forward, and Sorbet has since grown into a global account for businesses.
          </>
        ),
      }}
      stack="React, TypeScript, NestJS, Stripe and Circle"
    />
  );
}
