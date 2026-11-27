"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, MessageCircle, Minus, Plus } from "lucide-react";
import Cases from "./Cases";
import Testimonials from "./Testimonials";

/* =================== EDIT THIS BLOCK =================== */
// const SITE = {
//   name: "Brightlane", // TODO
//   url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com",
//   email: "hello@brightlane.co", // TODO
//   whatsapp: "https://wa.me/971000000000", // TODO
//   calendly: process.env.NEXT_PUBLIC_CALENDLY_URL ?? "https://calendly.com/your-name/30min",
//   tawkSrc: process.env.NEXT_PUBLIC_TAWK_SRC ?? "",
// };

// Put images in /public/images and set `img` (e.g. "/images/web.jpg"). Until then a muted tone shows.
const services = [
  { cat: "Build", name: "Web Development", line: "Fast, SEO-ready websites built to turn visitors into enquiries.", href: "/services/web-development", img: "", tone: "#c9c2b8" },
  { cat: "Organic growth", name: "SEO", line: "Rank for the searches your best customers actually make.", href: "/services/seo", img: "", tone: "#b8bfb5" },
  { cat: "Paid search", name: "Google Ads", line: "Campaigns reported on leads, not clicks.", href: "/services/google-ads", img: "", tone: "#bfb8ad" },
  { cat: "Paid social", name: "Meta Ads", line: "Facebook and Instagram campaigns for leads and retargeting.", href: "/services/meta-ads", img: "", tone: "#b4bcc2" },
];

// TODO: edit these to promises you can keep
const highlights = [
  { big: "2 weeks", small: "Typical website launch" },
  { big: "Monthly", small: "Plain-English reporting" },
  { big: "No lock-in", small: "Cancel ads and SEO anytime" },
  { big: "One team", small: "Web, SEO and paid ads together" },
];

const process = [
  { n: "01", name: "Discover", text: "A 30-minute call to understand your goals, customers and numbers." },
  { n: "02", name: "Plan", text: "A written plan with scope, timeline and the metrics we will report on." },
  { n: "03", name: "Build", text: "We design, build and launch, with tracking set up from day one." },
  { n: "04", name: "Grow", text: "Ongoing SEO and ad optimisation with a monthly review call." },
];

// DEMO projects: replace with real work
const projects = [
  { cat: "Website, SEO", name: "Smile Harbor Dental", img: "", tone: "#aeb8bd" },
  { cat: "Website, Google Ads", name: "Atlas Logistics", img: "", tone: "#c4b9a8" },
  { cat: "SEO, Meta Ads", name: "Peak Fitness Studio", img: "", tone: "#b5bda9" },
];

// DEMO case studies: replace with real, verifiable results
const cases = [
  { client: "Smile Harbor Dental (demo)", result: "3.2x", label: "more booked appointments from search in 5 months" },
  { client: "Atlas Logistics (demo)", result: "-41%", label: "cost per lead from Google Ads" },
  { client: "Peak Fitness Studio (demo)", result: "+120%", label: "qualified leads from Meta Ads in 90 days" },
];

const plans = [
  { cat: "One-time", name: "Launch", price: "From $2,500", line: "5-page website, basic SEO, contact form and booking." },
  { cat: "Most requested", name: "Growth", price: "From $1,200/mo", line: "SEO, content and ad management with a monthly strategy call." },
  { cat: "Larger scope", name: "Custom", price: "Request a quote", line: "Multi-location, e-commerce or custom integrations." },
];

const testimonials: { quote: string; name: string; role: string }[] = [
  // Add real testimonials here
];

const faqs = [
  { q: "How long does a website take?", a: "A typical 5-page business website launches in about two weeks once we have your content. Larger sites are scoped after a short call." },
  { q: "How long until SEO shows results?", a: "SEO is gradual. Most new sites see early movement in a few months and meaningful traffic after six, depending on competition and the starting point." },
  { q: "Do I need a long contract?", a: "No. Websites are one-time projects. SEO and ad management run month to month, so you can stop whenever you want." },
  { q: "Who owns the website and ad accounts?", a: "You do. Your site, domain, analytics and ad accounts are set up in your name and remain yours." },
  { q: "What should my ad budget be?", a: "It depends on your market and goals. We recommend a starting budget on the first call and adjust once we see real cost per lead." },
  { q: "Which industries do you work with?", a: "Local and service businesses such as clinics, real estate, logistics, fitness and professional services, plus growing e-commerce brands." },
];
/* ======================================================= */

const INK = "#1f1f21";
const line = "border-neutral-400/60";
const ease = [0.22, 1, 0.36, 1] as const;
const pad = "px-6 lg:pl-[8.5%]";

