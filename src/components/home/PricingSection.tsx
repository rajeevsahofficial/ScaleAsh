"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Check } from "lucide-react";
import { TOKEN, ease } from "@/lib/brand";
import { SectionTitle, Rule } from "./primitives";
import { Btn } from "./primitives";

/* ─── Data ────────────────────────────────────────────────────────────────── */
const plans = [
  {
    eyebrow:  "One-time",
    name:     "Launch",
    price:    "From $2,500",
    line:     "A fast, SEO-ready website that positions your business and converts visitors.",
    features: [
      "5-page professional website",
      "Mobile-first, sub-2s load time",
      "On-page SEO foundation",
      "Contact form & booking integration",
      "Google Analytics 4 setup",
    ],
    cta:      "Get a quote",
    featured: false,
  },
  {
    eyebrow:  "Most requested",
    name:     "Growth",
    price:    "From $1,200 / mo",
    line:     "Ongoing SEO and ad management with a monthly strategy call and full reporting.",
    features: [
      "Dedicated account manager",
      "Monthly SEO content & link building",
      "Google Ads or Meta Ads management",
      "Monthly plain-English performance report",
      "No lock-in — cancel anytime",
    ],
    cta:      "Start growing",
    featured: true,
  },
  {
    eyebrow:  "Enterprise",
    name:     "Custom",
    price:    "Request a quote",
    line:     "Multi-location, e-commerce, custom integrations or full-stack digital strategy.",
    features: [
      "Bespoke scope & deliverables",
      "Dedicated development team",
      "Advanced analytics & attribution",
      "CRM and marketing automation",
      "Quarterly strategy workshop",
    ],
    cta:      "Talk to us",
    featured: false,
  },
] as const;

/* ─── Component ───────────────────────────────────────────────────────────── */
export default function PricingSection() {
  const reduce = useReducedMotion();

  return (
    <section aria-labelledby="pricing-title">
      <SectionTitle
        id="pricing"
        eyebrow="Pricing"
        sub="Starting prices. Every project is scoped after a short call — no surprise invoices."
      >
        <span id="pricing-title">Transparent Pricing</span>
      </SectionTitle>

      <div
        className="grid border-t md:grid-cols-3"
        style={{ borderColor: TOKEN.border }}
      >
        {plans.map((p, i) => (
          <motion.div
            key={p.name}
            className="relative flex flex-col border-b border-r px-8 py-10"
            style={{
              borderColor: TOKEN.border,
              background: p.featured ? TOKEN.ink : TOKEN.white,
              color:       p.featured ? TOKEN.white : TOKEN.ink,
            }}
            initial={reduce ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: i * 0.1, ease }}
          >
            {/* Featured badge */}
            {p.featured && (
              <span
                className="absolute right-6 top-6 font-sans text-[10px] uppercase tracking-[0.12em] px-3 py-1"
                style={{ background: TOKEN.gold, color: TOKEN.white }}
              >
                Most popular
              </span>
            )}

            <p
              className="mb-4 font-sans text-[11px] uppercase tracking-[0.12em]"
              style={{ color: p.featured ? TOKEN.goldLight : TOKEN.gold }}
            >
              {p.eyebrow}
            </p>

            <h3
              className="mb-2 font-serif text-[1.9rem] italic"
              style={{ color: p.featured ? TOKEN.white : TOKEN.ink }}
            >
              {p.name}
            </h3>

            <p
              className="mb-4 font-sans text-[1.1rem] font-medium"
              style={{ color: p.featured ? TOKEN.goldLight : TOKEN.ink }}
            >
              {p.price}
            </p>

            <Rule />

            <p
              className="my-5 font-sans text-[14px] leading-relaxed"
              style={{ color: p.featured ? "rgba(255,255,255,0.65)" : TOKEN.muted }}
            >
              {p.line}
            </p>

            <ul className="mb-8 space-y-3 flex-1">
              {p.features.map((f) => (
                <li key={f} className="flex items-start gap-3 font-sans text-[13px]">
                  <Check
                    size={14}
                    className="mt-0.5 shrink-0"
                    style={{ color: p.featured ? TOKEN.gold : TOKEN.gold }}
                  />
                  <span style={{ color: p.featured ? "rgba(255,255,255,0.8)" : TOKEN.muted }}>
                    {f}
                  </span>
                </li>
              ))}
            </ul>

            <Btn
              href="/contact"
              variant={p.featured ? "outline" : "solid"}
              className={
                p.featured
                  ? "border-white/30 text-white hover:border-white"
                  : ""
              }
            >
              {p.cta}
            </Btn>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
