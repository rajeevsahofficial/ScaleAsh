"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { TOKEN, ease } from "@/lib/brand";

type Kpi = { to: number; prefix?: string; suffix?: string; decimals?: number };
type Case = { href: string; tags: string[]; meta: string; kpi: Kpi; caption: string; cta?: string };

const cases: Case[] = [
  {
    href:    "/portfolio/smile-harbor-dental",
    tags:    ["Web Development", "SEO"],
    meta:    "Healthcare · USA",
    kpi:     { to: 3.2, suffix: "x", decimals: 1 },
    caption: "More booked appointments in 5 months",
  },
  {
    href:    "/portfolio/atlas-logistics",
    tags:    ["Google Ads", "Landing Pages"],
    meta:    "Logistics · UAE",
    kpi:     { to: 41, prefix: "−", suffix: "%" },
    caption: "Reduction in cost per lead",
  },
  {
    href:    "/portfolio/peak-fitness-studio",
    tags:    ["SEO", "Meta Ads"],
    meta:    "Fitness · USA",
    kpi:     { to: 120, prefix: "+", suffix: "%" },
    caption: "Qualified leads in 90 days",
  },
];

function CountUp({ kpi }: { kpi: Kpi }) {
  const { to, prefix = "", suffix = "", decimals = 0 } = kpi;
  const ref    = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();
  const [val, setVal] = useState(0);
  const fmt = (n: number) => `${prefix}${n.toFixed(decimals)}${suffix}`;

  useEffect(() => {
    if (!inView) return;
    if (reduce) return setVal(to);
    const ctrl = animate(0, to, { duration: 1.4, ease, onUpdate: setVal });
    return () => ctrl.stop();
  }, [inView, reduce, to]);

  return (
    <span ref={ref}>
      <span aria-hidden>{fmt(val)}</span>
      <span className="sr-only">{fmt(to)}</span>
    </span>
  );
}

function Card({ c, i }: { c: Case; i: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.65, delay: (i % 3) * 0.1, ease }}
      className="group border-b border-r"
      style={{ background: TOKEN.panel, borderColor: TOKEN.line }}
    >
      <Link
        href={c.href}
        className="flex min-h-[360px] flex-col justify-between p-5 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 sm:min-h-[420px] sm:p-7 lg:min-h-[460px]"
      >
        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {c.tags.map((t) => (
            <span
              key={t}
              className="border px-3 py-[5px] font-sans text-[10px] font-semibold uppercase tracking-[0.12em]"
              style={{ borderColor: TOKEN.line, color: TOKEN.label }}
            >
              {t}
            </span>
          ))}
        </div>

        {/* KPI block */}
        <div>
          <p
            className="font-sans text-[10px] font-semibold uppercase tracking-[0.14em]"
            style={{ color: TOKEN.gold }}
          >
            {c.meta}
          </p>
          <div className="my-3 h-[2px] w-7" style={{ background: TOKEN.gold }} />
          <p
            className="font-serif text-[3.5rem] italic leading-none sm:text-[4rem] lg:text-[4.5rem]"
            style={{ color: TOKEN.forest }}
          >
            <CountUp kpi={c.kpi} />
          </p>
          <p
            className="mt-3 font-sans text-[13px] leading-snug sm:text-[14px]"
            style={{ color: TOKEN.label }}
          >
            {c.caption}
          </p>
          <span
            className="mt-6 inline-flex items-center gap-2 border-b pb-[3px] font-sans text-[13px] font-semibold transition-all duration-300 group-hover:gap-4"
            style={{ color: TOKEN.forest, borderColor: TOKEN.forest }}
          >
            {c.cta ?? "View case study"}
            <ArrowUpRight size={13} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </Link>
    </motion.article>
  );
}

export default function Cases() {
  return (
    <section
      aria-labelledby="cases-title"
      id="cases"
      className="border-t"
      style={{ borderColor: TOKEN.line, background: TOKEN.panel }}
    >
      {/* Header */}
      <div className="scroll-mt-24 px-5 pb-10 pt-14 sm:px-8 sm:pt-16 lg:px-[8.5%] lg:pt-20">
        <p
          className="mb-3 font-sans text-[11px] font-semibold uppercase tracking-[0.18em]"
          style={{ color: TOKEN.gold }}
        >
          Proven Results
        </p>
        <h2
          id="cases-title"
          className="font-serif text-[2rem] italic leading-tight sm:text-[2.5rem] lg:text-[2.75rem]"
          style={{ color: TOKEN.forest }}
        >
          Case Studies
        </h2>
        <p
          className="mt-3 max-w-[52ch] font-sans text-[14px] leading-relaxed sm:text-[15px]"
          style={{ color: TOKEN.label }}
        >
          The problem, the work and the measured result.
        </p>
      </div>

      {/* Cards */}
      <div className="border-t" style={{ borderColor: TOKEN.line }}>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3">
          {cases.map((c, i) => <Card key={c.href} c={c} i={i} />)}
        </div>

        {/* CTA band */}
        <div className="grid border-t lg:grid-cols-12" style={{ borderColor: TOKEN.line }}>
          <div
            className="border-b border-r px-5 py-10 sm:px-8 sm:py-12 lg:col-span-8 lg:pl-[8.5%]"
            style={{ borderColor: TOKEN.line, background: TOKEN.panel }}
          >
            <p
              className="max-w-[40ch] font-serif text-[1.5rem] italic leading-snug sm:text-[1.75rem] lg:text-[1.9rem]"
              style={{ color: TOKEN.forest }}
            >
              Every engagement starts with a 30-minute strategy call and a written plan.
            </p>
          </div>
          <div
            className="flex flex-col justify-center gap-3 border-b border-r px-5 py-7 sm:px-8 lg:col-span-4 lg:px-10"
            style={{ borderColor: TOKEN.line, background: TOKEN.cream }}
          >
            <Link
              href="/case-studies"
              className="inline-flex items-center justify-center gap-2 border px-5 py-[13px] font-sans text-[12px] font-semibold uppercase tracking-[0.1em] transition-all duration-300 hover:gap-4 sm:px-6"
              style={{ borderColor: TOKEN.line, color: TOKEN.forest }}
            >
              View all case studies <ArrowUpRight size={13} />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-5 py-[14px] font-sans text-[12px] font-semibold uppercase tracking-[0.1em] text-white transition-opacity hover:opacity-90 sm:px-6"
              style={{ background: TOKEN.forest }}
            >
              Start your project
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
