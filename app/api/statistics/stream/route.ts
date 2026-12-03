// The former stream is retired to prevent per-visitor upstream connections.
export const dynamic = "force-dynamic";
export async function GET() {
  return Response.json({ error: "Live streaming is no longer available. Statistics update periodically." }, { status: 410, headers: { "Cache-Control": "no-store" } });
}
