"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import { serviceFilters, type Project } from "@/lib/portfolio";

const INK = "#1f1f21";
const line = "border-neutral-400/60";
const ease = [0.22, 1, 0.36, 1] as const;
const pad = "px-6 lg:pl-[8.5%]";

function Card({ p, i }: { p: Project; i: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.article
      layout={!reduce}
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      transition={{ duration: 0.45, delay: Math.min(i, 5) * 0.05, ease }}
      className={`group border-b border-r ${line} bg-white`}
    >
      <Link href={`/portfolio/${p.slug}`} className="block focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2">
        <div className="relative h-[240px] overflow-hidden sm:h-[280px]" style={{ background: p.tone }}>
          <div className="absolute inset-0 transition-transform duration-[900ms] ease-out group-hover:scale-105">
            {p.img && <Image src={p.img} alt={`${p.title} project`} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />}
          </div>
          {p.sample && <span className="absolute right-4 top-4 border border-neutral-500/70 bg-white/80 px-2 py-1 text-[11px] uppercase text-neutral-700">Sample</span>}
        </div>
        <div className="flex min-h-[220px] flex-col justify-between p-6">
          <div>
            <p className="font-sans text-[13px] uppercase text-neutral-600">{p.services.join(" · ")}</p>
            <h2 className="mt-3 font-serif text-[28px] italic leading-[1.15]" style={{ color: INK }}>{p.title}</h2>
            <p className="mt-2 max-w-[36ch] font-sans text-[14px] leading-relaxed text-neutral-600">{p.summary}</p>
          </div>
          <span className="mt-6 inline-flex items-center gap-2 font-sans text-[14px] uppercase underline-offset-4 group-hover:underline" style={{ color: INK }}>
            View project <ArrowUpRight size={14} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </div>
      </Link>
    </motion.article>
  );
}

export default function PortfolioGrid({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState("All");
  const list = useMemo(() => (filter === "All" ? projects : projects.filter((p) => p.services.includes(filter))), [filter, projects]);

  return (
    <main id="main" className="bg-[#e8e5e4] pt-[64px] font-sans sm:pt-[72px] xl:pt-[108px]" style={{ color: INK }}>
      <section aria-labelledby="portfolio-title" className={`border-t ${line} ${pad} pb-12 pt-12 lg:pb-14 lg:pt-16`}>
        <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-1 text-[13px] uppercase text-neutral-600">
          <Link href="/" className="hover:underline">Home</Link><ChevronRight size={14} aria-hidden /><span aria-current="page">Portfolio</span>
        </nav>
        <h1 id="portfolio-title" className="max-w-[18ch] font-serif text-[40px] italic leading-[1.08] tracking-tight sm:text-[56px] xl:text-[64px]">
          Work we are proud of.
        </h1>
        <p className="mt-6 max-w-[52ch] text-[16px] leading-relaxed text-neutral-600">
          Websites, SEO programmes and ad campaigns, each with the problem, the work and the measured result.
        </p>
      </section>

      {/* Filters */}
      <div className={`border-t ${line} bg-[#e8e5e4]`}>
        <div role="tablist" aria-label="Filter projects by service" className={`flex gap-2 overflow-x-auto py-5 ${pad}`}>
          {["All", ...serviceFilters].map((f) => (
            <button
              key={f} role="tab" aria-selected={filter === f} onClick={() => setFilter(f)}
              className={`relative shrink-0 border px-4 py-2 text-[13px] uppercase transition-colors ${filter === f ? "border-transparent text-white" : "border-neutral-500 text-neutral-800 hover:bg-white"}`}
            >
              {filter === f && <motion.span layoutId="pf-filter" className="absolute inset-0" style={{ background: INK }} transition={{ duration: 0.3, ease }} />}
              <span className="relative">{f}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <section aria-label="Projects" aria-live="polite" className={`border-t ${line}`}>
        {list.length ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">{list.map((p, i) => <Card key={p.slug} p={p} i={i} />)}</AnimatePresence>
          </div>
        ) : (
          <p className={`border-b ${line} bg-white px-6 py-16 text-neutral-600 lg:pl-[8.5%]`}>No projects for this service yet.</p>
        )}
      </section>

      {/* Closing strip */}
      <section aria-label="Get in touch" className="grid lg:grid-cols-12">
        <div className={`border-b border-r ${line} ${pad} py-12 lg:col-span-8 lg:py-16`}>
          <p className="max-w-[28ch] font-serif text-[30px] italic leading-snug sm:text-[40px]">Want results like these for your business?</p>
        </div>
        <div className={`flex flex-col justify-center gap-3 border-b border-r ${line} bg-white px-6 py-8 lg:col-span-4 lg:px-10`}>
          <Link href="/contact#book" className="px-6 py-[14px] text-center text-[14px] uppercase text-white hover:bg-neutral-600" style={{ background: INK }}>Book a free call</Link>
          <Link href="/contact" className="border border-neutral-500 px-6 py-[13px] text-center text-[14px] uppercase hover:bg-[#e8e5e4]">Send an enquiry</Link>
        </div>
      </section>
    </main>
  );
}