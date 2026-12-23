import type { Metadata } from "next";
import ServiceDetailPage from "@/components/service-detail-page";

const title = "Business Process Automation Services | Bridge Homies";
const description =
  "Automate repetitive business workflows with n8n, Python, CRM, WhatsApp, email, approval, and invoice integrations engineered for reliability.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "https://www.bridgehomies.com/business-automation" },
  openGraph: {
    title,
    description,
    url: "https://www.bridgehomies.com/business-automation",
    siteName: "Bridge Homies",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Business Process Automation | Bridge Homies",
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

export default function BusinessAutomationPage() {
  return (
    <ServiceDetailPage
      service={{
        slug: "business-automation",
        title: "Business Process Automation",
        headline: { lead: "Business Process", accent: "Automation" },
        eyebrow: "Business Process & Workflow Automation",
        description,
        overview:
          "Manual copy-pasting between spreadsheets, CRMs, email threads, and invoicing tools slows teams down and introduces quiet data errors. Bridge Homies designs and builds business workflow automations using n8n, Python, and direct API integrations—with explicit error handling, retries, and human-in-the-loop approvals where your process requires oversight.",
        scope: [
          {
            title: "n8n & Python Workflow Engineering",
            summary:
              "Self-hosted or cloud n8n pipelines paired with custom Python scripts when off-the-shelf connectors cannot handle complex transformations or business rules.",
          },
          {
            title: "CRM & Lead-Management Automation",
            summary:
              "Automated lead capture, enrichment, routing, follow-up reminders, and status synchronization across sales and marketing tools.",
          },
          {
            title: "WhatsApp & Email Workflow Automation",
            summary:
              "Triggered notifications, customer updates, document routing, and inbox triage connected directly to your internal systems.",
          },
          {
            title: "Approval, Recruitment & Internal Operations",
            summary:
              "Multi-step approval chains, candidate pipeline tracking, onboarding checklists, and task assignments with clear audit logs.",
          },
          {
            title: "Invoice, Tax & Spreadsheet Automation",
            summary:
              "Automated invoice generation, reconciliation, database syncing, and structured reporting to eliminate repetitive data entry.",
          },
          {
            title: "API-to-API Data Pipelines",
            summary:
              "Reliable synchronization between internal databases and third-party SaaS tools with validation, idempotency, and failure alerts.",
          },
        ],
        outcomes: [
          "Map the current steps, handoffs, systems, and exceptions before automating a workflow.",
          "Connect approved tools and data sources, with notifications and human review where the process requires them.",
          "Reduce repeated manual handling while keeping workflow behavior understandable and maintainable.",
        ],
        process: [
          {
            step: "Process & Exception Mapping",
            detail:
              "We document the exact steps, data sources, handoffs, and edge cases in your current workflow before automating anything.",
          },
          {
            step: "Build, Test & Safeguard",
            detail:
              "We implement the workflow with logging, retry logic, and human review checkpoints so silent failures do not corrupt business data.",
          },
          {
            step: "Deployment & Handover",
            detail:
              "We deploy the automation into your environment, train your team on monitoring alerts, and document how to adjust rules as operations evolve.",
          },
        ],
        techStack: [
          "n8n",
          "Python",
          "REST APIs",
          "Webhooks",
          "PostgreSQL",
          "WhatsApp Business API",
        ],
        caseStudies: [
          {
            label: "AIERPify",
            href: "/case-studies/aierpify",
            summary:
              "Pakistani FBR and PRAL e-invoicing platform with invoice creation, validation, submission workflows, QR and IRN generation, and status tracking.",
          },
        ],
        faqs: [
          {
            question: "When should we use n8n versus custom Python automation?",
            answer:
              "n8n works well for visual orchestration and connecting standard SaaS tools quickly. Custom Python is better when you need complex data parsing, heavy batch processing, strict version control, or custom API logic. We often combine both.",
          },
          {
            question:
              "How do you prevent automated workflows from failing silently?",
            answer:
              "We build input validation, idempotent retries, dead-letter handling, and explicit failure notifications (via email or messaging) so your team knows immediately when an upstream API or data format changes.",
          },
          {
            question: "Can an automation include manual approval steps?",
            answer:
              "Yes. For sensitive actions like invoicing, customer communications, or record updates, we add human-in-the-loop approval checkpoints before the workflow proceeds.",
          },
          {
            question: "Do we need to replace our existing CRM or spreadsheets?",
            answer:
              "No. We integrate directly with the tools your team already uses and only recommend replacing a tool when it creates a hard bottleneck.",
          },
        ],
        related: [
          {
            label: "API and system integrations",
            href: "/api-system-integration",
          },
          { label: "Custom software development", href: "/software" },
          { label: "AI and ML engineering", href: "/ai-ml-development" },
        ],
      }}
    />
  );
}
