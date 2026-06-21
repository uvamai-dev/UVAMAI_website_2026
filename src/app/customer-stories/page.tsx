import PageHero from "@/components/enterprise/PageHero";
import PublicShell from "@/components/enterprise/PublicShell";

const stages = ["The situation", "The hidden challenge", "The turning point", "The solution", "The measurable outcome"];

export default function CustomerStoriesPage() {
  return (
    <PublicShell>
      <PageHero
        eyebrow="Customer stories"
        title="Digital parables that begin with the customer's situation."
        summary="Until validated customer evidence is ready, UVAMAI labels stories as illustrative solution journeys and avoids fictional metrics."
        ctaHref="/contact?intent=customer-story"
      />
      <section className="uv-world-band py-20 text-[#07111f]">
        <div className="mx-auto max-w-5xl px-6 lg:px-8">
          <span className="rounded-full gradient-bg px-4 py-2 text-sm font-semibold text-white">Illustrative Solution Journey</span>
          <h2 className="mt-7 text-4xl font-semibold tracking-[-0.02em]">A growing education institution</h2>
          <div className="mt-10 grid gap-4">
            {stages.map((stage) => (
              <div key={stage} className="uv-product-tile rounded-[30px] p-6">
                <h3 className="text-xl font-semibold">{stage}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {stage === "The situation" && "Admissions, fees, attendance and family communication are managed across disconnected tools."}
                  {stage === "The hidden challenge" && "Staff lose time reconciling information instead of supporting students."}
                  {stage === "The turning point" && "The institution sees that technology must connect people, process and data."}
                  {stage === "The solution" && "UVAMAI maps the operating model and introduces MIRAI Campus as a connected platform pathway."}
                  {stage === "The measurable outcome" && "Validated customer results will be inserted only after evidence is approved."}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
