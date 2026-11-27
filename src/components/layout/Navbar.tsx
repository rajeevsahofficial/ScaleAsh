"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { ArrowUpRight, ChevronDown, Mail, Menu, Phone, X } from "lucide-react";

const INK = "#1f1f21";
const ease = [0.22, 1, 0.36, 1] as const;

const BRAND = { name: "Brightlane", email: "hello@brightlane.co", phone: "+1 (555) 000-0000" }; // TODO

const serviceItems = [
  { label: "Web Development", href: "/services/web-development", desc: "Fast, SEO-ready websites" },
  { label: "SEO", href: "/services/seo", desc: "Rank for the searches that matter" },
  { label: "Google Ads", href: "/services/google-ads", desc: "Search campaigns that report on leads" },
  { label: "Meta Ads", href: "/services/meta-ads", desc: "Facebook and Instagram lead generation" },
];

const links = [
  { label: "Services", href: "/services", mega: true },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState(false);
  const [mobileServices, setMobileServices] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > prev && y > 120 && !open);
    setScrolled(y > 8);
  });

  // close menus on route change
  useEffect(() => { setOpen(false); setMega(false); }, [pathname]);

  // lock scroll, Escape closes, auto-close when resized to desktop
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && (setOpen(false), setMega(false));
    const onResize = () => window.innerWidth >= 1024 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <>
      <motion.header
        animate={{ y: hidden ? "-100%" : 0 }}
        transition={{ duration: 0.35, ease }}
        className="fixed inset-x-0 top-0 z-50"
      >
        {/* Utility bar: desktop only */}
        <div className="hidden border-b border-neutral-400/60 bg-[#1f1f21] text-[13px] text-neutral-300 xl:block">
          <div className="mx-auto flex h-9 max-w-[1600px] items-center justify-between px-8">
            <span>Web development, SEO and paid ads for growing businesses</span>
            <div className="flex items-center gap-6">
              <a href={`mailto:${BRAND.email}`} className="flex items-center gap-2 hover:text-white"><Mail size={14} />{BRAND.email}</a>
              <a href={`tel:${BRAND.phone.replace(/[^+\d]/g, "")}`} className="flex items-center gap-2 hover:text-white"><Phone size={14} />{BRAND.phone}</a>
            </div>
          </div>
        </div>

        {/* Main bar */}
        <div className={`border-b border-neutral-400/60 bg-[#e8e5e4] transition-shadow ${scrolled ? "shadow-[0_6px_20px_-12px_rgba(0,0,0,0.25)]" : ""}`}>
          <nav className="mx-auto flex h-[64px] max-w-[1600px] items-stretch justify-between sm:h-[72px]" aria-label="Main">
            <Link href="/" className="flex items-center px-5 font-serif text-[24px] italic sm:px-8 sm:text-[27px]" style={{ color: INK }}>
              {BRAND.name}
            </Link>

            {/* Desktop links */}
            <ul className="hidden items-stretch lg:flex">
              {links.map((l) => (
                <li
                  key={l.href}
                  className="relative flex"
                  onMouseEnter={() => l.mega && setMega(true)}
                  onMouseLeave={() => l.mega && setMega(false)}
                  onFocus={() => l.mega && setMega(true)}
                  onBlur={(e) => l.mega && !e.currentTarget.contains(e.relatedTarget as Node) && setMega(false)}
                >
                  <Link
                    href={l.href}
                    aria-current={isActive(l.href) ? "page" : undefined}
                    aria-haspopup={l.mega ? "true" : undefined}
                    aria-expanded={l.mega ? mega : undefined}
                    className="relative flex items-center gap-1 px-4 font-sans text-[14px] uppercase text-neutral-700 transition-colors hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 xl:px-6"
                  >
                    {l.label}
                    {l.mega && <ChevronDown size={14} className={`transition-transform duration-200 ${mega ? "rotate-180" : ""}`} />}
                    {isActive(l.href) && (
                      <motion.span layoutId="nav-underline" className="absolute inset-x-4 bottom-0 h-[2px] xl:inset-x-6" style={{ background: INK }} />
                    )}
                  </Link>

                  <AnimatePresence>
                    {l.mega && mega && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.2 }}
                        className="absolute left-0 top-full w-[560px] border border-neutral-400/60 bg-white"
                      >
                        <ul className="grid grid-cols-2">
                          {serviceItems.map((s, i) => (
                            <li key={s.href} className={`border-neutral-300 ${i % 2 === 0 ? "border-r" : ""} ${i < 2 ? "border-b" : ""}`}>
                              <Link href={s.href} className="group block p-6 hover:bg-[#e8e5e4]">
                                <span className="flex items-center justify-between font-serif text-[20px] italic" style={{ color: INK }}>
                                  {s.label}
                                  <ArrowUpRight size={16} className="opacity-0 transition-opacity group-hover:opacity-100" />
                                </span>
                                <span className="mt-1 block font-sans text-[13px] text-neutral-600">{s.desc}</span>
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
                className="group relative hidden items-center overflow-hidden px-6 font-sans text-[14px] uppercase text-white sm:flex xl:px-8"
                style={{ background: INK }}
              >
                <span aria-hidden className="absolute inset-0 origin-left scale-x-0 bg-neutral-600 transition-transform duration-300 group-hover:scale-x-100" />
                <span className="relative">Get a quote</span>
              </Link>
              <button
                onClick={() => setOpen(true)}
                aria-label="Open menu"
                aria-expanded={open}
                className="flex w-[64px] items-center justify-center border-l border-neutral-400/60 sm:w-[72px] lg:hidden"
              >
                <Menu size={24} />
              </button>
            </div>
          </nav>
        </div>
      </motion.header>

      {/* Mobile and tablet drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-[60] bg-black/40 lg:hidden"
            />
            <motion.aside
              key="drawer"
              role="dialog" aria-modal="true" aria-label="Menu"
              initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
              transition={{ duration: 0.45, ease }}
              className="fixed inset-y-0 right-0 z-[70] flex w-full flex-col bg-[#e8e5e4] sm:w-[440px] lg:hidden"
            >
              <div className="flex h-[64px] items-stretch justify-between border-b border-neutral-400/60 sm:h-[72px]">
                <span className="flex items-center px-5 font-serif text-[24px] italic sm:px-8" style={{ color: INK }}>{BRAND.name}</span>
                <button onClick={() => setOpen(false)} aria-label="Close menu" className="flex w-[64px] items-center justify-center border-l border-neutral-400/60 sm:w-[72px]">
                  <X size={24} />
                </button>
              </div>

              <ul className="flex-1 overflow-y-auto">
                {links.map((l, i) => (
                  <motion.li
                    key={l.href}
                    initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.12 + i * 0.05, duration: 0.4, ease }}
                    className="border-b border-neutral-400/60"
                  >
                    {l.mega ? (
                      <>
                        <div className="flex items-stretch">
                          <Link href={l.href} className="flex-1 px-5 py-5 font-serif text-[30px] italic sm:px-8" style={{ color: INK }}>{l.label}</Link>
                          <button
                            onClick={() => setMobileServices((v) => !v)}
                            aria-label="Toggle services"
                            aria-expanded={mobileServices}
                            className="flex w-[64px] items-center justify-center border-l border-neutral-400/60"
                          >
                            <ChevronDown className={`transition-transform ${mobileServices ? "rotate-180" : ""}`} />
                          </button>
                        </div>
                        <AnimatePresence initial={false}>
                          {mobileServices && (
                            <motion.ul
                              initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }}
                              transition={{ duration: 0.3, ease }} className="overflow-hidden bg-white"
                            >
                              {serviceItems.map((s) => (
                                <li key={s.href} className="border-t border-neutral-300">
                                  <Link href={s.href} className="block px-5 py-4 font-sans text-[14px] uppercase text-neutral-700 sm:px-8">{s.label}</Link>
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
                        className={`block px-5 py-5 font-serif text-[30px] italic sm:px-8 ${isActive(l.href) ? "underline underline-offset-8" : ""}`}
                        style={{ color: INK }}
                      >
                        {l.label}
                      </Link>
                    )}
                  </motion.li>
                ))}
              </ul>

              <div className="border-t border-neutral-400/60 p-5 sm:p-8">
                <Link href="/contact" className="block px-7 py-4 text-center font-sans text-[15px] uppercase text-white" style={{ background: INK }}>
                  Get a quote
                </Link>
                <div className="mt-5 space-y-2 font-sans text-[14px] text-neutral-700">
                  <a href={`mailto:${BRAND.email}`} className="flex items-center gap-2"><Mail size={15} />{BRAND.email}</a>
                  <a href={`tel:${BRAND.phone.replace(/[^+\d]/g, "")}`} className="flex items-center gap-2"><Phone size={15} />{BRAND.phone}</a>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}