import Link from "next/link";
import PageHero from "@/components/enterprise/PageHero";
import PublicShell from "@/components/enterprise/PublicShell";
import MiraiProductObject from "@/components/mirai/MiraiProductObject";
import { miraiProducts } from "@/data/mirai";

export default function MiraiProductsPage() {
  return (
    <PublicShell>
      <PageHero
        eyebrow="MIRAI products"
        title="Operational platforms for the everyday reality of growing organisations."
        summary="Explore each MIRAI product, enter a guided trial mode, and connect to configured MIRAI app or VPS destinations when access is available."
        ctaHref="/contact?intent=mirai"
        ctaLabel="Request MIRAI access"
      />
      <section className="uv-world-band py-20 text-[#07111f]">
        <div className="mx-auto grid max-w-7xl gap-6 px-6 md:grid-cols-2 lg:grid-cols-3 lg:px-8">
          {miraiProducts.map((product) => (
            <Link key={product.slug} href={`/mirai-products/${product.slug}`} className="overflow-hidden rounded-[34px] bg-white shadow-xl shadow-cyan-900/10 transition hover:-translate-y-2 hover:shadow-2xl">
              <MiraiProductObject color={product.color} label={product.name} object={product.object} compact />
              <div className="p-7">
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">{product.status}</span>
                <h2 className="mt-4 text-3xl font-semibold tracking-[-0.02em]">{product.name}</h2>
                <p className="mt-4 text-sm leading-6 text-slate-600">{product.promise}</p>
                <div className="mt-5 rounded-2xl bg-slate-50 p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Customer outcome</p>
                  <p className="mt-2 text-sm font-semibold text-[#07111f]">{product.outcomes[0]}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </PublicShell>
  );
}
