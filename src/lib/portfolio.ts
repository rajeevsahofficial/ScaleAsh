export type Project = {
  slug: string;
  title: string;
  industry: string;
  services: string[];
  year: string;
  summary: string;
  challenge: string;
  solution: string;
  results: { value: string; label: string }[];
  stack: string[];
  img: string;   // e.g. "/images/portfolio/atlas.jpg"; empty shows the tone
  tone: string;
  sample?: boolean; // true = placeholder. Remove once the project is real and approved.
};

export const serviceFilters = ["Web Development", "SEO", "Google Ads", "Meta Ads"];

/*
  SAMPLE PROJECTS: placeholders only. The clients, copy and numbers are invented.
  Replace each with a real, approved project and delete `sample: true`.
  Sample projects are marked noindex so they never appear in search results.
*/
export const projects: Project[] = [
  {
    slug: "smile-harbor-dental", title: "Smile Harbor Dental", industry: "Healthcare", year: "2026",
    services: ["Web Development", "SEO"], img: "", tone: "#aeb8bd", sample: true,
    summary: "A new website and local SEO programme for a multi-chair dental clinic.",
    challenge: "The clinic relied on referrals and had no visibility for local treatment searches.",
    solution: "We rebuilt the site around treatment pages, fixed local listings and published a monthly content plan.",
    results: [{ value: "3.2x", label: "Booked appointments" }, { value: "+212%", label: "Organic traffic" }, { value: "5 mo", label: "Time to result" }],
    stack: ["Next.js", "Search Console", "GA4"],
  },
  {
    slug: "atlas-logistics", title: "Atlas Logistics", industry: "Logistics", year: "2026",
    services: ["Web Development", "Google Ads"], img: "", tone: "#c4b9a8", sample: true,
    summary: "Landing pages and a restructured Google Ads account for a freight company.",
    challenge: "Broad campaigns sent paid traffic to a generic homepage at a high cost per lead.",
    solution: "We rebuilt the account structure, added negative keywords and launched single-purpose landing pages.",
    results: [{ value: "-41%", label: "Cost per lead" }, { value: "+64%", label: "Qualified leads" }, { value: "3 mo", label: "Time to result" }],
    stack: ["Next.js", "Google Ads", "Tag Manager"],
  },
  {
    slug: "peak-fitness-studio", title: "Peak Fitness Studio", industry: "Fitness", year: "2025",
    services: ["SEO", "Meta Ads"], img: "", tone: "#b5bda9", sample: true,
    summary: "Always-on Meta lead campaigns and local SEO for a boutique studio.",
    challenge: "Seasonal memberships and inconsistent lead flow outside of January.",
    solution: "We built always-on lead campaigns with retargeting and tightened local search presence.",
    results: [{ value: "+120%", label: "Qualified leads" }, { value: "-28%", label: "Cost per lead" }, { value: "90 days", label: "Time to result" }],
    stack: ["Meta Ads Manager", "Search Console", "Looker Studio"],
  },
  {
    slug: "oasis-interiors", title: "Oasis Interiors", industry: "Interior design", year: "2025",
    services: ["Web Development", "Meta Ads"], img: "", tone: "#c9c2b8", sample: true,
    summary: "A portfolio-led website with Meta campaigns for an interior design studio.",
    challenge: "A strong portfolio was hidden behind a slow, hard-to-navigate website.",
    solution: "We launched a fast, image-led site and promoted projects to high-intent audiences.",
    results: [{ value: "2.4x", label: "Monthly enquiries" }, { value: "-58%", label: "Page load time" }, { value: "4 mo", label: "Time to result" }],
    stack: ["Next.js", "Meta Ads Manager", "GA4"],
  },
  {
    slug: "northgate-realty", title: "Northgate Realty", industry: "Real estate", year: "2025",
    services: ["SEO", "Google Ads"], img: "", tone: "#b4bcc2", sample: true,
    summary: "Neighbourhood SEO pages and search ads for a regional agency.",
    challenge: "Listings were strong but the agency was invisible for neighbourhood-level searches.",
    solution: "We created neighbourhood guides, cleaned up technical SEO and ran focused search campaigns.",
    results: [{ value: "+86%", label: "Organic enquiries" }, { value: "-22%", label: "Cost per lead" }, { value: "6 mo", label: "Time to result" }],
    stack: ["Next.js", "Google Ads", "Search Console"],
  },
  {
    slug: "summit-legal", title: "Summit Legal", industry: "Professional services", year: "2024",
    services: ["Web Development", "SEO"], img: "", tone: "#bfb8ad", sample: true,
    summary: "A trust-first website and practice-area SEO for a small law firm.",
    challenge: "An outdated site that did not reflect the firm's expertise or rank for its practice areas.",
    solution: "We redesigned around practice-area pages with clear calls to action and proper structured data.",
    results: [{ value: "+140%", label: "Organic traffic" }, { value: "2x", label: "Contact form submissions" }, { value: "6 mo", label: "Time to result" }],
    stack: ["Next.js", "Search Console", "Schema.org"],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);