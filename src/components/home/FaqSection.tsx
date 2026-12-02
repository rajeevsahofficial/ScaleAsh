"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import { TOKEN, ease } from "@/lib/brand";
import { faqs } from "@/lib/faqs";

export default function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section
      aria-labelledby="faq-title"
      className="border-t"
      style={{ borderColor: TOKEN.line, background: TOKEN.panel }}
    >
      {/* Header */}
      <div className="px-5 pb-10 pt-14 sm:px-8 sm:pt-16 lg:px-[8.5%] lg:pt-20">
        <p
          className="mb-3 font-sans text-[11px] font-semibold uppercase tracking-[0.18em]"
          style={{ color: TOKEN.gold }}
        >
          FAQs
        </p>
        <h2
          id="faq-title"
          className="scroll-mt-24 font-serif text-[2rem] italic leading-tight sm:text-[2.5rem] lg:text-[2.75rem]"
          style={{ color: TOKEN.forest }}
        >
          Frequently Asked Questions
        </h2>
        <p className="mt-3 max-w-[48ch] font-sans text-[14px] leading-relaxed sm:text-[15px]" style={{ color: TOKEN.label }}>
          Something else on your mind?{" "}
          <Link
            href="/contact"
            className="underline underline-offset-4 transition-opacity hover:opacity-70"
            style={{ color: TOKEN.forest }}
          >
            Ask us directly.
          </Link>
        </p>
      </div>

      {/* Accordion */}
      <div className="border-t" style={{ borderColor: TOKEN.line, background: TOKEN.cream }}>
        {faqs.map((f, i) => {
          const isOpen = open === i;
          return (
            <div key={f.q} className="border-b last:border-b-0" style={{ borderColor: TOKEN.line }}>
              <h3>
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-${i}`}
                  className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left transition-colors hover:bg-[#EDE6DC] sm:gap-6 sm:px-8 sm:py-6 lg:px-[8.5%]"
                >
                  <span
                    className="font-serif text-[1.1rem] italic leading-snug sm:text-[1.2rem] lg:text-[1.3rem]"
                    style={{ color: TOKEN.forest }}
                  >
                    {f.q}
                  </span>
                  <span
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-colors sm:h-8 sm:w-8"
                    style={{
                      borderColor: isOpen ? TOKEN.forest : TOKEN.line,
                      background:  isOpen ? TOKEN.forest : "transparent",
                      color:       isOpen ? TOKEN.cream  : TOKEN.forest,
                    }}
                  >
                    {isOpen ? <Minus size={13} /> : <Plus size={13} />}
                  </span>
                </button>
              </h3>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={`faq-${i}`}
                    role="region"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease }}
                    className="overflow-hidden"
                  >
                    <p
                      className="max-w-[64ch] px-5 pb-6 font-sans text-[13px] leading-[1.8] sm:px-8 sm:pb-7 sm:text-[14px] lg:px-[8.5%]"
                      style={{ color: TOKEN.label }}
                    >
                      {f.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}
