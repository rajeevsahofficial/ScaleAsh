"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { CalendarDays, CheckCircle2, ChevronRight, Clock, Mail, MapPin, Phone } from "lucide-react";

/* =================== EDIT THIS BLOCK =================== */
const BRAND = {
  email: "hello@brightlane.co",
  phone: "+1 (555) 000-0000",
  address: "123 Business Bay, Suite 400, Dubai, UAE",
  hours: "Mon to Fri, 9:00 to 18:00",
  calendly: process.env.NEXT_PUBLIC_CALENDLY_URL ?? "https://calendly.com/your-name/30min",
}; // TODO

const services = ["Web Development", "SEO", "Google Ads", "Meta Ads", "Not sure yet"];
const budgets = ["Under $2,500", "$2,500 to $5,000", "$5,000 to $10,000", "$10,000+", "Not sure yet"];
const timelines = ["As soon as possible", "Within 1 to 3 months", "Just exploring"];

const steps = [
  { t: "We read your message", d: "A senior team member reviews it, not a call centre." },
  { t: "We reply within one business day", d: "With a few questions or a time for a call." },
  { t: "You get a clear plan", d: "Scope, timeline and cost in writing, with no obligation." },
];
/* ======================================================= */

const INK = "#1f1f21";
const line = "border-neutral-400/60";
const ease = [0.22, 1, 0.36, 1] as const;
const pad = "px-6 lg:pl-[8.5%]";

function Cell({ span = "", bg = "white", i = 0, className = "", children }: { span?: string; bg?: "white" | "grey"; i?: number; className?: string; children?: React.ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6, delay: (i % 4) * 0.07, ease }}
      className={`relative border-b border-r ${line} ${bg === "white" ? "bg-white" : "bg-[#e8e5e4]"} ${span} ${className}`}
    >
      {children}
    </motion.div>
  );
}

type Errors = Partial<Record<"name" | "email" | "message" | "consent", string>>;

function validate(d: Record<string, FormDataEntryValue>): Errors {
  const e: Errors = {};
  if (!String(d.name ?? "").trim()) e.name = "Please enter your name.";
  if (!/^\S+@\S+\.\S+$/.test(String(d.email ?? "").trim())) e.email = "Please enter a valid email address.";
  if (String(d.message ?? "").trim().length < 10) e.message = "Please tell us a little more (at least 10 characters).";
  if (!d.consent) e.consent = "Please agree so we can reply to you.";
  return e;
}

