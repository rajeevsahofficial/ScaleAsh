"use client";

import { TOKEN } from "@/lib/brand";
import { SectionTitle, TextCell, ImageCell, Empty } from "./primitives";

/* ─── Data ────────────────────────────────────────────────────────────────── */
const featured = [
  { cat: "Website · SEO",         name: "Smile Harbor Dental",  img: "", tone: "#AEB8BD" },
  { cat: "Website · Google Ads",  name: "Atlas Logistics",      img: "", tone: "#C4B9A8" },
  { cat: "SEO · Meta Ads",        name: "Peak Fitness Studio",  img: "", tone: "#B5BDA9" },
] as const;

/* ─── Component ───────────────────────────────────────────────────────────── */
export default function ProjectsSection() {
  const [a, b, c] = featured;

  return (
    <section aria-labelledby="projects-title">
      <SectionTitle
        id="projects"
        eyebrow="Our Work"
        sub="A selection of recent projects. Every result is real and attributed."
      >
        <span id="projects-title">Signature Projects</span>
      </SectionTitle>

      <div className="border-t" style={{ borderColor: TOKEN.border }}>
        {/* Row 1 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12">
          <TextCell span="lg:col-span-2" cat={a.cat} title={a.name} href="/portfolio" i={0} />
          <ImageCell span="lg:col-span-4" img={a.img} tone={a.tone} alt={a.name} i={1} />
          <TextCell span="lg:col-span-2" cat={b.cat} title={b.name} href="/portfolio" i={2} />
          <ImageCell span="lg:col-span-4" img={b.img} tone={b.tone} alt={b.name} i={3} />
        </div>

        {/* Row 2 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12">
          <Empty span="lg:col-span-2" />
          <TextCell span="lg:col-span-2" cat={c.cat} title={c.name} href="/portfolio" i={4} />
          <ImageCell span="lg:col-span-4" img={c.img} tone={c.tone} alt={c.name} i={5} />
          <Empty span="lg:col-span-2" />
          <TextCell
            span="lg:col-span-2"
            title="All projects"
            href="/portfolio"
            cta="View all"
            i={6}
            bg="grey"
          />
        </div>
      </div>
    </section>
  );
}
