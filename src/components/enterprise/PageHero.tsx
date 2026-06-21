import Link from "next/link";

export default function PageHero({
  eyebrow,
  title,
  summary,
  ctaHref,
  ctaLabel = "Start a conversation"
}: {
  eyebrow: string;
  title: string;
  summary: string;
  ctaHref?: string;
  ctaLabel?: string;
}) {
  return (
    <section className="uv-spatial-section px-6 pb-20 pt-36 text-[#07111f] lg:px-8">
      <div className="uv-color-orb left-[6%] top-28 h-40 w-40 bg-cyan-300/60" />
      <div className="uv-color-orb right-[10%] top-20 h-48 w-48 bg-rose-300/50" />
      <div className="relative mx-auto max-w-7xl">
        <p className="uv-eyebrow gradient-text">{eyebrow}</p>
        <h1 className="mt-5 max-w-5xl text-5xl font-semibold leading-[1] tracking-[-0.03em] sm:text-7xl">
          {title}
        </h1>
        <p className="mt-7 max-w-3xl text-lg leading-8 text-slate-700">{summary}</p>
        {ctaHref && (
          <Link href={ctaHref} className="uv-dark-pill mt-8 inline-flex">
            {ctaLabel}
          </Link>
        )}
      </div>
    </section>
  );
}
