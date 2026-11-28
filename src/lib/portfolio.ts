/**
 * ScaleAsh — Portfolio data layer
 *
 * SAMPLE PROJECTS: clients, copy and numbers below are illustrative only.
 * Replace each with a real, approved project before publishing.
 * Set sample: false (or delete the flag) once a project is live and approved.
 * Sample projects are noindexed so they never rank in search results.
 */

export type Project = {
  slug:      string;
  title:     string;
  industry:  string;
  services:  string[];
  year:      string;
  summary:   string;
  challenge: string;
  solution:  string;
  results:   { value: string; label: string }[];
  stack:     string[];
  img:       string;   // e.g. "/images/portfolio/atlas.jpg" — blank shows the tone
  tone:      string;   // fallback background colour when no image is set
  sample?:   boolean;  // true = placeholder; remove once real + approved
};

export const serviceFilters = [
  "Web Development",
  "SEO",
  "Google Ads",
  "Meta Ads",
] as const;

export const projects: Project[] = [
  {
    slug:    "smile-harbor-dental",
    title:   "Smile Harbor Dental",
    industry: "Healthcare",
    year:    "2026",
    services: ["Web Development", "SEO"],
    img:     "",
    tone:    "#AEB8BD",
    sample:  true,
    summary:
      "A complete website rebuild and local SEO programme for a multi-chair dental clinic looking to grow beyond referrals.",
    challenge:
      "The clinic relied almost entirely on word-of-mouth referrals and had no visibility for local treatment searches.",
    solution:
      "We rebuilt the site around treatment-specific landing pages, fixed all local directory listings and launched a monthly content plan targeting high-intent queries.",
    results: [
      { value: "3.2×",  label: "Booked appointments from search" },
      { value: "+212%", label: "Organic traffic in 5 months"     },
      { value: "5 mo",  label: "Time to first measurable result"  },
    ],
    stack: ["Next.js", "Google Search Console", "GA4", "Schema.org"],
  },
  {
    slug:    "atlas-logistics",
    title:   "Atlas Logistics",
    industry: "Logistics",
    year:    "2026",
    services: ["Web Development", "Google Ads"],
    img:     "",
    tone:    "#C4B9A8",
    sample:  true,
    summary:
      "Purpose-built landing pages and a fully restructured Google Ads account for a regional freight company.",
    challenge:
      "Broad, poorly segmented campaigns sent paid traffic to a generic homepage at a high cost per lead with no attribution.",
    solution:
      "We rebuilt the account structure by service and geography, added extensive negative keyword lists and launched single-purpose landing pages for each campaign group.",
    results: [
      { value: "−41%", label: "Cost per lead from Google Ads"  },
      { value: "+64%", label: "Qualified leads within 3 months" },
      { value: "3 mo", label: "Time to reach target CPA"        },
    ],
    stack: ["Next.js", "Google Ads", "Google Tag Manager", "Looker Studio"],
  },
  {
    slug:    "peak-fitness-studio",
    title:   "Peak Fitness Studio",
    industry: "Fitness",
    year:    "2025",
    services: ["SEO", "Meta Ads"],
    img:     "",
    tone:    "#B5BDA9",
    sample:  true,
    summary:
      "Always-on Meta lead campaigns and local SEO for a boutique fitness studio battling seasonal membership dips.",
    challenge:
      "Lead flow was heavily concentrated in January; the other 11 months showed high ad spend with inconsistent return.",
    solution:
      "We built always-on lead campaigns segmented by audience temperature, added retargeting sequences, and tightened local search presence to capture high-intent nearby searches year-round.",
    results: [
      { value: "+120%", label: "Qualified leads year-round" },
      { value: "−28%",  label: "Cost per lead vs. prior year" },
      { value: "90 d",  label: "Time to stabilise lead flow"  },
    ],
    stack: ["Meta Ads Manager", "Google Search Console", "Looker Studio"],
  },
  {
    slug:    "oasis-interiors",
    title:   "Oasis Interiors",
    industry: "Interior Design",
    year:    "2025",
    services: ["Web Development", "Meta Ads"],
    img:     "",
    tone:    "#C9C2B8",
    sample:  true,
    summary:
      "A portfolio-led website with targeted Meta campaigns for a high-end interior design studio.",
    challenge:
      "A strong portfolio of work was hidden behind a slow, hard-to-navigate website that failed to communicate the studio's positioning.",
    solution:
      "We launched a fast, image-led site built to showcase project photography, then promoted hero projects to warm audiences on Meta through carousel and collection formats.",
    results: [
      { value: "2.4×",  label: "Monthly enquiries in 4 months" },
      { value: "−58%",  label: "Page load time improvement"    },
      { value: "4 mo",  label: "Time to result"                 },
    ],
    stack: ["Next.js", "Meta Ads Manager", "GA4", "Cloudinary"],
  },
  {
    slug:    "northgate-realty",
    title:   "Northgate Realty",
    industry: "Real Estate",
    year:    "2025",
    services: ["SEO", "Google Ads"],
    img:     "",
    tone:    "#B4BAC2",
    sample:  true,
    summary:
      "Neighbourhood-level SEO content and focused search campaigns for a regional real estate agency.",
    challenge:
      "The agency had strong listings but was invisible for neighbourhood-specific searches that drive buyer and seller enquiries.",
    solution:
      "We created in-depth neighbourhood guides targeting buyer and seller intent, resolved technical SEO issues, and ran tightly geo-targeted search campaigns.",
    results: [
      { value: "+86%", label: "Organic enquiries in 6 months" },
      { value: "−22%", label: "Cost per lead from Google Ads" },
      { value: "6 mo", label: "Time to target organic traffic" },
    ],
    stack: ["Next.js", "Google Ads", "Google Search Console", "GA4"],
  },
  {
    slug:    "summit-legal",
    title:   "Summit Legal",
    industry: "Professional Services",
    year:    "2024",
    services: ["Web Development", "SEO"],
    img:     "",
    tone:    "#BFB8AD",
    sample:  true,
    summary:
      "A trust-first website redesign and practice-area SEO programme for a boutique law firm.",
    challenge:
      "An outdated website failed to reflect the firm's expertise and did not rank for any of its core practice areas.",
    solution:
      "We redesigned the site around individual practice-area pages with clear calls to action, authoritative content and proper structured data markup.",
    results: [
      { value: "+140%", label: "Organic traffic in 6 months"       },
      { value: "2×",    label: "Contact form submissions per month" },
      { value: "6 mo",  label: "Time to first-page rankings"       },
    ],
    stack: ["Next.js", "Google Search Console", "Schema.org", "GA4"],
  },
];

export const getProject = (slug: string): Project | undefined =>
  projects.find((p) => p.slug === slug);
