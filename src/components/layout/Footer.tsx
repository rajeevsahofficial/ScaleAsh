// Footer.tsx — "use client" required for newsletter form state + scroll-to-top.
// CURRENT_YEAR is a module-level constant (not inside a render) to satisfy
// Next.js 16's prerender guard against unstable new Date() in Client Components.
"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUp, Mail, MapPin, Phone } from "lucide-react";
import { FaFacebook, FaLinkedin, FaXTwitter, FaYoutube } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa";
import { BRAND, TOKEN, ease } from "@/lib/brand";

const CURRENT_YEAR = new Date().getFullYear();

/* ─── Colour aliases (keeps JSX readable) ────────────────────────────────── */
// Everything in the footer uses the same warm-green palette as HeroSection.
const BG        = TOKEN.panel;    // #EEE7DA — base background
const SURFACE   = TOKEN.cream;    // #F7F0E5 — CTA card surface
const HEAD      = TOKEN.forest;   // #123F38 — headings, body text, icons
const BODY      = TOKEN.label;    // #6B6452 — muted body / nav links
const RULE      = TOKEN.line;     // rgba(18,63,56,0.20) — borders
const GOLD      = TOKEN.gold;     // #B8902A — eyebrows, rules, accent
const GOLD_FILL = TOKEN.goldLight;// #F5EDD5 — hover fill on CTA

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
      { label: "Blog",                   href: "/blog"                                        },
      { label: "Website cost guide",     href: "/blog/how-much-does-a-business-website-cost" },
      { label: "SEO for small business", href: "/blog/seo-strategy-for-small-businesses"     },
      { label: "Book a free call",       href: "/contact#book"                               },
    ],
  },
] as const;

const socials = [
  { label: "LinkedIn",  icon: FaLinkedin,  href: "https://linkedin.com/company/scaleash" },
  { label: "Instagram", icon: FaInstagram, href: "https://instagram.com/scaleash"        },
  { label: "X",         icon: FaXTwitter,  href: "https://twitter.com/scaleash"          },
  { label: "Facebook",  icon: FaFacebook,  href: "https://facebook.com/scaleash"         },
  { label: "YouTube",   icon: FaYoutube,   href: "https://youtube.com/@scaleash"         },
];

/* ─── Newsletter ─────────────────────────────────────────────────────────── */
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
      <div className="w-full max-w-sm">
        <p className="mb-2 font-sans text-[11px] font-semibold uppercase tracking-[0.14em]" style={{ color: GOLD }}>
          Monthly marketing insights
        </p>
        <p className="font-serif text-[1.1rem] italic" style={{ color: HEAD }}>
          You&rsquo;re subscribed. Look for us in your inbox.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="w-full max-w-sm">
      <label
        htmlFor="footer-email"
        className="mb-3 block font-sans text-[11px] font-semibold uppercase tracking-[0.14em]"
        style={{ color: GOLD }}
      >
        Monthly marketing insights
      </label>
      <div
        className="flex border transition-colors focus-within:border-[#123F38]"
        style={{ borderColor: RULE, background: SURFACE }}
      >
        <input
          id="footer-email"
          name="email"
          type="email"
          required
          placeholder="Your email address"
          className="min-w-0 flex-1 bg-transparent px-4 py-3.5 font-sans text-[13px] outline-none placeholder:text-[#A09880]"
          style={{ color: HEAD }}
        />
        <button
          type="submit"
          disabled={status === "sending"}
          aria-label="Subscribe"
          className="group relative flex w-12 items-center justify-center overflow-hidden text-white transition-opacity disabled:opacity-50"
          style={{ background: HEAD }}
        >
          <span
            aria-hidden
            className="absolute inset-0 origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100"
            style={{ background: GOLD }}
          />
          <ArrowRight size={16} className="relative" />
        </button>
      </div>
      {status === "error" && (
        <p role="alert" className="mt-2 font-sans text-[12px]" style={{ color: "#C0392B" }}>
          Could not subscribe. Please try again.
        </p>
      )}
      <p className="mt-2 font-sans text-[11px]" style={{ color: BODY }}>
        No spam. Unsubscribe at any time.
      </p>
    </form>
  );
}

