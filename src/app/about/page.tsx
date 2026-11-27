"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ChevronRight } from "lucide-react";

/* =================== EDIT THIS BLOCK =================== */
const BRAND = "Brightlane"; // TODO

const HERO_IMG = ""; // e.g. "/images/about/team.jpg"

// TODO: rewrite in your own words. This is generic starter copy, not real company history.
const story = [
  "Many business owners are sold a website, SEO and advertising by three different vendors who never talk to each other. The site is pretty but does not convert, the traffic is expensive and nobody can say what is working.",
  "We built this agency to fix that. One team plans the website, the search strategy and the paid campaigns together, and reports on the one number that matters: enquiries and customers.",
  "We keep our client list deliberately small so every account gets senior attention, honest advice and a plain-English monthly report.",
];

const values = [
  { title: "Clarity", text: "Plain language, written plans and reports you can read in five minutes." },
  { title: "Ownership", text: "Your website, domain, analytics and ad accounts stay in your name, always." },
  { title: "Craft", text: "Fast, accessible, well-built work. No templates, no shortcuts that cost you later." },
  { title: "Accountability", text: "We agree the metrics up front and report against them every month." },
];

const services = [
  { name: "Web Development", href: "/services/web-development" },
  { name: "SEO", href: "/services/seo" },
  { name: "Google Ads", href: "/services/google-ads" },
  { name: "Meta Ads", href: "/services/meta-ads" },
];

// SAMPLE people: replace with your real team (name, role, short bio, optional photo).
type Member = { name: string; role: string; bio: string; tone: string; img?: string; sample?: boolean };
const team: Member[] = [
  { name: "Team Member One", role: "Founder, Strategy", bio: "Leads strategy and client relationships.", tone: "#aeb8bd", sample: true },
  { name: "Team Member Two", role: "Lead Developer", bio: "Builds fast, accessible websites in Next.js.", tone: "#c4b9a8", sample: true },
  { name: "Team Member Three", role: "SEO Lead", bio: "Owns technical SEO, content and reporting.", tone: "#b5bda9", sample: true },
  { name: "Team Member Four", role: "Paid Media Lead", bio: "Runs Google and Meta campaigns for leads.", tone: "#c9c2b8", sample: true },
];

const tools = ["Next.js", "Google Analytics 4", "Search Console", "Google Ads", "Meta Ads Manager", "Looker Studio", "Google Tag Manager", "Lighthouse"];
/* ======================================================= */

const INK = "#1f1f21";
const line = "border-neutral-400/60";
const ease = [0.22, 1, 0.36, 1] as const;
const pad = "px-6 lg:pl-[8.5%]";

function Cell({ span = "", bg = "white", i = 0, className = "", children }: { span?: string; bg?: "white" | "grey"; i?: number; className?: string; children?: React.ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.7, delay: (i % 4) * 0.07, ease }}
      className={`relative overflow-hidden border-b border-r ${line} ${bg === "white" ? "bg-white" : "bg-[#e8e5e4]"} ${span} ${className}`}
    >
      {children}
    </motion.div>
  );
}

function Title({ id, children, sub }: { id: string; children: React.ReactNode; sub?: string }) {
  return (
    <div className={`${pad} pb-10 pt-16 sm:pt-20`}>
      <h2 id={id} className="font-serif text-[32px] italic leading-tight sm:text-[38px]" style={{ color: INK }}>{children}</h2>
      {sub && <p className="mt-3 max-w-[52ch] font-sans text-[15px] leading-relaxed text-neutral-600">{sub}</p>}
    </div>
  );
}

const Btn = ({ href, children, outline }: { href: string; children: React.ReactNode; outline?: boolean }) => (
  <Link
    href={href}
    className={`inline-flex items-center justify-center px-7 py-[14px] font-sans text-[15px] uppercase transition-colors ${outline ? "border border-neutral-500 hover:bg-[#e8e5e4]" : "text-white hover:bg-neutral-600"}`}
    style={outline ? { color: INK } : { background: INK }}
  >
    {children}
  </Link>
);

const initials = (n: string) => n.split(" ").map((p) => p[0]).slice(0, 2).join("");

