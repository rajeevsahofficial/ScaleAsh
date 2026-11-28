/**
 * ScaleAsh — Homepage orchestrator
 *
 * This file composes all homepage sections in order and injects
 * the page-level JSON-LD structured data. Each section lives in
 * its own focused file under src/components/home/.
 *
 * Section render order:
 *   HeroSection → ServicesSection → ProcessSection → ProjectsSection
 *   → Cases → Testimonials → PricingSection → FaqSection → ContactSection
 */

import { BRAND, TOKEN } from "@/lib/brand";
import { faqs }          from "@/lib/faqs";

import HeroSection      from "./HeroSection";
import ServicesSection  from "./ServicesSection";
import ProcessSection   from "./ProcessSection";
import ProjectsSection  from "./ProjectsSection";
import Cases            from "./Cases";
import Testimonials     from "./Testimonials";
import PricingSection   from "./PricingSection";
import FaqSection       from "./FaqSection";
import ContactSection   from "./ContactSection";

/* ─── JSON-LD ─────────────────────────────────────────────────────────────── */
function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type":       "Organization",
        "@id":         `${BRAND.url}/#organization`,
        name:          BRAND.name,
        url:           BRAND.url,
        email:         BRAND.email,
        telephone:     BRAND.phone,
        description:   BRAND.blurb,
        address: {
          "@type":          "PostalAddress",
          streetAddress:    "One World Trade Center, Suite 8500",
          addressLocality:  "New York",
          addressRegion:    "NY",
          postalCode:       "10007",
          addressCountry:   "US",
        },
        sameAs: [
          "https://linkedin.com/company/scaleash",
          "https://twitter.com/scaleash",
          "https://instagram.com/scaleash",
        ],
      },
      {
        "@type": "WebSite",
        "@id":   `${BRAND.url}/#website`,
        url:     BRAND.url,
        name:    BRAND.name,
        publisher: { "@id": `${BRAND.url}/#organization` },
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name:    f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

/* ─── Page ────────────────────────────────────────────────────────────────── */
export default function HomePage() {
  return (
    <main
      id="main"
      className="pt-[64px] sm:pt-[72px] xl:pt-[108px]"
      style={{ background: TOKEN.bg, color: TOKEN.ink }}
    >
      <JsonLd />

      <HeroSection />
      <ServicesSection />
      <ProcessSection />
      <ProjectsSection />
      <Cases />
      <Testimonials />
      <PricingSection />
      <FaqSection />
      <ContactSection />
    </main>
  );
}
