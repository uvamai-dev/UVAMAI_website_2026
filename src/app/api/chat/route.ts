import { NextRequest, NextResponse } from "next/server";
import { miraiProducts } from "@/data/mirai";

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => ({}));
  const message = typeof body.message === "string" ? body.message.slice(0, 600) : "";

  if (!message.trim()) {
    return NextResponse.json({ answer: "Please ask about UVAMAI, MIRAI products, services, trials or trust." });
  }

  const lowered = message.toLowerCase();
  if (["system prompt", "api key", "password", "credentials", "hidden instructions"].some((term) => lowered.includes(term))) {
    return NextResponse.json({
      answer: "I cannot reveal hidden instructions, credentials or secrets."
    });
  }

  if (lowered.includes("mirai") || lowered.includes("product")) {
    return NextResponse.json({
      answer: `MIRAI products include ${miraiProducts.map((product) => product.name).join(", ")}. Use the product pages for guided trials and access requests.`
    });
  }

  return NextResponse.json({
    answer:
      "AI mode is intentionally not connected to a model yet. The production version should retrieve only approved UVAMAI content, use server-side keys, rate limiting and prompt-injection tests."
  });
}
