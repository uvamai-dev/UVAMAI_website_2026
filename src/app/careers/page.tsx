import PageHero from "@/components/enterprise/PageHero";
import PublicShell from "@/components/enterprise/PublicShell";

export default function CareersPage() {
  return (
    <PublicShell>
      <PageHero
        eyebrow="Careers"
        title="Build technology that customers can understand, govern and trust."
        summary="UVAMAI careers should attract engineers, designers, consultants and operators who care about craft, integrity and long-term customer value."
        ctaHref="/contact?intent=careers"
        ctaLabel="Register interest"
      />
      <section className="uv-world-band py-20 text-[#07111f]">
        <div className="mx-auto grid max-w-7xl gap-5 px-6 md:grid-cols-3 lg:px-8">
          {["Engineering", "Product and design", "Consulting and delivery"].map((item) => (
            <div key={item} className="uv-product-tile rounded-[32px] p-8">
              <h2 className="text-2xl font-semibold">{item}</h2>
              <p className="mt-4 text-sm leading-6 text-slate-600">Future hiring pathway prepared for validated openings.</p>
            </div>
          ))}
        </div>
      </section>
    </PublicShell>
  );
}
