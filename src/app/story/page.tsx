import PageHero from "@/components/enterprise/PageHero";
import PublicShell from "@/components/enterprise/PublicShell";
import { company, meaningTranslations } from "@/data/enterprise";

export default function StoryPage() {
  return (
    <PublicShell>
      <PageHero
        eyebrow="Our story"
        title="Rooted in meaning. Built for modern enterprise."
        summary={company.story}
        ctaHref="/contact?intent=story"
      />
      <section className="uv-world-band py-20 text-[#07111f]">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-5 md:grid-cols-3">
            {["Technology", "Tradition", "Trust"].map((item) => (
              <div key={item} className="uv-product-tile rounded-[32px] p-8">
                <h2 className="text-3xl font-semibold">{item}</h2>
                <p className="mt-5 text-sm leading-6 text-slate-600">
                  {item === "Technology" && "Use emerging technology where it creates real value."}
                  {item === "Tradition" && "Respect people, context, craft and relationships."}
                  {item === "Trust" && "Make systems understandable, governable and accountable."}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {meaningTranslations.map((item) => (
              <div key={item.code} dir={item.dir || "ltr"} className="rounded-3xl border border-white/70 bg-white/70 p-5 shadow-sm">
                <p className="text-sm text-zinc-500">{item.label}</p>
                <p className="mt-2 text-2xl font-semibold">{item.script}</p>
                <p className="mt-2 text-sm text-slate-600">{item.phrase}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
