import type { Metadata } from "next";
import ServiceDetailPage from "@/components/service-detail-page";

const title = "SaaS Product & MVP Development Services | Bridge Homies";
const description =
  "Build SaaS MVPs and multi-tenant platforms with Bridge Homies. Product discovery, architecture, subscription billing, APIs, scaling, and maintenance.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: {
    canonical: "https://www.bridgehomies.com/saas-product-development",
  },
  openGraph: {
    title,
    description,
    url: "https://www.bridgehomies.com/saas-product-development",
    siteName: "Bridge Homies",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "SaaS Product Development | Bridge Homies",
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

export default function SaasProductDevelopmentPage() {
  return (
    <ServiceDetailPage
      service={{
        slug: "saas-product-development",
        title: "SaaS Product Development",
        headline: { lead: "SaaS Product", accent: "Development" },
        eyebrow: "SaaS Product & MVP Development",
        description,
        overview:
          "Building a SaaS product requires more than shipping screens. Tenant isolation, role-based access, subscription billing, and API boundaries are much harder to retrofit after customers are onboarded. Bridge Homies partners with founders and product teams to scope, architect, and build SaaS applications—starting with a focused MVP and evolving the platform as real customer usage grows.",
        scope: [
          {
            title: "Product Discovery & MVP Scoping",
            summary:
              "Defining core user roles, critical workflows, and a realistic first release so you validate demand without building unnecessary features.",
          },
          {
            title: "Multi-Tenant Architecture",
            summary:
              "Designing tenant data isolation, workspace permissions, audit trails, and configuration boundaries that hold up as accounts scale.",
          },
          {
            title: "Subscription & Usage Billing Integration",
            summary:
              "Implementing plans, trials, seats, metered usage tracking, invoicing, and payment webhooks with clean entitlement checks.",
          },
          {
            title: "API Design & Third-Party Integrations",
            summary:
              "Building versioned REST APIs, webhook delivery, and external integrations that let customers connect your SaaS to their existing tools.",
          },
          {
            title: "Performance & Product Scaling",
            summary:
              "Addressing database bottlenecks, background job processing, and deployment safety (such as canary rollouts) as traffic increases.",
          },
          {
            title: "Ongoing Product Maintenance",
            summary:
              "Post-launch feature iterations, dependency upgrades, security patches, and reliability improvements aligned with your product roadmap.",
          },
        ],
        outcomes: [
          "Clarify product users, workflows, and the first useful release before committing to a larger roadmap.",
          "Design the architecture and API boundaries around the product's users, tenants, integrations, and operating needs.",
          "Build subscription and payment flows, then plan the next improvements around actual product requirements.",
        ],
        process: [
          {
            step: "Workflow & Architecture Blueprint",
            detail:
              "We map user journeys, tenant boundaries, and billing rules before writing production code.",
          },
          {
            step: "Iterative Milestone Delivery",
            detail:
              "We ship working increments to a staging environment so you can test real flows, gather early user feedback, and adjust priorities.",
          },
          {
            step: "Launch & Post-Launch Iteration",
            detail:
              "We handle production deployment, monitoring setup, and structured post-launch enhancements.",
          },
        ],
        techStack: [
          "Next.js",
          "TypeScript",
          "Node.js",
          "PostgreSQL",
          "Stripe",
          "Docker",
          "AWS",
        ],
        caseStudies: [
          {
            label: "Opleo",
            href: "/case-studies/opleo",
            summary:
              "People-operations platform for attendance, payroll, leave, remote work, invoicing, and employee self-service.",
          },
          {
            label: "AIERPify",
            href: "/case-studies/aierpify",
            summary:
              "Pakistani FBR and PRAL e-invoicing platform with invoice creation, validation, submission workflows, QR and IRN generation, and status tracking.",
          },
        ],
        relatedGuides: [
          {
            label: "Canary Releases for SaaS",
            href: "/blog/canary-releases-for-saas",
          },
          {
            label:
              "How to Build an AI-Powered Video Production Pipeline for a SaaS Platform",
            href: "/blog/how-to-build-an-ai-powered-video-production-pipeline-for-a-saas-platform",
          },
        ],
        faqs: [
          {
            question: "How do you decide what belongs in a SaaS MVP?",
            answer:
              "We focus on the core workflow that proves value to your first paying users—including essential auth, tenant separation, and billing—while deferring secondary admin tools and edge-case features to later milestones.",
          },
          {
            question: "Do you build multi-tenant SaaS from day one?",
            answer:
              "Yes. Even for an MVP, we establish clean tenant boundaries and role-based permissions early so you do not have to rewrite your data model when onboarding larger accounts.",
          },
          {
            question:
              "Can you integrate subscription billing and usage-based pricing?",
            answer:
              "Yes. We integrate payment gateways, subscription tiers, seat management, and usage metering so billing state stays synchronized with application permissions.",
          },
          {
            question: "Who owns the source code and architecture documentation?",
            answer:
              "You do. All repositories, infrastructure configs, and technical documentation are delivered directly to your team.",
          },
        ],
        related: [
          { label: "Custom software development", href: "/software" },
          { label: "Web application development", href: "/webdev" },
          { label: "Technical consulting", href: "/technical-consulting" },
        ],
      }}
    />
  );
}
