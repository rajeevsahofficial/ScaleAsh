"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, TrendingUp, Clock, Unlock, Users } from "lucide-react";
import { TOKEN, ease } from "@/lib/brand";
import { Btn, Cell, ImageCell } from "./primitives";

/* ─── Data ────────────────────────────────────────────────────────────────── */
const highlights = [
  { icon: Clock,     big: "2 Weeks",   small: "Typical website launch" },
  { icon: TrendingUp, big: "Monthly",  small: "Plain-English reporting" },
  { icon: Unlock,    big: "No Lock-in", small: "Cancel ads & SEO anytime" },
  { icon: Users,     big: "One Team",  small: "Web, SEO and paid ads" },
] as const;
const ticker = ["Web Development", "SEO", "Google Ads", "Meta Ads", "Analytics", "Conversion Design"];

const gold = "#B8902A";
const cream = "#F7F0E5";
/* ─── Component ───────────────────────────────────────────────────────────── */
export default function HeroSection() {
  const reduce = useReducedMotion();

  return (
    <>
      {/* ── Main headline grid ── */}
      <div
        className="grid grid-cols-1 border-t lg:grid-cols-12"
        style={{ borderColor: TOKEN.border }}
      >
        {/* Copy column */}
        <motion.div
          className="flex min-h-[480px] flex-col justify-center px-6 py-16 lg:col-span-7 lg:min-h-[600px] lg:pl-[8.5%] lg:pr-20"
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease }}
          style={{
            background: TOKEN.white,
            borderRight: `1px solid ${TOKEN.border}`,
            borderBottom: `1px solid ${TOKEN.border}`,
          }}
        >
          {/* Eyebrow */}
          <motion.p
            className="mb-5 inline-flex items-center gap-2 font-sans text-[11px] uppercase tracking-[0.14em]"
            style={{ color: TOKEN.gold }}
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <span
              className="inline-block h-[1px] w-6"
              style={{ background: TOKEN.gold }}
            />
            Web Development · SEO · Paid Ads
          </motion.p>

          {/* Headline */}
          <motion.h1
            className="mb-6 font-serif text-[2.6rem] italic leading-[1.07] tracking-tight sm:text-[3.4rem] xl:text-[4.2rem]"
            style={{ color: TOKEN.ink }}
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.9, ease }}
          >
            More customers from the web,{" "}
            <span
              className="relative not-italic"
              style={{ color: TOKEN.gold }}
            >
              not just more traffic.
            </span>
          </motion.h1>

          {/* Sub */}
          <motion.p
            className="mb-9 max-w-[46ch] font-sans text-[16px] leading-[1.75]"
            style={{ color: TOKEN.muted }}
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.7 }}
          >
            Websites, SEO, Google Ads and Meta Ads for ambitious businesses —
            delivered by one team with one plain-English report.
          </motion.p>

          {/* CTAs */}
          <motion.div
            className="flex flex-wrap gap-3"
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            <Btn href="#book">
              Book a free strategy call
            </Btn>
            <Btn href="/portfolio" variant="outline">
              See our work <ArrowUpRight size={14} className="relative" />
            </Btn>
          </motion.div>

          {/* Trust micro-line */}
          <motion.p
            className="mt-7 font-sans text-[12px] uppercase tracking-[0.1em]"
            style={{ color: TOKEN.muted }}
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.5 }}
          >
            Trusted by 40+ growing businesses globally
          </motion.p>
        </motion.div>

        {/* Hero visual */}
        <ImageCell
          span="lg:col-span-5"
          img=""
          tone="#C8BFB0"
          alt="ScaleAsh featured project"
          className="min-h-[300px] lg:min-h-[600px]"
          priority
        />
      </div>

        <Ticker />

      {/* ── Stat strip ── */}
      <div
        className="grid grid-cols-2 lg:grid-cols-4"
        style={{ borderColor: TOKEN.border }}
      >
        {highlights.map((h, i) => {
          const Icon = h.icon;
          return (
            <Cell
              key={h.big}
              i={i}
              bg={i % 2 === 0 ? "white" : "grey"}
              className="px-6 py-8 lg:px-10"
            >
              <Icon
                size={18}
                className="mb-3 opacity-40"
                style={{ color: TOKEN.ink }}
              />
              <p
                className="font-serif text-[1.75rem] italic leading-tight sm:text-[2rem]"
                style={{ color: TOKEN.ink }}
              >
                {h.big}
              </p>
              <p
                className="mt-1 font-sans text-[13px]"
                style={{ color: TOKEN.muted }}
              >
                {h.small}
              </p>
            </Cell>
          );
        })}
      </div>
    </>
  );
}


function Ticker() {
  const reduce = useReducedMotion();
  const items = [...ticker, ...ticker, ...ticker, ...ticker];
  return (
    <div
      className="relative overflow-hidden border-y py-3"
      style={{ background: TOKEN.ink, borderColor: "rgba(247,240,229,0.08)" }}
    >
      <motion.div
        className="flex w-max items-center gap-10 whitespace-nowrap"
        animate={reduce ? undefined : { x: ["0%", "-50%"] }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
      >
        {items.map((t, i) => (
          <span key={i} className="flex items-center gap-10 font-sans text-[10px] uppercase tracking-[0.2em]" style={{ color: cream }}>
            {t}
            <span className="h-1 w-1 rotate-45" style={{ background: gold }} />
          </span>
        ))}
      </motion.div>
      {/* edge fades */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24" style={{ background: `linear-gradient(90deg, ${TOKEN.ink}, transparent)` }} />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24" style={{ background: `linear-gradient(270deg, ${TOKEN.ink}, transparent)` }} />
    </div>
  );
}