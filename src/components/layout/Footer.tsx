// Footer.tsx is a Client Component for the newsletter form + scroll-to-top.
// The copyright year is computed at module level (a constant) so Next.js 16's
// prerender guard doesn't flag it as an unstable value inside a Client Component.
"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUp, Mail, MapPin, Phone } from "lucide-react";
import { FaFacebook, FaLinkedin, FaXTwitter, FaYoutube } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa";
import { BRAND, TOKEN, ease } from "@/lib/brand";

/** Stable at build time — not called inside a component render. */
const CURRENT_YEAR = new Date().getFullYear();

/* ─── Nav columns ─────────────────────────────────────────────────────────── */
const columns = [
  {
    title: "Services",
    links: [
      { label: "Web Development", href: "/services/web-development" },
      { label: "SEO",             href: "/services/seo"             },
      { label: "Google Ads",      href: "/services/google-ads"      },
      { label: "Meta Ads",        href: "/services/meta-ads"        },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About",        href: "/about"        },
      { label: "Portfolio",    href: "/portfolio"    },
      { label: "Case Studies", href: "/case-studies" },
      { label: "Contact",      href: "/contact"      },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Blog",                   href: "/blog"                                              },
      { label: "Website cost guide",     href: "/blog/how-much-does-a-business-website-cost"       },
      { label: "SEO for small business", href: "/blog/seo-strategy-for-small-businesses"           },
      { label: "Book a free call",       href: "/contact#book"                                     },
    ],
  },
] as const;

const socials = [
  { label: "LinkedIn",  icon: FaLinkedin, href: "https://linkedin.com/company/scaleash"  },
  { label: "Instagram", icon: FaInstagram, href: "https://instagram.com/scaleash"        },
  { label: "X",         icon: FaXTwitter, href: "https://twitter.com/scaleash"           },
  { label: "Facebook",  icon: FaFacebook, href: "https://facebook.com/scaleash"          },
  { label: "YouTube",   icon: FaYoutube,  href: "https://youtube.com/@scaleash"          },
];

/* ─── Newsletter form ─────────────────────────────────────────────────────── */
function Newsletter() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const email = new FormData(e.currentTarget).get("email");
    try {
      const res = await fetch("/api/newsletter", {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify({ email }),
      });
      setStatus(res.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="w-full max-w-md">
        <p className="mb-2 font-sans text-[13px] uppercase tracking-[0.1em]" style={{ color: TOKEN.muted }}>
          Monthly marketing insights
        </p>
        <p className="font-serif text-[1.1rem] italic" style={{ color: TOKEN.ink }}>
          You&rsquo;re subscribed. Look for us in your inbox.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="w-full max-w-md">
      <label
        htmlFor="footer-email"
        className="mb-3 block font-sans text-[12px] uppercase tracking-[0.1em]"
        style={{ color: TOKEN.muted }}
      >
        Monthly marketing insights
      </label>
      <div
        className="flex border focus-within:border-[#17171A]"
        style={{ borderColor: TOKEN.border }}
      >
        <input
          id="footer-email"
          name="email"
          type="email"
          required
          placeholder="Your email address"
          className="min-w-0 flex-1 bg-transparent px-4 py-3.5 font-sans text-[14px] outline-none placeholder:text-neutral-400"
          style={{ color: TOKEN.ink }}
        />
        <button
          type="submit"
          disabled={status === "sending"}
          aria-label="Subscribe"
          className="group relative flex w-14 items-center justify-center overflow-hidden text-white transition-opacity disabled:opacity-50"
          style={{ background: TOKEN.ink }}
        >
          <span
            aria-hidden
            className="absolute inset-0 origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100"
            style={{ background: TOKEN.gold }}
          />
          <ArrowRight size={18} className="relative" />
        </button>
      </div>
      {status === "error" && (
        <p
          role="alert"
          className="mt-2 font-sans text-[12px]"
          style={{ color: "#C0392B" }}
        >
          Subscription failed. Please try again.
        </p>
      )}
      <p className="mt-3 font-sans text-[11px]" style={{ color: TOKEN.muted }}>
        No spam. Unsubscribe at any time.
      </p>
    </form>
  );
}

