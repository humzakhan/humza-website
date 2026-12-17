import { Flow, Rows } from "./Drawings";
import { ProjectPage } from "./ProjectPage";
import type { Step } from "./Steps";
import { Role } from "./Tenure";

// The profile page, small: each tile is one block. Prices are made up.
function Bento({ next = false }: { next?: boolean }) {
  return (
    <div className="profile">
      <div className="profile-me"><i /><span><b>Maya</b><small>Brand designer</small></span></div>
      <div className="profile-pay"><b>Get paid</b><small>One link</small></div>
      <div><small>Logo</small><b>$400</b></div>
      <div><small>Website</small><b>$1,800</b></div>
      {next ? <div className="profile-next"><small>Next block</small></div> : <div><small>Payout</small><b>USDC</b></div>}
    </div>
  );
}

// Filled dots are the first users, the rest is room to grow. Not to scale.
function Headroom() {
  return (
    <div className="headroom">
      <div>{Array.from({ length: 96 }, (_, dot) => <i className={dot < 8 ? "on" : undefined} key={dot} />)}</div>
      <small>Built for the whole grid, not just the first few</small>
    </div>
  );
}

const STEPS: Step[] = [
  {
    title: "Put getting paid behind one link",
    body: [
      "Sending money across borders was slow and expensive. With Sorbet, a freelancer shares a link and the client pays. That’s all either of them sees.",
      "Behind it, I connected payment processors to Circle, so payments settled on-chain in USDC, a digital currency tied to the US dollar. The system looked after the wallet, the settlement and the payout.",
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
    title: "Gave each freelancer a page of their own",
    body: [
      "A payment link works better when the client can see who they’re paying. I built a profile page laid out as a bento grid, with the freelancer’s work, prices and payment link side by side.",
    ],
    drawing: <Bento />,
  },
  {
    title: "Made it easy to extend",
    body: [
      "The grid is made of composable blocks. The profile, the prices and the payouts all come from the same set, so a new feature is a new block and the rest of the page stays as it is.",
    ],
    drawing: <Bento next />,
  },
  {
    title: "Designed it for far more users than we had",
    body: [
      "A first version often has to be thrown away once people start using it. We designed the infrastructure to take on many more users, so growing wouldn’t mean starting again.",
    ],
    drawing: <Headroom />,
  },
  {
    title: "Turned a solo build into a team",
    body: [
      "As engineering lead, I made the technical decisions and wrote the first version myself. Then I hired and trained the first designer and the first developer.",
      "We made the product better together, and I handed the code and the architecture over to them.",
    ],
    drawing: <Flow items={[{ label: "Me" }, { label: "The product", detail: "code and architecture", on: true }, { label: "The team" }]} />,
  },
];

export function SorbetPage() {
  return (
    <ProjectPage
      title="A way for freelancers to get paid through one link, shipped in 8 weeks"
      hero={<Bento />}
      heroClass="work-hero--card"
      role={<Role role="Engineering lead" detail="Sorbet · built the first version solo, then hired the team" />}
      link={{ href: "https://mysorbet.io", label: "mysorbet.io" }}
      facts={[
        { label: "The problem", text: <>Freelancers <b>waited too long to get paid</b>. Cross-border payments were slow and expensive, and there was <b>no simple way to use crypto</b> instead.</> },
        { label: "What I led", text: <><b>All of the engineering</b>: the architecture, the payments, the profile page and the infrastructure. I built the first version <b>on my own</b>, then <b>hired and trained</b> the team.</> },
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
            I <mark>led the engineering</mark>, <mark>designed the architecture</mark>, <mark>built the first version</mark> and{" "}
            <mark>hired the first two people</mark>.
            The team carried it forward, and Sorbet has since grown into a global account for businesses.
          </>
        ),
      }}
      stack="React, TypeScript, NestJS, Stripe and Circle"
    />
  );
}
