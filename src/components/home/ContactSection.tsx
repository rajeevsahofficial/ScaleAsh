"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Mail, Phone, MapPin, Calendar } from "lucide-react";
import { TOKEN, BRAND, ease } from "@/lib/brand";
import { Cell, SectionTitle, Btn } from "./primitives";

/* ─── Service options (kept in sync with ServicesSection) ─────────────────── */
const serviceOptions = [
  "Web Development",
  "Search Engine Optimisation",
  "Google Ads",
  "Meta Ads",
  "Full-service package",
  "Not sure yet — advise me",
];

/* ─── Input style ─────────────────────────────────────────────────────────── */
const inputCls =
  "w-full border bg-white px-4 py-3.5 font-sans text-[14px] outline-none transition-colors focus:border-[#17171A] placeholder:text-[#A0A0A6]";
const inputStyle = { borderColor: TOKEN.border, color: TOKEN.ink };

/* ─── Component ───────────────────────────────────────────────────────────── */
export default function ContactSection() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const reduce = useReducedMotion();

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    // Honeypot: bots fill the hidden "company" field
    if (data.company) return setStatus("sent");
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify(data),
      });
      if (res.ok) {
        setStatus("sent");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <section aria-labelledby="contact-title">
      <SectionTitle
        id="contact"
        eyebrow="Get in Touch"
        sub="Tell us about your project. We reply within one business day."
      >
        <span id="contact-title">Start a Conversation</span>
      </SectionTitle>

      <div
        className="grid border-t lg:grid-cols-12"
        style={{ borderColor: TOKEN.border }}
      >
        {/* ── Contact form ── */}
        <Cell
          span="lg:col-span-7"
          bg="white"
          className="px-6 py-10 lg:pl-[8.5%] lg:pr-14"
        >
          {status === "sent" ? (
            <motion.div
              className="flex h-full min-h-[400px] flex-col items-start justify-center"
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease }}
            >
              <div
                className="mb-6 h-[2px] w-10"
                style={{ background: TOKEN.gold }}
              />
              <h3
                className="mb-3 font-serif text-[2rem] italic"
                style={{ color: TOKEN.ink }}
              >
                Message received.
              </h3>
              <p
                className="mb-6 max-w-[38ch] font-sans text-[15px] leading-relaxed"
                style={{ color: TOKEN.muted }}
              >
                Thank you for reaching out. A member of our team will reply
                within one business day.
              </p>
              <Btn href="/portfolio" variant="outline">
                Explore our work while you wait
              </Btn>
            </motion.div>
          ) : (
            <form onSubmit={onSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="c-name" className="sr-only">Your name</label>
                  <input
                    id="c-name" name="name" required autoComplete="name"
                    placeholder="Your full name"
                    className={inputCls} style={inputStyle}
                  />
                </div>
                <div>
                  <label htmlFor="c-email" className="sr-only">Work email</label>
                  <input
                    id="c-email" name="email" type="email" required autoComplete="email"
                    placeholder="Work email address"
                    className={inputCls} style={inputStyle}
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="c-phone" className="sr-only">Phone (optional)</label>
                  <input
                    id="c-phone" name="phone" type="tel" autoComplete="tel"
                    placeholder="Phone number (optional)"
                    className={inputCls} style={inputStyle}
                  />
                </div>
                <div>
                  <label htmlFor="c-service" className="sr-only">Service needed</label>
                  <select
                    id="c-service" name="service" defaultValue=""
                    className={inputCls} style={{ ...inputStyle, appearance: "none" }}
                  >
                    <option value="" disabled>What do you need?</option>
                    {serviceOptions.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="c-budget" className="sr-only">Estimated budget</label>
                <select
                  id="c-budget" name="budget" defaultValue=""
                  className={inputCls} style={{ ...inputStyle, appearance: "none" }}
                >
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
                <textarea
                  id="c-msg" name="message" rows={5} required
                  placeholder="Tell us about your goals, timeline and any relevant context…"
                  className={`${inputCls} resize-none`} style={inputStyle}
                />
              </div>

              {/* Honeypot */}
              <input
                name="company" tabIndex={-1} autoComplete="off" aria-hidden
                className="absolute -left-[9999px] h-0 w-0 opacity-0"
              />

              <div className="flex items-center gap-4">
                <Btn type="submit" disabled={status === "sending"}>
                  {status === "sending" ? "Sending…" : "Send enquiry"}
                </Btn>
                {status === "error" && (
                  <p
                    role="alert"
                    className="font-sans text-[13px]"
                    style={{ color: "#C0392B" }}
                  >
                    Something went wrong. Please{" "}
                    <a
                      href={`mailto:${BRAND.email}`}
                      className="underline underline-offset-4"
                    >
                      email us directly
                    </a>
                    .
                  </p>
                )}
              </div>
            </form>
          )}
        </Cell>

        {/* ── Contact details + booking ── */}
        <Cell
          span="lg:col-span-5"
          bg="grey"
          className="flex flex-col gap-10 px-6 py-10 lg:px-12 lg:py-12"
        >
          {/* Contact details */}
          <div>
            <p
              className="mb-5 font-sans text-[11px] uppercase tracking-[0.12em]"
              style={{ color: TOKEN.gold }}
            >
              Contact Details
            </p>
            <ul className="space-y-5">
              <li className="flex items-start gap-3">
                <Mail size={16} className="mt-0.5 shrink-0" style={{ color: TOKEN.gold }} />
                <a
                  href={`mailto:${BRAND.email}`}
                  className="font-sans text-[14px] underline-offset-4 hover:underline"
                  style={{ color: TOKEN.ink }}
                >
                  {BRAND.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone size={16} className="mt-0.5 shrink-0" style={{ color: TOKEN.gold }} />
                <a
                  href={`tel:${BRAND.phone.replace(/[^+\d]/g, "")}`}
                  className="font-sans text-[14px] underline-offset-4 hover:underline"
                  style={{ color: TOKEN.ink }}
                >
                  {BRAND.phone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={16} className="mt-0.5 shrink-0" style={{ color: TOKEN.gold }} />
                <span className="font-sans text-[14px]" style={{ color: TOKEN.muted }}>
                  {BRAND.address}
                </span>
              </li>
            </ul>
          </div>

          {/* Divider */}
          <div className="h-px" style={{ background: TOKEN.border }} />

          {/* Booking CTA */}
          <div id="book" className="scroll-mt-24">
            <p
              className="mb-3 font-sans text-[11px] uppercase tracking-[0.12em]"
              style={{ color: TOKEN.gold }}
            >
              Prefer to talk first?
            </p>
            <h3
              className="mb-3 font-serif text-[1.5rem] italic leading-tight"
              style={{ color: TOKEN.ink }}
            >
              Book a free 30-minute strategy call
            </h3>
            <p
              className="mb-5 font-sans text-[14px] leading-relaxed"
              style={{ color: TOKEN.muted }}
            >
              We will review your current digital presence and suggest the
              three highest-impact changes — with no commitment required.
            </p>
            <Btn href={BRAND.calendly} variant="outline">
              <Calendar size={14} className="relative" />
              Book a call
            </Btn>
          </div>

          {/* Response time note */}
          <p
            className="mt-auto font-sans text-[12px] italic"
            style={{ color: TOKEN.muted }}
          >
            We respond to all enquiries within one business day.
            Average response time: 3 hours.
          </p>
        </Cell>
      </div>
    </section>
  );
}