/* ---------- primitives ---------- */
function Btn({ href, children, type, disabled, outline }: { href?: string; children: React.ReactNode; type?: "submit"; disabled?: boolean; outline?: boolean }) {
  const cls = `group relative inline-flex items-center overflow-hidden px-7 py-[14px] font-sans text-[15px] uppercase focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60 ${outline ? "border border-neutral-500 hover:bg-white" : "text-white"}`;
  const style = outline ? { color: INK } : { background: INK };
  const inner = (
    <>
      {!outline && <span aria-hidden className="absolute inset-0 origin-left scale-x-0 bg-neutral-600 transition-transform duration-300 group-hover:scale-x-100" />}
      <span className="relative">{children}</span>
    </>
  );
  return href ? (
    <Link href={href} className={cls} style={style}>{inner}</Link>
  ) : (
    <button type={type} disabled={disabled} className={cls} style={style}>{inner}</button>
  );
}

function Cell({ span = "", bg = "white", i = 0, className = "", children }: { span?: string; bg?: "white" | "grey"; i?: number; className?: string; children?: React.ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.7, delay: (i % 4) * 0.06 }}
      className={`relative overflow-hidden border-b border-r ${line} ${bg === "white" ? "bg-white" : "bg-[#e8e5e4]"} ${span} ${className}`}
    >
      {children}
    </motion.div>
  );
}

const rowH = "min-h-[300px] sm:min-h-[340px] lg:h-[364px]";

function TextCell({ span, cat, title, text, href, cta = "Discover more", i }: { span: string; cat?: string; title: string; text?: string; href: string; cta?: string; i?: number }) {
  return (
    <Cell span={span} i={i} className={`${rowH} flex flex-col justify-center px-6 py-8`}>
      {cat && <p className="mb-5 font-sans text-[14px] uppercase text-neutral-600">{cat}</p>}
      <h3 className="mb-4 font-serif text-[26px] italic leading-[1.2] tracking-tight" style={{ color: INK }}>{title}</h3>
      {text ? <p className="mb-6 max-w-[34ch] font-sans text-[14px] leading-relaxed text-neutral-600">{text}</p> : <div className="mb-2" />}
      <div><Btn href={href}>{cta}</Btn></div>
    </Cell>
  );
}

function ImageCell({ span, img, tone, alt, i, className = rowH, priority }: { span: string; img: string; tone: string; alt: string; i?: number; className?: string; priority?: boolean }) {
  const reduce = useReducedMotion();
  return (
    <Cell span={span} i={i} className={className}>
      <motion.div
        className="absolute inset-0"
        style={{ background: tone }}
        role={img ? undefined : "img"} aria-label={img ? undefined : alt}
        whileHover={reduce ? undefined : { scale: 1.05 }} transition={{ duration: 0.9, ease }}
      >
        {img && <Image src={img} alt={alt} fill priority={priority} sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />}
      </motion.div>
    </Cell>
  );
}

const Empty = ({ span }: { span: string }) => <div className={`hidden border-b border-r ${line} bg-[#e8e5e4] lg:block ${span} ${rowH}`} />;

function SectionTitle({ id, children, sub }: { id: string; children: React.ReactNode; sub?: string }) {
  return (
    <div id={id} className={`scroll-mt-24 ${pad} pb-12 pt-16 sm:pt-20`}>
      <h2 className="font-serif text-[32px] italic leading-tight sm:text-[38px]" style={{ color: INK }}>{children}</h2>
      {sub && <p className="mt-3 max-w-[52ch] font-sans text-[15px] leading-relaxed text-neutral-600">{sub}</p>}
    </div>
  );
}

/* ---------- sections ---------- */
function Hero() {
  return (
    <>
      <div id="top" className="grid grid-cols-1 border-t border-neutral-400/60 lg:grid-cols-12">
        <Cell span="lg:col-span-7" className="flex min-h-[440px] flex-col justify-center px-6 py-14 lg:min-h-[580px] lg:pl-[8.5%] lg:pr-16">
          <p className="mb-6 font-sans text-[14px] uppercase text-neutral-600">Web development, SEO and paid ads</p>
          <h1 className="mb-6 font-serif text-[40px] italic leading-[1.08] tracking-tight sm:text-[56px] xl:text-[64px]" style={{ color: INK }}>
            More customers from the web, not just more traffic.
          </h1>
          <p className="mb-9 max-w-[46ch] font-sans text-[16px] leading-relaxed text-neutral-600">
            Websites, SEO, Google Ads and Meta Ads for small and mid-size businesses, delivered by one team with one report.
          </p>
          <div className="flex flex-wrap gap-3">
            <Btn href="#book">Book a free call</Btn>
            <Btn href="/portfolio" outline>See our work</Btn>
          </div>
        </Cell>
        <ImageCell span="lg:col-span-5" img="" tone="#c9c2b8" alt="Featured project" className="min-h-[280px] lg:min-h-[580px]" priority />
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4">
        {highlights.map((h, i) => (
          <Cell key={h.big} i={i} className="px-6 py-8 lg:px-8">
            <p className="font-serif text-[28px] italic leading-tight sm:text-[32px]" style={{ color: INK }}>{h.big}</p>
            <p className="mt-1 font-sans text-[13px] text-neutral-600 sm:text-[14px]">{h.small}</p>
          </Cell>
        ))}
      </div>
    </>
  );
}

