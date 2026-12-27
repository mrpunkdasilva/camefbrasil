import type { NextRequest } from "next/server";
import { buildVerificationResponse } from "@/lib/verify-api";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("codigo");
  return buildVerificationResponse(code);
}
