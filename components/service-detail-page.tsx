import Link from "next/link";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { SITE_URL } from "@/lib/config";

export type ServiceScopeItem =
  | string
  | {
      title: string;
      summary?: string;
    };

export type ServicePageData = {
  /** Route slug without leading slash, e.g. "cloud-devops" (MED-02) */
  slug: string;
  title: string;
  headline?: { lead: string; accent: string };
  eyebrow: string;
  description: string;
  /** Optional expanded intro paragraph for commercial intent depth (CRIT-01) */
  overview?: string;
  outcomes: string[];
  scope: ServiceScopeItem[];
  /** Optional delivery process steps (CRIT-01) */
  process?: { step: string; detail: string }[];
  /** Optional technology stack / integrations list (CRIT-01) */
  techStack?: string[];
  /** Optional case study proof links (CRIT-01, HIGH-02) */
  caseStudies?: { label: string; href: string; summary?: string }[];
  /** Optional related blog guides for topical authority (CRIT-01, HIGH-02) */
  relatedGuides?: { label: string; href: string }[];
  /** Optional service-specific FAQs; emits FAQPage JSON-LD when present (CRIT-01, MED-02) */
  faqs?: { question: string; answer: string }[];
  related: { label: string; href: string }[];
};

export default function ServiceDetailPage({
  service,
}: {
  service: ServicePageData;
}) {
  const titleSplit = service.title.lastIndexOf(" ");
  const titleLead =
    service.headline?.lead ?? service.title.slice(0, titleSplit);
  const titleAccent =
    service.headline?.accent ?? service.title.slice(titleSplit + 1);
  const canonicalUrl = `${SITE_URL}/${service.slug.replace(/^\/+/, "")}`;

  // MED-02 FIX: emit @graph with Service (including url), BreadcrumbList, and optional FAQPage
  const graph: Record<string, unknown>[] = [
    {
      "@type": "Service",
      "@id": `${canonicalUrl}/#service`,
      name: service.title,
      url: canonicalUrl,
      description: service.description,
      provider: { "@id": `${SITE_URL}/#organization` },
      areaServed: "Worldwide",
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${canonicalUrl}/#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: SITE_URL,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: service.title,
          item: canonicalUrl,
        },
      ],
    },
  ];

  if (service.faqs && service.faqs.length > 0) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${canonicalUrl}/#faq`,
      mainEntity: service.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    });
  }

  const schema = {
    "@context": "https://schema.org",
    "@graph": graph,
  };

  return (
    <main className="min-h-screen overflow-hidden bg-gray-50 font-sans text-gray-900 selection:bg-purple-900 selection:text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <Navbar />
      <section className="relative flex min-h-[90vh] flex-col justify-center px-4 pb-20 pt-32 sm:px-6 lg:px-8 lg:pb-32 lg:pt-48">
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-[0.03]" />
        <div className="pointer-events-none absolute right-[-12rem] top-24 h-[34rem] w-[34rem] rounded-full bg-purple-300/20 blur-3xl" />
        <div className="relative z-10 mx-auto w-full max-w-7xl">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.15em] text-gray-500">
              <li>
                <Link href="/" className="hover:text-purple-600 transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-purple-700" aria-current="page">
                {service.title}
              </li>
            </ol>
          </nav>

          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="mb-8 inline-flex items-center gap-3">
                <span className="h-px w-8 bg-purple-600" />
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-purple-600">
                  {service.eyebrow}
                </span>
              </div>
              <h1 className="max-w-5xl text-6xl font-black uppercase leading-[0.9] tracking-tighter text-gray-900 md:text-8xl lg:text-[7rem]">
                <span className="block">{titleLead}</span>
                <span className="block bg-gradient-to-r from-gray-900 via-purple-800 to-gray-500 bg-clip-text text-transparent">
                  {titleAccent}.
                </span>
              </h1>
            </div>
            <div className="pb-1 lg:col-span-4">
              <p className="text-lg font-medium leading-relaxed text-gray-600">
                {service.description}
              </p>
              {service.overview && (
                <p className="mt-4 text-base leading-relaxed text-gray-600">
                  {service.overview}
                </p>
              )}
              <Link
                href="/contact"
                className="group mt-8 inline-flex items-center gap-3 bg-gray-900 px-8 py-4 font-bold text-white transition-colors hover:bg-purple-600"
              >
                Discuss this service{" "}
                <span
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-1"
                >
                  ↗
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Scope / Capabilities (CRIT-01: supports optional summary copy per item) */}
      <section className="relative bg-gray-50 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-16 flex flex-col justify-between gap-6 border-b-2 border-gray-900 pb-8 md:mb-20 md:flex-row md:items-end">
            <h2 className="text-6xl font-black uppercase leading-none tracking-tighter text-gray-900 md:text-8xl">
              What <br />
              We Build.
            </h2>
            <p className="max-w-sm font-medium leading-relaxed text-gray-500">
              Services shaped around your requirements, existing systems, and
              delivery constraints.
            </p>
          </div>
          <ul className="grid grid-cols-1 gap-x-10 gap-y-0 sm:grid-cols-2 lg:grid-cols-3">
            {service.scope.map((rawItem, index) => {
              const item =
                typeof rawItem === "string"
                  ? { title: rawItem, summary: undefined }
                  : rawItem;
              return (
                <li
                  key={item.title}
                  className="group relative border-t border-gray-300 py-7 pl-6 transition-colors hover:border-purple-600 md:py-8"
                >
                  <span className="absolute left-0 top-8 font-mono text-xs text-purple-700">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-lg font-bold uppercase leading-snug tracking-tight text-gray-900">
                    {item.title}
                  </h3>
                  {item.summary && (
                    <p className="mt-2 text-sm leading-relaxed text-gray-600">
                      {item.summary}
                    </p>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Outcomes / How We Work */}
      <section className="bg-gray-900 py-20 text-white md:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 md:grid-cols-[0.8fr_1.2fr] lg:px-8">
          <div className="md:sticky md:top-32 md:self-start">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-purple-300">
              How we work
            </p>
            <h2 className="mt-5 text-4xl font-black uppercase leading-[0.95] tracking-tighter md:text-6xl">
              Grounded in your workflow.
            </h2>
          </div>
          <div className="space-y-0">
            {service.outcomes.map((item, index) => (
              <div
                key={item}
                className="flex gap-6 border-t border-white/15 py-7 md:py-9"
              >
                <span className="font-mono text-sm text-purple-300">
                  0{index + 1}
                </span>
                <p className="max-w-2xl text-base leading-relaxed text-gray-300 md:text-lg">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Delivery Process & Tech Stack (CRIT-01) */}
      {(service.process?.length || service.techStack?.length) && (
        <section className="bg-gray-50 py-20 md:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
            {service.process && service.process.length > 0 && (
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-purple-600">
                  Delivery Process
                </p>
                <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
                  {service.process.map((item, idx) => (
                    <div
                      key={item.step}
                      className="border-t-2 border-gray-900 pt-5"
                    >
                      <span className="font-mono text-xs text-purple-700">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <h3 className="mt-2 text-lg font-bold uppercase tracking-tight text-gray-900">
                        {item.step}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-gray-600">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {service.techStack && service.techStack.length > 0 && (
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-purple-600">
                  Technologies &amp; Integrations
                </p>
                <ul className="mt-4 flex flex-wrap gap-2.5">
                  {service.techStack.map((tech) => (
                    <li
                      key={tech}
                      className="border border-gray-300 bg-white px-3.5 py-2 font-mono text-xs uppercase tracking-wider text-gray-800"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Case Studies & Related Guides (CRIT-01, HIGH-02) */}
      {(service.caseStudies?.length || service.relatedGuides?.length) && (
        <section className="border-t border-gray-200 bg-white py-16 md:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-12 md:grid-cols-2">
            {service.caseStudies && service.caseStudies.length > 0 && (
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-purple-600">
                  Selected Case Studies
                </p>
                <ul className="mt-5 space-y-4">
                  {service.caseStudies.map((cs) => (
                    <li key={cs.href} className="border-t border-gray-200 pt-4">
                      <Link
                        href={cs.href}
                        className="font-bold text-gray-900 underline decoration-gray-300 underline-offset-4 hover:text-purple-700"
                      >
                        {cs.label} ↗
                      </Link>
                      {cs.summary && (
                        <p className="mt-1 text-sm text-gray-600">
                          {cs.summary}
                        </p>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {service.relatedGuides && service.relatedGuides.length > 0 && (
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-purple-600">
                  Related Technical Guides
                </p>
                <ul className="mt-5 space-y-3">
                  {service.relatedGuides.map((guide) => (
                    <li key={guide.href} className="border-t border-gray-200 pt-3">
                      <Link
                        href={guide.href}
                        className="text-sm font-medium text-gray-800 underline decoration-gray-300 underline-offset-4 hover:text-purple-700"
                      >
                        {guide.label} →
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Service FAQs (CRIT-01, MED-02) */}
      {service.faqs && service.faqs.length > 0 && (
        <section
          aria-label="Frequently asked questions"
          className="border-t border-gray-200 bg-gray-50 py-20 md:py-24"
        >
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-purple-600">
              Frequently Asked Questions
            </p>
            <div className="mt-8 divide-y divide-gray-300 border-y border-gray-300">
              {service.faqs.map((faq) => (
                <details key={faq.question} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-gray-900">
                    <span>{faq.question}</span>
                    <span
                      aria-hidden="true"
                      className="font-mono text-purple-700 transition-transform group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-gray-600">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related Services */}
      <section className="border-t border-gray-800 bg-gray-900 px-4 pb-20 pt-10 text-white sm:px-6 md:pb-24 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-purple-300">
              Related services
            </p>
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
              {service.related.map((item) => (
                <Link
                  key={item.href}
                  className="text-sm text-white/65 underline decoration-white/25 underline-offset-4 transition-colors hover:text-purple-300"
                  href={item.href}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
          <Link
            href="/contact"
            className="w-fit border border-white/30 px-6 py-3 font-bold text-white transition-colors hover:border-purple-400 hover:bg-purple-600"
          >
            Talk to our team ↗
          </Link>
        </div>
      </section>
      <Footer />
    </main>
  );
}
