"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";

/* =================== EDIT THIS BLOCK =================== */
type Service = {
  cat: string;
  name: string;
  line: string;
  href: string;
  points: string[];
};

// Exported so the contact form in page.tsx can reuse the same list
export const services: Service[] = [
  {
    cat: "Build", name: "Web Development", href: "/services/web-development",
    line: "Fast, SEO-ready websites built to turn visitors into enquiries.",
    points: ["Custom design, no templates", "Core Web Vitals tuned", "Analytics and tracking set up"],
  },
  {
    cat: "Organic growth", name: "SEO", href: "/services/seo",
    line: "Rank for the searches your best customers actually make.",
    points: ["Niche and location keyword plan", "Technical audit and fixes", "Monthly content and reporting"],
  },
  {
    cat: "Paid search", name: "Google Ads", href: "/services/google-ads",
    line: "Campaigns reported on leads, not clicks.",
    points: ["Conversion tracking first", "Negative keyword hygiene", "Weekly optimisation"],
  },
  {
    cat: "Paid social", name: "Meta Ads", href: "/services/meta-ads",
    line: "Facebook and Instagram campaigns for leads and retargeting.",
    points: ["Creative and copy testing", "Audience and pixel setup", "Monthly performance review"],
  },
];
/* ======================================================= */

const INK = "#1f1f21";
const line = "border-neutral-400/60";
const ease = [0.22, 1, 0.36, 1] as const;
const pad = "px-6 lg:pl-[8.5%]";

function Card({ s, i }: { s: Service; i: number }) {
  return (
    <motion.article
      initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: (i % 4) * 0.08, ease }}
      className={`group border-b border-r ${line} bg-white transition-colors hover:bg-[#faf9f8]`}
    >
      <Link
        href={s.href}
        className="flex min-h-[440px] flex-col justify-between p-6 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 sm:min-h-[480px] lg:min-h-[540px]"
      >
        <div className="flex items-start justify-between gap-4">
          <span className="border border-neutral-500 px-3 py-[6px] font-sans text-[13px] uppercase text-neutral-800">{s.cat}</span>
          <span className="font-serif text-[20px] italic tabular-nums text-neutral-400" aria-hidden>{String(i + 1).padStart(2, "0")}</span>
        </div>

        <div>
          <h3 className="font-serif text-[34px] italic leading-[1.1] sm:text-[38px]" style={{ color: INK }}>{s.name}</h3>
          <p className="mt-4 max-w-[30ch] font-sans text-[15px] leading-relaxed text-neutral-700">{s.line}</p>

          <ul className="mt-6 space-y-2 border-t border-neutral-300 pt-6">
            {s.points.map((p) => (
              <li key={p} className="flex items-start gap-2 font-sans text-[14px] text-neutral-700">
                <Check size={15} className="mt-[3px] shrink-0 text-neutral-500" aria-hidden />{p}
              </li>
            ))}
          </ul>

          <span className="mt-8 inline-flex items-center gap-2 font-sans text-[14px] uppercase underline-offset-4 group-hover:underline" style={{ color: INK }}>
            Learn more <ArrowUpRight size={14} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </div>
      </Link>
    </motion.article>
  );
}

export default function Services() {
  return (
    <section aria-labelledby="services-title">
      <div id="services" className={`scroll-mt-24 ${pad} pb-10 pt-16 sm:pt-20`}>
        <h2 id="services-title" className="font-serif text-[32px] italic leading-tight sm:text-[38px]" style={{ color: INK }}>Our Services</h2>
        <p className="mt-3 max-w-[52ch] font-sans text-[15px] leading-relaxed text-neutral-600">
          Four services, one team. Start with one or combine them.
        </p>
      </div>

      <div className={`border-t ${line}`}>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => <Card key={s.href} s={s} i={i} />)}
        </div>

        <div className="grid lg:grid-cols-12">
          <div className={`border-b border-r ${line} bg-[#e8e5e4] px-6 py-10 lg:col-span-8 lg:py-12 lg:pl-[8.5%]`}>
            <p className="max-w-[40ch] font-serif text-[26px] italic leading-snug sm:text-[30px]" style={{ color: INK }}>
              Not sure what you need? We will recommend the smallest plan that gets results.
            </p>
          </div>
          <div className={`flex flex-col justify-center gap-3 border-b border-r ${line} bg-white px-6 py-8 lg:col-span-4 lg:px-10`}>
            <Link href="/services" className="border border-neutral-500 px-6 py-[13px] text-center font-sans text-[14px] uppercase hover:bg-[#e8e5e4]" style={{ color: INK }}>
              View all services
            </Link>
            <Link href="/contact" className="px-6 py-[14px] text-center font-sans text-[14px] uppercase text-white hover:bg-neutral-600" style={{ background: INK }}>
              Get a quote
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}