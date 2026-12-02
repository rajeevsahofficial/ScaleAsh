"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { TOKEN, ease } from "@/lib/brand";

const featured = [
  {
    cat:  "Website · SEO",
    name: "Smile Harbor Dental",
    desc: "3.2× more appointments from organic search in 5 months.",
    img:  "",
    tone: "#C4BDB4",
    href: "/portfolio/smile-harbor-dental",
  },
  {
    cat:  "Website · Google Ads",
    name: "Atlas Logistics",
    desc: "−41% cost per lead after restructuring Google Ads campaigns.",
    img:  "",
    tone: "#C0B8A8",
    href: "/portfolio/atlas-logistics",
  },
  {
    cat:  "SEO · Meta Ads",
    name: "Peak Fitness Studio",
    desc: "+120% qualified leads year-round via always-on Meta campaigns.",
    img:  "",
    tone: "#B8BEAE",
    href: "/portfolio/peak-fitness-studio",
  },
] as const;

function ProjectCard({ item, index }: { item: (typeof featured)[number]; index: number }) {
  const reduce = useReducedMotion();

  return (
    <motion.article
      initial={reduce ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.65, delay: (index % 3) * 0.1, ease }}
      className="group flex flex-col border-b border-r"
      style={{ borderColor: TOKEN.line, background: TOKEN.panel }}
    >
      {/* Visual */}
      <Link
        href={item.href}
        aria-label={`View ${item.name}`}
        className="relative block w-full overflow-hidden"
        style={{ background: item.tone, aspectRatio: "16/9" }}
      >
        {item.img ? (
          <motion.div
            className="absolute inset-0"
            whileHover={reduce ? undefined : { scale: 1.04 }}
            transition={{ duration: 0.7, ease }}
          >
            <Image src={item.img} alt={item.name} fill className="object-cover" />
          </motion.div>
        ) : (
          <motion.div
            className="absolute inset-0 flex items-end p-5"
            whileHover={reduce ? undefined : { scale: 1.03 }}
            transition={{ duration: 0.7, ease }}
          >
            <div
              aria-hidden
              className="absolute inset-0 opacity-[0.18]"
              style={{
                backgroundImage: "linear-gradient(135deg, transparent 48%, rgba(255,255,255,.8) 49%, transparent 50%)",
                backgroundSize:  "24px 24px",
              }}
            />
            <span
              className="relative font-sans text-[10px] font-semibold uppercase tracking-[0.18em]"
              style={{ color: TOKEN.forest, opacity: 0.65 }}
            >
              {item.cat}
            </span>
          </motion.div>
        )}
        <div className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/[0.04]" />
      </Link>

      {/* Copy */}
      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6 lg:p-7">
        <div>
          <p
            className="mb-2 font-sans text-[10px] font-semibold uppercase tracking-[0.18em]"
            style={{ color: TOKEN.gold }}
          >
            {item.cat}
          </p>
          <h3
            className="font-serif text-[1.35rem] italic leading-tight sm:text-[1.5rem] lg:text-[1.65rem]"
            style={{ color: TOKEN.forest }}
          >
            {item.name}
          </h3>
          <p
            className="mt-2 font-sans text-[13px] leading-[1.7] sm:text-[14px]"
            style={{ color: TOKEN.label }}
          >
            {item.desc}
          </p>
        </div>
        <Link
          href={item.href}
          className="mt-5 items-center gap-2 border-b pb-[3px] font-sans text-[13px] font-semibold transition-all duration-300 hover:gap-4"
          style={{ color: TOKEN.forest, borderColor: TOKEN.forest }}
        >
          View project
          <ArrowUpRight size={13} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>
    </motion.article>
  );
}

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="border-t"
      style={{ borderColor: TOKEN.line, background: TOKEN.panel }}
    >
      {/* Header */}
      <div
        className="flex flex-col gap-4 px-5 pb-10 pt-14 sm:flex-row sm:items-end sm:justify-between sm:px-8 sm:pt-16 lg:px-[8.5%] lg:pt-20"
      >
        <div>
          <p
            className="mb-3 font-sans text-[11px] font-semibold uppercase tracking-[0.18em]"
            style={{ color: TOKEN.gold }}
          >
            Our Work
          </p>
          <h2
            id="projects-title"
            className="font-serif text-[2rem] italic leading-tight tracking-tight sm:text-[2.5rem] lg:text-[2.75rem]"
            style={{ color: TOKEN.forest }}
          >
            Signature Projects
          </h2>
        </div>
        <Link
          href="/portfolio"
          className="inline-flex items-center gap-2 border-b pb-[3px] font-sans text-[13px] font-semibold transition-all duration-300 hover:gap-4"
          style={{ color: TOKEN.forest, borderColor: TOKEN.forest }}
        >
          View all projects <ArrowUpRight size={13} />
        </Link>
      </div>

      {/* Grid */}
      <div className="grid border-t sm:grid-cols-2 lg:grid-cols-3" style={{ borderColor: TOKEN.line }}>
        {featured.map((item, i) => (
          <ProjectCard key={item.href} item={item} index={i} />
        ))}
      </div>
    </section>
  );
}
