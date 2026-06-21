import Link from "next/link";
import PageHero from "@/components/enterprise/PageHero";
import PublicShell from "@/components/enterprise/PublicShell";
import { industries } from "@/data/enterprise";

export default function IndustriesPage() {
  return (
    <PublicShell>
      <PageHero
        eyebrow="Industry pathways"
        title="Tailored stories for the sectors UVAMAI can serve with focus."
        summary="Each pathway starts with customer reality, then connects UVAMAI services and MIRAI products to practical operating outcomes."
        ctaHref="/contact?intent=industry"
      />
      <section className="uv-world-band py-20 text-[#07111f]">
        <div className="mx-auto grid max-w-7xl gap-5 px-6 md:grid-cols-2 lg:grid-cols-3 lg:px-8">
          {industries.map((industry) => (
            <Link key={industry.slug} href={`/industries/${industry.slug}`} className="uv-product-tile rounded-[30px] p-7 transition hover:-translate-y-2 hover:shadow-2xl">
              <h2 className="text-2xl font-semibold">{industry.title}</h2>
              <p className="mt-4 text-sm leading-6 text-slate-600">{industry.summary}</p>
            </Link>
          ))}
        </div>
      </section>
    </PublicShell>
  );
}
