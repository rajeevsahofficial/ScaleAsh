"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  TrendingUp,
  Search,
  Target,
  BarChart3,
  Globe2,
  Megaphone,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

import { TOKEN, ease } from "@/lib/brand";
import { Btn } from "./primitives";

/* ─── Design tokens (local, so the file never depends on missing TOKEN keys) ─── */
const gold = "#B8902A";
const cream = "#F7F0E5";
const forest = "#123F38";
const panel = "#EEE7DA";
const line = "rgba(18,63,56,0.22)";
const lineSoft = "rgba(18,63,56,0.12)";
const labelText = "#6B6452"; // AA contrast on #EEE7DA
const subText = "#7A7361";

const ticker = [
  "Web Development",
  "SEO",
  "Google Ads",
  "Meta Ads",
  "Analytics",
  "Conversion Design",
];

const bars = [28, 40, 35, 54, 48, 66, 57, 77, 68, 91, 82, 100];

const services = [
  { icon: Search, name: "Search Engine Optimization", tag: "SEO" },
  { icon: Megaphone, name: "Paid Advertising", tag: "ADS" },
  { icon: BarChart3, name: "Performance Analytics", tag: "DATA" },
];

/* ─── Component ─────────────────────────────────────────────────────────── */
export default function HeroSection() {
  const reduce = useReducedMotion();

  return (
    <>
      <section
        aria-labelledby="hero-heading"
        className="grid grid-cols-1 border-t lg:grid-cols-12"
        style={{ borderColor: TOKEN.border }}
      >
        {/* ── LEFT CONTENT ── */}
        <motion.div
          className="flex min-h-[500px] flex-col justify-center px-6 py-16 sm:px-10 lg:col-span-7 lg:min-h-[660px] lg:pl-[8.5%] lg:pr-16"
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease }}
          style={{
            background:   TOKEN.cream,
            borderRight:  `1px solid ${TOKEN.line}`,
            borderBottom: `1px solid ${TOKEN.line}`,
          }}
        >
          <p
            className="mb-6 inline-flex items-center gap-3 font-sans text-[11px] uppercase tracking-[0.16em]"
            style={{ color: TOKEN.gold }}
          >
            <span className="h-px w-7" style={{ background: TOKEN.gold }} />
            Web Development · SEO · Paid Ads
          </p>

          <h1
            id="hero-heading"
            className="mb-7 max-w-[760px] font-serif text-[2.65rem] italic leading-[1.08] tracking-tight sm:text-[3.5rem] xl:text-[4.35rem]"
            style={{ color: TOKEN.ink }}
          >
            More customers from the web,{" "}
            <span className="not-italic" style={{ color: TOKEN.gold }}>
              not just more traffic.
            </span>
          </h1>

          <p
            className="mb-9 max-w-[46ch] font-sans text-[16px] leading-[1.8]"
            style={{ color: TOKEN.muted }}
          >
            Websites, SEO, Google Ads and Meta Ads for ambitious businesses —
            delivered by one team with one plain-English report.
          </p>

          <div className="flex flex-wrap gap-3">
            <Btn href="#book">Book a free strategy call</Btn>
            <Btn href="/portfolio" variant="outline">
              See our work <ArrowUpRight size={14} aria-hidden />
            </Btn>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <div className="flex -space-x-2" aria-hidden>
              {["R", "A", "G", "D"].map((letter, i) => (
                <span
                  key={letter}
                  className="flex h-8 w-8 items-center justify-center rounded-full border-2 font-serif text-xs"
                  style={{
                    background: i % 2 ? forest : cream,
                    color: i % 2 ? cream : forest,
                    borderColor: TOKEN.cream,
                  }}
                >
                  {letter}
                </span>
              ))}
            </div>
            <p
              className="font-sans text-[11px] uppercase tracking-[0.1em]"
              style={{ color: TOKEN.muted }}
            >
              Trusted by 40+ growing businesses globally
            </p>
          </div>
        </motion.div>

        {/* ── RIGHT VISUAL ── */}
        <div
          className="relative flex min-h-[520px] items-center justify-center overflow-hidden px-6 py-16 pb-20 lg:col-span-5 lg:min-h-[660px] lg:px-10"
          style={{ background: panel }}
        >
          {/* subtle depth: soft gold bloom behind the dashboard */}
          <div
            aria-hidden
            className="pointer-events-none absolute -right-24 -top-24 h-[360px] w-[360px] rounded-full blur-3xl"
            style={{ background: "rgba(184,144,42,0.14)" }}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-32 -left-24 h-[320px] w-[320px] rounded-full blur-3xl"
            style={{ background: "rgba(18,63,56,0.08)" }}
          />

          <motion.div
            className="relative z-10 w-full max-w-[430px]"
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.25, ease }}
          >
            {/* Dashboard heading */}
            <div
              className="flex items-center justify-between border-b pb-5"
              style={{ borderColor: line }}
            >
              <div>
                <div className="flex items-center gap-2">
                  <TrendingUp size={17} color={gold} aria-hidden />
                  <p className="font-serif text-xl" style={{ color: forest }}>
                    Growth Overview
                  </p>
                </div>
                <p
                  className="mt-1 font-sans text-[11px] tracking-wide"
                  style={{ color: labelText }}
                >
                  Digital performance dashboard
                </p>
              </div>

              <span
                className="inline-flex items-center gap-2 border px-3 py-1.5 font-sans text-[10px] tracking-[0.18em]"
                style={{ borderColor: line, color: forest }}
              >
                <span className="relative flex h-1.5 w-1.5" aria-hidden>
                  {!reduce && (
                    <span
                      className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-60"
                      style={{ background: gold }}
                    />
                  )}
                  <span
                    className="relative inline-flex h-1.5 w-1.5 rounded-full"
                    style={{ background: gold }}
                  />
                </span>
                LIVE VIEW
              </span>
            </div>

            {/* Metrics */}
            <div className="grid grid-cols-2 border-b" style={{ borderColor: line }}>
              <MetricCell
                icon={<Globe2 size={15} color={gold} aria-hidden />}
                label="Website traffic"
                value="Organic"
                sub="Search visibility"
                className="py-6 pr-4"
              />
              <MetricCell
                icon={<Target size={15} color={gold} aria-hidden />}
                label="Lead generation"
                value="Qualified"
                sub="Conversion focused"
                className="border-l py-6 pl-5"
                style={{ borderColor: line }}
              />
            </div>

            {/* Performance chart */}
            <div className="py-6">
              <div className="flex items-center justify-between">
                <div>
                  <p
                    className="font-sans text-[10px] uppercase tracking-[0.18em]"
                    style={{ color: labelText }}
                  >
                    Performance strategy
                  </p>
                  <p className="mt-2 font-serif text-2xl" style={{ color: forest }}>
                    Built for growth.
                  </p>
                </div>
                <TrendingUp size={22} color={gold} aria-hidden />
              </div>

              <div
                role="img"
                aria-label="Bar chart showing steady growth from strategy to visibility to conversions"
                className="relative mt-6 flex h-[112px] items-end gap-2 border-b"
                style={{ borderColor: line }}
              >
                <div className="pointer-events-none absolute inset-0 flex flex-col justify-between" aria-hidden>
                  {[0, 1, 2].map((i) => (
                    <div
                      key={i}
                      className="w-full border-t border-dashed"
                      style={{ borderColor: lineSoft }}
                    />
                  ))}
                </div>

                {bars.map((h, i) => (
                  <motion.div
                    key={i}
                    aria-hidden
                    className="relative z-10 flex-1 origin-bottom"
                    initial={reduce ? false : { scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    transition={{ duration: 0.8, delay: 0.5 + i * 0.06, ease }}
                    style={{
                      height: `${h}%`,
                      background: i === bars.length - 1 ? gold : "rgba(18,63,56,0.72)",
                    }}
                  />
                ))}
              </div>

              <div
                className="mt-3 flex justify-between font-sans text-[10px] tracking-[0.14em]"
                style={{ color: subText }}
              >
                <span>STRATEGY</span>
                <span>VISIBILITY</span>
                <span>CONVERSIONS</span>
              </div>
            </div>

            {/* Services */}
            <ul className="space-y-2">
              {services.map(({ icon: Icon, name, tag }) => (
                <li
                  key={tag}
                  className="flex items-center justify-between rounded-lg border px-3.5 py-3 transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-14px_rgba(18,63,56,0.35)]"
                  style={{ background: "#FFFCF6", borderColor: "#EAE3D8" }}
                >
                  <div className="flex items-center gap-3">
                    <span style={{ color: gold }}>
                      <Icon size={15} aria-hidden />
                    </span>
                    <span
                      className="font-sans text-[12px] font-medium"
                      style={{ color: forest }}
                    >
                      {name}
                    </span>
                  </div>
                  <span
                    className="font-sans text-[10px] font-semibold tracking-wider"
                    style={{ color: "#8A7B5C" }}
                  >
                    {tag}
                  </span>
                </li>
              ))}
            </ul>

            {/* Signature */}
            <div
              className="mt-5 flex items-center justify-between border-t pt-4"
              style={{ borderColor: line }}
            >
              <div className="flex items-center gap-2">
                <CheckCircle2 size={14} color={gold} aria-hidden />
                <span className="font-sans text-[12px]" style={{ color: forest }}>
                  One team. One growth strategy.
                </span>
              </div>
              <Sparkles size={15} color={gold} aria-hidden />
            </div>
          </motion.div>

          {/* Corner caption (desktop only, so it never collides with content) */}
          <p
            className="absolute bottom-6 right-8 hidden font-sans text-[10px] uppercase tracking-[0.2em] lg:block"
            style={{ color: labelText }}
          >
            Strategy · Performance · Growth
          </p>
        </div>
      </section>

      <Ticker />
    </>
  );
}

