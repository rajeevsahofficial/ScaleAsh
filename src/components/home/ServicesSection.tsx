"use client";

import { TOKEN } from "@/lib/brand";
import { SectionTitle, TextCell, ImageCell } from "./primitives";

/* ─── Data ────────────────────────────────────────────────────────────────── */
const services = [
  {
    cat:  "Build",
    name: "Web Development",
    line: "Fast, conversion-focused websites engineered for SEO from day one.",
    href: "/services/web-development",
    img:  "",
    tone: "#C9C0B5",
  },
  {
    cat:  "Organic Growth",
    name: "Search Engine Optimisation",
    line: "Rank for the searches your best customers actually make.",
    href: "/services/seo",
    img:  "",
    tone: "#B8BEB5",
  },
  {
    cat:  "Paid Search",
    name: "Google Ads",
    line: "Campaigns built around leads and revenue, not vanity clicks.",
    href: "/services/google-ads",
    img:  "",
    tone: "#BFBAB0",
  },
  {
    cat:  "Paid Social",
    name: "Meta Ads",
    line: "Facebook and Instagram campaigns that generate leads and retarget warm audiences.",
    href: "/services/meta-ads",
    img:  "",
    tone: "#B4BAC2",
  },
] as const;

/* ─── Component ───────────────────────────────────────────────────────────── */
export default function ServicesSection() {
  return (
    <section aria-labelledby="services-title">
      <SectionTitle
        id="services"
        eyebrow="What We Do"
        sub="Four services, one team. Start with one or combine them for compounding results."
      >
        <span id="services-title">Our Services</span>
      </SectionTitle>

      <div className="border-t" style={{ borderColor: TOKEN.border }}>
        {([0, 2] as const).map((s) => (
          <div
            key={s}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12"
          >
            {services.slice(s, s + 2).flatMap((v, k) => {
              const n = s + k;
              const isEven = k === 0;
              const text = (
                <TextCell
                  key={`t${n}`}
                  i={n}
                  span="lg:col-span-3"
                  cat={v.cat}
                  title={v.name}
                  text={v.line}
                  href={v.href}
                  cta="Learn more"
                />
              );
              const img = (
                <ImageCell
                  key={`i${n}`}
                  i={n}
                  span="lg:col-span-3"
                  img={v.img}
                  tone={v.tone}
                  alt={v.name}
                />
              );
              return isEven ? [text, img] : [img, text];
            })}
          </div>
        ))}
      </div>
    </section>
  );
}