/* ─── Footer ──────────────────────────────────────────────────────────────── */
export default function Footer() {
  return (
    <footer style={{ background: TOKEN.bg, color: TOKEN.ink }}>
      {/* ── CTA band ── */}
      <div className="grid border-t lg:grid-cols-12" style={{ borderColor: TOKEN.border }}>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease }}
          className="border-b border-r px-6 py-14 lg:col-span-8 lg:py-20 lg:pl-[8.5%]"
          style={{ borderColor: TOKEN.border, background: TOKEN.white }}
        >
          {/* Gold rule */}
          <div className="mb-6 h-[2px] w-10" style={{ background: TOKEN.gold }} />

          <h2
            className="max-w-[20ch] font-serif text-[2rem] italic leading-[1.1] sm:text-[3rem]"
            style={{ color: TOKEN.ink }}
          >
            Ready to scale your digital presence?
          </h2>
          <p
            className="mt-5 max-w-[46ch] font-sans text-[15px] leading-[1.75]"
            style={{ color: TOKEN.muted }}
          >
            Book a free 30-minute strategy call. We will review your site and
            paid channels, then suggest the three highest-impact changes — with
            no obligation.
          </p>
          <Link
            href="/contact#book"
            className="group relative mt-8 inline-flex items-center overflow-hidden px-8 py-[15px] font-sans text-[13px] uppercase tracking-[0.08em] text-white"
            style={{ background: TOKEN.ink }}
          >
            <span
              aria-hidden
              className="absolute inset-0 origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100"
              style={{ background: TOKEN.gold }}
            />
            <span className="relative">Book a free strategy call</span>
          </Link>
        </motion.div>

        <div
          className="flex items-center border-b px-6 py-12 lg:col-span-4 lg:px-10"
          style={{ borderColor: TOKEN.border }}
        >
          <Newsletter />
        </div>
      </div>

      {/* ── Link grid ── */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-12">
        {/* Brand cell */}
        <div
          className="border-b p-6 sm:col-span-2 sm:border-r lg:col-span-4 lg:pl-[8.5%] lg:pr-10 lg:py-12"
          style={{ borderColor: TOKEN.border }}
        >
          <Link href="/" className="flex items-center gap-2">
            <span
              className="h-5 w-[3px]"
              style={{ background: TOKEN.gold }}
              aria-hidden
            />
            <span
              className="font-serif text-[1.75rem] italic"
              style={{ color: TOKEN.ink }}
            >
              {BRAND.name}
            </span>
          </Link>

          <p
            className="mt-4 max-w-[34ch] font-sans text-[13px] leading-[1.75]"
            style={{ color: TOKEN.muted }}
          >
            {BRAND.blurb}
          </p>

          {/* Social icons */}
          <ul className="mt-6 flex gap-2">
            {socials.map(({ label, icon: Icon, href }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center border transition-colors hover:border-[#17171A] hover:bg-[#17171A] hover:text-white"
                  style={{ borderColor: TOKEN.border, color: TOKEN.muted }}
                >
                  <Icon size={15} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Nav columns */}
        {columns.map((c) => (
          <nav
            key={c.title}
            aria-label={c.title}
            className="border-b p-6 sm:border-r lg:col-span-2 lg:px-8 lg:py-12"
            style={{ borderColor: TOKEN.border }}
          >
            <h3
              className="mb-5 font-sans text-[11px] uppercase tracking-[0.12em]"
              style={{ color: TOKEN.gold }}
            >
              {c.title}
            </h3>
            <ul className="space-y-3">
              {c.links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="font-serif text-[1.1rem] italic underline-offset-4 transition-opacity hover:opacity-70 hover:underline"
                    style={{ color: TOKEN.ink }}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        {/* Contact */}
        <address
          className="border-b p-6 not-italic sm:col-span-2 lg:col-span-2 lg:px-8 lg:py-12"
          style={{ borderColor: TOKEN.border }}
        >
          <h3
            className="mb-5 font-sans text-[11px] uppercase tracking-[0.12em]"
            style={{ color: TOKEN.gold }}
          >
            Contact
          </h3>
          <ul className="space-y-4 font-sans text-[13px]" style={{ color: TOKEN.muted }}>
            <li>
              <a
                href={`mailto:${BRAND.email}`}
                className="flex gap-2 transition-opacity hover:opacity-70 hover:underline underline-offset-4"
                style={{ color: TOKEN.ink }}
              >
                <Mail size={14} className="mt-0.5 shrink-0" style={{ color: TOKEN.gold }} />
                {BRAND.email}
              </a>
            </li>
            <li>
              <a
                href={`tel:${BRAND.phone.replace(/[^+\d]/g, "")}`}
                className="flex gap-2 transition-opacity hover:opacity-70 hover:underline underline-offset-4"
                style={{ color: TOKEN.ink }}
              >
                <Phone size={14} className="mt-0.5 shrink-0" style={{ color: TOKEN.gold }} />
                {BRAND.phone}
              </a>
            </li>
            <li className="flex gap-2">
              <MapPin size={14} className="mt-0.5 shrink-0" style={{ color: TOKEN.gold }} />
              <span>{BRAND.address}</span>
            </li>
          </ul>
        </address>
      </div>

      {/* ── Bottom bar ── */}
      <div style={{ background: TOKEN.ink }}>
        <div className="flex flex-col gap-4 px-6 py-5 font-sans text-[12px] sm:flex-row sm:items-center sm:justify-between lg:pl-[8.5%] lg:pr-8">
          <p style={{ color: "rgba(255,255,255,0.4)" }}>
            © {CURRENT_YEAR}{" "}
            <span style={{ color: "rgba(255,255,255,0.7)" }}>{BRAND.name}</span>
            . All rights reserved.
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2" style={{ color: "rgba(255,255,255,0.4)" }}>
            <li>
              <Link href="/privacy-policy" className="transition-colors hover:text-white">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="transition-colors hover:text-white">
                Terms of Service
              </Link>
            </li>
            <li>
              <Link href="/cookies" className="transition-colors hover:text-white">
                Cookie Policy
              </Link>
            </li>
          </ul>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-flex items-center gap-2 self-start uppercase tracking-[0.08em] transition-colors hover:text-white sm:self-auto"
            style={{ color: "rgba(255,255,255,0.4)" }}
          >
            Back to top <ArrowUp size={13} />
          </button>
        </div>
      </div>
    </footer>
  );
}
