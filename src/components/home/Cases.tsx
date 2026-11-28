"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { TOKEN, BRAND, ease } from "@/lib/brand";
import { Btn } from "./primitives";

/* ─── Types ───────────────────────────────────────────────────────────────── */
type Kpi = { to: number; prefix?: string; suffix?: string; decimals?: number };
type Case = {
  href:    string;
  tags:    string[];
  meta:    string;
  kpi:     Kpi;
  caption: string;
  cta?:    string;
};

/* ─── Data ────────────────────────────────────────────────────────────────── */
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

/* ─── CountUp ─────────────────────────────────────────────────────────────── */
function CountUp({ kpi }: { kpi: Kpi }) {
  const { to, prefix = "", suffix = "", decimals = 0 } = kpi;
  const ref    = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();
  const [val,  setVal] = useState(0);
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

/* ─── Card ────────────────────────────────────────────────────────────────── */
function Card({ c, i }: { c: Case; i: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: (i % 3) * 0.09, ease }}
      className="group border-b border-r"
      style={{ background: TOKEN.white, borderColor: TOKEN.border }}
    >
      <Link
        href={c.href}
        className="flex min-h-[420px] flex-col justify-between p-7 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 sm:min-h-[480px] lg:min-h-[520px]"
      >
        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {c.tags.map((t) => (
            <span
              key={t}
              className="border px-3 py-[5px] font-sans text-[11px] uppercase tracking-[0.08em]"
              style={{ borderColor: TOKEN.border, color: TOKEN.muted }}
            >
              {t}
            </span>
          ))}
        </div>

        {/* KPI */}
        <div>
          <p
            className="font-sans text-[11px] uppercase tracking-[0.1em]"
            style={{ color: TOKEN.gold }}
          >
            {c.meta}
          </p>

          {/* Gold rule */}
          <div className="my-4 h-[2px] w-8" style={{ background: TOKEN.gold }} />

          <p
            className="font-serif text-[4rem] italic leading-none sm:text-[4.5rem]"
            style={{ color: TOKEN.ink }}
          >
            <CountUp kpi={c.kpi} />
          </p>
          <p
            className="mt-3 font-sans text-[14px] leading-snug"
            style={{ color: TOKEN.muted }}
          >
            {c.caption}
          </p>

          <span
            className="mt-8 inline-flex items-center gap-2 font-sans text-[13px] uppercase tracking-[0.08em] underline-offset-4 group-hover:underline"
            style={{ color: TOKEN.ink }}
          >
            {c.cta ?? "View case study"}
            <ArrowUpRight size={13} style={{ color: TOKEN.gold }} />
          </span>
        </div>
      </Link>
    </motion.article>
  );
}

/* ─── Section ─────────────────────────────────────────────────────────────── */
export default function Cases() {
  return (
    <section aria-labelledby="cases-title">
      {/* Header */}
      <div
        className="scroll-mt-24 px-6 pb-10 pt-16 sm:pt-20 lg:px-[8.5%]"
        id="cases"
      >
        <p
          className="mb-3 font-sans text-[11px] uppercase tracking-[0.14em]"
          style={{ color: TOKEN.gold }}
        >
          Proven Results
        </p>
        <h2
          id="cases-title"
          className="font-serif text-[2rem] italic leading-tight sm:text-[2.5rem]"
          style={{ color: TOKEN.ink }}
        >
          Case Studies
        </h2>
        <p
          className="mt-3 max-w-[52ch] font-sans text-[14px] leading-relaxed"
          style={{ color: TOKEN.muted }}
        >
          The problem, the work and the measured result. Numbers shown while we
          publish fully attributed client work.
        </p>
      </div>

      {/* Cards */}
      <div className="border-t" style={{ borderColor: TOKEN.border }}>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3">
          {cases.map((c, i) => (
            <Card key={c.href} c={c} i={i} />
          ))}
        </div>

        {/* Bottom CTA band */}
        <div className="grid lg:grid-cols-12">
          <div
            className="border-b border-r px-6 py-10 lg:col-span-8 lg:py-14 lg:pl-[8.5%]"
            style={{ borderColor: TOKEN.border, background: TOKEN.bg }}
          >
            <p
              className="max-w-[42ch] font-serif text-[1.6rem] italic leading-snug sm:text-[1.9rem]"
              style={{ color: TOKEN.ink }}
            >
              Every engagement starts with a 30-minute strategy call and a
              written plan.
            </p>
          </div>
          <div
            className="flex flex-col justify-center gap-3 border-b border-r px-6 py-8 lg:col-span-4 lg:px-10"
            style={{ borderColor: TOKEN.border, background: TOKEN.white }}
          >
            <Btn href="/case-studies" variant="outline">
              View all case studies
            </Btn>
            <Btn href="/contact">
              Start your project
            </Btn>
          </div>
        </div>
      </div>
    </section>
  );
}
