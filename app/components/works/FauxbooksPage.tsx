import { Rows } from "./Drawings";
import { ProjectPage } from "./ProjectPage";
import type { Step } from "./Steps";
import { Role } from "./Tenure";

function Balance() {
  return (
    <div className="balance">
      <p><small>Debits</small><i /><i /><i /><b>1,400</b></p>
      <p><small>Credits</small><i /><i /><i /><b>1,400</b></p>
    </div>
  );
}

function OneSource() {
  return (
    <div className="fan">
      <span className="on">One list of events</span>
      <div><span>Ledger</span><span>Bank</span><span>Invoices</span><span>Reports</span></div>
    </div>
  );
}

const STEPS: Step[] = [
  {
    title: "Made every file from the same events",
    body: [
      "Sales, bills, payroll and the rest are generated once. The ledger, bank statement, invoices and reports are all worked out from that one list.",
      "They agree with each other because they come from the same place.",
    ],
    drawing: <OneSource />,
  },
  {
    title: "Checked the books before writing anything",
    body: [
      "Debits have to equal credits, and the bank has to match the ledger. Every account and every entry has to exist.",
      "If one of those checks fails, it writes nothing at all.",
    ],
    drawing: (
      <Rows rows={[
        { label: "Debits equal credits", value: "✓", on: true },
        { label: "Every account exists", value: "✓", on: true },
        { label: "Bank matches the ledger", value: "✓", on: true },
        { label: "Every invoice has an entry", value: "✓", on: true },
      ]} />
    ),
  },
  {
    title: "Made it the same every time",
    body: [
      "The same settings give you the same files, down to the last byte, on any computer. If a test fails, it’s your code that changed, not the data.",
    ],
    drawing: (
      <Rows rows={[
        { label: "Mac", value: "a41f…9c", on: true },
        { label: "Linux", value: "a41f…9c", on: true },
        { label: "Windows", value: "a41f…9c", on: true },
      ]} />
    ),
  },
  {
    title: "Added a version that’s wrong on purpose",
    body: [
      "Tools that look for mistakes need mistakes to find. This set has wrong dates, duplicates and payments that match nothing, plus a list of every one.",
      "So you can score what your tool caught.",
    ],
    drawing: (
      <Rows rows={[
        { label: "Rent, 1 Jan", value: "Matches" },
        { label: "Rent, 1 Jan", value: "Duplicate", on: true },
        { label: "Supplies, 9 Jan", value: "No entry", on: true },
      ]} />
    ),
  },
];

export function FauxbooksPage() {
  return (
    <ProjectPage
      title="A whole company’s books in one command, and they always balance"
      hero={<Balance />}
      heroClass="work-hero--card"
      role={<Role role="Creator" detail="Fauxbooks · open source, in development" />}
      link={{ href: "https://github.com/humzakhan/fauxbooks", label: "GitHub" }}
      facts={[
        { label: "The problem", text: <>To test finance software you need realistic books. <b>Real ones are private</b>, and ones made by hand <b>don’t add up</b>.</> },
        { label: "What I’m building", text: <>A command line tool that generates <b>a full month of synthetic accounting data</b> for a company that doesn’t exist.</> },
        { label: "What changes", text: <>You get a ledger, a bank statement, invoices and reports that <b>all agree with each other</b>.</> },
      ]}
      outcome={{
        label: "What it means for your tests",
        lead: "Test on a full set of books without touching anyone’s real ones.",
        text: "And when something fails, you can make the same data again and find out why.",
      }}
      stepsTitle="How it works"
      steps={STEPS}
      credit={{
        title: "Where it is now",
        text: (
          <>
            It’s in development, and you can install it today. It <mark>generates the data</mark>, <mark>checks it</mark> and{" "}
            <mark>converts it</mark> between CSV, Excel and JSONL. AI agents can use it directly too.
          </>
        ),
      }}
      stack="Go and MCP"
    />
  );
}
