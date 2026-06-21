"use client";

import MeaningEngineCanvas from "@/components/storyworld/MeaningEngineCanvas";
import type { SpatialVariant } from "@/components/storyworld/MeaningEngineCanvas";

export default function MiraiProductObject({
  color,
  label,
  object = "meaning",
  compact = false
}: {
  color: string;
  label: string;
  object?: SpatialVariant;
  compact?: boolean;
}) {
  return (
    <div className={`uv-sheen relative overflow-hidden rounded-[32px] border border-white/70 bg-white shadow-2xl shadow-cyan-900/10 ${compact ? "h-72" : "h-[540px]"}`}>
      <MeaningEngineCanvas mode="trial" accent={color} variant={object} />
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-white via-white/70 to-transparent p-6">
        <p className="text-xs uppercase tracking-[0.28em] text-slate-500">MIRAI spatial product</p>
        <h2 className="mt-2 text-2xl font-semibold text-[#07111f]">{label}</h2>
      </div>
    </div>
  );
}
