import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ChevronRight } from "lucide-react";
import { getProject, projects } from "@/lib/portfolio";


const INK = "#1f1f21";
const line = "border-neutral-400/60";
const pad = "px-6 lg:pl-[8.5%]";
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com";

type Props = { params: Promise<{ slug: string }> }; // Next 15. On Next 14 use { params: { slug: string } } and drop the await.

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProject((await params).slug);
  if (!p) return {};
  return {
    title: `${p.title} | ${p.services.join(", ")} case study`,
    description: p.summary,
    alternates: { canonical: `/portfolio/${p.slug}` },
    robots: p.sample ? { index: false, follow: false } : undefined, // placeholders stay out of search
    openGraph: { title: p.title, description: p.summary, url: `${SITE_URL}/portfolio/${p.slug}`, type: "article" },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();

  const i = projects.findIndex((x) => x.slug === slug);
  const next = projects[(i + 1) % projects.length];
  const meta = [["Industry", p.industry], ["Year", p.year], ["Services", p.services.join(", ")]];

  return (
    <main id="main" className="bg-[#e8e5e4] pt-[64px] font-sans sm:pt-[72px] xl:pt-[108px]" style={{ color: INK }}>
      {/* Header */}
      <header className={`border-t ${line} ${pad} pb-12 pt-12 lg:pb-14 lg:pt-16`}>
        <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-1 text-[13px] uppercase text-neutral-600">
          <Link href="/" className="hover:underline">Home</Link><ChevronRight size={14} aria-hidden />
          <Link href="/portfolio" className="hover:underline">Portfolio</Link><ChevronRight size={14} aria-hidden />
          <span aria-current="page">{p.title}</span>
        </nav>
        <h1 className="max-w-[18ch] font-serif text-[40px] italic leading-[1.08] tracking-tight sm:text-[56px] xl:text-[64px]">{p.title}</h1>
        <p className="mt-6 max-w-[54ch] text-[16px] leading-relaxed text-neutral-600">{p.summary}</p>
        {p.sample && <p className="mt-5 inline-block border border-neutral-500 px-3 py-1 text-[12px] uppercase text-neutral-700">Sample project: placeholder content</p>}
      </header>

      {/* Meta row */}
      <dl className={`grid border-t ${line} sm:grid-cols-3`}>
        {meta.map(([k, v]) => (
          <div key={k} className={`border-b border-r ${line} bg-white px-6 py-6 lg:px-8`}>
            <dt className="text-[13px] uppercase text-neutral-600">{k}</dt>
            <dd className="mt-1 font-serif text-[22px] italic">{v}</dd>
          </div>
        ))}
      </dl>

      {/* Visual */}
      <div className={`relative h-[300px] border-b border-r ${line} sm:h-[460px] lg:h-[620px]`} style={{ background: p.tone }}>
        {p.img && <Image src={p.img} alt={`${p.title} project`} fill priority sizes="100vw" className="object-cover" />}
      </div>

      {/* Results */}
      <section aria-labelledby="results" className={`grid sm:grid-cols-3`}>
        <h2 id="results" className="sr-only">Results</h2>
        {p.results.map((r) => (
          <div key={r.label} className={`border-b border-r ${line} bg-white px-6 py-10 lg:px-10 lg:py-14`}>
            <p className="font-serif text-[56px] italic leading-none sm:text-[72px]">{r.value}</p>
            <p className="mt-3 text-[15px] text-neutral-700">{r.label}</p>
          </div>
        ))}
      </section>

      {/* Challenge / Solution */}
      <section className="grid lg:grid-cols-12">
        {[["The challenge", p.challenge], ["The solution", p.solution]].map(([t, body], k) => (
          <div key={t} className={`border-b border-r ${line} ${k === 0 ? "bg-[#e8e5e4]" : "bg-white"} px-6 py-12 lg:col-span-6 lg:px-16 lg:py-16 ${k === 0 ? "lg:pl-[8.5%]" : ""}`}>
            <h2 className="font-serif text-[30px] italic leading-tight sm:text-[34px]">{t}</h2>
            <p className="mt-5 max-w-[48ch] text-[16px] leading-relaxed text-neutral-700">{body}</p>
          </div>
        ))}
      </section>

      {/* Stack */}
      <section aria-labelledby="stack" className={`border-b border-r ${line} bg-white ${pad} py-10`}>
        <h2 id="stack" className="mb-4 text-[13px] uppercase text-neutral-600">Tools used</h2>
        <ul className="flex flex-wrap gap-2">
          {p.stack.map((s) => <li key={s} className="border border-neutral-500 px-3 py-[6px] text-[13px] uppercase text-neutral-800">{s}</li>)}
        </ul>
      </section>

      {/* Next + CTA */}
      <section aria-label="Next steps" className="grid lg:grid-cols-12">
        <Link href={`/portfolio/${next.slug}`} className={`group border-b border-r ${line} bg-[#e8e5e4] ${pad} py-12 lg:col-span-8 lg:py-16`}>
          <p className="text-[13px] uppercase text-neutral-600">Next project</p>
          <p className="mt-3 flex items-center gap-4 font-serif text-[34px] italic leading-tight sm:text-[44px]">
            {next.title} <ArrowRight className="transition-transform group-hover:translate-x-2" aria-hidden />
          </p>
        </Link>
        <div className={`flex flex-col justify-center gap-3 border-b border-r ${line} bg-white px-6 py-8 lg:col-span-4 lg:px-10`}>
          <Link href="/contact#book" className="px-6 py-[14px] text-center text-[14px] uppercase text-white hover:bg-neutral-600" style={{ background: INK }}>Start your project</Link>
          <Link href="/portfolio" className="border border-neutral-500 px-6 py-[13px] text-center text-[14px] uppercase hover:bg-[#e8e5e4]">All projects</Link>
        </div>
      </section>
    </main>
  );
}