import Link from "next/link";
import PageHero from "@/components/enterprise/PageHero";
import PublicShell from "@/components/enterprise/PublicShell";
import { miraiProducts } from "@/data/mirai";

export default function InnovationLabsPage() {
  const emerging = miraiProducts.filter((product) => product.status === "In Development");

  return (
    <PublicShell>
      <PageHero
        eyebrow="Innovation Labs"
        title="Emerging products are labeled honestly and shaped with customers."
        summary="Join controlled innovation pilots for future MIRAI capabilities without confusing prototypes for finished platforms."
        ctaHref="/contact?intent=innovation-pilot"
        ctaLabel="Join an innovation pilot"
      />
      <section className="uv-world-band py-20 text-[#07111f]">
        <div className="mx-auto grid max-w-7xl gap-5 px-6 md:grid-cols-2 lg:px-8">
          {emerging.map((product) => (
            <Link key={product.slug} href={`/mirai-products/${product.slug}`} className="uv-product-tile rounded-[32px] p-8 transition hover:-translate-y-2 hover:shadow-2xl">
              <span className="rounded-full gradient-bg px-3 py-1 text-xs font-semibold text-white">{product.status}</span>
              <h2 className="mt-6 text-3xl font-semibold">{product.name}</h2>
              <p className="mt-4 text-slate-600">{product.promise}</p>
            </Link>
          ))}
        </div>
      </section>
    </PublicShell>
  );
}