function Services() {
  return (
    <section>
      <SectionTitle id="services" sub="Four services, one team. Start with one or combine them.">Our Services</SectionTitle>
      <div className={`border-t ${line}`}>
        {[0, 2].map((s) => (
          <div key={s} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12">
            {services.slice(s, s + 2).flatMap((v, k) => {
              const n = s + k;
              const text = <TextCell key={`t${n}`} i={n} span="lg:col-span-3" cat={v.cat} title={v.name} text={v.line} href={v.href} cta="Learn more" />;
              const img = <ImageCell key={`i${n}`} i={n} span="lg:col-span-3" img={v.img} tone={v.tone} alt={v.name} />;
              return k === 0 ? [text, img] : [img, text];
            })}
          </div>
        ))}
      </div>
    </section>
  );
}

function Process() {
  return (
    <section>
      <SectionTitle id="process" sub="A simple four-step process so you always know what happens next.">How We Work</SectionTitle>
      <div className={`grid border-t ${line} sm:grid-cols-2 lg:grid-cols-4`}>
        {process.map((p, i) => (
          <Cell key={p.n} i={i} className="flex min-h-[280px] flex-col justify-between p-8">
            <p className="font-serif text-[56px] italic leading-none text-neutral-400">{p.n}</p>
            <div>
              <h3 className="mb-2 font-serif text-[26px] italic" style={{ color: INK }}>{p.name}</h3>
              <p className="max-w-[30ch] font-sans text-[14px] leading-relaxed text-neutral-600">{p.text}</p>
            </div>
          </Cell>
        ))}
      </div>
    </section>
  );
}

function Projects() {
  const [a, b, c] = projects;
  return (
    <section>
      <SectionTitle id="projects">Signature Projects</SectionTitle>
      <div className={`border-t ${line}`}>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12">
          <TextCell span="lg:col-span-2" cat={a.cat} title={a.name} href="/portfolio" i={0} />
          <ImageCell span="lg:col-span-4" img={a.img} tone={a.tone} alt={a.name} i={1} />
          <TextCell span="lg:col-span-2" cat={b.cat} title={b.name} href="/portfolio" i={2} />
          <ImageCell span="lg:col-span-4" img={b.img} tone={b.tone} alt={b.name} i={3} />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12">
          <Empty span="lg:col-span-2" />
          <TextCell span="lg:col-span-2" cat={c.cat} title={c.name} href="/portfolio" i={4} />
          <ImageCell span="lg:col-span-4" img={c.img} tone={c.tone} alt={c.name} i={5} />
          <Empty span="lg:col-span-2" />
          <TextCell span="lg:col-span-2" title="All projects" href="/portfolio" i={6} />
        </div>
      </div>
    </section>
  );
}


function Pricing() {
  return (
    <section>
      <SectionTitle id="pricing" sub="Starting prices. Every project is scoped after a short call.">Pricing</SectionTitle>
      <div className={`grid border-t ${line} md:grid-cols-3`}>
        {plans.map((p, i) => (
          <Cell key={p.name} i={i} className="flex min-h-[340px] flex-col justify-center px-8 py-10">
            <p className="mb-5 font-sans text-[14px] uppercase text-neutral-600">{p.cat}</p>
            <h3 className="mb-2 font-serif text-[30px] italic" style={{ color: INK }}>{p.name}</h3>
            <p className="mb-3 font-sans text-[18px]" style={{ color: INK }}>{p.price}</p>
            <p className="mb-7 max-w-[34ch] font-sans text-[14px] leading-relaxed text-neutral-600">{p.line}</p>
            <div><Btn href="/contact">Request a quote</Btn></div>
          </Cell>
        ))}
      </div>
    </section>
  );
}

