import PageHero from "@/components/enterprise/PageHero";
import PublicShell from "@/components/enterprise/PublicShell";

const insights = [
  "Why AI adoption needs operating discipline before automation.",
  "How growing organizations move from fragmented tools to product platforms.",
  "What trust means when software, data and AI shape daily operations."
];

export default function InsightsPage() {
  return (
    <PublicShell>
      <PageHero
        eyebrow="Insights"
        title="Ideas that connect technology decisions to operating reality."
        summary="A launch-ready thought leadership surface for future UVAMAI perspectives, guides and product notes."
        ctaHref="/contact?intent=insights"
      />
      <section className="uv-world-band py-20 text-[#07111f]">
        <div className="mx-auto grid max-w-7xl gap-5 px-6 md:grid-cols-3 lg:px-8">
          {insights.map((insight) => (
            <article key={insight} className="uv-product-tile rounded-[32px] p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Perspective</p>
              <h2 className="mt-4 text-2xl font-semibold leading-8">{insight}</h2>
              <p className="mt-5 text-sm text-slate-600">Draft content placeholder for an authored UVAMAI article.</p>
            </article>
          ))}
        </div>
      </section>
    </PublicShell>
  );
}
