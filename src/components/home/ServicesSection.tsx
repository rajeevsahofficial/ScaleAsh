"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Code2, Search, MousePointerClick, Megaphone } from "lucide-react";
import { TOKEN, ease } from "@/lib/brand";

/* ─── Data ────────────────────────────────────────────────────────────────── */
const services = [
  {
    number: "01",
    cat:    "Build",
    name:   "Web Development",
    line:   "Fast, conversion-focused websites engineered for SEO from day one.",
    href:   "/services/web-development",
    icon:   Code2,
    img:    "",
    tone:   "#C9C0B5",
    tag:    "Digital Experiences",
  },
  {
    number: "02",
    cat:    "Organic Growth",
    name:   "Search Engine Optimisation",
    line:   "Rank for the searches your best customers actually make.",
    href:   "/services/seo",
    icon:   Search,
    img:    "",
    tone:   "#B8BEB5",
    tag:    "Long-term Visibility",
  },
  {
    number: "03",
    cat:    "Paid Search",
    name:   "Google Ads",
    line:   "Campaigns built around leads and revenue, not vanity clicks.",
    href:   "/services/google-ads",
    icon:   MousePointerClick,
    img:    "/google-ads.webp",
    tone:   "#BFBAB0",
    tag:    "Performance Marketing",
  },
  {
    number: "04",
    cat:    "Paid Social",
    name:   "Meta Ads",
    line:   "Facebook and Instagram campaigns that generate leads and retarget warm audiences.",
    href:   "/services/meta-ads",
    icon:   Megaphone,
    img:    "/meta-ads.webp",
    tone:   "#B4BAC2",
    tag:    "Audience Growth",
  },
] as const;


export default function ServicesSection() {
  const reduce = useReducedMotion();

  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="border-t"
      style={{ borderColor: TOKEN.line, background: TOKEN.panel }}
    >
      {/* ── Section header ── */}
      <div className="px-5 pb-10 pt-14 sm:px-8 sm:pt-16 lg:px-[8.5%] lg:pt-20">
        <p
          className="mb-3 font-sans text-[11px] font-semibold uppercase tracking-[0.18em]"
          style={{ color: TOKEN.gold }}
        >
          What We Do
        </p>
        <h2
          id="services-title"
          className="max-w-[22ch] font-serif text-[2rem] italic leading-tight tracking-tight sm:text-[2.5rem] lg:text-[2.75rem]"
          style={{ color: TOKEN.forest }}
        >
          Our Services
        </h2>
        <p
          className="mt-3 max-w-[52ch] font-sans text-[14px] leading-relaxed sm:text-[15px]"
          style={{ color: TOKEN.label }}
        >
          Four services, one team. Start with one or combine them for compounding results.
        </p>
      </div>

      {/* ── Service cards grid ── */}
      <div className="border-t" style={{ borderColor: TOKEN.line }}>
        <div className="grid grid-cols-1 sm:grid-cols-2">
          {services.map((service, index) => {
            const Icon = service.icon;
            const isLeft = index % 2 === 0;

            return (
              <motion.article
                key={service.number}
                initial={reduce ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.65, delay: (index % 2) * 0.1, ease }}
                className="group relative flex min-w-0 flex-col border-b p-5 sm:p-7 lg:p-10"
                style={{
                  borderColor: TOKEN.line,
                  borderRight: isLeft ? `1px solid ${TOKEN.line}` : undefined,
                  background:  TOKEN.panel,
                }}
              >
                {/* Number + category row */}
                <div className="mb-6 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span
                      className="font-sans text-[11px] font-semibold tracking-[0.18em]"
                      style={{ color: TOKEN.gold }}
                    >
                      {service.number}
                    </span>
                    <span className="h-px w-6" style={{ background: TOKEN.line }} />
                    <span
                      className="font-sans text-[10px] font-semibold uppercase tracking-[0.16em]"
                      style={{ color: TOKEN.label }}
                    >
                      {service.cat}
                    </span>
                  </div>
                  <Icon size={18} strokeWidth={1.5} style={{ color: TOKEN.forest, opacity: 0.5 }} />
                </div>

                {/* Visual panel */}
                <Link
                  href={service.href}
                  aria-label={`Explore ${service.name}`}
                  className="relative mb-6 block aspect-[16/9] overflow-hidden outline-none"
                  style={{ background: service.tone }}
                >
                  {service.img ? (
                    <motion.img
                      src={service.img}
                      alt={service.name}
                      loading="lazy"
                      className="h-full w-full object-cover"
                      whileHover={reduce ? undefined : { scale: 1.05 }}
                      transition={{ duration: 0.7 }}
                    />
                  ) : (
                    <div className="relative flex h-full w-full items-center justify-center overflow-hidden">
                      {/* Diagonal texture */}
                      <div
                        aria-hidden
                        className="absolute inset-0 opacity-[0.18]"
                        style={{
                          backgroundImage: "linear-gradient(135deg, transparent 48%, rgba(255,255,255,.8) 49%, transparent 50%)",
                          backgroundSize:  "26px 26px",
                        }}
                      />
                      <motion.div
                        className="relative flex h-20 w-20 items-center justify-center rounded-full border sm:h-24 sm:w-24"
                        style={{ borderColor: "rgba(255,255,255,0.6)", background: "rgba(255,255,255,0.15)" }}
                        whileHover={reduce ? undefined : { scale: 1.08 }}
                        transition={{ duration: 0.5 }}
                      >
                        <Icon size={36} strokeWidth={1} style={{ color: TOKEN.forest }} />
                      </motion.div>
                      <span
                        className="absolute bottom-4 left-5 font-sans text-[10px] font-semibold uppercase tracking-[0.18em]"
                        style={{ color: TOKEN.forest, opacity: 0.65 }}
                      >
                        {service.tag}
                      </span>
                    </div>
                  )}
                  {/* Hover tint */}
                  <div className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/[0.04]" />
                </Link>

                {/* Copy */}
                <div className="flex flex-1 flex-col">
                  <h3
                    className="max-w-[22ch] font-serif text-[1.5rem] italic leading-[1.15] tracking-tight sm:text-[1.75rem] lg:text-[2rem]"
                    style={{ color: TOKEN.forest }}
                  >
                    {service.name}
                  </h3>
                  <p
                    className="mt-3 max-w-[42ch] font-sans text-[13px] leading-[1.75] sm:text-[14px]"
                    style={{ color: TOKEN.label }}
                  >
                    {service.line}
                  </p>
                  <div className="mt-6">
                    <Link
                      href={service.href}
                      className="inline-flex items-center gap-2 border-b pb-[3px] font-sans text-[13px] font-semibold transition-all duration-300 hover:gap-4"
                      style={{ color: TOKEN.forest, borderColor: TOKEN.forest }}
                    >
                      Explore service
                      <ArrowUpRight
                        size={14}
                        className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </Link>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
