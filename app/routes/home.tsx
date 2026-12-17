import type { MetaFunction } from "react-router";
import { AsciiBackground } from "~/components/AsciiBackground";
import { Nav } from "~/components/Nav";
import { Hero } from "~/components/Hero";
import { ScrollCue } from "~/components/ScrollCue";
import { BuildingSection } from "~/components/BuildingSection";
import { InterestsSection } from "~/components/InterestsSection";
import { Contact } from "~/components/Contact";
import { Footer } from "~/components/Footer";
import { jsonLd, ogImage, pageMeta, PERSON_ID, WEBSITE_ID } from "~/lib/seo";

export const meta: MetaFunction = () => [
  ...pageMeta({
    path: "/",
    title: "Humza Khan | AI Product Engineer in Montréal",
    description:
      "AI and product engineer in Montréal, Canada, building long-running agents, LLM evals and production data systems, plus small models for finance.",
    keywords: ["AI product engineer Montreal", "AI agents production engineer", "LLM evals", "small models for finance", "founding engineer", "data infrastructure"],
    image: ogImage("home", "Humza Khan, Sr. Product Engineer"),
    type: "profile",
  }),
  jsonLd({
    "@type": "ProfilePage",
    "@id": "https://humza.io/#profile",
    url: "https://humza.io/",
    name: "Humza Khan | AI Product Engineer in Montréal",
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: { "@id": PERSON_ID },
    inLanguage: "en-CA",
    dateModified: "2026-12-16",
  }),
];

export default function Home() {
  return (
    <>
      <AsciiBackground />
      <div className="content">
        <Nav />
        <Hero />
        <ScrollCue />
        <BuildingSection />
        <InterestsSection />
        <Contact />
        <Footer />
      </div>
    </>
  );
}
