import { getStatisticsApiUrl } from "@/lib/statistics-api";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
// Relay only the configured, documented public aggregate stream. Never forward visitor headers or expose upstream bodies.
export async function GET(request: Request) {
  let upstream: Response;
  try {
    upstream = await fetch(getStatisticsApiUrl("stream"), {
      method: "GET",
      headers: { Accept: "text/event-stream" },
      cache: "no-store",
      redirect: "manual",
      signal: request.signal,
    });
  } catch {
    return Response.json({ error: "Live statistics are temporarily unavailable." }, {
      status: 502,
      headers: { "Cache-Control": "no-store" },
    });
  }

  const contentType = upstream.headers.get("content-type") ?? "";
  if (upstream.status !== 200 || !/^text\/event-stream(?:\s*;|$)/i.test(contentType) || !upstream.body) {
    await upstream.body?.cancel().catch(() => undefined);
    return Response.json({ error: "Live statistics are temporarily unavailable." }, {
      status: 502,
      headers: { "Cache-Control": "no-store" },
    });
  }

  return new Response(upstream.body, {
    status: 200,
    headers: {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-store, no-transform",
      "X-Accel-Buffering": "no",
    },
  });
}
