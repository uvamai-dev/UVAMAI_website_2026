"use client";

import PublicFooter from "./PublicFooter";
import PublicHeader from "./PublicHeader";
import ChatBot from "@/components/website/ChatBot";

export default function PublicShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#f8fbff] text-[#07111f]">
      <PublicHeader />
      <main>{children}</main>
      <PublicFooter />
      <ChatBot />
    </div>
  );
}