function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section>
      <div className={`grid border-t ${line} lg:grid-cols-12`}>
        <Cell bg="grey" span="lg:col-span-4" className={`${pad} py-12 lg:py-16 lg:pr-8`}>
          <h2 id="faq" className="scroll-mt-24 font-serif text-[32px] italic leading-tight sm:text-[38px]" style={{ color: INK }}>Frequently Asked Questions</h2>
          <p className="mt-3 font-sans text-[15px] text-neutral-600">Anything else? <Link href="/contact" className="underline underline-offset-4" style={{ color: INK }}>Ask us directly.</Link></p>
        </Cell>
        <Cell span="lg:col-span-8" className="p-0">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className={`border-b ${line} last:border-b-0`}>
                <h3>
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen} aria-controls={`faq-${i}`}
                    className="flex w-full items-center justify-between gap-6 px-6 py-6 text-left lg:px-10"
                  >
                    <span className="font-serif text-[22px] italic leading-snug" style={{ color: INK }}>{f.q}</span>
                    {isOpen ? <Minus size={20} className="shrink-0" /> : <Plus size={20} className="shrink-0" />}
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-${i}`} role="region"
                      initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease }} className="overflow-hidden"
                    >
                      <p className="max-w-[62ch] px-6 pb-7 font-sans text-[15px] leading-relaxed text-neutral-600 lg:px-10">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </Cell>
      </div>
    </section>
  );
}

function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    if (data.company) return setStatus("sent"); // honeypot: bots fill this
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      if (res.ok) { setStatus("sent"); form.reset(); } else setStatus("error");
    } catch { setStatus("error"); }
  }
  const f = "w-full border border-neutral-300 bg-white px-4 py-3 font-sans text-[15px] outline-none focus:border-neutral-900 focus-visible:ring-2 focus-visible:ring-neutral-900/20";
  return (
    <section>
      <SectionTitle id="contact" sub={`We reply within one business day. Prefer email?`}>Tell Us About Your Project</SectionTitle>
      <div className={`grid border-t ${line} lg:grid-cols-12`}>
        <Cell span="lg:col-span-6" className={`${pad} py-10 lg:pr-12`}>
          <form onSubmit={onSubmit} className="space-y-4">
            <div><label htmlFor="c-name" className="sr-only">Your name</label><input id="c-name" name="name" required autoComplete="name" placeholder="Your name" className={f} /></div>
            <div><label htmlFor="c-email" className="sr-only">Work email</label><input id="c-email" name="email" type="email" required autoComplete="email" placeholder="Work email" className={f} /></div>
            <div>
              <label htmlFor="c-service" className="sr-only">Service</label>
              <select id="c-service" name="service" defaultValue="" className={f}>
                <option value="" disabled>What do you need?</option>
                {services.map((s) => <option key={s.name}>{s.name}</option>)}
                <option>Not sure yet</option>
              </select>
            </div>
            <div><label htmlFor="c-msg" className="sr-only">Message</label><textarea id="c-msg" name="message" rows={5} required placeholder="Your goals, timeline and budget range" className={f} /></div>
            <input name="company" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-0 w-0 opacity-0" />
            <Btn type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending..." : "Send enquiry"}</Btn>
            <p role="status" aria-live="polite" className="min-h-[20px] font-sans text-sm text-neutral-700">
              {status === "sent" && "Thanks. We will reply within one business day."}
              {/* {status === "error" && `Something went wrong. Please email ${SITE.email}.`} */}
            </p>
          </form>
        </Cell>
        <Cell span="lg:col-span-6">
          <div id="book" className="scroll-mt-24" />
          {/* <iframe src={SITE.calendly} title="Book a call" loading="lazy" className="h-[640px] w-full" /> */}
          <p className="border-t border-neutral-300 px-6 py-3 font-sans text-[13px] text-neutral-600">
            {/* Calendar not loading? <a href={SITE.calendly} target="_blank" rel="noreferrer" className="underline underline-offset-4">Open it in a new tab.</a> */}
          </p>
        </Cell>
      </div>
    </section>
  );
}

export default function Page() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      // { "@type": "Organization", name: SITE.name, url: SITE.url, email: SITE.email },
      { "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    ],
  };
  return (
    <main id="main" className="bg-[#e8e5e4] pt-[64px] font-sans sm:pt-[72px] xl:pt-[108px]" style={{ color: INK }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero />
      <Services />
      <Process />
      <Projects />
      <Cases />
      <Testimonials />
      <Pricing />
      <Faq />
      <Contact />

      {/* <motion.a
        href={SITE.whatsapp} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"
        whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.95 }}
        className="fixed bottom-4 right-3 z-40 flex h-[58px] w-[58px] items-center justify-center rounded-full bg-[#25d366] text-white shadow-lg ring-2 ring-white"
      >
        <MessageCircle className="h-8 w-8" />
      </motion.a>
      {SITE.tawkSrc && <Script src={SITE.tawkSrc} strategy="lazyOnload" />} */}
    </main>
  );
}