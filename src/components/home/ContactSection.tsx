"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Mail, Phone, MapPin, Calendar, ArrowUpRight } from "lucide-react";
import { TOKEN, BRAND, ease } from "@/lib/brand";

const serviceOptions = [
  "Web Development",
  "Search Engine Optimisation",
  "Google Ads",
  "Meta Ads",
  "Full-service package",
  "Not sure yet — advise me",
];

const inputBase =
  "w-full border bg-[#FDFAF5] px-4 py-3.5 font-sans text-[13px] outline-none transition-colors focus:border-[#123F38] placeholder:text-[#A09880] sm:text-[14px]";

export default function ContactSection() {
  const [status, setStatus] = useState<"idle"|"sending"|"sent"|"error">("idle");
  const reduce = useReducedMotion();

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    if (data.company) return setStatus("sent");
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", { method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify(data) });
      if (res.ok) { setStatus("sent"); form.reset(); } else setStatus("error");
    } catch { setStatus("error"); }
  }

  const lineStyle = { borderColor: TOKEN.line };
  const inputStyle = { borderColor: TOKEN.line, color: TOKEN.forest };

  return (
    <section
      aria-labelledby="contact-title"
      className="border-t"
      style={{ borderColor: TOKEN.line, background: TOKEN.panel }}
    >
      {/* Header */}
      <div className="px-5 pb-10 pt-14 sm:px-8 sm:pt-16 lg:px-[8.5%] lg:pt-20">
        <p className="mb-3 font-sans text-[11px] font-semibold uppercase tracking-[0.18em]" style={{ color: TOKEN.gold }}>
          Get in Touch
        </p>
        <h2
          id="contact-title"
          className="font-serif text-[2rem] italic leading-tight tracking-tight sm:text-[2.5rem] lg:text-[2.75rem]"
          style={{ color: TOKEN.forest }}
        >
          Start a Conversation
        </h2>
        <p className="mt-3 max-w-[52ch] font-sans text-[14px] leading-relaxed sm:text-[15px]" style={{ color: TOKEN.label }}>
          Tell us about your project. We reply within one business day.
        </p>
      </div>

      {/* Two-column */}
      <div className="grid border-t lg:grid-cols-12" style={lineStyle}>

        {/* Form */}
        <div
          className="border-b border-r px-5 py-8 sm:px-8 sm:py-10 lg:col-span-7 lg:pl-[8.5%] lg:pr-14"
          style={{ ...lineStyle, background: TOKEN.cream }}
        >
          {status === "sent" ? (
            <motion.div
              className="flex h-full min-h-[380px] flex-col items-start justify-center"
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease }}
            >
              <div className="mb-5 h-[2px] w-8" style={{ background: TOKEN.gold }} />
              <h3 className="mb-3 font-serif text-[1.75rem] italic sm:text-[2rem]" style={{ color: TOKEN.forest }}>
                Message received.
              </h3>
              <p className="mb-7 max-w-[38ch] font-sans text-[14px] leading-relaxed" style={{ color: TOKEN.label }}>
                Thank you for reaching out. A member of our team will reply within one business day.
              </p>
              <Link
                href="/portfolio"
                className="inline-flex items-center gap-2 border-b pb-[3px] font-sans text-[13px] font-semibold transition-all duration-300 hover:gap-4"
                style={{ color: TOKEN.forest, borderColor: TOKEN.forest }}
              >
                Explore our work while you wait <ArrowUpRight size={13} />
              </Link>
            </motion.div>
          ) : (
            <form onSubmit={onSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="c-name" className="sr-only">Your name</label>
                  <input id="c-name" name="name" required autoComplete="name" placeholder="Your full name" className={inputBase} style={inputStyle} />
                </div>
                <div>
                  <label htmlFor="c-email" className="sr-only">Work email</label>
                  <input id="c-email" name="email" type="email" required autoComplete="email" placeholder="Work email address" className={inputBase} style={inputStyle} />
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="c-phone" className="sr-only">Phone</label>
                  <input id="c-phone" name="phone" type="tel" autoComplete="tel" placeholder="Phone number (optional)" className={inputBase} style={inputStyle} />
                </div>
                <div>
                  <label htmlFor="c-service" className="sr-only">Service</label>
                  <select id="c-service" name="service" defaultValue="" className={inputBase} style={{ ...inputStyle, appearance:"none" }}>
                    <option value="" disabled>What do you need?</option>
                    {serviceOptions.map(s => <option key={s}>{s}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label htmlFor="c-budget" className="sr-only">Budget</label>
                <select id="c-budget" name="budget" defaultValue="" className={inputBase} style={{ ...inputStyle, appearance:"none" }}>
                  <option value="" disabled>Estimated monthly budget</option>
                  <option>Under $1,000 / mo</option>
                  <option>$1,000 – $3,000 / mo</option>
                  <option>$3,000 – $10,000 / mo</option>
                  <option>$10,000+ / mo</option>
                  <option>One-time project — not recurring</option>
                </select>
              </div>
              <div>
                <label htmlFor="c-msg" className="sr-only">Message</label>
                <textarea id="c-msg" name="message" rows={5} required placeholder="Tell us about your goals, timeline and any relevant context…" className={`${inputBase} resize-none`} style={inputStyle} />
              </div>
              <input name="company" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-0 w-0 opacity-0" />
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="inline-flex items-center gap-2 px-6 py-[13px] font-sans text-[12px] font-semibold uppercase tracking-[0.1em] text-white transition-opacity hover:opacity-90 disabled:opacity-50 sm:px-7 sm:py-[14px] sm:text-[13px]"
                  style={{ background: TOKEN.forest }}
                >
                  {status === "sending" ? "Sending…" : "Send enquiry"}
                </button>
                {status === "error" && (
                  <p role="alert" className="font-sans text-[12px]" style={{ color: "#C0392B" }}>
                    Something went wrong.{" "}
                    <a href={`mailto:${BRAND.email}`} className="underline underline-offset-4">Email us directly.</a>
                  </p>
                )}
              </div>
            </form>
          )}
        </div>

        {/* Details */}
        <div
          className="flex flex-col gap-7 border-b border-r px-5 py-8 sm:gap-8 sm:px-8 sm:py-10 lg:col-span-5 lg:px-12 lg:py-12"
          style={{ ...lineStyle, background: TOKEN.panel }}
        >
          <div>
            <p className="mb-4 font-sans text-[11px] font-semibold uppercase tracking-[0.14em]" style={{ color: TOKEN.gold }}>
              Contact Details
            </p>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Mail size={15} className="mt-0.5 shrink-0" style={{ color: TOKEN.gold }} />
                <a href={`mailto:${BRAND.email}`} className="font-sans text-[13px] underline-offset-4 hover:underline sm:text-[14px]" style={{ color: TOKEN.forest }}>
                  {BRAND.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone size={15} className="mt-0.5 shrink-0" style={{ color: TOKEN.gold }} />
                <a href={`tel:${BRAND.phone.replace(/[^+\d]/g,"")}`} className="font-sans text-[13px] underline-offset-4 hover:underline sm:text-[14px]" style={{ color: TOKEN.forest }}>
                  {BRAND.phone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={15} className="mt-0.5 shrink-0" style={{ color: TOKEN.gold }} />
                <span className="font-sans text-[13px] sm:text-[14px]" style={{ color: TOKEN.label }}>{BRAND.address}</span>
              </li>
            </ul>
          </div>

          <div className="h-px" style={{ background: TOKEN.line }} />

          <div id="book" className="scroll-mt-24">
            <p className="mb-3 font-sans text-[11px] font-semibold uppercase tracking-[0.14em]" style={{ color: TOKEN.gold }}>
              Prefer to talk first?
            </p>
            <h3 className="mb-3 font-serif text-[1.35rem] italic leading-tight sm:text-[1.5rem]" style={{ color: TOKEN.forest }}>
              Book a free 30-minute strategy call
            </h3>
            <p className="mb-5 font-sans text-[13px] leading-relaxed sm:text-[14px]" style={{ color: TOKEN.label }}>
              We'll review your digital presence and suggest the three highest-impact changes — no commitment required.
            </p>
            <a
              href={BRAND.calendly}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 border-b pb-[3px] font-sans text-[13px] font-semibold transition-all duration-300 hover:gap-4"
              style={{ color: TOKEN.forest, borderColor: TOKEN.forest }}
            >
              <Calendar size={13} aria-hidden />
              Book a call
              <ArrowUpRight size={13} />
            </a>
          </div>

          <p className="mt-auto font-sans text-[11px] italic" style={{ color: TOKEN.sub }}>
            We respond to all enquiries within one business day. Average response time: 3 hours.
          </p>
        </div>
      </div>
    </section>
  );
}
