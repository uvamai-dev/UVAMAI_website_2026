"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowTopRightOnSquareIcon } from "@heroicons/react/24/outline";
import MeaningEngineCanvas from "@/components/storyworld/MeaningEngineCanvas";
import { MiraiProduct } from "@/data/mirai";

export default function MiraiTrialExperience({
  product,
  appUrl,
  trialUrl
}: {
  product: MiraiProduct;
  appUrl: string;
  trialUrl: string;
}) {
  const [role, setRole] = useState(product.roles[0] || "Leader");
  const [goal, setGoal] = useState(product.goals[0] || "Explore");
  const [step, setStep] = useState(0);
  const currentStep = product.trialSteps[step] || product.trialSteps[0];
  const liveHandoff = useMemo(() => {
    if (!trialUrl) return "";
    const url = new URL(trialUrl);
    url.searchParams.set("source", "uvamai");
    url.searchParams.set("product", product.slug);
    url.searchParams.set("intent", "trial");
    return url.toString();
  }, [product.slug, trialUrl]);

  return (
    <section className="relative min-h-screen overflow-hidden pt-14 text-[#07111f]">
      <MeaningEngineCanvas mode="trial" accent={product.color} variant={product.object} />
      <div className="relative z-10 mx-auto grid min-h-[calc(100vh-56px)] max-w-7xl gap-8 px-6 py-20 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        <div className="flex flex-col justify-center">
          <p className="uv-eyebrow gradient-text">Guided trial mode</p>
          <h1 className="mt-5 text-5xl font-semibold leading-[1] tracking-[-0.03em] sm:text-7xl">{product.name}</h1>
          <p className="mt-6 text-lg leading-8 text-slate-700">{product.promise}</p>

          <div className="uv-glass-card mt-9 rounded-[32px] p-5">
            <p className="text-sm font-semibold text-[#07111f]">Choose your trial lens</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <ChoiceGroup label="Role" options={product.roles} value={role} onChange={setRole} />
              <ChoiceGroup label="Goal" options={product.goals} value={goal} onChange={setGoal} />
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-center">
          <div className="uv-glass-card rounded-[36px] p-5">
            <div className="rounded-[28px] bg-white/78 p-6 shadow-inner shadow-cyan-100">
              <p className="text-xs uppercase tracking-[0.24em] text-slate-500">
                Step {step + 1} of {product.trialSteps.length}
              </p>
              <h2 className="mt-4 text-3xl font-semibold">{currentStep.title}</h2>
              <p className="mt-4 text-base leading-7 text-slate-700">{currentStep.description}</p>
              <div className="mt-6 grid gap-3 rounded-2xl bg-gradient-to-br from-cyan-50 to-violet-50 p-4 text-sm text-slate-700">
                <p>Role: {role}</p>
                <p>Goal: {goal}</p>
                <p>Data note: this guided preview uses local state only and does not access customer records.</p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                {product.trialSteps.map((trialStep, index) => (
                  <button
                    key={trialStep.title}
                    type="button"
                    onClick={() => setStep(index)}
                    className={`h-2.5 rounded-full transition ${index === step ? "w-10 gradient-bg" : "w-2.5 bg-slate-300"}`}
                    aria-label={`Go to trial step ${index + 1}`}
                  />
                ))}
              </div>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {liveHandoff ? (
                <a href={liveHandoff} target="_blank" rel="noreferrer" className="uv-pill justify-center">
                  Continue to MIRAI trial
                  <ArrowTopRightOnSquareIcon className="h-4 w-4" />
                </a>
              ) : (
                <Link href={`/contact?intent=request-trial&product=${product.slug}`} className="uv-pill justify-center">
                  Request trial access
                </Link>
              )}
              {appUrl ? (
                <a href={appUrl} target="_blank" rel="noreferrer" className="uv-outline-dark-pill bg-white/50 justify-center">
                  Open MIRAI app
                </a>
              ) : (
                <Link href={`/contact?intent=guided-demo&product=${product.slug}`} className="uv-outline-dark-pill bg-white/50 justify-center">
                  Book guided demo
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ChoiceGroup({
  label,
  options,
  value,
  onChange
}: {
  label: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div>
      <p className="text-xs uppercase tracking-[0.2em] text-slate-500">{label}</p>
      <div className="mt-2 grid gap-2">
        {options.map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => onChange(option)}
            className={`rounded-2xl px-4 py-3 text-left text-sm transition ${
              value === option ? "gradient-bg text-white shadow-lg" : "bg-white/70 text-slate-700 hover:bg-white"
            }`}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}
