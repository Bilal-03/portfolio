"use client";

import Image from "next/image";
import Link from "next/link";
import { EDUCATION } from "@/data/projects";

const SERVICES = [
  { title: "0-to-1 Product & Discovery", icon: "/vcard/icons/icon-design.svg", description: "Taking 0-to-1 ideas from user discovery interviews and PRDs to verified workflows, roadmaps, and launch." },
  { title: "Growth, Funnel & Onboarding", icon: "/vcard/icons/icon-photo.svg", description: "Optimizing activation, retention loops, A/B tests, and funnel telemetry to remove drop-offs and speed up turnaround." },
  { title: "Product Strategy & Analytics", icon: "/vcard/icons/icon-app.svg", description: "Connecting unit economics, KPI trees, and SQL diagnostics across FinTech, marketplaces, and consumer products." },
  { title: "Rapid AI & Product Prototyping", icon: "/vcard/icons/icon-dev.svg", description: "Prototyping fast with AI/LLM workflows, Python, Next.js, and APIs to turn ambiguous problems into working products." },
];

const TECH_STACK = ["SQL", "PostHog", "Notion", "Jira", "Excel / Sheets", "Python", "Streamlit", "Postman", "Next.js", "React 19", "PostgreSQL", "AI / LLMs"];

export default function AboutTab() {
  const education = EDUCATION[0];
  return (
    <article className="vcard-article animate-vcard-fade">
      <header><h2 className="vcard-article-title">About Me</h2></header>
      <section className="vcard-about-text">
        <p>I am a <strong>CS (AI &amp; ML)</strong> graduate from <strong>{education?.institution}</strong> bridging users, business, and technology—seeing tech as a tool to solve meaningful problems beyond code.</p>
        <p>Experienced in taking <strong>0-to-1 ideas</strong> from user discovery to working products by prototyping fast with AI and iterating with analytics across <strong>FinTech</strong>, marketplaces, and product strategy—targeting <strong>APM, Product, or Founder&apos;s Office / Growth</strong> roles.</p>
      </section>
      <section className="vcard-section">
        <h3 className="vcard-section-title">What I&apos;m Doing</h3>
        <div className="vcard-service-list">{SERVICES.map((service) => <div key={service.title} className="vcard-service-card"><div className="vcard-service-icon"><Image src={service.icon} alt="" width={40} height={40} /></div><div><h4>{service.title}</h4><p>{service.description}</p></div></div>)}</div>
      </section>
      <section className="vcard-section">
        <h3 className="vcard-section-title">Education</h3>
        {education && <div className="vcard-education-card"><div><h4>{education.institution}</h4><p>{education.qualification}</p></div><span>{education.location}</span><small>{education.period}</small></div>}
      </section>
      <section className="vcard-section">
        <h3 className="vcard-section-title">Tools &amp; Technologies</h3>
        <div className="vcard-tools-strip">{TECH_STACK.map((tool) => <Link key={tool} href="/?tab=skills" className="vcard-tool-pill">{tool}</Link>)}</div>
      </section>
    </article>
  );
}
