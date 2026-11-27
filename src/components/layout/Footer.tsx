"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight, ArrowUp, Mail, MapPin, Phone,
} from "lucide-react";
import { FaFacebook, FaLinkedin, FaYoutube } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa";
const INK = "#1f1f21";
const line = "border-neutral-400/60";

const BRAND = {
  name: "Brightlane", // TODO
  blurb: "Websites, SEO and paid advertising for small and mid-size businesses, delivered by one team with one report.",
  email: "hello@brightlane.co",
  phone: "+1 (555) 000-0000",
  address: "123 Business Bay, Suite 400, Dubai, UAE", // TODO
};

const columns = [
  {
    title: "Services",
    links: [
      { label: "Web Development", href: "/services/web-development" },
      { label: "SEO", href: "/services/seo" },
      { label: "Google Ads", href: "/services/google-ads" },
      { label: "Meta Ads", href: "/services/meta-ads" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Portfolio", href: "/portfolio" },
      { label: "Case Studies", href: "/case-studies" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Blog", href: "/blog" },
      { label: "Website cost guide", href: "/blog/how-much-does-a-business-website-cost" },
      { label: "SEO for small business", href: "/blog/seo-strategy-for-small-businesses" },
      { label: "Book a call", href: "/contact#book" },
    ],
  },
];

const socials = [
  { label: "LinkedIn", icon: FaLinkedin, href: "https://linkedin.com" },
  { label: "Instagram", icon: FaInstagram, href: "https://instagram.com" },
  { label: "Facebook", icon: FaFacebook, href: "https://facebook.com" },
  { label: "YouTube", icon: FaYoutube, href: "https://youtube.com" },
]; // TODO: your real profiles

function Newsletter() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const email = new FormData(e.currentTarget).get("email");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      setStatus(res.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }
  return (
    <form onSubmit={onSubmit} className="w-full max-w-md">
      <label htmlFor="footer-email" className="mb-3 block font-sans text-[14px] uppercase text-neutral-600">
        Monthly marketing tips
      </label>
      <div className="flex border border-neutral-500 bg-white focus-within:border-neutral-900">
        <input
          id="footer-email" name="email" type="email" required placeholder="Your email address"
          className="min-w-0 flex-1 bg-transparent px-4 py-3.5 font-sans text-[15px] outline-none"
        />
        <button
          type="submit" disabled={status === "sending"} aria-label="Subscribe"
          className="flex w-14 items-center justify-center text-white transition-colors hover:bg-neutral-600 disabled:opacity-60"
          style={{ background: INK }}
        >
          <ArrowRight size={20} />
        </button>
      </div>
      <p role="status" aria-live="polite" className="mt-3 min-h-[20px] font-sans text-[13px] text-neutral-700">
        {status === "sent" && "Thanks for subscribing."}
        {status === "error" && "Could not subscribe. Please try again."}
      </p>
    </form>
  );
}

export default function Footer() {
  return (
    <footer className="bg-[#e8e5e4]" style={{ color: INK }}>
      {/* CTA band */}
      <div className={`grid border-t ${line} lg:grid-cols-12`}>
        <motion.div
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7 }}
          className={`border-b border-r-0 ${line} bg-white px-6 py-14 lg:col-span-8 lg:border-r lg:py-20 lg:pl-[8.5%]`}
        >
          <h2 className="max-w-[18ch] font-serif text-[36px] italic leading-[1.1] sm:text-[52px]">
            Ready to grow your business online?
          </h2>
          <p className="mt-5 max-w-[46ch] font-sans text-[16px] leading-relaxed text-neutral-600">
            Book a free 30-minute call. We will review your site and suggest the next three steps, with no obligation.
          </p>
          <Link
            href="/contact#book"
            className="group relative mt-8 inline-flex items-center overflow-hidden px-8 py-[15px] font-sans text-[15px] uppercase text-white"
            style={{ background: INK }}
          >
            <span aria-hidden className="absolute inset-0 origin-left scale-x-0 bg-neutral-600 transition-transform duration-300 group-hover:scale-x-100" />
            <span className="relative">Book a free call</span>
          </Link>
        </motion.div>
        <div className={`flex items-center border-b ${line} px-6 py-12 lg:col-span-4 lg:px-10`}>
          <Newsletter />
        </div>
      </div>

      {/* Link grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-12">
        <div className={`border-b ${line} p-6 sm:col-span-2 sm:border-r lg:col-span-4 lg:pl-[8.5%] lg:pr-10 lg:py-12`}>
          <Link href="/" className="font-serif text-[30px] italic">{BRAND.name}</Link>
          <p className="mt-4 max-w-[36ch] font-sans text-[14px] leading-relaxed text-neutral-600">{BRAND.blurb}</p>
          <ul className="mt-6 flex gap-2">
            {socials.map(({ label, icon: Icon, href }) => (
              <li key={label}>
                <a
                  href={href} target="_blank" rel="noreferrer" aria-label={label}
                  className="flex h-10 w-10 items-center justify-center border border-neutral-500 transition-colors hover:text-white"
                  onMouseEnter={(e) => (e.currentTarget.style.background = INK)}
                  onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                >
                  <Icon size={17} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {columns.map((c) => (
          <nav key={c.title} aria-label={c.title} className={`border-b ${line} p-6 sm:border-r lg:col-span-2 lg:px-8 lg:py-12`}>
            <h3 className="mb-5 font-sans text-[14px] uppercase text-neutral-600">{c.title}</h3>
            <ul className="space-y-3">
              {c.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="font-serif text-[19px] italic underline-offset-4 hover:underline">{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <address className={`border-b ${line} p-6 not-italic sm:col-span-2 lg:col-span-2 lg:px-8 lg:py-12`}>
          <h3 className="mb-5 font-sans text-[14px] uppercase text-neutral-600">Contact</h3>
          <ul className="space-y-4 font-sans text-[14px] text-neutral-800">
            <li><a href={`mailto:${BRAND.email}`} className="flex gap-2 hover:underline"><Mail size={16} className="mt-0.5 shrink-0" />{BRAND.email}</a></li>
            <li><a href={`tel:${BRAND.phone.replace(/[^+\d]/g, "")}`} className="flex gap-2 hover:underline"><Phone size={16} className="mt-0.5 shrink-0" />{BRAND.phone}</a></li>
            <li className="flex gap-2"><MapPin size={16} className="mt-0.5 shrink-0" />{BRAND.address}</li>
          </ul>
        </address>
      </div>

      {/* Bottom bar */}
      <div className="text-neutral-300" style={{ background: INK }}>
        <div className="flex flex-col gap-4 px-6 py-6 font-sans text-[13px] sm:flex-row sm:items-center sm:justify-between lg:pl-[8.5%] lg:pr-8">
          <p>© {new Date().getFullYear()} {BRAND.name}. All rights reserved.</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li><Link href="/privacy-policy" className="hover:text-white">Privacy Policy</Link></li>
            <li><Link href="/terms" className="hover:text-white">Terms of Service</Link></li>
            <li><Link href="/cookies" className="hover:text-white">Cookie Policy</Link></li>
          </ul>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-flex items-center gap-2 self-start uppercase hover:text-white sm:self-auto"
          >
            Back to top <ArrowUp size={15} />
          </button>
        </div>
      </div>
    </footer>
  );
}