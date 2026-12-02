"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import { ArrowUpRight, ChevronDown, Mail, Menu, Phone, X } from "lucide-react";
import { BRAND, TOKEN, ease } from "@/lib/brand";

/* ─── Colour aliases (warm-green palette, same as every section) ──────────── */
const MAIN_BG   = TOKEN.cream;    // #F7F0E5 — main bar background
const DRAWER_BG = TOKEN.panel;    // #EEE7DA — mobile drawer background
const UTIL_BG   = TOKEN.forest;   // #123F38 — utility bar background
const HEAD      = TOKEN.forest;   // #123F38 — wordmark / nav text
const RULE      = TOKEN.line;     // rgba(18,63,56,0.20) — borders
const GOLD      = TOKEN.gold;     // #B8902A — active underline / accent
const LABEL     = TOKEN.label;    // #6B6452 — muted nav link colour
const SUB_BG    = TOKEN.goldLight;// #F5EDD5 — mobile submenu background

/* ─── Nav data ────────────────────────────────────────────────────────────── */
const serviceItems = [
  { label: "Web Development", href: "/services/web-development", desc: "Fast, SEO-ready websites built to convert"  },
  { label: "SEO",             href: "/services/seo",             desc: "Rank for the searches that matter most"     },
  { label: "Google Ads",      href: "/services/google-ads",      desc: "Search campaigns reported on leads"         },
  { label: "Meta Ads",        href: "/services/meta-ads",        desc: "Facebook & Instagram lead generation"       },
];

const links = [
  { label: "Services",     href: "/services",     mega: true  },
  { label: "Portfolio",    href: "/portfolio",    mega: false },
  { label: "Case Studies", href: "/case-studies", mega: false },
  { label: "About",        href: "/about",        mega: false },
  { label: "Contact",      href: "/contact",      mega: false },
];