export default function AboutPage() {
  return (
    <main id="main" className="bg-[#e8e5e4] pt-[64px] font-sans sm:pt-[72px] xl:pt-[108px]" style={{ color: INK }}>
      {/* Hero */}
      <section aria-labelledby="about-title" className={`grid border-t ${line} lg:grid-cols-12`}>
        <Cell span="lg:col-span-7" className={`flex min-h-[440px] flex-col justify-center py-14 lg:min-h-[560px] ${pad} lg:pr-16`}>
          <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-1 font-sans text-[13px] uppercase text-neutral-600">
            <Link href="/" className="hover:underline">Home</Link><ChevronRight size={14} aria-hidden /><span aria-current="page">About</span>
          </nav>
          <h1 id="about-title" className="mb-6 font-serif text-[40px] italic leading-[1.08] tracking-tight sm:text-[56px] xl:text-[64px]">
            One team behind your website, search and ads.
          </h1>
          <p className="mb-9 max-w-[48ch] text-[16px] leading-relaxed text-neutral-600">
            {BRAND} is a digital agency for small and mid-size businesses. We build the site, win the searches and run the campaigns, then show you exactly what came back.
          </p>
          <div className="flex flex-wrap gap-3">
            <Btn href="/contact#book">Book a free call</Btn>
            <Btn href="/case-studies" outline>See our results</Btn>
          </div>
        </Cell>
        <Cell span="lg:col-span-5" className="min-h-[280px] lg:min-h-[560px]">
          <div className="absolute inset-0" style={{ background: "#c9c2b8" }} role={HERO_IMG ? undefined : "img"} aria-label={HERO_IMG ? undefined : "Our team"}>
            {HERO_IMG && <Image src={HERO_IMG} alt="The team at work" fill priority sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />}
          </div>
        </Cell>
      </section>

      {/* Story */}
      <section aria-labelledby="story-title" className={`grid lg:grid-cols-12`}>
        <Cell bg="grey" span="lg:col-span-4" className={`${pad} py-12 lg:py-16 lg:pr-8`}>
          <h2 id="story-title" className="font-serif text-[32px] italic leading-tight sm:text-[38px]">Our story</h2>
        </Cell>
        <Cell span="lg:col-span-8" className="px-6 py-12 lg:px-16 lg:py-16">
          <div className="space-y-6">
            {story.map((p, i) => (
              <p key={i} className={`max-w-[62ch] leading-relaxed ${i === 0 ? "font-serif text-[24px] italic leading-snug sm:text-[28px]" : "text-[16px] text-neutral-700"}`}>{p}</p>
            ))}
          </div>
        </Cell>
      </section>

      {/* Values */}
      <section aria-labelledby="values-title">
        <Title id="values-title" sub="The standards we hold ourselves to on every project.">What we stand for</Title>
        <div className={`grid border-t ${line} sm:grid-cols-2 lg:grid-cols-4`}>
          {values.map((v, i) => (
            <Cell key={v.title} i={i} className="flex min-h-[300px] flex-col justify-between p-8">
              <p className="font-serif text-[48px] italic leading-none text-neutral-400" aria-hidden>{String(i + 1).padStart(2, "0")}</p>
              <div>
                <h3 className="mb-2 font-serif text-[28px] italic">{v.title}</h3>
                <p className="max-w-[30ch] text-[14px] leading-relaxed text-neutral-600">{v.text}</p>
              </div>
            </Cell>
          ))}
        </div>
      </section>

      {/* Team */}
      <section aria-labelledby="team-title">
        <Title id="team-title" sub="Senior people on every account, not handed off after the sales call.">The team</Title>
        <div className={`grid border-t ${line} sm:grid-cols-2 lg:grid-cols-4`}>
          {team.map((m, i) => (
            <Cell key={m.name} i={i} className="flex min-h-[380px] flex-col justify-between p-6">
              <div className="flex items-start justify-between">
                <div className="relative h-[84px] w-[84px] overflow-hidden rounded-full" style={{ background: m.tone }}>
                  {m.img ? (
                    <Image src={m.img} alt={m.name} fill sizes="84px" className="object-cover" />
                  ) : (
                    <span aria-hidden className="flex h-full items-center justify-center font-serif text-[30px] italic">{initials(m.name)}</span>
                  )}
                </div>
                {m.sample && <span className="border border-neutral-400 px-2 py-1 text-[11px] uppercase text-neutral-600">Sample</span>}
              </div>
              <div>
                <h3 className="font-serif text-[26px] italic leading-tight">{m.name}</h3>
                <p className="mt-1 text-[13px] uppercase text-neutral-600">{m.role}</p>
                <p className="mt-4 max-w-[30ch] text-[14px] leading-relaxed text-neutral-700">{m.bio}</p>
              </div>
            </Cell>
          ))}
        </div>
      </section>

      {/* What we do + tools */}
      <section aria-labelledby="do-title" className="grid lg:grid-cols-12">
        <Cell bg="grey" span="lg:col-span-4" className={`${pad} py-12 lg:py-16 lg:pr-8`}>
          <h2 id="do-title" className="font-serif text-[32px] italic leading-tight sm:text-[38px]">What we do</h2>
          <p className="mt-3 text-[15px] text-neutral-600">Start with one service or combine them.</p>
        </Cell>
        <div className="lg:col-span-8">
          <ul className="grid sm:grid-cols-2">
            {services.map((s, i) => (
              <li key={s.href}>
                <Cell i={i} className="p-0">
                  <Link href={s.href} className="group flex items-center justify-between px-6 py-8 lg:px-10">
                    <span className="font-serif text-[26px] italic">{s.name}</span>
                    <ArrowUpRight size={20} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                  </Link>
                </Cell>
              </li>
            ))}
          </ul>
          <Cell className="px-6 py-8 lg:px-10">
            <p className="mb-4 text-[13px] uppercase text-neutral-600">Tools we work with</p>
            <ul className="flex flex-wrap gap-2">
              {tools.map((t) => <li key={t} className="border border-neutral-500 px-3 py-[6px] text-[13px] uppercase text-neutral-800">{t}</li>)}
            </ul>
          </Cell>
        </div>
      </section>

      {/* Closing strip */}
      <section aria-label="Get in touch" className={`grid border-t ${line} lg:grid-cols-12`}>
        <Cell bg="grey" span="lg:col-span-8" className={`${pad} py-12 lg:py-16`}>
          <p className="max-w-[28ch] font-serif text-[30px] italic leading-snug sm:text-[40px]">Let us look at your website and tell you what we would do first.</p>
        </Cell>
        <Cell span="lg:col-span-4" className="flex flex-col justify-center gap-3 px-6 py-8 lg:px-10">
          <Btn href="/contact#book">Book a free call</Btn>
          <Btn href="/contact" outline>Send an enquiry</Btn>
        </Cell>
      </section>
    </main>
  );
}