/* ─── Sub-components ────────────────────────────────────────────────────── */
function MetricCell({
  icon,
  label,
  value,
  sub,
  className,
  style,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  sub: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div className={className} style={style}>
      <div className="flex items-center gap-2">
        {icon}
        <span
          className="font-sans text-[10px] uppercase tracking-wider"
          style={{ color: labelText }}
        >
          {label}
        </span>
      </div>
      <p className="mt-3 font-serif text-2xl" style={{ color: forest }}>
        {value}
      </p>
      <p className="mt-1 font-sans text-[11px]" style={{ color: subText }}>
        {sub}
      </p>
    </div>
  );
}

function Ticker() {
  const reduce = useReducedMotion();
  const items = [...ticker, ...ticker, ...ticker, ...ticker];

  return (
    <div
      aria-hidden
      className="relative overflow-hidden border-y py-3"
      style={{ background: TOKEN.ink, borderColor: "rgba(247,240,229,0.08)" }}
    >
      <motion.div
        className="flex w-max items-center gap-10 whitespace-nowrap"
        animate={reduce ? undefined : { x: ["0%", "-50%"] }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
      >
        {items.map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-10 font-sans text-[10px] uppercase tracking-[0.2em]"
            style={{ color: cream }}
          >
            {item}
            <span className="h-1 w-1 rotate-45" style={{ background: gold }} />
          </span>
        ))}
      </motion.div>

      <div
        className="pointer-events-none absolute inset-y-0 left-0 w-24"
        style={{ background: `linear-gradient(90deg, ${TOKEN.ink}, transparent)` }}
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 w-24"
        style={{ background: `linear-gradient(270deg, ${TOKEN.ink}, transparent)` }}
      />
    </div>
  );
}