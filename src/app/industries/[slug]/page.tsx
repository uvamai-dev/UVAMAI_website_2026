import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/enterprise/PageHero";
import PublicShell from "@/components/enterprise/PublicShell";
import { industries } from "@/data/enterprise";
import { miraiProducts } from "@/data/mirai";

export function generateStaticParams() {
  return industries.map((industry) => ({ slug: industry.slug }));
}

export default async function IndustryDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const industry = industries.find((item) => item.slug === slug);
  if (!industry) notFound();

  const matchedProducts = miraiProducts.filter((product) => industry.products.includes(product.name));

  return (
    <PublicShell>
      <PageHero
        eyebrow="Industry pathway"
        title={industry.title}
        summary={industry.summary}
        ctaHref={`/contact?intent=industry&industry=${industry.slug}`}
      />
      <section className="uv-world-band py-20 text-[#07111f]">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <h2 className="text-3xl font-semibold">Common challenges</h2>
            <div className="mt-6 grid gap-3">
              {industry.challenges.map((challenge) => (
                <div key={challenge} className="rounded-2xl bg-white/72 p-5 text-sm font-medium shadow-sm">
                  {challenge}
                </div>
              ))}
            </div>
          </div>
          <div>
            <h2 className="text-3xl font-semibold">Relevant MIRAI products</h2>
            <div className="mt-6 grid gap-3">
              {matchedProducts.map((product) => (
                <Link key={product.slug} href={`/mirai-products/${product.slug}`} className="rounded-2xl border border-white/70 bg-white/70 p-5 shadow-sm transition hover:bg-white">
                  <p className="font-semibold">{product.name}</p>
                  <p className="mt-2 text-sm text-slate-600">{product.promise}</p>
                  <p className="mt-3 text-sm font-semibold text-[#07111f]">{product.outcomes[0]}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="bg-white py-16 text-[#07111f]">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="rounded-[32px] bg-slate-50 p-8">
            <p className="uv-eyebrow gradient-text">Outcome story</p>
            <h2 className="mt-4 max-w-4xl text-3xl font-semibold tracking-[-0.02em]">
              UVAMAI connects services and MIRAI products around the operating moment this sector needs to improve.
            </h2>
            <p className="mt-5 max-w-3xl text-base leading-8 text-slate-700">
              The pathway starts with the daily work customers already recognize, then introduces the smallest useful
              platform change that makes visibility, accountability and trust easier to sustain.
            </p>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
