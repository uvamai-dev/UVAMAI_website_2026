import { NextResponse } from "next/server";
import { getSafeMiraiUrl } from "@/lib/miraiLinks";

export async function GET() {
  const statusUrl = getSafeMiraiUrl("NEXT_PUBLIC_MIRAI_STATUS_API_URL");

  if (!statusUrl) {
    return NextResponse.json({
      status: "unconfigured",
      message: "MIRAI status endpoint is not configured."
    });
  }

  try {
    const response = await fetch(statusUrl, {
      headers: { accept: "application/json" },
      cache: "no-store"
    });

    if (!response.ok) {
      return NextResponse.json({ status: "limited" }, { status: 200 });
    }

    return NextResponse.json({ status: "available" });
  } catch {
    return NextResponse.json({ status: "limited" }, { status: 200 });
  }
}
