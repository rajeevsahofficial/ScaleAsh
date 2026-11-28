"use client";

import { motion, useReducedMotion } from "framer-motion";
import { TOKEN, ease } from "@/lib/brand";
import { Cell, SectionTitle } from "./primitives";

/* ─── Data ────────────────────────────────────────────────────────────────── */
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
    text: "We design, build and launch with analytics tracking set up from day one.",
  },
  {
    n:    "04",
    name: "Grow",
    text: "Ongoing SEO and ad optimisation with a monthly review call and transparent reporting.",
  },
] as const;

/* ─── Component ───────────────────────────────────────────────────────────── */
export default function ProcessSection() {
  const reduce = useReducedMotion();

  return (
    <section aria-labelledby="process-title">
      <SectionTitle
        id="process"
        eyebrow="How We Work"
        sub="A clear four-step process so you always know what's happening and what comes next."
      >
        <span id="process-title">Our Process</span>
      </SectionTitle>

      <div
        className="grid border-t sm:grid-cols-2 lg:grid-cols-4"
        style={{ borderColor: TOKEN.border }}
      >
        {steps.map((p, i) => (
          <Cell
            key={p.n}
            i={i}
            bg={i % 2 === 0 ? "white" : "grey"}
            className="flex min-h-[300px] flex-col justify-between p-8 lg:p-10"
          >
            {/* Step number */}
            <motion.p
              className="font-serif text-[3.5rem] italic leading-none"
              style={{ color: TOKEN.border }}
              initial={reduce ? false : { opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08, ease }}
            >
              {p.n}
            </motion.p>

            {/* Content */}
            <div>
              {/* Gold rule accent */}
              <div
                className="mb-5 h-[2px] w-8"
                style={{ background: TOKEN.gold }}
              />
              <h3
                className="mb-3 font-serif text-[1.5rem] italic leading-tight"
                style={{ color: TOKEN.ink }}
              >
                {p.name}
              </h3>
              <p
                className="max-w-[28ch] font-sans text-[14px] leading-relaxed"
                style={{ color: TOKEN.muted }}
              >
                {p.text}
              </p>
            </div>
          </Cell>
        ))}
      </div>
    </section>
  );
}
