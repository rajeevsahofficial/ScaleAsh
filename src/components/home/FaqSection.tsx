"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import { TOKEN, ease } from "@/lib/brand";
import { Cell } from "./primitives";
import { faqs } from "@/lib/faqs";

/* ─── Component ───────────────────────────────────────────────────────────── */
export default function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);
  const reduce = useReducedMotion();

  return (
    <section aria-labelledby="faq-title">
      <div
        className="grid border-t lg:grid-cols-12"
        style={{ borderColor: TOKEN.border }}
      >
        {/* Left panel */}
        <Cell
          bg="grey"
          span="lg:col-span-4"
          className="px-6 py-12 lg:py-16 lg:pl-[8.5%] lg:pr-10"
        >
          <p
            className="mb-3 font-sans text-[11px] uppercase tracking-[0.14em]"
            style={{ color: TOKEN.gold }}
          >
            FAQs
          </p>
          <h2
            id="faq-title"
            className="scroll-mt-24 font-serif text-[2rem] italic leading-tight sm:text-[2.5rem]"
            style={{ color: TOKEN.ink }}
          >
            Frequently Asked Questions
          </h2>
          <p className="mt-4 font-sans text-[14px]" style={{ color: TOKEN.muted }}>
            Something else on your mind?{" "}
            <Link
              href="/contact"
              className="underline underline-offset-4 transition-opacity hover:opacity-70"
              style={{ color: TOKEN.ink }}
            >
              Ask us directly.
            </Link>
          </p>
        </Cell>

        {/* Right: accordion */}
        <Cell span="lg:col-span-8" className="p-0" bg="white">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div
                key={f.q}
                className="border-b last:border-b-0"
                style={{ borderColor: TOKEN.border }}
              >
                <h3>
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-${i}`}
                    className="flex w-full items-center justify-between gap-6 px-6 py-6 text-left lg:px-10"
                  >
                    <span
                      className="font-serif text-[1.2rem] italic leading-snug sm:text-[1.4rem]"
                      style={{ color: TOKEN.ink }}
                    >
                      {f.q}
                    </span>
                    <span
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors"
                      style={{
                        borderColor: isOpen ? TOKEN.ink : TOKEN.border,
                        background:  isOpen ? TOKEN.ink  : "transparent",
                        color:       isOpen ? TOKEN.white : TOKEN.ink,
                      }}
                    >
                      {isOpen ? <Minus size={14} /> : <Plus size={14} />}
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
                        className="max-w-[62ch] px-6 pb-7 font-sans text-[14px] leading-[1.75] lg:px-10"
                        style={{ color: TOKEN.muted }}
                      >
                        {f.a}
                      </p>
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
