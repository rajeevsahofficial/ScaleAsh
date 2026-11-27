"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Pause, Play, Quote } from "lucide-react";

/* =================== EDIT THIS BLOCK =================== */
type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
  service: string;
  result?: string;
  tone: string; // avatar colour
  sample?: boolean; // true = placeholder; remove the flag once the quote is real and approved
};

// SAMPLE DATA: these are placeholders, not real clients. Replace each with a real, approved
// testimonial. Do not publish invented reviews as genuine; it can mislead visitors and
// breaks advertising and search-engine rules in many countries.
const testimonials: Testimonial[] = [
  {
    quote: "Our old site looked fine but never produced enquiries. The new one is faster, clearer and our front desk now gets booking requests every week.",
    name: "Dr. Amelia Hart", role: "Practice Owner", company: "Smile Harbor Dental",
    service: "Web Development, SEO", result: "3.2x more bookings", tone: "#aeb8bd", sample: true,
  },
  {
    quote: "They cut the keywords that were wasting our budget and sent traffic to pages built for one job. We pay less per lead and the leads are better.",
    name: "Marcus Lindqvist", role: "Head of Sales", company: "Atlas Logistics",
    service: "Google Ads", result: "-41% cost per lead", tone: "#c4b9a8", sample: true,
  },
  {
    quote: "The monthly report is the first marketing report I have actually read. It tells me what we spent, what came back and what happens next.",
    name: "Priya Nair", role: "Founder", company: "Peak Fitness Studio",
    service: "Meta Ads, SEO", result: "+120% qualified leads", tone: "#b5bda9", sample: true,
  },
  {
    quote: "Responsive, honest and organised. They told us what we did not need, which is rare in this industry, and delivered the site on the date promised.",
    name: "Omar Haddad", role: "Managing Director", company: "Oasis Interiors",
    service: "Web Development", result: "Launched in 2 weeks", tone: "#c9c2b8", sample: true,
  },
  {
    quote: "One team handling the website, search and ads meant no finger pointing. When something needed fixing it was fixed the same week.",
    name: "Sofia Alvarez", role: "Marketing Manager", company: "Northgate Realty",
    service: "SEO, Google Ads", result: "One team, one report", tone: "#b4bcc2", sample: true,
  },
];
/* ======================================================= */

const INK = "#1f1f21";
const line = "border-neutral-400/60";
const ease = [0.22, 1, 0.36, 1] as const;
const pad = "px-6 lg:pl-[8.5%]";
const DURATION = 8000;

const initials = (n: string) => n.replace(/^Dr\.?\s+/i, "").split(" ").map((p) => p[0]).slice(0, 2).join("");

function Avatar({ t, size = 56 }: { t: Testimonial; size?: number }) {
  return (
    <span
      aria-hidden
      className="flex shrink-0 items-center justify-center rounded-full font-serif italic"
      style={{ width: size, height: size, background: t.tone, color: INK, fontSize: size * 0.38 }}
    >
      {initials(t.name)}
    </span>
  );
}