function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errors, setErrors] = useState<Errors>({});

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    const errs = validate(data);
    setErrors(errs);
    if (Object.keys(errs).length) {
      form.querySelector<HTMLElement>("[aria-invalid='true']")?.focus();
      return;
    }
    if (data.website) return setStatus("sent"); // honeypot: bots fill this
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      setStatus(res.ok ? "sent" : "error");
    } catch { setStatus("error"); }
  }

  if (status === "sent") {
    return (
      <div role="status" className="flex min-h-[420px] flex-col justify-center">
        <CheckCircle2 size={36} strokeWidth={1.5} aria-hidden />
        <h2 className="mt-5 font-serif text-[34px] italic leading-tight">Thank you. We have your message.</h2>
        <p className="mt-3 max-w-[44ch] text-[15px] leading-relaxed text-neutral-600">
          We will reply within one business day. If it is urgent, email {BRAND.email}.
        </p>
      </div>
    );
  }

  const input = "w-full border border-neutral-300 bg-white px-4 py-3 text-[15px] outline-none transition-colors focus:border-neutral-900 focus-visible:ring-2 focus-visible:ring-neutral-900/15 aria-[invalid=true]:border-red-700";
  const label = "mb-2 block text-[13px] uppercase text-neutral-700";
  const err = (id: string, m?: string) => m && <p id={id} className="mt-1.5 text-[13px] text-red-700">{m}</p>;

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5" aria-busy={status === "sending"}>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="f-name" className={label}>Name *</label>
          <input id="f-name" name="name" autoComplete="name" maxLength={100} aria-invalid={!!errors.name} aria-describedby={errors.name ? "e-name" : undefined} className={input} />
          {err("e-name", errors.name)}
        </div>
        <div>
          <label htmlFor="f-email" className={label}>Work email *</label>
          <input id="f-email" name="email" type="email" autoComplete="email" maxLength={150} aria-invalid={!!errors.email} aria-describedby={errors.email ? "e-email" : undefined} className={input} />
          {err("e-email", errors.email)}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="f-phone" className={label}>Phone (optional)</label>
          <input id="f-phone" name="phone" type="tel" autoComplete="tel" maxLength={30} className={input} />
        </div>
        <div>
          <label htmlFor="f-service" className={label}>Service</label>
          <select id="f-service" name="service" defaultValue="" className={input}>
            <option value="" disabled>Select a service</option>
            {services.map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="f-budget" className={label}>Budget</label>
          <select id="f-budget" name="budget" defaultValue="" className={input}>
            <option value="" disabled>Select a range</option>
            {budgets.map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="f-time" className={label}>Timeline</label>
          <select id="f-time" name="timeline" defaultValue="" className={input}>
            <option value="" disabled>Select a timeline</option>
            {timelines.map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="f-msg" className={label}>Tell us about your project *</label>
        <textarea id="f-msg" name="message" rows={6} maxLength={3000} aria-invalid={!!errors.message} aria-describedby={errors.message ? "e-msg" : undefined} className={input} />
        {err("e-msg", errors.message)}
      </div>

      {/* honeypot */}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-0 w-0 opacity-0" />

      <div>
        <label className="flex items-start gap-3 text-[14px] text-neutral-700">
          <input type="checkbox" name="consent" aria-invalid={!!errors.consent} aria-describedby={errors.consent ? "e-consent" : undefined} className="mt-1 h-4 w-4 accent-[#1f1f21]" />
          <span>I agree to be contacted about my enquiry. See our <Link href="/privacy-policy" className="underline underline-offset-4">Privacy Policy</Link>.</span>
        </label>
        {err("e-consent", errors.consent)}
      </div>

      <button
        type="submit" disabled={status === "sending"}
        className="group relative inline-flex items-center overflow-hidden px-8 py-[15px] text-[15px] uppercase text-white disabled:opacity-60"
        style={{ background: INK }}
      >
        <span aria-hidden className="absolute inset-0 origin-left scale-x-0 bg-neutral-600 transition-transform duration-300 group-hover:scale-x-100" />
        <span className="relative">{status === "sending" ? "Sending..." : "Send enquiry"}</span>
      </button>

      <p role="alert" className="min-h-[20px] text-[14px] text-red-700">
        {status === "error" && `Something went wrong. Please try again or email ${BRAND.email}.`}
      </p>
    </form>
  );
}

export default function ContactPage() {
  const details = [
    { icon: Mail, label: "Email", value: BRAND.email, href: `mailto:${BRAND.email}` },
    { icon: Phone, label: "Phone", value: BRAND.phone, href: `tel:${BRAND.phone.replace(/[^+\d]/g, "")}` },
    { icon: MapPin, label: "Office", value: BRAND.address },
    { icon: Clock, label: "Hours", value: BRAND.hours },
  ];
  return (
    <main id="main" className="bg-[#e8e5e4] pt-[64px] font-sans sm:pt-[72px] xl:pt-[108px]" style={{ color: INK }}>
      {/* Hero */}
      <section aria-labelledby="contact-title" className={`border-t ${line} ${pad} pb-14 pt-12 lg:pb-16 lg:pt-16`}>
        <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-1 text-[13px] uppercase text-neutral-600">
          <Link href="/" className="hover:underline">Home</Link><ChevronRight size={14} aria-hidden /><span aria-current="page">Contact</span>
        </nav>
        <h1 id="contact-title" className="max-w-[16ch] font-serif text-[40px] italic leading-[1.08] tracking-tight sm:text-[56px] xl:text-[64px]">
          Tell us about your project.
        </h1>
        <p className="mt-6 max-w-[50ch] text-[16px] leading-relaxed text-neutral-600">
          Send a few details and we will reply within one business day. Prefer to talk? Book a free 30-minute call below.
        </p>
      </section>

      {/* Details */}
      <section aria-label="Contact details" className={`grid border-t ${line} sm:grid-cols-2 lg:grid-cols-4`}>
        {details.map((d, i) => (
          <Cell key={d.label} i={i} className="px-6 py-8 lg:px-8">
            <d.icon size={20} strokeWidth={1.5} aria-hidden />
            <p className="mt-4 text-[13px] uppercase text-neutral-600">{d.label}</p>
            {d.href ? <a href={d.href} className="mt-1 block text-[15px] underline-offset-4 hover:underline">{d.value}</a> : <p className="mt-1 text-[15px]">{d.value}</p>}
          </Cell>
        ))}
      </section>

      {/* Form + what happens next */}
      <section aria-label="Enquiry form" className="grid lg:grid-cols-12">
        <Cell span="lg:col-span-7" className={`${pad} py-12 lg:py-16 lg:pr-14`}><ContactForm /></Cell>
        <Cell bg="grey" span="lg:col-span-5" className="px-6 py-12 lg:px-12 lg:py-16">
          <h2 className="font-serif text-[30px] italic leading-tight sm:text-[34px]">What happens next</h2>
          <ol className="mt-8 space-y-7">
            {steps.map((s, i) => (
              <li key={s.t} className="flex gap-5">
                <span className="font-serif text-[32px] italic leading-none text-neutral-400" aria-hidden>{String(i + 1).padStart(2, "0")}</span>
                <span>
                  <span className="block text-[16px] font-medium">{s.t}</span>
                  <span className="mt-1 block max-w-[34ch] text-[14px] leading-relaxed text-neutral-600">{s.d}</span>
                </span>
              </li>
            ))}
          </ol>
        </Cell>
      </section>

      {/* Booking */}
      <section id="book" aria-labelledby="book-title" className={`scroll-mt-24 border-t ${line}`}>
        <div className={`${pad} flex flex-col gap-2 pb-10 pt-16 sm:pt-20`}>
          <h2 id="book-title" className="flex items-center gap-3 font-serif text-[32px] italic leading-tight sm:text-[38px]">
            <CalendarDays size={28} strokeWidth={1.5} aria-hidden /> Book a free call
          </h2>
          <p className="max-w-[52ch] text-[15px] leading-relaxed text-neutral-600">Pick a time that suits you. 30 minutes, no obligation.</p>
        </div>
        <div className={`border-t ${line} bg-white`}>
          <iframe src={BRAND.calendly} title="Book a call" loading="lazy" className="h-[700px] w-full" />
          <p className={`border-b border-t ${line} px-6 py-3 text-[13px] text-neutral-600 lg:pl-[8.5%]`}>
            Calendar not loading? <a href={BRAND.calendly} target="_blank" rel="noreferrer" className="underline underline-offset-4">Open it in a new tab.</a>
          </p>
        </div>
      </section>
    </main>
  );
}