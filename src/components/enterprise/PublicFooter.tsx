"use client";

import Link from "next/link";
import { company, industries, publicNav, services } from "@/data/enterprise";
import { miraiProducts } from "@/data/mirai";

export default function PublicFooter() {
  return (
    <footer className="border-t border-white/20 bg-[radial-gradient(circle_at_20%_0%,rgba(0,212,255,0.28),transparent_28rem),radial-gradient(circle_at_80%_10%,rgba(255,122,89,0.22),transparent_28rem),linear-gradient(135deg,#101a3f_0%,#2b1b74_50%,#07111f_100%)] text-indigo-100">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:px-8">
        <div>
          <p className="text-sm font-semibold tracking-[0.18em] text-white">{company.name}</p>
          <p className="mt-5 max-w-sm text-sm leading-6 text-indigo-100/80">{company.promise}</p>
          <div className="mt-6 space-y-2 text-sm">
            <p>{company.email}</p>
            <p>{company.phone}</p>
          </div>
        </div>

        <FooterColumn title="Explore">
          {publicNav.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </FooterColumn>

        <FooterColumn title="Services">
          {services.map((service) => (
            <Link key={service.slug} href={`/services/${service.slug}`}>
              {service.title}
            </Link>
          ))}
        </FooterColumn>

        <FooterColumn title="MIRAI">
          {miraiProducts.slice(0, 4).map((product) => (
            <Link key={product.slug} href={`/mirai-products/${product.slug}`}>
              {product.name}
            </Link>
          ))}
        </FooterColumn>
      </div>

      <div className="mx-auto flex max-w-7xl flex-col gap-4 border-t border-white/10 px-6 py-6 text-xs text-indigo-100/60 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <p>Copyright 2026 UVAMAI. All rights reserved.</p>
        <div className="flex flex-wrap gap-4">
          <Link href="/trust">Trust Centre</Link>
          <Link href="/responsible-ai">Responsible AI</Link>
          <Link href="/industries">Industries</Link>
          <span>{industries.length} industry pathways</span>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  children
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h2 className="text-sm font-semibold text-white">{title}</h2>
      <div className="mt-5 grid gap-3 text-sm text-indigo-100/75 [&_a]:transition [&_a]:hover:text-white">
        {children}
      </div>
    </div>
  );
}
