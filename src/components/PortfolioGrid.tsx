"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { TOKEN } from "@/lib/brand";
import { serviceFilters, type Project } from "@/lib/portfolio";

const ease = [0.22, 1, 0.36, 1] as const;
const filters = ["All", ...serviceFilters] as const;

export default function PortfolioGrid({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<string>("All");
  const reduce = useReducedMotion();

  const filtered = useMemo(
    () => active === "All" ? projects : projects.filter((p) => p.services.includes(active)),
    [active, projects],
  );

  return (
    <main
      id="main"
      className="pt-[64px] sm:pt-[72px] xl:pt-[108px]"
      style={{ background: TOKEN.panel }}
    >
      {/* Header */}
      <div className="border-b px-6 py-16 sm:py-20 lg:px-[8.5%]" style={{ borderColor: TOKEN.line }}>
        <p className="mb-3 font-sans text-[11px] uppercase tracking-[0.18em]" style={{ color: TOKEN.gold }}>
          Our Work
        </p>
        <h1 className="font-serif text-[2.4rem] italic leading-tight sm:text-[3rem]" style={{ color: TOKEN.forest }}>
          Portfolio
        </h1>
        <p className="mt-3 max-w-[52ch] font-sans text-[14px] leading-relaxed" style={{ color: TOKEN.label }}>
          Selected websites, SEO programmes and paid campaigns — with the problem, the work and the measured result.
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2 border-b px-6 py-5 lg:px-[8.5%]" style={{ borderColor: TOKEN.line }}>
        {filters.map((f) => {
          const isActive = active === f;
          return (
            <button
              key={f}
              onClick={() => setActive(f)}
              className="relative border px-4 py-2 font-sans text-[11px] uppercase tracking-[0.12em] transition-colors"
              style={{
                borderColor: isActive ? TOKEN.forest : TOKEN.line,
                background:  isActive ? TOKEN.forest : "transparent",
                color:       isActive ? TOKEN.cream  : TOKEN.label,
              }}
            >
              {f}
            </button>
          );
        })}
      </div>

      {/* Grid */}
      <div className="grid border-b sm:grid-cols-2 lg:grid-cols-3" style={{ borderColor: TOKEN.line }}>
        <AnimatePresence mode="popLayout">
          {filtered.map((p, i) => (
            <motion.article
              key={p.slug}
              layout
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.07, ease }}
              className="group relative flex flex-col border-b border-r"
              style={{ borderColor: TOKEN.line, background: TOKEN.panel }}
            >
              {p.sample && (
                <span
                  className="absolute right-4 top-4 z-10 border px-2 py-0.5 font-sans text-[9px] uppercase tracking-[0.12em]"
                  style={{ borderColor: TOKEN.line, background: TOKEN.cream, color: TOKEN.label }}
                >
                  Sample
                </span>
              )}

              {/* Visual */}
              <Link
                href={`/portfolio/${p.slug}`}
                className="relative block aspect-[16/9] overflow-hidden"
                style={{ background: p.tone }}
              >
                {p.img ? (
                  <motion.div
                    className="absolute inset-0"
                    whileHover={reduce ? undefined : { scale: 1.04 }}
                    transition={{ duration: 0.7, ease }}
                  >
                    <Image src={p.img} alt={p.title} fill className="object-cover" />
                  </motion.div>
                ) : (
                  <motion.div
                    className="absolute inset-0"
                    whileHover={reduce ? undefined : { scale: 1.03 }}
                    transition={{ duration: 0.7, ease }}
                  >
                    <div
                      aria-hidden
                      className="absolute inset-0 opacity-20"
                      style={{
                        backgroundImage: "linear-gradient(135deg, transparent 48%, rgba(255,255,255,.6) 49%, transparent 50%)",
                        backgroundSize:  "24px 24px",
                      }}
                    />
                  </motion.div>
                )}
                <div className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/[0.04]" />
              </Link>

              {/* Copy */}
              <div className="flex flex-1 flex-col p-6">
                <div className="mb-2 flex flex-wrap gap-2">
                  {p.services.map((s) => (
                    <span
                      key={s}
                      className="border px-2 py-0.5 font-sans text-[10px] uppercase tracking-[0.1em]"
                      style={{ borderColor: TOKEN.line, color: TOKEN.label }}
                    >
                      {s}
                    </span>
                  ))}
                </div>
                <h2 className="font-serif text-[1.4rem] italic leading-tight" style={{ color: TOKEN.forest }}>
                  {p.title}
                </h2>
                <p className="mt-2 font-sans text-[13px] leading-relaxed" style={{ color: TOKEN.label }}>
                  {p.summary}
                </p>
                <Link
                  href={`/portfolio/${p.slug}`}
                  className="mt-5 inline-flex items-center gap-2 border-b pb-1 font-sans text-[13px] font-medium transition-all duration-300 hover:gap-4"
                  style={{ color: TOKEN.forest, borderColor: TOKEN.forest }}
                >
                  View project <ArrowUpRight size={13} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>
    </main>
  );
}
