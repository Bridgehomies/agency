import type { Metadata } from "next";
import ServiceDetailPage from "@/components/service-detail-page";

const title = "API & System Integration Services | Bridge Homies";
const description =
  "Custom REST API development and third-party integrations for payments, CRM, ERP, POS, banking, messaging, and cloud platforms with reliable data sync.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: {
    canonical: "https://www.bridgehomies.com/api-system-integration",
  },
  openGraph: {
    title,
    description,
    url: "https://www.bridgehomies.com/api-system-integration",
    siteName: "Bridge Homies",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "API Integration Services | Bridge Homies",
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

export default function ApiSystemIntegrationPage() {
  return (
    <ServiceDetailPage
      service={{
        slug: "api-system-integration",
        title: "API Integration Services",
        headline: { lead: "API Integration", accent: "Services" },
        eyebrow: "API & System Integration",
        description,
        overview:
          "When critical business data lives in separate ERP, CRM, payment, POS, and messaging platforms, brittle point-to-point scripts quickly become a maintenance liability. Bridge Homies designs and builds custom REST APIs, webhook handlers, and bidirectional data synchronization layers that keep your systems consistent—even when third-party endpoints rate-limit or go down.",
        scope: [
          {
            title: "Custom REST API Development",
            summary:
              "Clean, versioned APIs with schema validation, authentication, rate limiting, and clear documentation for internal and external consumers.",
          },
          {
            title: "Payment, Banking & Financial Integrations",
            summary:
              "Payment gateway checkout flows, payout webhooks, ledger reconciliation, and financial system connectors built with idempotency.",
          },
          {
            title: "CRM, ERP & POS Integrations",
            summary:
              "Bidirectional syncing of orders, inventory, customers, and invoices across business systems, including FBR and PRAL tax-system integrations where required.",
          },
          {
            title: "Messaging & Communication APIs",
            summary:
              "WhatsApp, email/SMTP, and notification platform integrations tied to application events and delivery status tracking.",
          },
          {
            title: "Google Services, Cloud Storage & Biometric Systems",
            summary:
              "Connecting document storage, workspace APIs, and attendance or hardware feeds into your core application database.",
          },
          {
            title: "Webhook Reliability & Data Synchronization",
            summary:
              "Signature verification, retry queues, backoff strategies, and reconciliation jobs that prevent duplicate records or dropped events.",
          },
        ],
        outcomes: [
          "Review the systems, available APIs, permissions, and data that need to move between platforms.",
          "Define API contracts, synchronization behavior, and failure handling to fit the agreed integration scope.",
          "Connect the selected systems and document their responsibilities and data flow.",
        ],
        process: [
          {
            step: "API & Data Contract Review",
            detail:
              "We inspect vendor documentation, authentication models, rate limits, and payload schemas across every system in scope.",
          },
          {
            step: "Resilient Integration Engineering",
            detail:
              "We implement the connector or API layer with automated contract tests, idempotent writes, and structured error logging.",
          },
          {
            step: "Monitoring & Documentation",
            detail:
              "We deliver clear data-flow diagrams, credential handling docs, and alerting so your team can operate the integration with confidence.",
          },
        ],
        techStack: [
          "REST",
          "GraphQL",
          "Webhooks",
          "Node.js",
          "Python",
          "Stripe",
          "PostgreSQL",
        ],
        caseStudies: [
          {
            label: "Mail Hauler Pro",
            href: "/case-studies/mail-hauler-pro",
            summary:
              "Cold email platform for multi-inbox campaigns, warm-up, deliverability monitoring, and analytics.",
          },
        ],
        faqs: [
          {
            question:
              "How do you handle unreliable third-party APIs or dropped webhooks?",
            answer:
              "We decouple ingestion from processing using queues, enforce idempotency keys to prevent duplicate writes, apply exponential backoff retries, and add periodic reconciliation checks where needed.",
          },
          {
            question:
              "Can you integrate legacy software that has limited API documentation?",
            answer:
              "Yes. During discovery, we test available endpoints, database views, or export/import interfaces to determine the safest integration boundary before committing to an implementation plan.",
          },
          {
            question:
              "Do you support FBR, PRAL, and regional payment or banking integrations?",
            answer:
              "Yes. Alongside global payment, CRM, and ERP platforms, we build and maintain FBR, PRAL, POS, and regional financial integrations when required by your operations.",
          },
          {
            question:
              "How do you keep API changes from breaking existing clients?",
            answer:
              "We use explicit API versioning, backward-compatible schema additions, and automated compatibility checks before deploying updates.",
          },
        ],
        related: [
          { label: "Business automation", href: "/business-automation" },
          { label: "Custom software development", href: "/software" },
          { label: "Cloud and DevOps", href: "/cloud-devops" },
        ],
      }}
    />
  );
}
