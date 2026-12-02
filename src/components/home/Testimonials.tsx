"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Pause, Play, Quote } from "lucide-react";
import { TOKEN, BRAND, ease } from "@/lib/brand";

type Testimonial = {
  quote: string; name: string; role: string; company: string;
  service: string; result?: string; tone: string; sample?: boolean;
};

const testimonials: Testimonial[] = [
  { quote: "Our old site looked fine but never produced enquiries. The new one is faster, clearer and our front desk now gets booking requests every week.", name: "Dr. Amelia Hart", role: "Practice Owner", company: "Smile Harbor Dental", service: "Web Development, SEO", result: "3.2× more bookings", tone: "#C4BDB4", sample: true },
  { quote: "They cut the keywords wasting our budget and sent traffic to pages built for one job. We pay less per lead and the leads are better.", name: "Marcus Lindqvist", role: "Head of Sales", company: "Atlas Logistics", service: "Google Ads", result: "−41% cost per lead", tone: "#C0B8A8", sample: true },
  { quote: "The monthly report is the first marketing report I've actually read cover to cover. It tells me what we spent, what came back, and what happens next.", name: "Priya Nair", role: "Founder", company: "Peak Fitness Studio", service: "Meta Ads, SEO", result: "+120% qualified leads", tone: "#B8BEAE", sample: true },
  { quote: "Responsive, honest and organised. They told us what we didn't need — which is rare in this industry — and delivered the site on the promised date.", name: "Omar Haddad", role: "Managing Director", company: "Oasis Interiors", service: "Web Development", result: "Launched in 2 weeks", tone: "#C5BFB6", sample: true },
  { quote: "One team handling the website, search and ads meant no finger-pointing. When something needed fixing it was fixed the same week.", name: "Sofia Alvarez", role: "Marketing Manager", company: "Northgate Realty", service: "SEO, Google Ads", result: "One team, one report", tone: "#B8BEBC", sample: true },
];

const DURATION = 8_000;
const initials = (n: string) => n.replace(/^Dr\.?\s+/i,"").split(" ").map(p=>p[0]).slice(0,2).join("");

