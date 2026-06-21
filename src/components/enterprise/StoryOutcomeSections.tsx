import Link from "next/link";

export type WorkflowVisual = {
  label: string;
  src?: string;
  alt?: string;
};

export type BeforeAfter = {
  before: string[];
  after: string[];
};

export default function StoryOutcomeSections({
  scenario,
  painPoints,
  approach,
  workflow,
  outcomes,
  beforeAfter,
  trustNote,
  visual,
  ctaHref,
  ctaLabel = "Start a conversation",
  sourceNote
}: {
  scenario: string;
  painPoints: string[];
  approach: string;
  workflow: string[];
  outcomes: string[];
  beforeAfter: BeforeAfter;
  trustNote: string;
  visual: WorkflowVisual;
  ctaHref: string;
  ctaLabel?: string;
  sourceNote?: string;
}) {
  return (
    <>
      <section className="uv-world-band py-20 text-[#07111f]">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <div>
            <p className="uv-eyebrow gradient-text">Customer story</p>
            <h2 className="mt-4 text-4xl font-semibold leading-tight tracking-[-0.03em]">
              From daily friction to a clearer operating rhythm.
            </h2>
            <p className="mt-6 text-lg leading-8 text-slate-700">{scenario}</p>
            <div className="mt-8 grid gap-3">
              {painPoints.map((point) => (
                <div key={point} className="rounded-2xl border border-white/70 bg-white/74 p-4 text-sm font-medium shadow-sm">
                  {point}
                </div>
              ))}
            </div>
          </div>

          <WorkflowExplainer steps={workflow} visual={visual} />
        </div>
      </section>

      <section className="bg-white py-20 text-[#07111f]">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[0.95fr_1.05fr] lg:px-8">
          <div className="uv-product-tile rounded-[30px] p-8">
            <p className="uv-eyebrow gradient-text">UVAMAI approach</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.02em]">The turning point</h2>
            <p className="mt-5 text-base leading-8 text-slate-700">{approach}</p>
            <div className="mt-8 rounded-2xl bg-white/78 p-5">
              <p className="text-sm font-semibold text-[#07111f]">Trust note</p>
              <p className="mt-3 text-sm leading-6 text-slate-600">{trustNote}</p>
            </div>
            {sourceNote && (
              <p className="mt-5 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-900">
                {sourceNote}
              </p>
            )}
            <Link href={ctaHref} className="uv-dark-pill mt-7 inline-flex">
              {ctaLabel}
            </Link>
          </div>

          <div>
            <p className="uv-eyebrow gradient-text">Customer outcomes</p>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {outcomes.map((outcome) => (
                <div key={outcome} className="rounded-[26px] border border-slate-100 bg-slate-50 p-6 shadow-sm">
                  <span className="inline-flex h-2.5 w-2.5 rounded-full bg-[#00a8ff]" />
                  <p className="mt-4 text-lg font-semibold leading-7">{outcome}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="uv-violet-band py-20 text-white">
        <div className="mx-auto grid max-w-7xl gap-6 px-6 md:grid-cols-2 lg:px-8">
          <OperatingColumn title="Before" items={beforeAfter.before} tone="before" />
          <OperatingColumn title="After" items={beforeAfter.after} tone="after" />
        </div>
      </section>
    </>
  );
}

function WorkflowExplainer({ steps, visual }: { steps: string[]; visual: WorkflowVisual }) {
  return (
    <div className="uv-glass-card overflow-hidden rounded-[34px] p-6">
      <div className="relative min-h-[360px] overflow-hidden rounded-[28px] bg-[#07111f] p-5 text-white">
        {visual.src ? (
          <video
            className="absolute inset-0 h-full w-full object-cover opacity-40"
            src={visual.src}
            autoPlay
            muted
            loop
            playsInline
            aria-label={visual.alt || visual.label}
          />
        ) : (
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(0,168,255,0.42),transparent_28%),radial-gradient(circle_at_82%_16%,rgba(255,122,89,0.36),transparent_30%),linear-gradient(135deg,#07111f,#1d2b65_58%,#10243f)]" />
        )}
        <div className="relative z-10">
          <p className="uv-eyebrow text-cyan-200">{visual.label}</p>
          <div className="uv-workflow-gif mt-8 grid gap-4">
            {steps.map((step, index) => (
              <div key={step} className="uv-workflow-step" style={{ animationDelay: `${index * 260}ms` }}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{step}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <p className="mt-4 text-sm leading-6 text-slate-600">
        Animated workflow panel. Product screenshots or recordings can replace this panel when approved assets are available.
      </p>
    </div>
  );
}

function OperatingColumn({ title, items, tone }: { title: string; items: string[]; tone: "before" | "after" }) {
  return (
    <div className="rounded-[30px] border border-white/20 bg-white/12 p-7 backdrop-blur-xl">
      <p className="uv-eyebrow text-cyan-200">{title}</p>
      <div className="mt-5 grid gap-3">
        {items.map((item) => (
          <div
            key={item}
            className={`rounded-2xl p-4 text-sm leading-6 ${
              tone === "after" ? "bg-white text-[#07111f]" : "border border-white/25 bg-white/10 text-indigo-50"
            }`}
          >
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}