export default function Testimonials() {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const [userPaused, setUserPaused] = useState(false);
  const [hover, setHover] = useState(false);
  const total = testimonials.length;
  const autoplay = !reduce && !userPaused;
  const running = autoplay && !hover;

  const go = useCallback((to: number, d?: number) => {
    setDir(d ?? (to >= index ? 1 : -1));
    setIndex((to + total) % total);
  }, [index, total]);
  const next = useCallback(() => go(index + 1, 1), [go, index]);
  const prev = useCallback(() => go(index - 1, -1), [go, index]);

  // pause when the tab is hidden
  useEffect(() => {
    const onVis = () => setHover(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  /* Empty state: shown when no testimonials exist yet */
  if (total === 0) {
    return (
      <section aria-labelledby="proof">
        <div className={`scroll-mt-24 ${pad} pb-12 pt-16 sm:pt-20`}>
          <h2 id="proof" className="font-serif text-[32px] italic sm:text-[38px]" style={{ color: INK }}>What Clients Say</h2>
        </div>
        <div className={`border-b border-t ${line} bg-white ${pad} py-12`}>
          <p className="max-w-lg font-sans text-[16px] leading-relaxed text-neutral-600">
            Testimonials from our first clients will appear here. Want to be one?{" "}
            <Link href="/contact" className="underline underline-offset-4" style={{ color: INK }}>Ask about our founding-client rate.</Link>
          </p>
        </div>
      </section>
    );
  }

  const t = testimonials[index];

  // Review schema only for real (non-sample) testimonials
  const real = testimonials.filter((x) => !x.sample);
  const jsonLd = real.length
    ? {
        "@context": "https://schema.org",
        "@graph": real.map((x) => ({
          "@type": "Review",
          reviewBody: x.quote,
          author: { "@type": "Person", name: x.name },
          itemReviewed: { "@type": "Organization", name: "Your Agency Name" /* TODO */ },
        })),
      }
    : null;

  return (
    <section aria-labelledby="proof">
      <style>{`@keyframes tprog{from{transform:scaleX(0)}to{transform:scaleX(1)}}`}</style>
      {jsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />}

      <div className={`border-t ${line} grid lg:grid-cols-12`}>
        {/* Left: title + controls */}
        <div className={`flex flex-col justify-between border-b border-r ${line} bg-[#e8e5e4] ${pad} py-12 sm:py-16 lg:col-span-4 lg:pr-10`}>
          <div>
            <h2 id="proof" className="scroll-mt-24 font-serif text-[32px] italic leading-tight sm:text-[38px]" style={{ color: INK }}>What Clients Say</h2>
            <p className="mt-3 max-w-[34ch] font-sans text-[15px] leading-relaxed text-neutral-600">
              Plain-spoken feedback from the businesses we work with.
            </p>
          </div>
          <div className="mt-10 flex items-center gap-4 lg:mt-0">
            <p className="font-sans text-[14px] tabular-nums text-neutral-700" aria-live="off">
              {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </p>
            <div className="flex">
              <button onClick={prev} aria-label="Previous testimonial" className={`flex h-12 w-12 items-center justify-center border border-neutral-500 hover:bg-white`}><ArrowLeft size={18} /></button>
              <button onClick={next} aria-label="Next testimonial" className={`-ml-px flex h-12 w-12 items-center justify-center border border-neutral-500 hover:bg-white`}><ArrowRight size={18} /></button>
            </div>
            {!reduce && (
              <button
                onClick={() => setUserPaused((p) => !p)}
                aria-label={userPaused ? "Start automatic rotation" : "Pause automatic rotation"}
                className="flex h-12 w-12 items-center justify-center border border-neutral-500 hover:bg-white"
              >
                {userPaused ? <Play size={16} /> : <Pause size={16} />}
              </button>
            )}
          </div>
        </div>

        {/* Right: quote */}
        <div
          role="region" aria-roledescription="carousel" aria-label="Client testimonials"
          onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
          onFocus={() => setHover(true)} onBlur={() => setHover(false)}
          onKeyDown={(e) => { if (e.key === "ArrowRight") next(); if (e.key === "ArrowLeft") prev(); }}
          className={`relative overflow-hidden border-b border-r ${line} bg-white lg:col-span-8`}
        >
          <div className="min-h-[420px] px-6 py-12 sm:min-h-[400px] sm:px-10 lg:min-h-[460px] lg:px-16 lg:py-16" aria-live={running ? "off" : "polite"}>
            <AnimatePresence mode="wait" custom={dir}>
              <motion.figure
                key={index}
                custom={dir}
                initial={{ opacity: 0, x: reduce ? 0 : dir * 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: reduce ? 0 : dir * -40 }}
                transition={{ duration: 0.45, ease }}
                drag="x" dragConstraints={{ left: 0, right: 0 }} dragElastic={0.2}
                onDragEnd={(_, i) => { if (i.offset.x < -60) next(); else if (i.offset.x > 60) prev(); }}
                className="flex h-full cursor-grab flex-col justify-between active:cursor-grabbing"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Quote size={36} strokeWidth={1.25} className="text-neutral-400" aria-hidden />
                    {t.sample && (
                      <span className="border border-neutral-400 px-3 py-1 font-sans text-[11px] uppercase text-neutral-600">Sample testimonial</span>
                    )}
                  </div>
                  <blockquote className="mt-6 max-w-[34ch] font-serif text-[26px] italic leading-[1.3] sm:text-[34px] lg:text-[38px]" style={{ color: INK }}>
                    {t.quote}
                  </blockquote>
                </div>

                <figcaption className="mt-10 flex flex-wrap items-center justify-between gap-x-8 gap-y-5">
                  <span className="flex items-center gap-4">
                    <Avatar t={t} />
                    <span>
                      <span className="block font-sans text-[16px] font-medium" style={{ color: INK }}>{t.name}</span>
                      <span className="block font-sans text-[14px] text-neutral-600">{t.role}, {t.company}</span>
                    </span>
                  </span>
                  <span className="text-left sm:text-right">
                    {t.result && <span className="block font-serif text-[20px] italic" style={{ color: INK }}>{t.result}</span>}
                    <span className="block font-sans text-[13px] uppercase text-neutral-600">{t.service}</span>
                  </span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          {/* Progress bar */}
          {autoplay && (
            <div className="absolute inset-x-0 bottom-0 h-[2px] bg-neutral-200" aria-hidden>
              <span
                key={index}
                onAnimationEnd={next}
                className="block h-full origin-left"
                style={{ background: INK, animation: `tprog ${DURATION}ms linear forwards`, animationPlayState: running ? "running" : "paused" }}
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}