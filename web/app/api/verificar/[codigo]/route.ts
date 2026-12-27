import { buildVerificationResponse } from "@/lib/verify-api";

export const dynamic = "force-dynamic";

export async function GET(
  _request: Request,
  context: { params: Promise<{ codigo: string }> }
) {
  const { codigo } = await context.params;
  return buildVerificationResponse(decodeURIComponent(codigo));
}
