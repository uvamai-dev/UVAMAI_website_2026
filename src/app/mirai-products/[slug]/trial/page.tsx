import { notFound } from "next/navigation";
import PublicShell from "@/components/enterprise/PublicShell";
import MiraiTrialExperience from "@/components/mirai/MiraiTrialExperience";
import { getMiraiProduct, miraiProducts } from "@/data/mirai";
import { getMiraiLinks } from "@/lib/miraiLinks";

export function generateStaticParams() {
  return miraiProducts.map((product) => ({ slug: product.slug }));
}

export default async function MiraiTrialPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getMiraiProduct(slug);
  if (!product) notFound();

  const links = getMiraiLinks(product);

  return (
    <PublicShell>
      <MiraiTrialExperience product={product} appUrl={links.appUrl} trialUrl={links.trialUrl} />
    </PublicShell>
  );
}