function Avatar({ t, size = 48 }: { t: Testimonial; size?: number }) {
  return (
    <span
      aria-hidden
      className="flex shrink-0 items-center justify-center rounded-full border font-serif italic"
      style={{ width: size, height: size, background: t.tone, color: TOKEN.forest, fontSize: size * 0.36, borderColor: TOKEN.line }}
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
  const running  = autoplay && !hover;

  const go = useCallback((to: number, d?: number) => {
    setDir(d ?? (to >= index ? 1 : -1));
    setIndex((to + total) % total);
  }, [index, total]);
  const next = useCallback(() => go(index + 1,  1), [go, index]);
  const prev = useCallback(() => go(index - 1, -1), [go, index]);

  useEffect(() => {
    const onVis = () => setHover(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  if (total === 0) return null;

  const t = testimonials[index];
  const real = testimonials.filter(x => !x.sample);
  const jsonLd = real.length > 0 ? { "@context":"https://schema.org","@graph":real.map(x=>({ "@type":"Review",reviewBody:x.quote,author:{"@type":"Person",name:x.name},itemReviewed:{"@type":"Organization",name:BRAND.name,url:BRAND.url} })) } : null;

  return (
    <section
      aria-labelledby="proof-title"
      className="border-t"
      style={{ borderColor: TOKEN.line, background: TOKEN.panel }}
    >
      {jsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />}

      {/* Section header */}
      <div className="px-5 pb-10 pt-14 sm:px-8 sm:pt-16 lg:px-[8.5%] lg:pt-20">
        <p className="mb-3 font-sans text-[11px] font-semibold uppercase tracking-[0.18em]" style={{ color: TOKEN.gold }}>
          Client Voices
        </p>
        <h2
          id="proof-title"
          className="font-serif text-[2rem] italic leading-tight sm:text-[2.5rem] lg:text-[2.75rem]"
          style={{ color: TOKEN.forest }}
        >
          What Clients Say
        </h2>
        <p className="mt-3 max-w-[48ch] font-sans text-[14px] leading-relaxed sm:text-[15px]" style={{ color: TOKEN.label }}>
          Plain-spoken feedback from the businesses we work with.
        </p>
      </div>

      {/* Carousel */}
      <div className="border-t" style={{ borderColor: TOKEN.line }}>
        <div className="grid lg:grid-cols-12">

          {/* Controls column */}
          <div
            className="flex items-center justify-between gap-4 border-b border-r px-5 py-6 sm:px-8 lg:col-span-2 lg:flex-col lg:items-start lg:justify-between lg:py-10"
            style={{ borderColor: TOKEN.line, background: TOKEN.panel }}
          >
            <p
              className="font-sans text-[12px] tabular-nums"
              style={{ color: TOKEN.label }}
              aria-live="off"
            >
              {String(index + 1).padStart(2,"0")} / {String(total).padStart(2,"0")}
            </p>
            <div className="flex gap-0">
              <button
                onClick={prev}
                aria-label="Previous testimonial"
                className="flex h-9 w-9 items-center justify-center border transition-colors hover:bg-[#E0D8CC] sm:h-10 sm:w-10"
                style={{ borderColor: TOKEN.line, color: TOKEN.forest }}
              >
                <ArrowLeft size={15} />
              </button>
              <button
                onClick={next}
                aria-label="Next testimonial"
                className="-ml-px flex h-9 w-9 items-center justify-center border transition-colors hover:bg-[#E0D8CC] sm:h-10 sm:w-10"
                style={{ borderColor: TOKEN.line, color: TOKEN.forest }}
              >
                <ArrowRight size={15} />
              </button>
              {!reduce && (
                <button
                  onClick={() => setUserPaused(p => !p)}
                  aria-label={userPaused ? "Resume rotation" : "Pause rotation"}
                  className="-ml-px flex h-9 w-9 items-center justify-center border transition-colors hover:bg-[#E0D8CC] sm:h-10 sm:w-10"
                  style={{ borderColor: TOKEN.line, color: TOKEN.forest }}
                >
                  {userPaused ? <Play size={13} /> : <Pause size={13} />}
                </button>
              )}
            </div>
          </div>

          {/* Quote area */}
          <div
            role="region"
            aria-roledescription="carousel"
            aria-label="Client testimonials"
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
            onFocus={() => setHover(true)}
            onBlur={() => setHover(false)}
            onKeyDown={e => { if (e.key==="ArrowRight") next(); if (e.key==="ArrowLeft") prev(); }}
            className="relative overflow-hidden border-b border-r lg:col-span-10"
            style={{ borderColor: TOKEN.line, background: TOKEN.cream }}
          >
            <div
              className="min-h-[380px] px-5 py-10 sm:min-h-[360px] sm:px-8 sm:py-12 lg:min-h-[400px] lg:px-14 lg:py-14"
              aria-live={running ? "off" : "polite"}
            >
              <AnimatePresence mode="wait" custom={dir}>
                <motion.figure
                  key={index}
                  custom={dir}
                  initial={{ opacity: 0, x: reduce ? 0 : dir * 28 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: reduce ? 0 : dir * -28 }}
                  transition={{ duration: 0.42, ease }}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.15}
                  onDragEnd={(_, info) => { if (info.offset.x < -60) next(); else if (info.offset.x > 60) prev(); }}
                  className="flex h-full cursor-grab flex-col justify-between active:cursor-grabbing"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <Quote size={26} strokeWidth={1.25} style={{ color: TOKEN.gold, opacity: 0.5 }} aria-hidden />
                      {t.sample && (
                        <span className="border px-2 py-0.5 font-sans text-[10px] uppercase tracking-[0.1em]" style={{ borderColor: TOKEN.line, color: TOKEN.label }}>
                          Sample
                        </span>
                      )}
                    </div>
                    <blockquote
                      className="mt-5 max-w-[36ch] font-serif text-[1.35rem] italic leading-[1.4] sm:text-[1.65rem] lg:text-[1.9rem]"
                      style={{ color: TOKEN.forest }}
                    >
                      {t.quote}
                    </blockquote>
                  </div>

                  <figcaption className="mt-8 flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
                    <span className="flex items-center gap-3 sm:gap-4">
                      <Avatar t={t} size={44} />
                      <span>
                        <span className="block font-sans text-[13px] font-semibold sm:text-[14px]" style={{ color: TOKEN.forest }}>{t.name}</span>
                        <span className="block font-sans text-[12px]" style={{ color: TOKEN.label }}>{t.role}, {t.company}</span>
                      </span>
                    </span>
                    <span className="text-left sm:text-right">
                      {t.result && <span className="block font-serif text-[1rem] italic" style={{ color: TOKEN.gold }}>{t.result}</span>}
                      <span className="block font-sans text-[10px] font-semibold uppercase tracking-[0.12em]" style={{ color: TOKEN.label }}>{t.service}</span>
                    </span>
                  </figcaption>
                </motion.figure>
              </AnimatePresence>
            </div>

            {/* Progress bar */}
            {autoplay && (
              <div className="absolute inset-x-0 bottom-0 h-[2px]" style={{ background: TOKEN.line }} aria-hidden>
                <span
                  key={index}
                  onAnimationEnd={next}
                  className="block h-full origin-left"
                  style={{ background: TOKEN.gold, animation: `tprog ${DURATION}ms linear forwards`, animationPlayState: running ? "running" : "paused" }}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
