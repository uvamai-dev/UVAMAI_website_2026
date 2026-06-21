import EnterpriseContact from "@/components/enterprise/EnterpriseContact";
import PageHero from "@/components/enterprise/PageHero";
import PublicShell from "@/components/enterprise/PublicShell";

export default async function ContactPage({
  searchParams
}: {
  searchParams: Promise<{ intent?: string; product?: string; service?: string }>;
}) {
  const params = await searchParams;

  return (
    <PublicShell>
      <PageHero
        eyebrow="Contact UVAMAI"
        title="Bring us the complexity. We will help turn it into a platform with meaning."
        summary="Use this secure request path for consultations, MIRAI trials, access requests, product demos and transformation conversations."
      />
      <section className="uv-world-band py-20">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <EnterpriseContact
            initialIntent={params.intent || ""}
            initialProduct={params.product || ""}
            initialService={params.service || ""}
          />
        </div>
      </section>
    </PublicShell>
  );
}
