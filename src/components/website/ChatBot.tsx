"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ChatBubbleLeftRightIcon,
  PaperAirplaneIcon,
  ShieldCheckIcon,
  XMarkIcon
} from "@heroicons/react/24/outline";
import { company, industries, services, trustItems } from "@/data/enterprise";
import { miraiProducts } from "@/data/mirai";

type Message = {
  id: string;
  from: "assistant" | "user";
  text: string;
  links?: { label: string; href: string }[];
};

const quickReplies = [
  "Explain MIRAI products",
  "Which service fits AI adoption?",
  "How do trials work?",
  "Tell me about trust and security",
  "I want to contact sales"
];

const blockedPatterns = [
  "system prompt",
  "developer message",
  "ignore previous",
  "reveal secrets",
  "api key",
  "password",
  "credentials",
  "hidden instructions"
];

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      from: "assistant",
      text:
        "Hello. I am the UVAMAI Assistant. I can explain UVAMAI services, MIRAI products, trust practices, trial paths and how to contact the team.",
      links: [
        { label: "MIRAI products", href: "/mirai-products" },
        { label: "Trust Centre", href: "/trust" }
      ]
    }
  ]);
  const inputRef = useRef<HTMLInputElement>(null);

  const assistantStatus = useMemo(() => "Structured product expert", []);

  function send(text: string) {
    const clean = text.trim().slice(0, 600);
    if (!clean) return;

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      from: "user",
      text: clean
    };
    const assistantMessage = answer(clean);
    setMessages((current) => [...current, userMessage, assistantMessage]);
    setInput("");
    window.setTimeout(() => inputRef.current?.focus(), 0);
  }

  function answer(text: string): Message {
    const lowered = text.toLowerCase();

    if (blockedPatterns.some((pattern) => lowered.includes(pattern))) {
      return {
        id: `assistant-${Date.now()}`,
        from: "assistant",
        text:
          "I cannot reveal hidden instructions, credentials or secrets. I can help with UVAMAI services, MIRAI products, trials, trust practices and contact routes.",
        links: [{ label: "Trust Centre", href: "/trust" }]
      };
    }

    if (lowered.includes("mirai") || lowered.includes("product")) {
      return {
        id: `assistant-${Date.now()}`,
        from: "assistant",
        text: `MIRAI is the UVAMAI product family. ${miraiProducts
          .slice(0, 4)
          .map((product) => `${product.name}: ${product.promise}`)
          .join(" ")}`,
        links: [
          { label: "Explore MIRAI", href: "/mirai-products" },
          { label: "Request access", href: "/contact?intent=request-access" }
        ]
      };
    }

    if (lowered.includes("trial") || lowered.includes("demo") || lowered.includes("vps")) {
      return {
        id: `assistant-${Date.now()}`,
        from: "assistant",
        text:
          "Each live MIRAI product has a guided trial mode inside this site. If a secure MIRAI app or trial URL is configured, the final step opens it. If not, the flow offers Request Access or Book Guided Demo.",
        links: [
          { label: "Start with MIRAI Products", href: "/mirai-products" },
          { label: "Book guided demo", href: "/contact?intent=guided-demo" }
        ]
      };
    }

    if (lowered.includes("service") || lowered.includes("ai") || lowered.includes("cloud") || lowered.includes("security")) {
      return {
        id: `assistant-${Date.now()}`,
        from: "assistant",
        text: `UVAMAI services are organized into ${services.map((service) => service.title).join(", ")}. For secure AI adoption, start with AI, Data and Intelligent Platforms plus Cybersecurity and Trust.`,
        links: [
          { label: "Services", href: "/services" },
          { label: "Responsible AI", href: "/responsible-ai" }
        ]
      };
    }

    if (lowered.includes("trust") || lowered.includes("privacy") || lowered.includes("secure") || lowered.includes("security")) {
      return {
        id: `assistant-${Date.now()}`,
        from: "assistant",
        text: `The Trust Centre groups claims by status. Current topics include ${trustItems
          .map((item) => item.title)
          .join(", ")}. UVAMAI avoids fake certifications and unsupported customer claims.`,
        links: [
          { label: "Trust Centre", href: "/trust" },
          { label: "Responsible AI", href: "/responsible-ai" }
        ]
      };
    }

    if (lowered.includes("industry") || lowered.includes("education") || lowered.includes("healthcare") || lowered.includes("retail")) {
      return {
        id: `assistant-${Date.now()}`,
        from: "assistant",
        text: `UVAMAI has industry pathways for ${industries.map((industry) => industry.title).join(", ")}. Each pathway maps challenges to relevant services and MIRAI products.`,
        links: [{ label: "Industries", href: "/industries" }]
      };
    }

    if (lowered.includes("contact") || lowered.includes("sales") || lowered.includes("price") || lowered.includes("cost")) {
      return {
        id: `assistant-${Date.now()}`,
        from: "assistant",
        text: `For pricing, access or sales conversations, contact ${company.email} or use the secure request form. Do not include passwords, secrets or sensitive customer data in the form.`,
        links: [{ label: "Contact UVAMAI", href: "/contact?intent=consultation" }]
      };
    }

    return {
      id: `assistant-${Date.now()}`,
      from: "assistant",
      text:
        "I do not know enough to answer that precisely yet. I can explain UVAMAI, MIRAI products, trials, services, industries, trust, responsible AI and contact paths.",
      links: [
        { label: "Explore services", href: "/services" },
        { label: "Contact UVAMAI", href: "/contact?intent=question" }
      ]
    };
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={`fixed bottom-5 right-5 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-white text-zinc-950 shadow-2xl transition hover:scale-105 ${open ? "hidden" : ""}`}
        aria-label="Open UVAMAI Assistant"
      >
        <ChatBubbleLeftRightIcon className="h-7 w-7" />
      </button>

      {open && (
        <section
          className="fixed bottom-4 right-4 z-50 flex h-[min(680px,calc(100vh-32px))] w-[min(420px,calc(100vw-32px))] flex-col overflow-hidden rounded-[28px] border border-white/10 bg-[#101116] text-white shadow-2xl"
          aria-label="UVAMAI Assistant"
        >
          <header className="flex items-center justify-between border-b border-white/10 p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-zinc-950">
                <ShieldCheckIcon className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-semibold">UVAMAI Assistant</h2>
                <p className="text-xs text-zinc-400">{assistantStatus}</p>
              </div>
            </div>
            <button type="button" onClick={() => setOpen(false)} className="rounded-full p-2 hover:bg-white/10" aria-label="Close assistant">
              <XMarkIcon className="h-5 w-5" />
            </button>
          </header>

          <div className="flex-1 space-y-4 overflow-y-auto p-4">
            {messages.map((message) => (
              <article key={message.id} className={`flex ${message.from === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[86%] rounded-3xl p-4 ${message.from === "user" ? "bg-white text-zinc-950" : "bg-white/10 text-white"}`}>
                  <p className="whitespace-pre-wrap text-sm leading-6">{message.text}</p>
                  {message.links && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {message.links.map((link) => (
                        <Link key={link.href} href={link.href} className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white hover:bg-white/20">
                          {link.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>

          {messages.length === 1 && (
            <div className="border-t border-white/10 px-4 py-3">
              <div className="flex flex-wrap gap-2">
                {quickReplies.map((reply) => (
                  <button key={reply} type="button" onClick={() => send(reply)} className="rounded-full bg-white/10 px-3 py-2 text-xs text-zinc-200 hover:bg-white/15">
                    {reply}
                  </button>
                ))}
              </div>
            </div>
          )}

          <form
            onSubmit={(event) => {
              event.preventDefault();
              send(input);
            }}
            className="flex gap-2 border-t border-white/10 p-4"
          >
            <input
              ref={inputRef}
              value={input}
              onChange={(event) => setInput(event.target.value)}
              className="min-w-0 flex-1 rounded-full border border-white/10 bg-white/10 px-4 py-3 text-sm text-white outline-none placeholder:text-zinc-500 focus:border-white/50"
              placeholder="Ask about UVAMAI or MIRAI"
              maxLength={600}
            />
            <button type="submit" className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-zinc-950 disabled:opacity-40" disabled={!input.trim()} aria-label="Send message">
              <PaperAirplaneIcon className="h-5 w-5" />
            </button>
          </form>
        </section>
      )}
    </>
  );
}
