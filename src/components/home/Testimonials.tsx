"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Pause, Play, Quote } from "lucide-react";
import { TOKEN, BRAND, ease } from "@/lib/brand";

/* ─── Types ───────────────────────────────────────────────────────────────── */
type Testimonial = {
  quote:   string;
  name:    string;
  role:    string;
  company: string;
  service: string;
  result?: string;
  tone:    string;
  sample?: boolean;
};

/* ─── Data ────────────────────────────────────────────────────────────────── */
// SAMPLE DATA — replace each entry with a real, approved testimonial.
// Set sample: false (or remove the flag) once a quote is confirmed.
const testimonials: Testimonial[] = [
  {
    quote:
      "Our old site looked fine but never produced enquiries. The new one is faster, clearer and our front desk now gets booking requests every week.",
    name:    "Dr. Amelia Hart",
    role:    "Practice Owner",
    company: "Smile Harbor Dental",
    service: "Web Development, SEO",
    result:  "3.2× more bookings",
    tone:    "#AEB8BD",
    sample:  true,
  },
  {
    quote:
      "They cut the keywords wasting our budget and sent traffic to pages built for one job. We pay less per lead and the leads are better.",
    name:    "Marcus Lindqvist",
    role:    "Head of Sales",
    company: "Atlas Logistics",
    service: "Google Ads",
    result:  "−41% cost per lead",
    tone:    "#C4B9A8",
    sample:  true,
  },
  {
    quote:
      "The monthly report is the first marketing report I've actually read cover to cover. It tells me what we spent, what came back, and what happens next.",
    name:    "Priya Nair",
    role:    "Founder",
    company: "Peak Fitness Studio",
    service: "Meta Ads, SEO",
    result:  "+120% qualified leads",
    tone:    "#B5BDA9",
    sample:  true,
  },
  {
    quote:
      "Responsive, honest and organised. They told us what we didn't need — which is rare in this industry — and delivered the site on the promised date.",
    name:    "Omar Haddad",
    role:    "Managing Director",
    company: "Oasis Interiors",
    service: "Web Development",
    result:  "Launched in 2 weeks",
    tone:    "#C9C2B8",
    sample:  true,
  },
  {
    quote:
      "One team handling the website, search and ads meant no finger-pointing. When something needed fixing it was fixed the same week.",
    name:    "Sofia Alvarez",
    role:    "Marketing Manager",
    company: "Northgate Realty",
    service: "SEO, Google Ads",
    result:  "One team, one report",
    tone:    "#B4BAC2",
    sample:  true,
  },
];

const DURATION = 8_000; // ms per slide

/* ─── Helpers ─────────────────────────────────────────────────────────────── */
const initials = (n: string) =>
  n
    .replace(/^Dr\.?\s+/i, "")
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("");

function Avatar({ t, size = 56 }: { t: Testimonial; size?: number }) {
  return (
    <span
      aria-hidden
      className="flex shrink-0 items-center justify-center rounded-full font-serif italic"
      style={{
        width:      size,
        height:     size,
        background: t.tone,
        color:      TOKEN.ink,
        fontSize:   size * 0.38,
      }}
    >
      {initials(t.name)}
    </span>
  );
}

