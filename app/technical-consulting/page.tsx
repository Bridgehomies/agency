import type { Metadata } from "next";
import ServiceDetailPage from "@/components/service-detail-page";

const title = "Technical Consulting & Architecture Review | Bridge Homies";
const description =
  "Technical consulting for software teams: architecture reviews, AI feasibility assessments, MVP planning, legacy modernization, and CTO-level guidance.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: {
    canonical: "https://www.bridgehomies.com/technical-consulting",
  },
  openGraph: {
    title,
    description,
    url: "https://www.bridgehomies.com/technical-consulting",
    siteName: "Bridge Homies",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Software Consulting Services | Bridge Homies",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-image.png"],
  },
};

export default function TechnicalConsultingPage() {
  return (
    <ServiceDetailPage
      service={{
        slug: "technical-consulting",
        title: "Software Consulting Services",
        headline: { lead: "Software Consulting", accent: "Services" },
        eyebrow: "Technical Consulting & Architecture",
        description,
        overview:
          "Architecture mistakes, premature rewrites, and poorly scoped AI initiatives are expensive to unwind. Bridge Homies provides senior technical consulting for founders, product leaders, and engineering teams who need an objective assessment of their architecture, codebase, vendor options, or product roadmap—resulting in concrete documentation and actionable next steps, not generic slide decks.",
        scope: [
          {
            title: "Software Architecture & Codebase Reviews",
            summary:
              "Deep-dive audits of existing systems to uncover scaling bottlenecks, security gaps, maintainability risks, and technical debt priorities.",
          },
          {
            title: "AI & ML Feasibility Assessments",
            summary:
              "Honest evaluation of whether your use case needs an LLM, RAG pipeline, classical ML, or standard software logic—grounded in your actual data quality and operating costs.",
          },
          {
            title: "Technical Discovery & MVP Planning",
            summary:
              "Translating business goals into system architecture, data models, integration boundaries, and realistic milestone estimates.",
          },
          {
            title: "Legacy System Modernization",
            summary:
              "Incremental migration strategies that reduce operational risk without halting feature delivery for a risky big-bang rewrite.",
          },
          {
            title: "Technology & Vendor Evaluation",
            summary:
              "Objective comparison of frameworks, cloud services, and third-party tools against your team's skills and long-term maintenance constraints.",
          },
          {
            title: "CTO-Level Product Guidance",
            summary:
              "Ongoing advisory on hiring, engineering workflows, release practices, and technical trade-offs as your product scales.",
          },
        ],
        outcomes: [
          "Understand the product or operational challenge, current systems, and constraints before recommending a technical direction.",
          "Assess architecture, vendors, technology options, or modernization needs against the requirements provided.",
          "Document decisions, estimates, risks, and practical next steps for planning or delivery.",
        ],
        process: [
          {
            step: "Context & Constraint Intake",
            detail:
              "We review your codebase, architecture docs, business goals, and operational constraints with key stakeholders.",
          },
          {
            step: "Technical Assessment",
            detail:
              "We evaluate options, test assumptions against real data or system behavior, and weigh trade-offs transparently.",
          },
          {
            step: "Actionable Blueprint",
            detail:
              "You receive written architecture recommendations, risk assessments, and a prioritized roadmap your internal team—or ours—can execute immediately.",
          },
        ],
        faqs: [
          {
            question:
              "What do we actually receive at the end of a technical consulting engagement?",
            answer:
              "You receive concrete written artifacts—such as an architecture review, risk register, feasibility memo, system diagrams, and a phased implementation roadmap—tailored to your specific codebase and goals.",
          },
          {
            question:
              "Do we have to hire Bridge Homies for development after consulting?",
            answer:
              "No. Consulting engagements are standalone and designed so your internal engineers or any external partner can execute the recommendations.",
          },
          {
            question:
              "Can you evaluate whether AI or RAG makes sense for our product before we build?",
            answer:
              "Yes. Our AI feasibility assessments examine your data structure, accuracy requirements, latency, and expected operating costs so you avoid building AI features where simpler engineering works better.",
          },
          {
            question: "How is technical consulting structured?",
            answer:
              "Depending on your need, we work as a fixed-scope discovery or audit engagement, or as an ongoing advisory retainer for CTO-level guidance.",
          },
        ],
        related: [
          { label: "Software product discovery", href: "/design" },
          { label: "Custom software development", href: "/software" },
          {
            label: "SaaS and product development",
            href: "/saas-product-development",
          },
        ],
      }}
    />
  );
}
