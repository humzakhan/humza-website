import { type MetaFunction, Link } from "react-router";
import { AsciiBackground } from "~/components/AsciiBackground";
import { Clock } from "~/components/Clock";
import { ThemeToggle } from "~/components/ThemeToggle";
import { Footer } from "~/components/Footer";
import { BLOG_PATH, absoluteUrl, getPosts, postPath } from "~/lib/blog";
import { PERSON_ID, WEBSITE_ID, jsonLd, ogImage, pageMeta } from "~/lib/seo";
import "~/styles/writings.css";

type WritingItem = {
  title: string;
  date: string;
  why: string;
  href: string;
};

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// "2026-05-11" -> "May 11, '26", matching the other writing rows.
function formatShortDate(iso: string): string {
  const [year, month, day] = iso.split("-").map(Number);
  return `${MONTHS[month - 1]} ${day}, '${String(year).slice(-2)}`;
}

const essays: WritingItem[] = getPosts().map((post) => ({
  title: post.title,
  date: formatShortDate(post.date),
  why: post.description,
  href: postPath(post.slug),
}));

const xPosts: WritingItem[] = [
  {
    title: "Agents need memory, but more importantly they need taste.",
    date: "May 09, '26",
    why: "A short note on why context alone does not make an agent useful.",
    href: "https://x.com/0xHumza",
  },
  {
    title: "The best AI products feel less like chatbots and more like leverage.",
    date: "May 02, '26",
    why: "To separate product usefulness from model novelty.",
    href: "https://x.com/0xHumza",
  },
  {
    title: "Most automation fails at the handoff.",
    date: "Apr 25, '26",
    why: "The messy edge between human intent and system execution is usually where the product lives.",
    href: "https://x.com/0xHumza",
  },
  {
    title: "Infrastructure is product when AI is involved.",
    date: "Apr 18, '26",
    why: "The interface only works if the underlying system can reliably know, act, and recover.",
    href: "https://x.com/0xHumza",
  },
  {
    title: "The future is not agents everywhere. It is better command surfaces.",
    date: "Apr 11, '26",
    why: "A sharper frame for how I think about supervising AI work.",
    href: "https://x.com/0xHumza",
  },
];

export const meta: MetaFunction = () => {
  const title = "Writings on AI Agents & Engineering | Humza Khan";
  const description =
    "Essays and notes by Humza Khan, a Montréal product engineer, on AI agents, verifying AI-generated code, LLM evaluation and production systems.";
  const url = absoluteUrl("/writings");
  return [
    ...pageMeta({ path: "/writings", title, description, keywords: ["AI agents essays", "verifying AI-generated code", "LLM evaluation", "local LLM cost", "agent infrastructure", "product engineering"], image: ogImage("writings", "Humza Khan, Writings") }),
    jsonLd({
      "@type": "CollectionPage",
      "@id": `${url}#page`,
      url,
      name: title,
      description,
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": PERSON_ID },
      inLanguage: "en-CA",
      mainEntity: {
        "@type": "ItemList",
        itemListElement: getPosts().map((post, i) => ({
          "@type": "ListItem",
          position: i + 1,
          url: absoluteUrl(postPath(post.slug)),
          name: post.title,
        })),
      },
    }),
  ];
};

// Internal links stay in the same tab; external ones open a new tab.
const linkProps = (href: string) =>
  href.startsWith("/") ? {} : { target: "_blank", rel: "noreferrer" };

function WritingSection({
  label,
  description,
  items,
  variant,
  viewAllHref,
}: {
  label: string;
  description: string;
  items: WritingItem[];
  variant: "articles" | "posts";
  viewAllHref: string;
}) {
  return (
    <section className={`writing-section writing-section--${variant}`}>
      <div className="writing-section-head">
        <div>
          <p className="writing-section-kicker">{label}</p>
          <p className="writing-section-desc">{description}</p>
        </div>
        <a className="writing-view-all" href={viewAllHref} {...linkProps(viewAllHref)}>
          View all <span aria-hidden="true">↗</span>
        </a>
      </div>

      <div className="writing-list">
        {items.map((item, index) => (
          <a className="writing-row" href={item.href} {...linkProps(item.href)} key={item.title}>
            <span className="writing-index">{String(index + 1).padStart(2, "0")}</span>
            <span className="writing-copy">
              <span className="writing-title-line">
                <span className="writing-title">{item.title}</span>
                <span className="writing-date">{item.date}</span>
              </span>
              <span className="writing-why">Why I wrote this: {item.why}</span>
            </span>
            <span className="writing-arrow">↗</span>
          </a>
        ))}
      </div>
    </section>
  );
}

export default function Writings() {
  return (
    <div className="writings-page">
      <AsciiBackground />
      <div className="content">
        <nav className="nav">
          <Link className="nav-name" to="/" style={{ textDecoration: "none", color: "var(--ink)" }}>
            humza k<span className="nav-dot">.</span>
          </Link>
          <div className="nav-links">
            <Link to="/">home</Link>
            <Link to="/works">works</Link>
            <Link to="/resume">resume</Link>
            <a href="/blog/">blog</a>
            <Clock />
            <ThemeToggle />
          </div>
        </nav>

        <section className="hero writings-hero">
          <h1 className="hero-heading">Writings</h1>
          <p className="hero-text">
            Notes from Montréal on building <strong>AI systems</strong>, agent infrastructure, and the occasional thing I had to write down before it disappeared.
          </p>
        </section>


        <section className="writing-channels" aria-label="Where I write">
          <p className="writing-channels-label">WHERE I WRITE</p>
          <a className="writing-channel" href="https://humzaaa.substack.com" target="_blank" rel="noreferrer">
            <span className="writing-channel-main">
              <span className="writing-channel-name">SUBSTACK</span>
              <span className="writing-channel-desc">
                AI systems, product arguments, infrastructure notes, and things that need more than a post.
              </span>
            </span>
            <span className="writing-channel-meta">LONGER-FORM ESSAYS <span aria-hidden="true">↗</span></span>
          </a>
          <a className="writing-channel" href="https://x.com/0xHumza" target="_blank" rel="noreferrer">
            <span className="writing-channel-main">
              <span className="writing-channel-name">X</span>
              <span className="writing-channel-desc">
                Short observations, build fragments, agent takes, and ideas while they are still in motion.
              </span>
            </span>
            <span className="writing-channel-meta">WORKING NOTES <span aria-hidden="true">↗</span></span>
          </a>
        </section>

        <WritingSection
          label="ESSAYS"
          description="Longer-form notes on data infrastructure, agents, and product engineering."
          items={essays}
          variant="articles"
          viewAllHref={BLOG_PATH}
        />

        <WritingSection
          label="X POSTS"
          description="Shorter thoughts, product notes, and working observations."
          items={xPosts}
          variant="posts"
          viewAllHref="https://x.com/0xHumza"
        />

        <Footer />
      </div>
    </div>
  );
}
