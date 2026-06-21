import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/enterprise/PageHero";
import PublicShell from "@/components/enterprise/PublicShell";
import StoryOutcomeSections from "@/components/enterprise/StoryOutcomeSections";
import { services } from "@/data/enterprise";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();

  return (
    <PublicShell>
      <PageHero
        eyebrow={service.eyebrow}
        title={service.title}
        summary={service.summary}
        ctaHref={`/contact?intent=service&service=${service.slug}`}
        ctaLabel="Discuss this service"
      />
      <StoryOutcomeSections
        scenario={service.story}
        painPoints={service.painPoints}
        approach={service.approach}
        workflow={service.workflow}
        outcomes={service.outcomes}
        beforeAfter={service.beforeAfter}
        trustNote={service.trust}
        visual={service.visual}
        ctaHref={`/contact?intent=service&service=${service.slug}`}
        ctaLabel="Discuss this service"
      />
      <section className="uv-world-band py-20 text-[#07111f]">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[1fr_0.8fr] lg:px-8">
          <div>
            <h2 className="text-3xl font-semibold tracking-[-0.02em]">Capabilities</h2>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {service.capabilities.map((capability) => (
                <div key={capability} className="rounded-2xl bg-white/72 p-4 text-sm font-medium shadow-sm">
                  {capability}
                </div>
              ))}
            </div>
          </div>
          <aside className="uv-glass-card rounded-[34px] p-7">
            <h2 className="text-2xl font-semibold">Business outcomes</h2>
            <ul className="mt-5 space-y-3 text-slate-700">
              {service.outcomes.map((outcome) => (
                <li key={outcome}>{outcome}</li>
              ))}
            </ul>
            <div className="mt-7 rounded-2xl bg-white/78 p-5">
              <p className="text-sm font-semibold">Trust consideration</p>
              <p className="mt-3 text-sm leading-6 text-slate-600">{service.trust}</p>
            </div>
            <Link href="/trust" className="uv-dark-pill mt-6 inline-flex">
              View Trust Centre
            </Link>
          </aside>
        </div>
      </section>
    </PublicShell>
  );
}
