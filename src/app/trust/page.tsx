import PageHero from "@/components/enterprise/PageHero";
import PublicShell from "@/components/enterprise/PublicShell";
import { trustItems } from "@/data/enterprise";

const groups = ["Implemented", "In Progress", "Planned", "Customer Configurable"];

export default function TrustPage() {
  return (
    <PublicShell>
      <PageHero
        eyebrow="UVAMAI Trust Centre"
        title="Trust should be visible, governed and explained plainly."
        summary="Explore how UVAMAI approaches security, privacy, responsible AI, accessibility, data handling and operational accountability."
        ctaHref="/contact?intent=trust"
      />
      <section className="uv-violet-band py-20 text-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-8">
            {groups.map((group) => (
              <div key={group}>
                <h2 className="text-2xl font-semibold">{group}</h2>
                <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {trustItems
                    .filter((item) => item.status === group)
                    .map((item) => (
                      <div key={item.title} className="uv-glass-card rounded-[28px] p-6 text-[#07111f]">
                        <h3 className="text-lg font-semibold">{item.title}</h3>
                        <p className="mt-4 text-sm leading-6 text-slate-600">{item.text}</p>
                      </div>
                    ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
