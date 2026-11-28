/**
 * ScaleAsh — single source of truth for brand constants.
 * Update this file to propagate changes across every component.
 */

export const BRAND = {
  name:      "ScaleAsh",
  tagline:   "Scale Your Digital Presence",
  blurb:
    "Websites, SEO and paid advertising for ambitious businesses — delivered by one team with one report.",
  url:       process.env.NEXT_PUBLIC_SITE_URL ?? "https://scaleash.com",
  email:     "hello@scaleash.com",
  phone:     "+1 (800) 000-0000",
  address:   "One World Trade Center, Suite 8500, New York, NY 10007",
  whatsapp:  process.env.NEXT_PUBLIC_WHATSAPP_URL ?? "https://wa.me/18000000000",
  calendly:  process.env.NEXT_PUBLIC_CALENDLY_URL  ?? "https://calendly.com/scaleash/30min",
  tawkSrc:   process.env.NEXT_PUBLIC_TAWK_SRC      ?? "",
} as const;

/** Shared design tokens — keep in sync with globals.css */
export const TOKEN = {
  ink:        "#17171A",
  bg:         "#ECEAE7",
  white:      "#FFFFFF",
  gold:       "#B8902A",
  goldLight:  "#F5EDD5",
  muted:      "#6B6B72",
  border:     "rgba(90, 85, 80, 0.28)",
} as const;

export const ease = [0.22, 1, 0.36, 1] as const;
