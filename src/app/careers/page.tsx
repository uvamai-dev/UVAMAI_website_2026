import PageHero from "@/components/enterprise/PageHero";
import PublicShell from "@/components/enterprise/PublicShell";

const pathways = [
  {
    title: "Engineering",
    text: "Build secure, maintainable platforms across AI, SaaS, cloud and data-rich operating systems."
  },
  {
    title: "Product and design",
    text: "Turn customer complexity into clear workflows, usable interfaces and product stories people can act on."
  },
  {
    title: "Consulting and delivery",
    text: "Guide customers from business challenge to operating change with discipline, empathy and measurable outcomes."
  }
];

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
          {pathways.map((item) => (
            <div key={item.title} className="uv-product-tile rounded-[32px] p-8">
              <h2 className="text-2xl font-semibold">{item.title}</h2>
              <p className="mt-4 text-sm leading-6 text-slate-600">{item.text}</p>
              <p className="mt-6 text-sm font-semibold text-[#07111f]">Register interest for future validated openings.</p>
            </div>
          ))}
        </div>
      </section>
    </PublicShell>
  );
}
