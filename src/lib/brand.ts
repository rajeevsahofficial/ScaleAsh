/**
 * ScaleAsh — single source of truth for brand constants.
 */

export const BRAND = {
  name:     "ScaleAsh",
  tagline:  "Scale Your Digital Presence",
  blurb:    "Websites, SEO and paid advertising for ambitious businesses — delivered by one team with one report.",
  url:      process.env.NEXT_PUBLIC_SITE_URL ?? "https://scaleash.com",
  email:    "hello@scaleash.com",
  phone:    "+1 (800) 000-0000",
  address:  "One World Trade Center, Suite 8500, New York, NY 10007",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_URL ?? "https://wa.me/18000000000",
  calendly: process.env.NEXT_PUBLIC_CALENDLY_URL ?? "https://calendly.com/scaleash/30min",
  tawkSrc:  process.env.NEXT_PUBLIC_TAWK_SRC     ?? "",
} as const;

/**
 * ScaleAsh design tokens.
 *
 * Homepage palette (panel / cream / forest / gold) is the warm-green system
 * used by HeroSection and ServicesSection.  Every other section adopts it.
 *
 * Navbar, Footer and non-homepage pages use the neutral system
 * (ink / bg / white / muted / border).
 */
export const TOKEN = {
  // ── Neutral system (Navbar, Footer, non-homepage pages) ────────────────
  ink:       "#17171A",   // near-black body text
  bg:        "#ECEAE7",   // greige page background
  white:     "#FFFFFF",
  muted:     "#6B6B72",   // neutral muted text
  border:    "rgba(90,85,80,0.28)",

  // ── Homepage warm palette ───────────────────────────────────────────────
  panel:     "#EEE7DA",   // primary warm background (most sections)
  cream:     "#F7F0E5",   // lighter warm surface (carousel, form bg)
  forest:    "#123F38",   // primary heading / icon colour
  gold:      "#B8902A",   // accent — eyebrows, rules, CTAs
  goldLight: "#F5EDD5",   // gold tint for hover fills

  // ── Panel text colours (AA on panel + cream) ────────────────────────────
  label:     "#6B6452",   // body / muted text on warm backgrounds
  sub:       "#7A7361",   // lighter caption text

  // ── Panel border / rule ─────────────────────────────────────────────────
  line:      "rgba(18,63,56,0.20)",   // border between cells
  lineSoft:  "rgba(18,63,56,0.10)",   // dashed chart lines / watermarks
} as const;

export const ease = [0.22, 1, 0.36, 1] as const;
