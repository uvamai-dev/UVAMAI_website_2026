import Link from "next/link";
import PageHero from "@/components/enterprise/PageHero";
import PublicShell from "@/components/enterprise/PublicShell";
import { services } from "@/data/enterprise";

export default function ServicesPage() {
  return (
    <PublicShell>
      <PageHero
        eyebrow="UVAMAI services"
        title="Enterprise technology services with product discipline."
        summary="UVAMAI combines strategy, engineering, cloud, AI and trust practices to turn business complexity into secure digital platforms."
        ctaHref="/contact?intent=services"
      />
      <section className="uv-world-band py-20 text-[#07111f]">
        <div className="mx-auto grid max-w-7xl gap-5 px-6 lg:grid-cols-5 lg:px-8">
          {services.map((service) => (
            <Link key={service.slug} href={`/services/${service.slug}`} className="uv-product-tile rounded-[30px] p-6 transition hover:-translate-y-2 hover:shadow-2xl">
              <div className="h-24 rounded-[24px] bg-[radial-gradient(circle_at_20%_25%,rgba(0,212,255,0.7),transparent_32%),radial-gradient(circle_at_80%_20%,rgba(255,122,89,0.58),transparent_30%),linear-gradient(135deg,rgba(124,58,237,0.75),rgba(255,255,255,0.35))]" />
              <p className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">{service.eyebrow}</p>
              <h2 className="mt-4 text-xl font-semibold">{service.title}</h2>
              <p className="mt-4 text-sm leading-6 text-slate-600">{service.summary}</p>
              <div className="mt-5 rounded-2xl bg-white/70 p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Customer outcome</p>
                <p className="mt-2 text-sm font-semibold text-[#07111f]">{service.outcomes[0]}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </PublicShell>
  );
}
