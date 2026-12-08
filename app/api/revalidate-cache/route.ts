import { timingSafeEqual } from "node:crypto";
import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { PORTFOLIO_CACHE_TAG } from "@/lib/portfolio";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const expectedSecret = process.env.REVALIDATION_SECRET;
  if (!expectedSecret) {
    return NextResponse.json(
      { revalidated: false, error: "Revalidation is not configured" },
      { status: 500 },
    );
  }

  const providedSecret = new URL(request.url).searchParams.get("secret");
  if (!providedSecret) {
    return NextResponse.json(
      { revalidated: false, error: "Unauthorized" },
      { status: 401 },
    );
  }

  const provided = Buffer.from(providedSecret);
  const expected = Buffer.from(expectedSecret);
  if (
    provided.length !== expected.length ||
    !timingSafeEqual(provided, expected)
  ) {
    return NextResponse.json(
      { revalidated: false, error: "Unauthorized" },
      { status: 401 },
    );
  }

  revalidateTag(PORTFOLIO_CACHE_TAG);
  revalidatePath("/", "layout");

  return NextResponse.json({
    revalidated: true,
    timestamp: new Date().toISOString(),
  });
}
