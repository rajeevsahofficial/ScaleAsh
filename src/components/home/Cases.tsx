"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

/* =================== EDIT THIS BLOCK =================== */
type Kpi = { to: number; prefix?: string; suffix?: string; decimals?: number };
type Case = {
  href: string;
  tags: string[];
  meta: string;     // small line above the number, e.g. "Web Development • USA"
  kpi: Kpi;         // the big animated number
  caption: string;  // line under the number
  cta?: string;     // link text, defaults to "View Project"
};

const cases: Case[] = [
  {
    href: "/portfolio/web-development",
    tags: ["Next.js", "SEO"],
    meta: "Web Development • USA",
    kpi: { to: 98, suffix: "%" },
    caption: "Lighthouse Performance",
  },
  // TODO: SAMPLE entries below. Replace with your real, verifiable results.
  {
    href: "/portfolio/seo",
    tags: ["SEO", "Content"],
    meta: "SEO • UAE",
    kpi: { to: 120, prefix: "+", suffix: "%" },
    caption: "Organic traffic in 6 months",
  },
  {
    href: "/portfolio/google-ads",
    tags: ["Google Ads", "Landing Pages"],
    meta: "Google Ads • USA",
    kpi: { to: 41, prefix: "-", suffix: "%" },
    caption: "Cost per lead",
  },
];
/* ======================================================= */

const INK = "#1f1f21";
const line = "border-neutral-400/60";
const ease = [0.22, 1, 0.36, 1] as const;
const pad = "px-6 lg:pl-[8.5%]";

function CountUp({ kpi }: { kpi: Kpi }) {
  const { to, prefix = "", suffix = "", decimals = 0 } = kpi;
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();
  const [val, setVal] = useState(0);
  const fmt = (n: number) => `${prefix}${n.toFixed(decimals)}${suffix}`;

  useEffect(() => {
    if (!inView) return;
    if (reduce) return setVal(to);
    const c = animate(0, to, { duration: 1.4, ease, onUpdate: setVal });
    return () => c.stop();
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
      initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: (i % 3) * 0.08, ease }}
      className={`group border-b border-r ${line} bg-white`}
    >
      <Link
        href={c.href}
        className="flex min-h-[420px] flex-col justify-between p-6 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 sm:min-h-[480px] lg:min-h-[524px]"
      >
        <div className="flex flex-wrap gap-2">
          {c.tags.map((t) => (
            <span key={t} className="border border-neutral-500 px-3 py-[6px] font-sans text-[13px] uppercase text-neutral-800">{t}</span>
          ))}
        </div>

        <div>
          <p className="font-sans text-[14px] uppercase text-neutral-600">{c.meta}</p>
          <p className="mt-6 font-serif text-[64px] italic leading-none sm:text-[72px]" style={{ color: INK }}><CountUp kpi={c.kpi} /></p>
          <p className="mt-3 font-sans text-[15px] text-neutral-700">{c.caption}</p>
          <span className="mt-8 inline-flex items-center gap-2 font-sans text-[14px] uppercase underline-offset-4 group-hover:underline" style={{ color: INK }}>
            {c.cta ?? "View Project"} <ArrowUpRight size={14} />
          </span>
        </div>
      </Link>
    </motion.article>
  );
}

export default function Cases() {
  return (
    <section aria-labelledby="cases-title">
      <div id="cases" className={`scroll-mt-24 ${pad} pb-10 pt-16 sm:pt-20`}>
        <h2 id="cases-title" className="font-serif text-[32px] italic leading-tight sm:text-[38px]" style={{ color: INK }}>Case Studies</h2>
        <p className="mt-3 max-w-[52ch] font-sans text-[15px] leading-relaxed text-neutral-600">
          The problem, the work and the measured result. Sample results are shown while we publish client work.
        </p>
      </div>

      <div className={`border-t ${line}`}>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3">
          {cases.map((c, i) => <Card key={c.href} c={c} i={i} />)}
        </div>

        <div className="grid lg:grid-cols-12">
          <div className={`border-b border-r ${line} bg-[#e8e5e4] px-6 py-10 lg:col-span-8 lg:py-12 lg:pl-[8.5%]`}>
            <p className="max-w-[40ch] font-serif text-[26px] italic leading-snug sm:text-[30px]" style={{ color: INK }}>
              Every engagement starts with a 30-minute call and a clear plan.
            </p>
          </div>
          <div className={`flex flex-col justify-center gap-3 border-b border-r ${line} bg-white px-6 py-8 lg:col-span-4 lg:px-10`}>
            <Link href="/case-studies" className="border border-neutral-500 px-6 py-[13px] text-center font-sans text-[14px] uppercase hover:bg-[#e8e5e4]" style={{ color: INK }}>
              View all case studies
            </Link>
            <Link href="/contact" className="px-6 py-[14px] text-center font-sans text-[14px] uppercase text-white hover:bg-neutral-600" style={{ background: INK }}>
              Start your project
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}