/* ─── Component ───────────────────────────────────────────────────────────── */
export default function Testimonials() {
  const reduce     = useReducedMotion();
  const [index,       setIndex]       = useState(0);
  const [dir,         setDir]         = useState(1);
  const [userPaused,  setUserPaused]  = useState(false);
  const [hover,       setHover]       = useState(false);

  const total    = testimonials.length;
  const autoplay = !reduce && !userPaused;
  const running  = autoplay && !hover;

  const go = useCallback(
    (to: number, d?: number) => {
      setDir(d ?? (to >= index ? 1 : -1));
      setIndex((to + total) % total);
    },
    [index, total],
  );
  const next = useCallback(() => go(index + 1,  1), [go, index]);
  const prev = useCallback(() => go(index - 1, -1), [go, index]);

  /* Pause when tab is hidden */
  useEffect(() => {
    const onVis = () => setHover(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  /* ── Empty state ── */
  if (total === 0) {
    return (
      <section aria-labelledby="proof-title">
        <div className="scroll-mt-24 px-6 pb-12 pt-16 sm:pt-20 lg:px-[8.5%]">
          <h2
            id="proof-title"
            className="font-serif text-[2rem] italic sm:text-[2.5rem]"
            style={{ color: TOKEN.ink }}
          >
            What Clients Say
          </h2>
        </div>
        <div
          className="border-b border-t px-6 py-12 lg:px-[8.5%]"
          style={{ borderColor: TOKEN.border, background: TOKEN.white }}
        >
          <p
            className="max-w-lg font-sans text-[15px] leading-relaxed"
            style={{ color: TOKEN.muted }}
          >
            Testimonials from our first clients will appear here. Want to be one?{" "}
            <Link
              href="/contact"
              className="underline underline-offset-4 transition-opacity hover:opacity-70"
              style={{ color: TOKEN.ink }}
            >
              Ask about our founding-client rate.
            </Link>
          </p>
        </div>
      </section>
    );
  }

  const t = testimonials[index];

  /* JSON-LD: only for real (non-sample) testimonials */
  const real = testimonials.filter((x) => !x.sample);
  const jsonLd =
    real.length > 0
      ? {
          "@context": "https://schema.org",
          "@graph": real.map((x) => ({
            "@type":    "Review",
            reviewBody: x.quote,
            author:     { "@type": "Person", name: x.name },
            itemReviewed: {
              "@type": "Organization",
              name:    BRAND.name,
              url:     BRAND.url,
            },
          })),
        }
      : null;

  return (
    <section aria-labelledby="proof-title">
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}

      <div
        className="grid border-t lg:grid-cols-12"
        style={{ borderColor: TOKEN.border }}
      >
        {/* ── Left: title + controls ── */}
        <div
          className="flex flex-col justify-between border-b border-r px-6 py-12 sm:py-16 lg:col-span-4 lg:pl-[8.5%] lg:pr-10"
          style={{
            borderColor: TOKEN.border,
            background:  TOKEN.bg,
          }}
        >
          <div>
            <p
              className="mb-3 font-sans text-[11px] uppercase tracking-[0.14em]"
              style={{ color: TOKEN.gold }}
            >
              Client Voices
            </p>
            <h2
              id="proof-title"
              className="scroll-mt-24 font-serif text-[2rem] italic leading-tight sm:text-[2.5rem]"
              style={{ color: TOKEN.ink }}
            >
              What Clients Say
            </h2>
            <p
              className="mt-3 max-w-[34ch] font-sans text-[14px] leading-relaxed"
              style={{ color: TOKEN.muted }}
            >
              Plain-spoken feedback from the businesses we work with.
            </p>
          </div>

          {/* Controls */}
          <div className="mt-10 flex items-center gap-3 lg:mt-0">
            <p
              className="font-sans text-[13px] tabular-nums"
              style={{ color: TOKEN.muted }}
              aria-live="off"
            >
              {String(index + 1).padStart(2, "0")} /{" "}
              {String(total).padStart(2, "0")}
            </p>

            <div className="flex">
              <button
                onClick={prev}
                aria-label="Previous testimonial"
                className="flex h-10 w-10 items-center justify-center border transition-colors hover:border-[#17171A]"
                style={{ borderColor: TOKEN.border, color: TOKEN.ink }}
              >
                <ArrowLeft size={16} />
              </button>
              <button
                onClick={next}
                aria-label="Next testimonial"
                className="-ml-px flex h-10 w-10 items-center justify-center border transition-colors hover:border-[#17171A]"
                style={{ borderColor: TOKEN.border, color: TOKEN.ink }}
              >
                <ArrowRight size={16} />
              </button>
            </div>

            {!reduce && (
              <button
                onClick={() => setUserPaused((p) => !p)}
                aria-label={
                  userPaused
                    ? "Resume automatic rotation"
                    : "Pause automatic rotation"
                }
                className="flex h-10 w-10 items-center justify-center border transition-colors hover:border-[#17171A]"
                style={{ borderColor: TOKEN.border, color: TOKEN.ink }}
              >
                {userPaused ? <Play size={14} /> : <Pause size={14} />}
              </button>
            )}
          </div>
        </div>

        {/* ── Right: quote carousel ── */}
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Client testimonials"
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
          onFocus={() => setHover(true)}
          onBlur={() => setHover(false)}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") next();
            if (e.key === "ArrowLeft")  prev();
          }}
          className="relative overflow-hidden border-b border-r lg:col-span-8"
          style={{
            borderColor: TOKEN.border,
            background:  TOKEN.white,
          }}
        >
          <div
            className="min-h-[420px] px-6 py-12 sm:min-h-[400px] sm:px-10 lg:min-h-[460px] lg:px-16 lg:py-16"
            aria-live={running ? "off" : "polite"}
          >
            <AnimatePresence mode="wait" custom={dir}>
              <motion.figure
                key={index}
                custom={dir}
                initial={{ opacity: 0, x: reduce ? 0 : dir * 36 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0,   x: reduce ? 0 : dir * -36 }}
                transition={{ duration: 0.42, ease }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.15}
                onDragEnd={(_, info) => {
                  if      (info.offset.x < -60) next();
                  else if (info.offset.x >  60) prev();
                }}
                className="flex h-full cursor-grab flex-col justify-between active:cursor-grabbing"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <Quote
                      size={32}
                      strokeWidth={1.25}
                      style={{ color: TOKEN.gold, opacity: 0.6 }}
                      aria-hidden
                    />
                    {t.sample && (
                      <span
                        className="border px-3 py-1 font-sans text-[10px] uppercase tracking-[0.1em]"
                        style={{ borderColor: TOKEN.border, color: TOKEN.muted }}
                      >
                        Sample
                      </span>
                    )}
                  </div>

                  <blockquote
                    className="mt-6 max-w-[36ch] font-serif text-[1.5rem] italic leading-[1.35] sm:text-[2rem] lg:text-[2.25rem]"
                    style={{ color: TOKEN.ink }}
                  >
                    {t.quote}
                  </blockquote>
                </div>

                <figcaption className="mt-10 flex flex-wrap items-center justify-between gap-x-8 gap-y-5">
                  <span className="flex items-center gap-4">
                    <Avatar t={t} />
                    <span>
                      <span
                        className="block font-sans text-[15px] font-medium"
                        style={{ color: TOKEN.ink }}
                      >
                        {t.name}
                      </span>
                      <span
                        className="block font-sans text-[13px]"
                        style={{ color: TOKEN.muted }}
                      >
                        {t.role}, {t.company}
                      </span>
                    </span>
                  </span>

                  <span className="text-left sm:text-right">
                    {t.result && (
                      <span
                        className="block font-serif text-[1.1rem] italic"
                        style={{ color: TOKEN.gold }}
                      >
                        {t.result}
                      </span>
                    )}
                    <span
                      className="block font-sans text-[11px] uppercase tracking-[0.1em]"
                      style={{ color: TOKEN.muted }}
                    >
                      {t.service}
                    </span>
                  </span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          {/* Progress bar */}
          {autoplay && (
            <div
              className="absolute inset-x-0 bottom-0 h-[2px]"
              style={{ background: `${TOKEN.border}` }}
              aria-hidden
            >
              <span
                key={index}
                onAnimationEnd={next}
                className="block h-full origin-left"
                style={{
                  background:         TOKEN.gold,
                  animation:          `tprog ${DURATION}ms linear forwards`,
                  animationPlayState: running ? "running" : "paused",
                }}
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
