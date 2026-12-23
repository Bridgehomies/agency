import type { Metadata } from "next";
import ServiceDetailPage from "@/components/service-detail-page";

const title = "Software Support & Maintenance Services | Bridge Homies";
const description =
  "Ongoing software support and maintenance for production apps: bug fixes, security patches, dependency upgrades, database care, and feature updates.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: {
    canonical: "https://www.bridgehomies.com/software-support-maintenance",
  },
  openGraph: {
    title,
    description,
    url: "https://www.bridgehomies.com/software-support-maintenance",
    siteName: "Bridge Homies",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Software Support and Maintenance Services | Bridge Homies",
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

export default function SoftwareSupportMaintenancePage() {
  return (
    <ServiceDetailPage
      service={{
        slug: "software-support-maintenance",
        title: "Software Support and Maintenance Services",
        headline: { lead: "Software Support", accent: "and Maintenance" },
        eyebrow: "Software Support & Maintenance",
        description,
        overview:
          "Software does not stay healthy on its own. Frameworks age, dependencies accumulate security advisories, databases grow, and small bugs compound into customer friction. Bridge Homies provides structured support and maintenance for web, mobile, and SaaS applications—whether we built the original system or are stepping in to stabilize an existing codebase.",
        scope: [
          {
            title: "Bug Fixing & Issue Triage",
            summary:
              "Reproducing, diagnosing, and resolving production defects with root-cause fixes rather than temporary patches.",
          },
          {
            title: "Security Updates & Dependency Upgrades",
            summary:
              "Scheduled framework, runtime, and package upgrades that address vulnerabilities before they become breaking emergencies.",
          },
          {
            title: "Database & Server Maintenance",
            summary:
              "Query performance checks, index maintenance, storage monitoring, backup verification, and server health care.",
          },
          {
            title: "Performance Monitoring & Stability",
            summary:
              "Tracking latency, error rates, and resource usage to catch regressions early as user volume grows.",
          },
          {
            title: "Post-Launch Feature Enhancements",
            summary:
              "Delivering incremental UI, workflow, and API improvements alongside routine maintenance work.",
          },
          {
            title: "Long-Term Engineering Retainers",
            summary:
              "Predictable monthly capacity with clear prioritization, release notes, and direct communication with engineers.",
          },
        ],
        outcomes: [
          "Review the application, infrastructure, dependencies, and support needs to agree on a workable scope.",
          "Address the prioritized fixes, updates, maintenance, or enhancements under the agreed engagement.",
          "Keep follow-up work visible through clear priorities and communication with your team.",
        ],
        process: [
          {
            step: "Codebase & Environment Onboarding",
            detail:
              "We review your repositories, deployment pipeline, issue backlog, and monitoring setup to establish a clean baseline.",
          },
          {
            step: "Prioritized Maintenance Cadence",
            detail:
              "We organize work into urgent fixes, scheduled security/dependency updates, and planned enhancements.",
          },
          {
            step: "Transparent Reporting",
            detail:
              "Every change is tracked, tested in staging, and documented so your team always knows what shipped and what is queued next.",
          },
        ],
        faqs: [
          {
            question:
              "Can you maintain an application that another agency or developer built?",
            answer:
              "Yes. We start with a short codebase and infrastructure onboarding review to document how the system is deployed, identify immediate risks, and agree on a practical maintenance plan.",
          },
          {
            question:
              "What is the difference between reactive support and proactive maintenance?",
            answer:
              "Reactive support fixes bugs and incidents as they arise. Proactive maintenance includes scheduled dependency upgrades, security patches, backup checks, and performance reviews that prevent incidents from happening in the first place.",
          },
          {
            question:
              "Can we include small feature enhancements in a maintenance retainer?",
            answer:
              "Yes. Many clients use a monthly retainer to cover routine upkeep and bug fixes while allocating remaining hours to incremental product improvements.",
          },
          {
            question: "How do you deploy maintenance updates safely?",
            answer:
              "Changes are tested in a staging environment first, reviewed against critical user workflows, and deployed with clear rollback steps.",
          },
        ],
        related: [
          { label: "Cloud and DevOps", href: "/cloud-devops" },
          { label: "Mobile app development", href: "/mobile" },
          { label: "Custom software development", href: "/software" },
        ],
      }}
    />
  );
}
