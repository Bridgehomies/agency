import type { Metadata } from "next";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import { SITE_URL } from "@/lib/config";
import { fontVariables } from "./fonts";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Software Development Agency | Bridge Homies",
    template: "%s | Bridge Homies",
  },
  description:
    "Software development agency in Lahore building custom software, SaaS, web and mobile apps, and AI systems for businesses worldwide. Discuss your project.",
  authors: [{ name: "Bridge Homies", url: SITE_URL }],
  openGraph: {
    title: "Software Development Agency | Bridge Homies",
    description:
      "AI/ML engineering, RAG pipelines, LLM integration, custom software, and SaaS — built by Bridge Homies, Lahore.",
    url: "/",
    siteName: "Bridge Homies",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Bridge Homies — AI ML Engineering Services & Machine Learning Agency",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Software Development Agency | Bridge Homies",
    description:
      "AI/ML engineering agency in Lahore — RAG pipelines, LLM integration, custom software, SaaS.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/Favicon.png",
    shortcut: "/Favicon.png",
    apple: "/Favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={fontVariables}>
      <body suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Organization",
                  "@id": `${SITE_URL}/#organization`,
                  name: "Bridge Homies",
                  url: SITE_URL,
                  logo: {
                    "@type": "ImageObject",
                    url: `${SITE_URL}/Favicon.png`,
                  },
                  email: "info@bridgehomies.com",
                  telephone: "+92-342-9263395",
                  contactPoint: {
                    "@type": "ContactPoint",
                    contactType: "customer support",
                    email: "info@bridgehomies.com",
                    telephone: "+92-342-9263395",
                    areaServed: "Worldwide",
                    availableLanguage: "English",
                  },
                  address: {
                    "@type": "PostalAddress",
                    streetAddress: "164, Block G-1, Phase-1, Johar Town",
                    addressLocality: "Lahore",
                    addressRegion: "Punjab",
                    postalCode: "54782",
                    addressCountry: "PK",
                  },
                  sameAs: [
                    "https://www.linkedin.com/company/bridge-homies",
                    "https://github.com/Bridgehomies",
                    "https://www.instagram.com/bridgehomies/",
                    "https://x.com/BridgeHomies",
                  ],
                },
                {
                  "@type": "WebSite",
                  "@id": `${SITE_URL}/#website`,
                  name: "Bridge Homies",
                  url: SITE_URL,
                  publisher: {
                    "@id": `${SITE_URL}/#organization`,
                  },
                },
                {
                  "@type": "ProfessionalService",
                  "@id": `${SITE_URL}/#service`,
                  name: "Bridge Homies",
                  url: SITE_URL,
                  image: `${SITE_URL}/og-image.png`,
                  description:
                    "Lahore-based software engineering and AI company providing custom software, SaaS, web and mobile apps, AI/ML systems, workflow automation, integrations, cloud and DevOps, technical consulting, and ongoing support.",
                  address: {
                    "@type": "PostalAddress",
                    streetAddress: "164, Block G-1, Phase-1, Johar Town",
                    addressLocality: "Lahore",
                    addressRegion: "Punjab",
                    postalCode: "54782",
                    addressCountry: "PK",
                  },
                  telephone: "+92-342-9263395",
                  email: "info@bridgehomies.com",
                  areaServed: "Worldwide",
                  hasOfferCatalog: {
                    "@type": "OfferCatalog",
                    name: "Services",
                    itemListElement: [
                      { "@type": "Offer", itemOffered: { "@type": "Service", name: "AI and Machine Learning Engineering", url: `${SITE_URL}/ai-ml-development` } },
                      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Custom Software Development", url: `${SITE_URL}/software` } },
                      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Web Application Development", url: `${SITE_URL}/webdev` } },
                      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Mobile App Development", url: `${SITE_URL}/mobile` } },
                      // CRIT-02 FIX: point each dedicated service offer to its own canonical URL
                      { "@type": "Offer", itemOffered: { "@type": "Service", name: "SaaS and Product Development", url: `${SITE_URL}/saas-product-development` } },
                      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Business Workflow Automation", url: `${SITE_URL}/business-automation` } },
                      { "@type": "Offer", itemOffered: { "@type": "Service", name: "API and System Integrations", url: `${SITE_URL}/api-system-integration` } },
                      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Cloud, DevOps, and Deployment", url: `${SITE_URL}/cloud-devops` } },
                      { "@type": "Offer", itemOffered: { "@type": "Service", name: "UI/UX Design", url: `${SITE_URL}/ui-ux-design` } },
                      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Product Discovery and Planning", url: `${SITE_URL}/design` } },
                      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Technical Consulting", url: `${SITE_URL}/technical-consulting` } },
                      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Software Support and Maintenance", url: `${SITE_URL}/software-support-maintenance` } },
                      { "@type": "Offer", itemOffered: { "@type": "Service", name: "MLOps Consulting Services", url: `${SITE_URL}/mlops-consulting-services` } },
                      { "@type": "Offer", itemOffered: { "@type": "Service", name: "RAG Pipeline Development", url: `${SITE_URL}/ai-ml-development` } },
                      { "@type": "Offer", itemOffered: { "@type": "Service", name: "LLM Integration", url: `${SITE_URL}/ai-ml-development` } },
                    ],
                  },
                },
              ],
            }),
          }}
        />

        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-4ZY8E5FZ32');
          `}
        </Script>

        <Script id="deferred-third-party-analytics" strategy="afterInteractive">
          {`
            (function () {
              var loaded = false;
              function loadAnalytics() {
                if (loaded) return;
                loaded = true;

                var gtagScript = document.createElement('script');
                gtagScript.async = true;
                gtagScript.src = 'https://www.googletagmanager.com/gtag/js?id=G-4ZY8E5FZ32';
                document.head.appendChild(gtagScript);

                (function(c,l,a,r,i,t,y){
                  c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                  t=l.createElement(r);t.async=1;t.src='https://www.clarity.ms/tag/'+i;
                  y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
                })(window, document, 'clarity', 'script', 'z1pwqxzsth');
              }

              window.setTimeout(loadAnalytics, 5000);
              ['pointerdown', 'scroll', 'keydown', 'touchstart'].forEach(function (eventName) {
                window.addEventListener(eventName, loadAnalytics, { once: true, passive: true });
              });
            })();
          `}
        </Script>

        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