/* ─── Footer ─────────────────────────────────────────────────────────────── */
export default function Footer() {
  return (
    <footer style={{ background: BG, color: HEAD }}>

      {/* ── CTA band ──────────────────────────────────────────────────────── */}
      <div className="grid border-t lg:grid-cols-12" style={{ borderColor: RULE }}>

        {/* CTA card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease }}
          className="border-b border-r px-6 py-14 sm:px-10 lg:col-span-8 lg:py-20 lg:pl-[8.5%]"
          style={{ borderColor: RULE, background: SURFACE }}
        >
          {/* Gold rule accent */}
          <div className="mb-6 h-[2px] w-10" style={{ background: GOLD }} />

          <h2
            className="max-w-[22ch] font-serif text-[2rem] italic leading-[1.1] sm:text-[2.5rem] lg:text-[2.9rem]"
            style={{ color: HEAD }}
          >
            Ready to scale your digital presence?
          </h2>
          <p
            className="mt-5 max-w-[46ch] font-sans text-[14px] leading-[1.8] sm:text-[15px]"
            style={{ color: BODY }}
          >
            Book a free 30-minute strategy call. We will review your site and
            paid channels, then suggest the three highest-impact changes — with
            no obligation.
          </p>
          <Link
            href="/contact#book"
            className="group relative mt-8 inline-flex items-center overflow-hidden px-7 py-[14px] font-sans text-[12px] font-semibold uppercase tracking-[0.1em] text-white sm:px-8"
            style={{ background: HEAD }}
          >
            <span
              aria-hidden
              className="absolute inset-0 origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100"
              style={{ background: GOLD }}
            />
            <span className="relative">Book a free strategy call</span>
          </Link>
        </motion.div>

        {/* Newsletter column */}
        <div
          className="flex items-center border-b px-6 py-12 sm:px-10 lg:col-span-4 lg:px-12"
          style={{ borderColor: RULE, background: BG }}
        >
          <Newsletter />
        </div>
      </div>

      {/* ── Link grid ─────────────────────────────────────────────────────── */}
      <div className="grid border-b sm:grid-cols-2 lg:grid-cols-12" style={{ borderColor: RULE }}>

        {/* Brand cell */}
        <div
          className="border-b p-6 sm:col-span-2 sm:border-b-0 sm:border-r sm:p-8 lg:col-span-4 lg:pl-[8.5%] lg:pr-10 lg:py-12"
          style={{ borderColor: RULE }}
        >
          <Link href="/" className="flex items-center gap-2">
            <span className="h-5 w-[3px]" style={{ background: GOLD }} aria-hidden />
            <span className="font-serif text-[1.6rem] italic" style={{ color: HEAD }}>
              {BRAND.name}
            </span>
          </Link>

          <p
            className="mt-4 max-w-[34ch] font-sans text-[13px] leading-[1.75]"
            style={{ color: BODY }}
          >
            {BRAND.blurb}
          </p>

          <ul className="mt-6 flex flex-wrap gap-2">
            {socials.map(({ label, icon: Icon, href }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center border transition-colors hover:border-[#123F38] hover:bg-[#123F38] hover:text-white"
                  style={{ borderColor: RULE, color: BODY }}
                >
                  <Icon size={14} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Nav columns */}
        {columns.map((c, ci) => (
          <nav
            key={c.title}
            aria-label={c.title}
            className="border-b p-6 sm:border-b-0 sm:border-r sm:p-8 lg:col-span-2 lg:px-8 lg:py-12"
            style={{ borderColor: RULE }}
          >
            <h3
              className="mb-5 font-sans text-[11px] font-semibold uppercase tracking-[0.14em]"
              style={{ color: GOLD }}
            >
              {c.title}
            </h3>
            <ul className="space-y-3">
              {c.links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="font-serif text-[1rem] italic underline-offset-4 transition-opacity hover:opacity-60 hover:underline"
                    style={{ color: HEAD }}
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
          className="border-b p-6 not-italic sm:border-b-0 sm:col-span-2 sm:p-8 lg:col-span-2 lg:px-8 lg:py-12"
          style={{ borderColor: RULE }}
        >
          <h3
            className="mb-5 font-sans text-[11px] font-semibold uppercase tracking-[0.14em]"
            style={{ color: GOLD }}
          >
            Contact
          </h3>
          <ul className="space-y-4">
            <li>
              <a
                href={`mailto:${BRAND.email}`}
                className="flex items-start gap-2 font-sans text-[13px] underline-offset-4 transition-opacity hover:opacity-70 hover:underline"
                style={{ color: HEAD }}
              >
                <Mail size={14} className="mt-0.5 shrink-0" style={{ color: GOLD }} />
                {BRAND.email}
              </a>
            </li>
            <li>
              <a
                href={`tel:${BRAND.phone.replace(/[^+\d]/g, "")}`}
                className="flex items-start gap-2 font-sans text-[13px] underline-offset-4 transition-opacity hover:opacity-70 hover:underline"
                style={{ color: HEAD }}
              >
                <Phone size={14} className="mt-0.5 shrink-0" style={{ color: GOLD }} />
                {BRAND.phone}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin size={14} className="mt-0.5 shrink-0" style={{ color: GOLD }} />
              <span className="font-sans text-[13px]" style={{ color: BODY }}>
                {BRAND.address}
              </span>
            </li>
          </ul>
        </address>
      </div>

      {/* ── Bottom bar ────────────────────────────────────────────────────── */}
      {/* Dark forest strip — matches HeroSection's dark ticker band */}
      <div style={{ background: HEAD }}>
        <div className="flex flex-col gap-3 px-6 py-5 font-sans text-[11px] sm:flex-row sm:items-center sm:justify-between lg:px-[8.5%]">
          <p style={{ color: "rgba(247,240,229,0.45)" }}>
            © {CURRENT_YEAR}{" "}
            <span style={{ color: "rgba(247,240,229,0.80)" }}>{BRAND.name}</span>
            . All rights reserved.
          </p>
          <ul
            className="flex flex-wrap gap-x-5 gap-y-1 uppercase tracking-[0.08em]"
            style={{ color: "rgba(247,240,229,0.40)" }}
          >
            <li><Link href="/privacy-policy" className="transition-colors hover:text-[#F7F0E5]">Privacy Policy</Link></li>
            <li><Link href="/terms"          className="transition-colors hover:text-[#F7F0E5]">Terms of Service</Link></li>
            <li><Link href="/cookies"        className="transition-colors hover:text-[#F7F0E5]">Cookie Policy</Link></li>
          </ul>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-flex items-center gap-2 self-start uppercase tracking-[0.08em] transition-colors hover:text-[#F7F0E5] sm:self-auto"
            style={{ color: "rgba(247,240,229,0.40)" }}
          >
            Back to top <ArrowUp size={12} />
          </button>
        </div>
      </div>

    </footer>
  );
}
