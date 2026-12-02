"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { TOKEN, ease } from "@/lib/brand";

const steps = [
  {
    n:    "01",
    name: "Discover",
    text: "A 30-minute strategy call to understand your goals, customers and current numbers.",
  },
  {
    n:    "02",
    name: "Plan",
    text: "A written plan with scope, timeline, deliverables and the exact metrics we will report on.",
  },
  {
    n:    "03",
    name: "Build & Launch",
    text: "We design, build and launch with analytics and conversion tracking set up from day one.",
  },
  {
    n:    "04",
    name: "Grow",
    text: "Ongoing SEO and ad optimisation with a monthly review call and transparent reporting.",
  },
] as const;

export default function ProcessSection() {
  const reduce = useReducedMotion();

  return (
    <section
      id="process"
      aria-labelledby="process-title"
      className="border-t"
      style={{ borderColor: TOKEN.line, background: TOKEN.panel }}
    >
      {/* Header */}
      <div className="px-5 pb-10 pt-14 sm:px-8 sm:pt-16 lg:px-[8.5%] lg:pt-20">
        <p
          className="mb-3 font-sans text-[11px] font-semibold uppercase tracking-[0.18em]"
          style={{ color: TOKEN.gold }}
        >
          How We Work
        </p>
        <h2
          id="process-title"
          className="max-w-[22ch] font-serif text-[2rem] italic leading-tight tracking-tight sm:text-[2.5rem] lg:text-[2.75rem]"
          style={{ color: TOKEN.forest }}
        >
          A clear process, every time.
        </h2>
        <p
          className="mt-3 max-w-[52ch] font-sans text-[14px] leading-relaxed sm:text-[15px]"
          style={{ color: TOKEN.label }}
        >
          Four steps so you always know what's happening and what comes next.
        </p>
      </div>

      {/* Steps */}
      <div className="grid border-t sm:grid-cols-2 lg:grid-cols-4" style={{ borderColor: TOKEN.line }}>
        {steps.map((p, i) => (
          <motion.div
            key={p.n}
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: i * 0.1, ease }}
            className="relative flex min-h-[260px] flex-col justify-between border-b border-r p-6 sm:min-h-[300px] sm:p-8 lg:min-h-[320px] lg:p-10"
            style={{ borderColor: TOKEN.line, background: TOKEN.panel }}
          >
            {/* Watermark number */}
            <span
              className="select-none font-serif text-[3.5rem] italic leading-none sm:text-[4rem]"
              style={{ color: TOKEN.lineSoft }}
              aria-hidden
            >
              {p.n}
            </span>

            {/* Content */}
            <div>
              <div className="mb-4 h-[2px] w-7" style={{ background: TOKEN.gold }} />
              <h3
                className="mb-2 font-serif text-[1.35rem] italic leading-tight sm:text-[1.5rem]"
                style={{ color: TOKEN.forest }}
              >
                {p.name}
              </h3>
              <p
                className="font-sans text-[13px] leading-[1.75] sm:text-[14px]"
                style={{ color: TOKEN.label }}
              >
                {p.text}
              </p>
            </div>

            {/* Connector arrow — desktop only, not on last step */}
            {i < steps.length - 1 && (
              <span
                aria-hidden
                className="absolute -right-[11px] top-1/2 z-10 hidden -translate-y-1/2 lg:flex"
              >
                <span
                  className="flex h-[22px] w-[22px] items-center justify-center rounded-full border"
                  style={{ background: TOKEN.panel, borderColor: TOKEN.line, color: TOKEN.gold }}
                >
                  <ArrowRight size={11} />
                </span>
              </span>
            )}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
