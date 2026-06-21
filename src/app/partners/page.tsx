import PageHero from "@/components/enterprise/PageHero";
import PublicShell from "@/components/enterprise/PublicShell";

export default function PartnersPage() {
  return (
    <PublicShell>
      <PageHero
        eyebrow="Partners"
        title="Partnerships should extend capability without diluting accountability."
        summary="This page is prepared for cloud, AI, security, delivery and industry ecosystem partners as the UVAMAI network grows."
        ctaHref="/contact?intent=partner"
        ctaLabel="Discuss partnership"
      />
      <section className="uv-world-band py-20 text-[#07111f]">
        <div className="mx-auto grid max-w-7xl gap-5 px-6 md:grid-cols-3 lg:px-8">
          {["Cloud and infrastructure", "AI and data", "Industry delivery"].map((item) => (
            <div key={item} className="uv-product-tile rounded-[32px] p-8">
              <h2 className="text-2xl font-semibold">{item}</h2>
              <p className="mt-4 text-sm leading-6 text-slate-600">Partner category prepared for validated ecosystem relationships.</p>
            </div>
          ))}
        </div>
      </section>
    </PublicShell>
  );
}
