import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/enterprise/PageHero";
import PublicShell from "@/components/enterprise/PublicShell";
import StoryOutcomeSections from "@/components/enterprise/StoryOutcomeSections";
import MiraiProductObject from "@/components/mirai/MiraiProductObject";
import { getMiraiProduct, miraiProducts } from "@/data/mirai";
import { getMiraiLinks } from "@/lib/miraiLinks";

export function generateStaticParams() {
  return miraiProducts.map((product) => ({ slug: product.slug }));
}

export default async function MiraiProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getMiraiProduct(slug);
  if (!product) notFound();

  const links = getMiraiLinks(product);
  const isLive = product.status === "Live Trial";

  return (
    <PublicShell>
      <PageHero
        eyebrow={product.status}
        title={product.name}
        summary={product.promise}
        ctaHref={isLive ? `/mirai-products/${product.slug}/trial` : `/contact?intent=innovation-pilot&product=${product.slug}`}
        ctaLabel={isLive ? "Start trial mode" : "Join innovation pilot"}
      />
      <section className="uv-world-band py-20 text-[#07111f]">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[1fr_0.85fr] lg:px-8">
          <MiraiProductObject color={product.color} label={product.name} object={product.object} />
          <div className="uv-glass-card rounded-[34px] p-7">
            <p className="uv-eyebrow gradient-text">Built for</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {product.audience.map((audience) => (
                <span key={audience} className="rounded-full bg-white/75 px-4 py-2 text-sm font-medium text-slate-700">
                  {audience}
                </span>
              ))}
            </div>
            <h2 className="mt-10 text-3xl font-semibold">Modules</h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {product.modules.map((module) => (
                <div key={module} className="rounded-2xl border border-white/70 bg-white/70 p-4 text-sm font-medium shadow-sm">
                  {module}
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              {isLive && (
                <Link href={`/mirai-products/${product.slug}/trial`} className="uv-dark-pill">
                  Start trial
                </Link>
              )}
              {links.appUrl ? (
                <a href={links.appUrl} target="_blank" rel="noreferrer" className="uv-outline-dark-pill">
                  Open MIRAI app
                </a>
              ) : (
                <Link href={`/contact?intent=request-access&product=${product.slug}`} className="uv-outline-dark-pill">
                  Request access
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>
      <StoryOutcomeSections
        scenario={product.story}
        painPoints={product.painPoints}
        approach={product.approach}
        workflow={product.workflow}
        outcomes={product.outcomes}
        beforeAfter={product.beforeAfter}
        trustNote={product.trustNote}
        visual={product.visual}
        sourceNote={product.sourceNote}
        ctaHref={isLive ? `/mirai-products/${product.slug}/trial` : `/contact?intent=mirai-product&product=${product.slug}`}
        ctaLabel={isLive ? "Start product trial" : "Discuss this product"}
      />
      {product.repo && (
        <section className="bg-white py-14 text-[#07111f]">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="rounded-[28px] border border-slate-100 bg-slate-50 p-6">
              <p className="text-sm font-semibold text-slate-500">Product source</p>
              <a href={product.repo} target="_blank" rel="noreferrer" className="mt-2 inline-flex text-sm font-semibold text-[#005fcc]">
                {product.repo}
              </a>
            </div>
          </div>
        </section>
      )}
    </PublicShell>
  );
}
