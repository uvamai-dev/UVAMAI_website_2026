"use client";

import { useState } from "react";
import { Bars3Icon, XMarkIcon, PhoneIcon } from "@heroicons/react/24/outline";
import Logo from "./Logo";
import { companyInfo } from "@/data/content";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm fixed w-full top-0 z-50">
      <nav className="mx-auto flex max-w-7xl items-center justify-between p-6 lg:px-8">
        <div className="flex lg:flex-1">
          <a href="#" className="-m-1.5 p-1.5 flex items-center">
            <Logo size="md" className="mr-3" />
            <div className="flex flex-col">
              <span className="text-2xl font-bold gradient-text">UVAMAI</span>
              <span className="text-xs text-gray-500 hidden sm:block">Simple Stories. Profound Solutions.</span>
            </div>
          </a>
        </div>
        
        <div className="flex lg:hidden">
          <button
            type="button"
            className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-700"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Bars3Icon className="h-6 w-6" />
          </button>
        </div>
        
        <div className="hidden lg:flex lg:gap-x-8 lg:items-center">
          <a href="#about" className="text-sm font-semibold leading-6 text-gray-900 hover:text-blue-600 transition-colors">About</a>
          <a href="#services" className="text-sm font-semibold leading-6 text-gray-900 hover:text-blue-600 transition-colors">Services</a>
          <a href="#portfolio" className="text-sm font-semibold leading-6 text-gray-900 hover:text-blue-600 transition-colors">Portfolio</a>
          <a href="#contact" className="text-sm font-semibold leading-6 text-gray-900 hover:text-blue-600 transition-colors">Contact</a>
          <div className="flex items-center gap-4">
            <a href="#contact" className="text-sm font-semibold leading-6 text-white gradient-bg px-4 py-2 rounded-full hover:opacity-90 transition-all transform hover:scale-105">
              Get Started
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
}