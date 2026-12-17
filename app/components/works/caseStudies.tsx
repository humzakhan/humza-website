import type { ReactNode } from "react";

// The original write-up for each project. A project page shows its write-up
// until it gets a designed page of its own (see PAGES in routes/work.tsx).
export type CaseId =
  | "verstack"
  | "tca"
  | "dashboard"
  | "lookout"
  | "sorbet"
  | "syndic"
  | "provenant"
  | "fauxbooks"
  | "finlab"
  | "blockunion"
  | "mtm";

export const CASE_STUDIES: Partial<Record<CaseId, ReactNode>> = {
  verstack: (
    <div className="case-inner">
      <div className="case-header">
        <p className="case-eyebrow">— BUILDING NOW</p>
        <h2 className="case-title">Verstack</h2>
        <p className="case-tagline">AI that turns a unit walk-through into evidence-backed repairs.</p>
      </div>
      <div className="case-grid">
        <div>
          <p className="case-cell-label">PROBLEM</p>
          <p className="case-cell-text">Property operators still inspect units on paper and chase repairs by hand. Findings get lost between the walk-through, the manager and the trade who fixes them.</p>
        </div>
        <div>
          <p className="case-cell-label">APPROACH</p>
          <p className="case-cell-text">A spatial intelligence pipeline pins every AI finding to its room, timestamp and video frame. An in-product agent answers questions across the operator&apos;s data, and plain-English automations run the follow-up.</p>
        </div>
        <div>
          <p className="case-cell-label">OUTCOME</p>
          <p className="case-cell-text">In a pilot eval, issues caught rose from 79% to 92%. Mobile launch time fell 54%, and managers act on evidence instead of notes.</p>
        </div>
      </div>
      <div className="case-section">
        <p className="case-section-label">— THE DETAIL</p>
        <div className="case-section-body">
          <p>I&apos;m the founding engineer and lead engineering end to end. I built the spatial intelligence pipeline, an automations engine that turns one plain-English sentence into a validated, scheduled AI workflow, and an agent that answers in 15 rich output types grounded in live data.</p>
          <p>Because the models read untrusted video and records, much of my work is keeping them honest: treating that input as data, dropping findings that can&apos;t cite a time and place, asking a manager before risky actions, and measuring the model against human-labelled references.</p>
        </div>
      </div>
      <div className="case-section">
        <p className="case-section-label">— LINKS</p>
        <div className="case-links">
          <p className="case-section-body">See it live at <a className="project-link" href="https://verstack.ai" target="_blank" rel="noopener noreferrer">verstack.ai <span className="ext">↗</span></a>.</p>
        </div>
      </div>
    </div>
  ),
  tca: (
    <div className="case-inner">
      <div className="case-header">
        <p className="case-eyebrow">— CASE STUDY</p>
        <h2 className="case-title">Real-Time Trade Analytics</h2>
        <p className="case-tagline">A streaming analytics engine processing every trade across North America's major exchanges, with results in under fifteen minutes.</p>
      </div>
      <div className="case-grid">
        <div>
          <p className="case-cell-label">PROBLEM</p>
          <p className="case-cell-text">NYSE needed sub-15-minute derivatives analytics at exchange scale. Existing batch jobs delivered insights 30 minutes after market close, too slow to be actionable.</p>
        </div>
        <div>
          <p className="case-cell-label">APPROACH</p>
          <p className="case-cell-text">Designed Kafka → Kudu → Athena streaming pipeline with circuit-breaker for timed-out queries. Custom React DataTable with real-time filtering and infinite scroll.</p>
        </div>
        <div>
          <p className="case-cell-label">OUTCOME</p>
          <p className="case-cell-text">Delivery reduced from 30m to 12m. Processing 200–400M trade messages daily. Direct ARR contribution to the Revelate data platform.</p>
        </div>
      </div>
      <div className="case-section">
        <p className="case-section-label">— THE DETAIL</p>
        <div className="case-section-body">
          <p>The pipeline's hardest constraint wasn't throughput. It was the <strong>circuit-breaker mechanism</strong>. Analytic queries on derivatives data could take anywhere from 200ms to several minutes depending on the time window and complexity. When clients hit endpoints during peak market hours, a single slow query could cascade and starve faster ones.</p>
          <p>We designed query slots with explicit timeouts; queries that exceeded their budget were terminated and fell back to a smaller pre-computed window. Clients always got a response, even if degraded. This single mechanism saved significant execution costs and was the difference between a system that worked under load and one that didn't.</p>
          <p>The custom DataTable for CME Group was the second hard part. Real-time filtering and infinite scrolling over tens of thousands of analytics rows, previously only available via REST API. Memory optimization in React was non-trivial at this scale. We ended up with windowed virtualization and aggressive memoization.</p>
        </div>
      </div>
      <div className="case-section">
        <p className="case-section-label">— TECH</p>
        <div className="case-stack">
          <span className="case-stack-tag">Java</span>
          <span className="case-stack-tag">Spring Boot</span>
          <span className="case-stack-tag">Apache Kafka</span>
          <span className="case-stack-tag">Apache Kudu</span>
          <span className="case-stack-tag">Apache Spark</span>
          <span className="case-stack-tag">AWS Athena</span>
          <span className="case-stack-tag">DataDog</span>
          <span className="case-stack-tag">React</span>
          <span className="case-stack-tag">Apache Airflow</span>
        </div>
      </div>
    </div>
  ),
  lookout: (
    <div className="case-inner">
      <div className="case-header">
        <p className="case-eyebrow">— CASE STUDY</p>
        <h2 className="case-title">Ingestion Redesign</h2>
        <p className="case-tagline">Redesigned a major ingestion service handling telemetry from 12 million mobile devices. Automated compliance activities and built DataDog-based observability across critical systems.</p>
      </div>
      <div className="case-grid">
        <div>
          <p className="case-cell-label">PROBLEM</p>
          <p className="case-cell-text">Legacy ingestion service was costly to operate, hard to debug, and compliance work was eating 6–8 hours per engineer per week.</p>
        </div>
        <div>
          <p className="case-cell-label">APPROACH</p>
          <p className="case-cell-text">Redesign ingestion path, automate compliance workflows, instrument critical systems with DataDog. Aggressive batching, partitioning, smart compute utilization.</p>
        </div>
        <div>
          <p className="case-cell-label">OUTCOME</p>
          <p className="case-cell-text">$60K USD saved annually. 30% infra cost reduction. 35–45% boost in observability. 55% API latency reduction.</p>
        </div>
      </div>
      <div className="case-section">
        <p className="case-section-label">— THE DETAIL</p>
        <div className="case-section-body">
          <p>The compliance automation was the highest-leverage piece. Engineers were spending most of a workday each week on cross-channel alert triage, log aggregation for audits, and routine compliance reports. We built integrated tooling that consumed DataDog signals and automatically generated the artifacts these tasks required.</p>
          <p>The harder, less visible win was <strong>API latency</strong>. We took client-facing latency down by 55% through three concurrent moves: batched requests where independent calls were happening in tight loops, database partitioning to keep hot tables small, and selective denormalization to remove join hot paths. None of these were exotic. The difficulty was sequencing them without breaking production.</p>
        </div>
      </div>
      <div className="case-section">
        <p className="case-section-label">— TECH</p>
        <div className="case-stack">
          <span className="case-stack-tag">Scala</span>
          <span className="case-stack-tag">Kafka</span>
          <span className="case-stack-tag">DataDog</span>
          <span className="case-stack-tag">AWS</span>
          <span className="case-stack-tag">Terraform</span>
          <span className="case-stack-tag">Postgres</span>
        </div>
      </div>
    </div>
  ),
  sorbet: (
    <div className="case-inner">
      <div className="case-header">
        <p className="case-eyebrow">— CASE STUDY</p>
        <h2 className="case-title">Crypto-Native Payments</h2>
        <p className="case-tagline">The MVP for Sorbet: a neobank built on crypto rails that let freelancers get paid in a few clicks, settled on-chain in USDC.</p>
      </div>
      <div className="case-grid">
        <div>
          <p className="case-cell-label">PROBLEM</p>
          <p className="case-cell-text">Freelancers were waiting too long to get paid. Traditional cross-border rails were slow and expensive, and there was no simple way to send or receive money in crypto.</p>
        </div>
        <div>
          <p className="case-cell-label">APPROACH</p>
          <p className="case-cell-text">Built the MVP solo: a payments platform with composable profiles and payment tiers, settling on-chain in USDC so a freelancer could get paid through a single shareable link.</p>
        </div>
        <div>
          <p className="case-cell-label">OUTCOME</p>
          <p className="case-cell-text">Shipped in 8 weeks, with tens of thousands processed and early inbound from businesses.</p>
        </div>
      </div>
      <div className="case-section">
        <p className="case-section-label">— THE DETAIL</p>
        <div className="case-section-body">
          <p>The hard part was the payments layer. Underneath a few-clicks experience sat a full neobank running on crypto rails: integrating payment processors and on-chain USDC settlement through Circle, tied together so that getting paid was a single link for the user while the system handled wallets, settlement, and payouts behind it. I designed the composable profile architecture that made it work, where a freelancer's public profile, their payment tiers, and their crypto payout flow were assembled from the same composable building blocks.</p>
          <p>I led the build end to end. I built the platform solo, then hired and trained the first designer and the first developer and transitioned the codebase and architecture to the team that carried it forward. The product has since evolved into a global payments platform, and I moved on to other opportunities.</p>
        </div>
      </div>
      <div className="case-section">
        <p className="case-section-label">— TECH</p>
        <div className="case-stack">
          <span className="case-stack-tag">React</span>
          <span className="case-stack-tag">TypeScript</span>
          <span className="case-stack-tag">NestJS</span>
          <span className="case-stack-tag">Stripe</span>
          <span className="case-stack-tag">Circle (USDC)</span>
          <span className="case-stack-tag">On-chain settlement</span>
        </div>
      </div>
      <div className="case-section">
        <p className="case-section-label">— LINKS</p>
        <div className="case-links">
          <a className="project-link" href="https://mysorbet.io" target="_blank" rel="noopener noreferrer">mysorbet.io <span className="ext">↗</span></a>
        </div>
      </div>
    </div>
  ),
  syndic: (
    <div className="case-inner">
      <div className="case-header">
        <p className="case-eyebrow">— BUILDING NOW</p>
        <h2 className="case-title">Syndic</h2>
        <p className="case-tagline">A mobile-first harness for commanding remote AI coding agent fleets.</p>
      </div>
      <div className="case-grid">
        <div>
          <p className="case-cell-label">PROBLEM</p>
          <p className="case-cell-text">AI coding agents live on the desktop. The moment you step away from your machine, your agent workflow stops.</p>
        </div>
        <div>
          <p className="case-cell-label">APPROACH</p>
          <p className="case-cell-text">A mobile-first control plane: dispatch tasks from your phone, monitor CLI processes running on a VM, review diffs, and merge PRs, all on the subscriptions you already pay for.</p>
        </div>
        <div>
          <p className="case-cell-label">STATUS</p>
          <p className="case-cell-text">Live at syndic.dev. Built solo, end to end.</p>
        </div>
      </div>
      <div className="case-section">
        <p className="case-section-label">— THE DETAIL</p>
        <div className="case-section-body">
          <p>Syndic moves the agent workflow off the desktop. You dispatch a task from your phone, it runs CLI agent processes on a VM, and you monitor progress, review the diff, and merge the PR without opening a laptop. It is self-hosted and runs on your existing agent subscriptions rather than reselling tokens, so you keep your own plans and keys. I built the entire platform solo.</p>
        </div>
      </div>
      <div className="case-section">
        <p className="case-section-label">— LINKS</p>
        <div className="case-links">
          <a className="project-link" href="https://syndic.dev" target="_blank" rel="noopener noreferrer">syndic.dev <span className="ext">↗</span></a>
        </div>
      </div>
    </div>
  ),
  provenant: (
    <div className="case-inner">
      <div className="case-header">
        <p className="case-eyebrow">— WHAT'S NEXT</p>
        <h2 className="case-title">Provenant</h2>
        <p className="case-tagline">A provenance layer for finance workflows: where every output number came from, packaged as evidence you can verify and replay.</p>
      </div>
      <div className="case-grid">
        <div>
          <p className="case-cell-label">PROBLEM</p>
          <p className="case-cell-text">When a finance team releases a number, they need to prove where it came from. Agent and tool pipelines make that provenance easy to lose.</p>
        </div>
        <div>
          <p className="case-cell-label">APPROACH</p>
          <p className="case-cell-text">An enforcement layer between source files, agent and tool reads, numeric claims, and the final answer. Four guarantees on every read path: non-bypassable exit, fail-closed errors, schema-first validation, and deterministic replay.</p>
        </div>
        <div>
          <p className="case-cell-label">STATUS</p>
          <p className="case-cell-text">In development in Go, open source on <a href="https://github.com/humzakhan/provenant" target="_blank" rel="noopener noreferrer">GitHub ↗</a>. Integrates with MCP hosts including Claude Code, Cursor, and Codex CLI.</p>
        </div>
      </div>
      <div className="case-section">
        <p className="case-section-label">— THE DETAIL</p>
        <div className="case-section-body">
          <p>Provenant is not a logger, a database, a workflow engine, or a complete accounting product. It is the enforcement layer that sits between raw source bytes and the final answer a finance team is willing to release. It records where every output number came from and packages the evidence for verify and replay, enforcing four guarantees across every supported read path: non-bypassable exit, fail-closed errors, schema-first validation, and deterministic replay. It is built for SR 11-7 and FINRA 2026 contexts, where controllers, audit leads, platform engineers, and compliance officers need a verifiable audit chain from raw bytes through to a replayable audit bundle.</p>
        </div>
      </div>
      <div className="case-section">
        <p className="case-section-label">— TECH</p>
        <div className="case-stack">
          <span className="case-stack-tag">Go</span>
          <span className="case-stack-tag">MCP</span>
          <span className="case-stack-tag">Schema validation</span>
          <span className="case-stack-tag">Deterministic replay</span>
        </div>
      </div>
    </div>
  ),
  fauxbooks: (
    <div className="case-inner">
      <div className="case-header">
        <p className="case-eyebrow">— WHAT'S NEXT</p>
        <h2 className="case-title">Fauxbooks</h2>
        <p className="case-tagline">An open-source Go CLI that generates deterministic, reconcilable synthetic double-entry accounting data.</p>
      </div>
      <div className="case-grid">
        <div>
          <p className="case-cell-label">PROBLEM</p>
          <p className="case-cell-text">Testing financial software needs realistic accounting data, but real ledgers are sensitive and hand-built fixtures do not reconcile.</p>
        </div>
        <div>
          <p className="case-cell-label">APPROACH</p>
          <p className="case-cell-text">Generate a complete, balanced set of financial files from a seeded event stream: general ledger, bank statement, sub-ledgers, and financial reports.</p>
        </div>
        <div>
          <p className="case-cell-label">STATUS</p>
          <p className="case-cell-text">In development in Go, open source on <a href="https://github.com/humzakhan/fauxbooks" target="_blank" rel="noopener noreferrer">GitHub ↗</a>.</p>
        </div>
      </div>
      <div className="case-section">
        <p className="case-section-label">— THE DETAIL</p>
        <div className="case-section-body">
          <p>fbx produces a full set of balanced double-entry accounting files from a single seeded event stream: GL, bank statement, sub-ledgers, and financial reports, all of which reconcile against each other. The key property is determinism: the same seed, bundle, period, and version produce byte-identical output across runs, operating systems, and CPU architectures. That makes it usable as a stable fixture for testing financial pipelines, where you need data that is realistic, reconcilable, and reproducible.</p>
        </div>
      </div>
      <div className="case-section">
        <p className="case-section-label">— TECH</p>
        <div className="case-stack">
          <span className="case-stack-tag">Go</span>
          <span className="case-stack-tag">CLI</span>
          <span className="case-stack-tag">Deterministic generation</span>
        </div>
      </div>
    </div>
  ),
  finlab: (
    <div className="case-inner">
      <div className="case-header">
        <p className="case-eyebrow">— WHAT'S NEXT</p>
        <h2 className="case-title">Fine-Tuned Statement Extraction</h2>
        <p className="case-tagline">Small open models, fine-tuned for one narrow job and measured honestly against strong baselines.</p>
      </div>
      <div className="case-grid">
        <div>
          <p className="case-cell-label">PROBLEM</p>
          <p className="case-cell-text">Bank statements are private, messy, and bilingual (English and French), and the data shouldn&apos;t leave the machine that holds it.</p>
        </div>
        <div>
          <p className="case-cell-label">APPROACH</p>
          <p className="case-cell-text">Generate synthetic statements with known ground truth, set baselines (rules, untuned Qwen3.5-4B, NuExtract3), then fine-tune a small extraction adapter and track its learning curve.</p>
        </div>
        <div>
          <p className="case-cell-label">STATUS</p>
          <p className="case-cell-text">In progress. Data pipeline and evaluation harness built; baselines and the first fine-tune run next.</p>
        </div>
      </div>
      <div className="case-section">
        <p className="case-section-label">— THE DETAIL</p>
        <div className="case-section-body">
          <p>The data pipeline runs in a sandbox (bubblewrap and systemd cgroups) with no unconfined fallback, and failures are scrubbed so private paths and ground truth never leak through error messages. Text extracted from PDFs is treated as untrusted, including any instructions embedded in it. Each source carries separate permissions for access, training, and redistribution, and unknown defaults to no.</p>
        </div>
      </div>
      <div className="case-section">
        <p className="case-section-label">— TECH</p>
        <div className="case-stack">
          <span className="case-stack-tag">Python</span>
          <span className="case-stack-tag">Qwen3.5-4B</span>
          <span className="case-stack-tag">NuExtract3</span>
          <span className="case-stack-tag">LoRA</span>
          <span className="case-stack-tag">Synthetic data</span>
          <span className="case-stack-tag">Temporal</span>
        </div>
      </div>
    </div>
  ),
  blockunion: (
    <div className="case-inner">
      <div className="case-header">
        <p className="case-eyebrow">— HISTORICAL WORK</p>
        <h2 className="case-title">BlockUnion Architecture</h2>
        <p className="case-tagline">A 2018 contract build for a decentralized reputation platform that rewarded blockchain-service reviews with platform tokens.</p>
      </div>
      <div className="case-grid">
        <div>
          <p className="case-cell-label">PROBLEM</p>
          <p className="case-cell-text">Blockchain services had weak reputation signals. Users had little reason to share credible reviews, so discovery and trust stayed thin.</p>
        </div>
        <div>
          <p className="case-cell-label">APPROACH</p>
          <p className="case-cell-text">Designed and built the first version end to end: platform architecture, AWS infrastructure, Web3 integration, token-reward flows, REST APIs, and database-backed application services.</p>
        </div>
        <div>
          <p className="case-cell-label">OUTCOME</p>
          <p className="case-cell-text">Launched a public beta with fewer than 1,000 users, on-chain token activity, deployed contracts, and cloud-hosted availability around the 99.9% target.</p>
        </div>
      </div>
      <div className="case-section">
        <p className="case-section-label">— THE DETAIL</p>
        <div className="case-section-body">
          <p>BlockUnion was early full-stack blockchain infrastructure work. The premise was simple: if someone shared an experience with a decentralized service anywhere on the web, the platform could turn that contribution into a reputation signal and reward it with tokens that had monetary value.</p>
          <p>I worked as a contract engineer on the first startup version and owned the architecture from scratch: choosing the technical stack, designing for elastic cloud capacity, connecting the application layer to Ethereum/Web3 flows, and translating business requirements into a production-ready technical system.</p>
        </div>
      </div>
      <div className="case-section">
        <p className="case-section-label">— TECH</p>
        <div className="case-stack">
          <span className="case-stack-tag">Ethereum</span>
          <span className="case-stack-tag">Web3</span>
          <span className="case-stack-tag">AWS</span>
          <span className="case-stack-tag">REST APIs</span>
          <span className="case-stack-tag">SQL</span>
          <span className="case-stack-tag">C#</span>
          <span className="case-stack-tag">Smart contracts</span>
        </div>
      </div>
    </div>
  ),
  mtm: (
    <div className="case-inner">
      <div className="case-header">
        <p className="case-eyebrow">— HISTORICAL WORK</p>
        <h2 className="case-title">MTM Infrastructure Strategy</h2>
        <p className="case-tagline">Architecture and development strategy for MinoritiesToMajorities, a startup making educational funding easier to discover and access.</p>
      </div>
      <div className="case-grid">
        <div>
          <p className="case-cell-label">PROBLEM</p>
          <p className="case-cell-text">Qualified students needed a simpler path to scholarships, grants, and loans. The product needed to make opportunity discovery accessible while keeping the platform scalable and secure.</p>
        </div>
        <div>
          <p className="case-cell-label">APPROACH</p>
          <p className="case-cell-text">Used the same 0→1 methodology as BlockUnion: define the platform architecture, choose the stack, design REST services, map data flows, and plan cloud infrastructure, security, testing, monitoring, and deployment.</p>
        </div>
        <div>
          <p className="case-cell-label">OUTCOME</p>
          <p className="case-cell-text">Delivered the technical foundation for the first version: frontend/backend infrastructure diagrams, endpoint design, storage strategy, security plan, alerting, and DevOps pipeline design.</p>
        </div>
      </div>
      <div className="case-section">
        <p className="case-section-label">— THE DETAIL</p>
        <div className="case-section-body">
          <p>MTM was a different domain with the same core responsibility: turn an early startup idea into an implementable platform. As Principal Solutions Architect, I translated the business goal into a complete technical plan covering application boundaries, service endpoints, data distribution, cloud resources, and operational requirements.</p>
          <p>The work was intentionally end to end. I defined the scalable infrastructure model, produced frontend and backend diagrams, planned logging, monitoring, alerting, security, testing, and DevOps, and selected the technology stack for each part of the platform.</p>
        </div>
      </div>
      <div className="case-section">
        <p className="case-section-label">— TECH</p>
        <div className="case-stack">
          <span className="case-stack-tag">Microsoft Azure</span>
          <span className="case-stack-tag">AWS</span>
          <span className="case-stack-tag">REST APIs</span>
          <span className="case-stack-tag">Node.js</span>
          <span className="case-stack-tag">JavaScript</span>
          <span className="case-stack-tag">Java</span>
          <span className="case-stack-tag">Python</span>
          <span className="case-stack-tag">DevOps</span>
          <span className="case-stack-tag">Security architecture</span>
        </div>
      </div>
    </div>
  ),
};