/* ─── Component ───────────────────────────────────────────────────────────── */
export default function Navbar() {
  const pathname = usePathname();
  const [hidden,         setHidden]         = useState(false);
  const [scrolled,       setScrolled]       = useState(false);
  const [drawerOpen,     setDrawerOpen]     = useState(false);
  const [megaOpen,       setMegaOpen]       = useState(false);
  const [mobileServices, setMobileServices] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > prev && y > 120 && !drawerOpen);
    setScrolled(y > 8);
  });

  useEffect(() => { setDrawerOpen(false); setMegaOpen(false); }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";
    const onKey    = (e: KeyboardEvent) => { if (e.key === "Escape") { setDrawerOpen(false); setMegaOpen(false); } };
    const onResize = () => { if (window.innerWidth >= 1024) setDrawerOpen(false); };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize",  onResize);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize",  onResize);
    };
  }, [drawerOpen]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <>
      <motion.header
        animate={{ y: hidden ? "-100%" : 0 }}
        transition={{ duration: 0.35, ease }}
        className="fixed inset-x-0 top-0 z-50"
      >
        {/* ── Utility bar (xl+) — forest background, cream text ── */}
        <div className="hidden border-b xl:block" style={{ background: UTIL_BG, borderColor: "rgba(247,240,229,0.12)" }}>
          <div className="mx-auto flex h-9 max-w-[1600px] items-center justify-between px-8 font-sans text-[11px] uppercase tracking-[0.1em]">
            <span style={{ color: "rgba(247,240,229,0.55)" }}>
              Web development · SEO · Paid advertising for ambitious businesses
            </span>
            <div className="flex items-center gap-6" style={{ color: "rgba(247,240,229,0.65)" }}>
              <a href={`mailto:${BRAND.email}`} className="flex items-center gap-1.5 transition-colors hover:text-[#F7F0E5]">
                <Mail size={11} />{BRAND.email}
              </a>
              <a href={`tel:${BRAND.phone.replace(/[^+\d]/g, "")}`} className="flex items-center gap-1.5 transition-colors hover:text-[#F7F0E5]">
                <Phone size={11} />{BRAND.phone}
              </a>
            </div>
          </div>
        </div>

        {/* ── Main bar — cream background ── */}
        <div
          className="border-b transition-shadow"
          style={{
            background:  MAIN_BG,
            borderColor: RULE,
            boxShadow:   scrolled ? "0 4px 24px -8px rgba(18,63,56,0.14)" : "none",
          }}
        >
          <nav
            className="mx-auto flex h-[64px] max-w-[1600px] items-stretch justify-between sm:h-[72px]"
            aria-label="Main navigation"
          >
            {/* Wordmark */}
            <Link href="/" className="flex items-center gap-2 px-5 sm:px-8">
              <span className="h-4 w-[3px] hidden sm:block" style={{ background: GOLD }} aria-hidden />
              <span className="font-serif text-[22px] italic tracking-tight sm:text-[25px]" style={{ color: HEAD }}>
                {BRAND.name}
              </span>
            </Link>

            {/* Desktop nav links */}
            <ul className="hidden items-stretch lg:flex">
              {links.map((l) => (
                <li
                  key={l.href}
                  className="relative flex"
                  onMouseEnter={() => l.mega && setMegaOpen(true)}
                  onMouseLeave={() => l.mega && setMegaOpen(false)}
                  onFocus={() => l.mega && setMegaOpen(true)}
                  onBlur={(e) => l.mega && !e.currentTarget.contains(e.relatedTarget as Node) && setMegaOpen(false)}
                >
                  <Link
                    href={l.href}
                    aria-current={isActive(l.href) ? "page" : undefined}
                    aria-haspopup={l.mega ? "true" : undefined}
                    aria-expanded={l.mega ? megaOpen : undefined}
                    className="relative flex items-center gap-1 px-4 font-sans text-[12px] font-semibold uppercase tracking-[0.1em] transition-opacity hover:opacity-100 xl:px-5"
                    style={{ color: isActive(l.href) ? HEAD : LABEL }}
                  >
                    {l.label}
                    {l.mega && (
                      <ChevronDown
                        size={11}
                        className={`transition-transform duration-200 ${megaOpen ? "rotate-180" : ""}`}
                      />
                    )}
                    {isActive(l.href) && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute inset-x-4 bottom-0 h-[2px] xl:inset-x-5"
                        style={{ background: GOLD }}
                      />
                    )}
                  </Link>

                  {/* Mega menu dropdown */}
                  <AnimatePresence>
                    {l.mega && megaOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 6 }}
                        transition={{ duration: 0.2 }}
                        className="absolute left-0 top-full w-[500px] border"
                        style={{
                          background:  TOKEN.cream,
                          borderColor: RULE,
                          boxShadow:   "0 20px 48px -12px rgba(18,63,56,0.18)",
                        }}
                      >
                        {/* Gold top rule */}
                        <div className="h-[2px] w-full" style={{ background: GOLD }} />
                        <ul className="grid grid-cols-2">
                          {serviceItems.map((s, idx) => (
                            <li
                              key={s.href}
                              style={{
                                borderRight:  idx % 2 === 0 ? `1px solid ${RULE}` : "none",
                                borderBottom: idx < 2 ? `1px solid ${RULE}` : "none",
                              }}
                            >
                              <Link
                                href={s.href}
                                className="group block p-5 transition-colors hover:bg-[#EEE7DA]"
                              >
                                <span className="flex items-center justify-between font-serif text-[17px] italic" style={{ color: HEAD }}>
                                  {s.label}
                                  <ArrowUpRight
                                    size={13}
                                    className="opacity-0 transition-opacity group-hover:opacity-100"
                                    style={{ color: GOLD }}
                                  />
                                </span>
                                <span className="mt-1 block font-sans text-[12px]" style={{ color: TOKEN.label }}>
                                  {s.desc}
                                </span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              ))}
            </ul>

            {/* CTA + burger */}
            <div className="flex items-stretch">
              <Link
                href="/contact"
                className="group relative hidden items-center overflow-hidden px-6 font-sans text-[12px] font-semibold uppercase tracking-[0.1em] text-white sm:flex xl:px-8"
                style={{ background: HEAD }}
              >
                <span
                  aria-hidden
                  className="absolute inset-0 origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100"
                  style={{ background: GOLD }}
                />
                <span className="relative">Get a quote</span>
              </Link>

              <button
                onClick={() => setDrawerOpen(true)}
                aria-label="Open navigation menu"
                aria-expanded={drawerOpen}
                className="flex w-[60px] items-center justify-center border-l transition-colors hover:bg-[#EEE7DA] sm:w-[68px] lg:hidden"
                style={{ borderColor: RULE }}
              >
                <Menu size={21} style={{ color: HEAD }} />
              </button>
            </div>
          </nav>
        </div>
      </motion.header>

      {/* ── Mobile / tablet drawer ── */}
      <AnimatePresence>
        {drawerOpen && (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDrawerOpen(false)}
              className="fixed inset-0 z-[60] lg:hidden"
              style={{ background: "rgba(18,63,56,0.45)" }}
            />

            <motion.aside
              key="drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Navigation menu"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.42, ease }}
              className="fixed inset-y-0 right-0 z-[70] flex w-full flex-col sm:w-[420px] lg:hidden"
              style={{ background: DRAWER_BG }}
            >
              {/* Drawer header */}
              <div
                className="flex h-[64px] items-stretch justify-between border-b sm:h-[72px]"
                style={{ borderColor: RULE }}
              >
                <span className="flex items-center gap-2 px-5 font-serif text-[22px] italic sm:px-8" style={{ color: HEAD }}>
                  <span className="h-4 w-[3px]" style={{ background: GOLD }} aria-hidden />
                  {BRAND.name}
                </span>
                <button
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close navigation menu"
                  className="flex w-[60px] items-center justify-center border-l transition-colors hover:bg-[#E0D8CC] sm:w-[68px]"
                  style={{ borderColor: RULE }}
                >
                  <X size={21} style={{ color: HEAD }} />
                </button>
              </div>

              {/* Nav links */}
              <ul className="flex-1 overflow-y-auto">
                {links.map((l, i) => (
                  <motion.li
                    key={l.href}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 + i * 0.05, duration: 0.35, ease }}
                    className="border-b"
                    style={{ borderColor: RULE }}
                  >
                    {l.mega ? (
                      <>
                        <div className="flex items-stretch">
                          <Link
                            href={l.href}
                            className="flex-1 px-5 py-5 font-serif text-[1.65rem] italic sm:px-8"
                            style={{ color: HEAD }}
                          >
                            {l.label}
                          </Link>
                          <button
                            onClick={() => setMobileServices(v => !v)}
                            aria-label="Toggle services submenu"
                            aria-expanded={mobileServices}
                            className="flex w-[60px] items-center justify-center border-l transition-colors hover:bg-[#E0D8CC] sm:w-[68px]"
                            style={{ borderColor: RULE }}
                          >
                            <ChevronDown
                              size={17}
                              className={`transition-transform duration-200 ${mobileServices ? "rotate-180" : ""}`}
                              style={{ color: HEAD }}
                            />
                          </button>
                        </div>
                        <AnimatePresence initial={false}>
                          {mobileServices && (
                            <motion.ul
                              initial={{ height: 0 }}
                              animate={{ height: "auto" }}
                              exit={{ height: 0 }}
                              transition={{ duration: 0.28, ease }}
                              className="overflow-hidden"
                              style={{ background: SUB_BG }}
                            >
                              {serviceItems.map(s => (
                                <li key={s.href} className="border-t" style={{ borderColor: RULE }}>
                                  <Link
                                    href={s.href}
                                    className="flex items-center justify-between px-5 py-4 font-sans text-[12px] font-semibold uppercase tracking-[0.1em] transition-opacity hover:opacity-70 sm:px-8"
                                    style={{ color: HEAD }}
                                  >
                                    {s.label}
                                    <ArrowUpRight size={13} style={{ color: GOLD }} />
                                  </Link>
                                </li>
                              ))}
                            </motion.ul>
                          )}
                        </AnimatePresence>
                      </>
                    ) : (
                      <Link
                        href={l.href}
                        aria-current={isActive(l.href) ? "page" : undefined}
                        className="flex items-center justify-between px-5 py-5 font-serif text-[1.65rem] italic sm:px-8"
                        style={{ color: HEAD }}
                      >
                        {l.label}
                        {isActive(l.href) && (
                          <span className="h-[2px] w-5" style={{ background: GOLD }} aria-hidden />
                        )}
                      </Link>
                    )}
                  </motion.li>
                ))}
              </ul>

              {/* Drawer footer */}
              <div className="border-t p-5 sm:p-8" style={{ borderColor: RULE }}>
                <Link
                  href="/contact"
                  className="block py-4 text-center font-sans text-[12px] font-semibold uppercase tracking-[0.1em] text-white transition-opacity hover:opacity-90"
                  style={{ background: HEAD }}
                >
                  Get a quote
                </Link>
                <div className="mt-5 space-y-3 font-sans text-[13px]">
                  <a href={`mailto:${BRAND.email}`} className="flex items-center gap-2 transition-opacity hover:opacity-70" style={{ color: HEAD }}>
                    <Mail size={13} style={{ color: GOLD }} />{BRAND.email}
                  </a>
                  <a href={`tel:${BRAND.phone.replace(/[^+\d]/g, "")}`} className="flex items-center gap-2 transition-opacity hover:opacity-70" style={{ color: HEAD }}>
                    <Phone size={13} style={{ color: GOLD }} />{BRAND.phone}
                  </a>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
