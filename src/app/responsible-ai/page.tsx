import PageHero from "@/components/enterprise/PageHero";
import PublicShell from "@/components/enterprise/PublicShell";

const principles = [
  "Human accountability remains clear.",
  "Customer data boundaries are respected.",
  "AI outputs should be explainable enough to review.",
  "Automation is introduced only where it creates value.",
  "High-impact actions require human review.",
  "Claims about AI capability must be honest and testable."
];

export default function ResponsibleAiPage() {
  return (
    <PublicShell>
      <PageHero
        eyebrow="Responsible AI"
        title="AI should make work clearer, not less accountable."
        summary="UVAMAI introduces AI with privacy, consent, governance, human oversight and measurable value in mind."
        ctaHref="/contact?intent=responsible-ai"
      />
      <section className="uv-world-band py-20 text-[#07111f]">
        <div className="mx-auto grid max-w-7xl gap-4 px-6 md:grid-cols-2 lg:grid-cols-3 lg:px-8">
          {principles.map((principle) => (
            <div key={principle} className="uv-product-tile rounded-[30px] p-7 text-xl font-semibold leading-8">
              {principle}
            </div>
          ))}
        </div>
      </section>
    </PublicShell>
  );
}
