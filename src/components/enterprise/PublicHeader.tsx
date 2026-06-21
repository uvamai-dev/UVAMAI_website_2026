"use client";

import Link from "next/link";
import { useState } from "react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import Logo from "@/components/website/Logo";
import { publicNav } from "@/data/enterprise";

export default function PublicHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/60 bg-white/62 shadow-sm shadow-cyan-900/5 backdrop-blur-2xl">
      <nav className="mx-auto flex h-14 max-w-7xl items-center justify-between px-5 lg:px-8">
        <Link href="/" className="flex items-center gap-2" aria-label="UVAMAI home">
          <Logo size="sm" />
          <span className="text-sm font-semibold tracking-[0.18em] text-[#07111f]">UVAMAI</span>
        </Link>

        <div className="hidden items-center gap-7 lg:flex">
          {publicNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-700 transition hover:text-[#006bff]"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <Link href="/mirai-products" className="uv-link">
            Explore MIRAI
          </Link>
          <Link href="/contact?intent=consultation" className="uv-pill">
            Book consultation
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#07111f] lg:hidden"
          onClick={() => setOpen(true)}
          aria-label="Open navigation"
        >
          <Bars3Icon className="h-6 w-6" />
        </button>
      </nav>

      {open && (
        <div className="fixed inset-0 z-50 uv-violet-band p-5 lg:hidden">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
              <Logo size="sm" />
              <span className="text-sm font-semibold tracking-[0.18em] text-white">UVAMAI</span>
            </Link>
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-white"
              onClick={() => setOpen(false)}
              aria-label="Close navigation"
            >
              <XMarkIcon className="h-6 w-6" />
            </button>
          </div>
          <div className="mt-10 grid gap-5">
            {publicNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="text-2xl font-semibold text-white"
              >
                {item.label}
              </Link>
            ))}
            <Link href="/contact?intent=consultation" onClick={() => setOpen(false)} className="uv-pill mt-4 w-fit">
              Book consultation
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
