/**
 * ScaleAsh — FAQ data
 * Kept in a pure data module so it can be imported from both
 * server components (Hero.tsx JSON-LD) and client components (FaqSection.tsx).
 */

export type Faq = { q: string; a: string };

export const faqs: Faq[] = [
  {
    q: "How long does a website take?",
    a: "A typical 5-page business website launches in about two weeks once we have your content and approvals. Larger or more complex sites are scoped in detail on our first call.",
  },
  {
    q: "How long until SEO shows results?",
    a: "SEO is a compounding channel. Most sites see meaningful movement in 3–4 months, with strong traffic growth by month 6–9, depending on competition and your starting point.",
  },
  {
    q: "Do I need a long-term contract?",
    a: "No. Websites are one-time projects. SEO and ad management run month to month — you can pause or cancel at the end of any billing period.",
  },
  {
    q: "Who owns the website and ad accounts?",
    a: "You own everything. Your domain, website, analytics and ad accounts are set up in your name and remain yours unconditionally, regardless of whether you stay with us.",
  },
  {
    q: "What ad budget should I set?",
    a: "It depends on your market, goals and competitive landscape. We recommend a starting budget on the first call and adjust it monthly based on real cost-per-lead data.",
  },
  {
    q: "Which industries do you work with?",
    a: "We specialise in service businesses: healthcare, legal, real estate, logistics, fitness, hospitality and professional services. We also work with select e-commerce brands.",
  },
  {
    q: "Can you manage our existing website or ad accounts?",
    a: "Yes. We can audit and take over management of existing sites, Google Ads or Meta Ads accounts. We start with an audit so you know exactly what you're inheriting.",
  },
];
