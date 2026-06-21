"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import PublicShell from "@/components/enterprise/PublicShell";
import { MiraiBand, ServicesBand, TrustPreview } from "@/components/enterprise/SectionBlocks";
import MeaningEngineCanvas from "@/components/storyworld/MeaningEngineCanvas";
import { challengeRoutes, company, meaningTranslations } from "@/data/enterprise";

export default function Home() {
  const [language, setLanguage] = useState(meaningTranslations[0]);
  const [challenge, setChallenge] = useState(challengeRoutes[0]);
  const languageAccent = useMemo(() => (language.code === "ta" ? "#f7c873" : "#6ee7f9"), [language]);

  return (
    <PublicShell>
      <section className="relative min-h-screen overflow-hidden pt-14 text-[#07111f]">
        <MeaningEngineCanvas accent={languageAccent} variant="meaning" />
        <div className="relative z-10 mx-auto flex min-h-[calc(100vh-56px)] max-w-7xl flex-col justify-end px-6 pb-16 pt-28 lg:px-8">
          <div className="max-w-4xl">
            <p className="uv-eyebrow gradient-text">From parables to platforms</p>
            <h1 className="uv-display-title mt-6 max-w-5xl">
              Every meaningful transformation begins with understanding.
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-700 sm:text-xl">{company.promise}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/mirai-products" className="uv-dark-pill">
                Explore MIRAI products
              </Link>
              <Link href="/contact?intent=business-challenge" className="uv-outline-dark-pill bg-white/60 backdrop-blur-xl">
                Discuss a business challenge
              </Link>
            </div>
          </div>

          <div className="uv-glass-card mt-14 grid gap-5 rounded-[32px] p-4 lg:grid-cols-[1fr_1.2fr]">
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Meaning across languages</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {meaningTranslations.map((item) => (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => setLanguage(item)}
                    className={`rounded-full px-4 py-2 text-sm transition ${
                      language.code === item.code
                        ? "gradient-bg text-white shadow-lg"
                        : "bg-white/65 text-slate-700 hover:bg-white"
                    }`}
                  >
                    {item.script}
                  </button>
                ))}
              </div>
            </div>
            <div dir={language.dir || "ltr"} className="rounded-3xl bg-white/72 p-5 shadow-inner shadow-cyan-100">
              <p className="text-sm text-slate-500">{language.label}</p>
              <p className="mt-2 text-3xl font-semibold text-[#07111f]">{language.script}</p>
              <p className="mt-3 text-lg text-slate-700">{language.phrase}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="uv-violet-band py-24 text-white">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <div>
            <p className="uv-eyebrow text-cyan-200">Complexity to capability</p>
            <h2 className="uv-section-title mt-4">Technology should reduce complexity, not add to it.</h2>
            <p className="mt-6 text-lg leading-8 text-indigo-100">
              UVAMAI starts with the customer situation, identifies the hidden challenge, and turns fragmented
              tools, manual work and uncertain data into a governed operating platform.
            </p>
          </div>
          <div className="grid gap-3">
            {[
              "My systems do not communicate.",
              "My team is doing work that should be automated.",
              "I have data, but not reliable decisions.",
              "I want to use AI without losing control of my information."
            ].map((line) => (
              <div key={line} className="rounded-[28px] border border-white/30 bg-white/15 p-5 text-white shadow-xl shadow-cyan-950/10 backdrop-blur-xl">
                {line}
              </div>
            ))}
          </div>
        </div>
      </section>

      <ServicesBand />
      <MiraiBand />

      <section className="uv-spatial-section py-24 text-[#07111f]">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[1fr_1fr] lg:px-8">
          <div>
            <p className="uv-eyebrow gradient-text">Challenge gateway</p>
            <h2 className="uv-section-title mt-4">What challenge are you trying to solve?</h2>
            <p className="mt-6 text-lg leading-8 text-slate-700">
              This first release uses a transparent rules-based recommender. AI can be introduced later with privacy,
              consent and response-quality controls.
            </p>
          </div>
          <div className="uv-glass-card rounded-[34px] p-5">
            <div className="grid gap-2">
              {challengeRoutes.map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setChallenge(item)}
                  className={`rounded-2xl px-4 py-3 text-left text-sm font-medium transition ${
                    challenge.key === item.key ? "gradient-bg text-white shadow-lg" : "bg-white/70 text-slate-700 hover:bg-white"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <div className="mt-5 rounded-3xl bg-white/82 p-5">
              <p className="text-sm text-slate-500">Recommended path</p>
              <p className="mt-2 text-xl font-semibold">{challenge.recommendation}</p>
              <Link href={challenge.href} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold">
                Continue
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <TrustPreview />
    </PublicShell>
  );
}
