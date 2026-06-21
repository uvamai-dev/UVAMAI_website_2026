"use client";

import Link from "next/link";
import { ArrowRightIcon, ShieldCheckIcon } from "@heroicons/react/24/outline";
import { services, trustItems } from "@/data/enterprise";
import { miraiProducts } from "@/data/mirai";
import MiraiProductObject from "@/components/mirai/MiraiProductObject";

export function ServicesBand() {
  return (
    <section className="uv-world-band py-24 text-[#07111f]">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="uv-eyebrow gradient-text">From parables to platforms</p>
            <h2 className="uv-section-title mt-4">Enterprise services as colorful operating worlds.</h2>
          </div>
          <Link href="/services" className="uv-dark-pill w-fit">
            View all services
          </Link>
        </div>
        <div className="mt-14 grid gap-5 lg:grid-cols-5">
          {services.map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="uv-product-tile group rounded-[30px] p-6 transition hover:-translate-y-2 hover:shadow-2xl"
            >
              <div className="h-24 rounded-[24px] bg-[radial-gradient(circle_at_20%_25%,rgba(0,212,255,0.75),transparent_32%),radial-gradient(circle_at_80%_20%,rgba(255,122,89,0.62),transparent_30%),linear-gradient(135deg,rgba(124,58,237,0.82),rgba(255,255,255,0.35))]" />
              <p className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">{service.eyebrow}</p>
              <h3 className="mt-4 text-xl font-semibold text-[#07111f]">{service.title}</h3>
              <p className="mt-4 text-sm leading-6 text-slate-600">{service.summary}</p>
              <p className="mt-4 text-sm font-semibold text-[#07111f]">{service.outcomes[0]}</p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#07111f]">
                Learn more
                <ArrowRightIcon className="h-4 w-4 transition group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function MiraiBand() {
  return (
    <section className="py-24 text-[#07111f] [background:linear-gradient(180deg,#ffffff_0%,#eef7ff_42%,#fff6ea_100%)]">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="uv-eyebrow gradient-text">MIRAI product constellation</p>
            <h2 className="uv-section-title mt-4">Step into product worlds designed for everyday operations.</h2>
          </div>
          <Link href="/mirai-products" className="uv-dark-pill w-fit">
            Explore MIRAI
          </Link>
        </div>
        <div className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {miraiProducts.slice(0, 6).map((product) => (
            <Link
              key={product.slug}
              href={`/mirai-products/${product.slug}`}
              className="group overflow-hidden rounded-[34px] bg-white shadow-xl shadow-cyan-900/10 transition hover:-translate-y-2 hover:shadow-2xl"
            >
              <MiraiProductObject color={product.color} label={product.name} object={product.object} compact />
              <div className="p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">{product.status}</p>
                <h3 className="mt-3 text-2xl font-semibold">{product.name}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{product.promise}</p>
                <p className="mt-4 text-sm font-semibold text-[#07111f]">{product.outcomes[0]}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold">
                  Start product journey
                  <ArrowRightIcon className="h-4 w-4 transition group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TrustPreview() {
  return (
    <section className="uv-violet-band py-24 text-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="uv-eyebrow text-cyan-200">Trust should be visible</p>
          <h2 className="uv-section-title mt-4">Security, privacy and responsible AI need evidence, not slogans.</h2>
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {trustItems.slice(0, 6).map((item) => (
            <div key={item.title} className="uv-glass-card rounded-[28px] p-6 text-[#07111f]">
              <ShieldCheckIcon className="h-7 w-7 text-[#f7c873]" />
              <div className="mt-5 flex items-center justify-between gap-4">
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <span className="rounded-full border border-slate-200 bg-white/70 px-3 py-1 text-xs text-slate-600">{item.status}</span>
              </div>
              <p className="mt-4 text-sm leading-6 text-slate-600">{item.text}</p>
            </div>
          ))}
        </div>
        <Link href="/trust" className="uv-pill mt-10 inline-flex">
          Open Trust Centre
        </Link>
      </div>
    </section>
  );
}
