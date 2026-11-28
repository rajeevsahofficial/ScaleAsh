"use client";

/**
 * ScaleAsh — shared homepage primitives.
 * Btn, Cell, TextCell, ImageCell, SectionTitle, Divider
 * These are intentionally small and composable — not a UI library.
 */

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { TOKEN, ease } from "@/lib/brand";

/* ─── Button ──────────────────────────────────────────────────────────────── */
interface BtnProps {
  href?:     string;
  children:  React.ReactNode;
  type?:     "submit";
  disabled?: boolean;
  variant?:  "solid" | "outline" | "ghost";
  size?:     "sm" | "md";
  className?: string;
}

export function Btn({
  href,
  children,
  type,
  disabled,
  variant = "solid",
  size = "md",
  className = "",
}: BtnProps) {
  const pad   = size === "sm" ? "px-5 py-[11px] text-[13px]" : "px-7 py-[14px] text-[14px]";
  const base  = `group relative inline-flex items-center gap-2 overflow-hidden font-sans uppercase tracking-[0.06em] transition-opacity focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50 ${pad} ${className}`;

  const solid = {
    className: `${base} text-white`,
    style:     { background: TOKEN.ink },
  };
  const outline = {
    className: `${base} border text-[${TOKEN.ink}]`,
    style:     { borderColor: TOKEN.border, color: TOKEN.ink },
  };
  const ghost = {
    className: `${base} text-[${TOKEN.ink}] underline underline-offset-4 hover:opacity-70`,
    style:     { color: TOKEN.ink },
  };

  const { className: cls, style } =
    variant === "outline" ? outline : variant === "ghost" ? ghost : solid;

  const inner = (
    <>
      {variant === "solid" && (
        <span
          aria-hidden
          className="absolute inset-0 origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100"
          style={{ background: TOKEN.gold }}
        />
      )}
      {variant === "outline" && (
        <span
          aria-hidden
          className="absolute inset-0 origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100"
          style={{ background: TOKEN.goldLight }}
        />
      )}
      <span className="relative inline-flex items-center gap-2">{children}</span>
    </>
  );

  return href ? (
    <Link href={href} className={cls} style={style}>
      {inner}
    </Link>
  ) : (
    <button type={type} disabled={disabled} className={cls} style={style}>
      {inner}
    </button>
  );
}

/* ─── Cell ────────────────────────────────────────────────────────────────── */
interface CellProps {
  span?:      string;
  bg?:        "white" | "grey" | "ink" | "gold";
  i?:         number;
  className?: string;
  children?:  React.ReactNode;
  style?:     React.CSSProperties;
}

export function Cell({
  span      = "",
  bg        = "white",
  i         = 0,
  className = "",
  children,
  style,
}: CellProps) {
  const reduce = useReducedMotion();

  const bgMap: Record<string, string> = {
    white: TOKEN.white,
    grey:  TOKEN.bg,
    ink:   TOKEN.ink,
    gold:  TOKEN.goldLight,
  };

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: (i % 4) * 0.07, ease }}
      className={`relative overflow-hidden border-b border-r ${span} ${className}`}
      style={{ background: bgMap[bg], borderColor: TOKEN.border, ...style }}
    >
      {children}
    </motion.div>
  );
}

/* ─── Cell height presets ─────────────────────────────────────────────────── */
export const rowH = "min-h-[300px] sm:min-h-[340px] lg:h-[380px]";

/* ─── TextCell ────────────────────────────────────────────────────────────── */
interface TextCellProps {
  span:    string;
  cat?:    string;
  title:   string;
  text?:   string;
  href:    string;
  cta?:    string;
  i?:      number;
  bg?:     "white" | "grey";
}

export function TextCell({
  span,
  cat,
  title,
  text,
  href,
  cta = "Discover more",
  i,
  bg = "white",
}: TextCellProps) {
  return (
    <Cell span={span} i={i} bg={bg} className={`${rowH} flex flex-col justify-center px-7 py-9 lg:px-8`}>
      {cat && (
        <p className="mb-4 font-sans text-[11px] uppercase tracking-[0.12em]" style={{ color: TOKEN.gold }}>
          {cat}
        </p>
      )}
      <h3
        className="mb-4 font-serif text-[1.6rem] italic leading-[1.2] tracking-tight sm:text-[1.9rem]"
        style={{ color: TOKEN.ink }}
      >
        {title}
      </h3>
      {text && (
        <p className="mb-6 max-w-[32ch] font-sans text-[14px] leading-relaxed" style={{ color: TOKEN.muted }}>
          {text}
        </p>
      )}
      <div>
        <Btn href={href} size="sm">
          {cta} <ArrowUpRight size={13} className="relative" />
        </Btn>
      </div>
    </Cell>
  );
}

/* ─── ImageCell ───────────────────────────────────────────────────────────── */
interface ImageCellProps {
  span:       string;
  img:        string;
  tone:       string;
  alt:        string;
  i?:         number;
  className?: string;
  priority?:  boolean;
}

export function ImageCell({
  span,
  img,
  tone,
  alt,
  i,
  className = rowH,
  priority,
}: ImageCellProps) {
  const reduce = useReducedMotion();
  return (
    <Cell span={span} i={i} className={className} bg="white">
      <motion.div
        className="absolute inset-0"
        style={{ background: tone }}
        role={img ? undefined : "img"}
        aria-label={img ? undefined : alt}
        whileHover={reduce ? undefined : { scale: 1.04 }}
        transition={{ duration: 0.8, ease }}
      >
        {img && (
          <Image
            src={img}
            alt={alt}
            fill
            priority={priority}
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="object-cover"
          />
        )}
      </motion.div>
    </Cell>
  );
}

/* ─── Empty filler cell ───────────────────────────────────────────────────── */
export function Empty({ span }: { span: string }) {
  return (
    <div
      className={`hidden border-b border-r lg:block ${span} ${rowH}`}
      style={{ background: TOKEN.bg, borderColor: TOKEN.border }}
    />
  );
}

/* ─── SectionTitle ────────────────────────────────────────────────────────── */
interface SectionTitleProps {
  id:        string;
  eyebrow?:  string;
  children:  React.ReactNode;
  sub?:      string;
  center?:   boolean;
}

export function SectionTitle({
  id,
  eyebrow,
  children,
  sub,
  center = false,
}: SectionTitleProps) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      id={id}
      className={`scroll-mt-24 px-6 pb-12 pt-16 sm:pt-20 lg:px-[8.5%] ${center ? "text-center" : ""}`}
      initial={reduce ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, ease }}
    >
      {eyebrow && (
        <p
          className="mb-3 font-sans text-[11px] uppercase tracking-[0.14em]"
          style={{ color: TOKEN.gold }}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className="font-serif text-[2rem] italic leading-tight tracking-tight sm:text-[2.5rem]"
        style={{ color: TOKEN.ink }}
      >
        {children}
      </h2>
      {sub && (
        <p
          className="mt-3 max-w-[52ch] font-sans text-[15px] leading-relaxed"
          style={{ color: TOKEN.muted }}
        >
          {sub}
        </p>
      )}
    </motion.div>
  );
}

/* ─── Rule / section divider ──────────────────────────────────────────────── */
export function Rule() {
  return <div className="h-px w-full" style={{ background: TOKEN.border }} />;
}
