import type { Metadata } from "next";
import ServiceDetailPage from "@/components/service-detail-page";

const title = "Cloud & DevOps Engineering Services | Bridge Homies";
const description =
  "Cloud architecture, Docker, CI/CD pipelines, PostgreSQL and Redis infrastructure, monitoring, backups, and production support for software teams.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "https://www.bridgehomies.com/cloud-devops" },
  openGraph: {
    title,
    description,
    url: "https://www.bridgehomies.com/cloud-devops",
    siteName: "Bridge Homies",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Cloud and DevOps Services | Bridge Homies",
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

export default function CloudDevOpsPage() {
  return (
    <ServiceDetailPage
      service={{
        slug: "cloud-devops",
        title: "Cloud and DevOps Services",
        headline: { lead: "Cloud and", accent: "DevOps Services" },
        eyebrow: "Cloud & DevOps Engineering",
        description,
        overview:
          "Shipping features quickly only helps if your deployments, databases, and background workers stay predictable under load. Bridge Homies designs and manages cloud infrastructure for web applications, SaaS platforms, and data-heavy backends—matching the architecture to your traffic patterns, compliance needs, and team workflow instead of over-engineering a stack you cannot maintain.",
        scope: [
          {
            title: "Cloud Architecture & Hosting",
            summary:
              "Environment design across staging and production, network isolation, reverse proxies, and cost-aware compute sizing tailored to your workload.",
          },
          {
            title: "Docker & Application Deployment",
            summary:
              "Containerized builds, reproducible environment configuration, zero-downtime deployment patterns, and structured release rollbacks.",
          },
          {
            title: "CI/CD Pipelines",
            summary:
              "Automated build, test, and deployment pipelines that catch broken migrations, failing checks, and configuration drift before code reaches production.",
          },
          {
            title: "PostgreSQL, Redis & Queue Systems",
            summary:
              "Database provisioning, connection pooling, indexing reviews, backup schedules, and Redis-backed caching or job queues for asynchronous workloads.",
          },
          {
            title: "Monitoring, Logging & Recovery",
            summary:
              "Centralized logs, uptime and latency alerts, error tracking, and tested backup-and-restore procedures so incidents are diagnosed quickly.",
          },
          {
            title: "Application Security & Production Support",
            summary:
              "Secrets management, least-privilege access controls, TLS configuration, dependency patching, and ongoing operational support.",
          },
        ],
        outcomes: [
          "Shape infrastructure around application requirements, data, deployment practices, and operational constraints.",
          "Set up deployment and database foundations, plus monitoring, logging, and backup processes in the agreed environment.",
          "Support performance, security, and production operations within the defined service scope.",
        ],
        process: [
          {
            step: "Infrastructure & Deployment Audit",
            detail:
              "We review your current hosting setup, database topology, release steps, and failure points to identify immediate risks.",
          },
          {
            step: "Foundation & Automation",
            detail:
              "We codify environments, set up CI/CD pipelines, configure database backups, and establish monitoring and alerting baselines.",
          },
          {
            step: "Handover or Ongoing Operations",
            detail:
              "We document every runbook and configuration so your team owns the stack, or continue supporting production releases under an agreed scope.",
          },
        ],
        techStack: [
          "AWS",
          "Docker",
          "Kubernetes",
          "GitHub Actions",
          "PostgreSQL",
          "Redis",
          "Terraform",
        ],
        caseStudies: [
          {
            label: "AIERPify Platform",
            href: "/case-studies/aierpify",
            summary:
              "Pakistani FBR and PRAL e-invoicing platform with invoice creation, validation, submission workflows, QR and IRN generation, and status tracking.",
          },
          {
            label: "Mail Hauler Pro",
            href: "/case-studies/mail-hauler-pro",
            summary:
              "Cold email platform for multi-inbox campaigns, warm-up, deliverability monitoring, and analytics.",
          },
        ],
        relatedGuides: [
          {
            label: "Canary Releases for SaaS",
            href: "/blog/canary-releases-for-saas",
          },
          {
            label: "Best Platforms for Deploying ML Models to Production",
            href: "/blog/best-platforms-deploying-machine-learning-models-production",
          },
        ],
        faqs: [
          {
            question:
              "Do we need to migrate cloud providers to work with your DevOps team?",
            answer:
              "No. We work with your existing cloud provider or hosting setup whenever it fits your workload, and only recommend a migration when cost, reliability, or architectural constraints justify the effort.",
          },
          {
            question:
              "Can you set up CI/CD and Docker for an existing application without downtime?",
            answer:
              "Yes. We build and validate containerized builds and deployment pipelines in a staging environment first, then cut over production traffic using a staged rollout and verified rollback plan.",
          },
          {
            question: "What databases and queue systems do you support?",
            answer:
              "We regularly configure and maintain PostgreSQL databases, Redis caches, and background job queues, including connection pooling, automated backups, and performance tuning.",
          },
          {
            question: "Do you provide ongoing production support after setup?",
            answer:
              "Yes. You can engage us for a fixed infrastructure setup and documentation handover, or continue with ongoing monitoring, upgrades, and release support.",
          },
        ],
        related: [
          { label: "MLOps consulting", href: "/mlops-consulting-services" },
          {
            label: "API and system integrations",
            href: "/api-system-integration",
          },
          {
            label: "Support and maintenance",
            href: "/software-support-maintenance",
          },
        ],
      }}
    />
  );
}
