import type { Metadata } from "next";
import { projects } from "@/lib/portfolio";
import PortfolioGrid from "@/components/PortfolioGrid";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://scaleash.com";
const NAME = "ScaleAsh";

export const metadata: Metadata = {
  title: `Portfolio | Websites, SEO and ad campaigns by ${NAME}`,
  description: "Selected websites, SEO programmes and paid campaigns, with the problem, the work and the measured result.",
  alternates: { canonical: "/portfolio" },
  openGraph: { title: `${NAME} Portfolio`, description: "Selected work and results.", url: `${SITE_URL}/portfolio`, type: "website" },
};

export default function Page() {
  const real = projects.filter((p) => !p.sample); // never list placeholders in structured data
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "CollectionPage", name: `${NAME} Portfolio`, url: `${SITE_URL}/portfolio` },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Portfolio", item: `${SITE_URL}/portfolio` },
        ],
      },
      ...(real.length
        ? [{ "@type": "ItemList", itemListElement: real.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE_URL}/portfolio/${p.slug}`, name: p.title })) }]
        : []),
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PortfolioGrid projects={projects} />
    </>
  );
}