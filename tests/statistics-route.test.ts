import { afterEach, describe, expect, it, vi } from "vitest";
import { GET } from "@/app/api/statistics/stream/route";

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

describe("same-origin statistics stream relay", () => {
  it("proxies the configured aggregate stream and does not forward visitor headers", async () => {
    vi.stubEnv("STATISTICS_API_BASE_URL", "https://metrics.example.test/v3/");
    const fetcher = vi.fn<typeof fetch>().mockResolvedValue(new Response("data: {}\n\n", {
      headers: { "Content-Type": "text/event-stream" },
    }));
    vi.stubGlobal("fetch", fetcher);
    const response = await GET(new Request("http://localhost/api/statistics/stream/", {
      headers: { Authorization: "Bearer private", Cookie: "session=private", "X-Forwarded-For": "127.0.0.1" },
    }));

    expect(response.status).toBe(200);
    expect(response.headers.get("cache-control")).toContain("no-store");
    expect(fetcher).toHaveBeenCalledWith(new URL("https://metrics.example.test/v3/stream"), expect.objectContaining({
      headers: { Accept: "text/event-stream" },
      cache: "no-store",
      redirect: "manual",
    }));
    const forwardedHeaders = (fetcher.mock.calls[0][1] as RequestInit).headers as Record<string, string>;
    expect(forwardedHeaders).not.toHaveProperty("Authorization");
    expect(forwardedHeaders).not.toHaveProperty("Cookie");
  });

  it("returns a generic unavailable response when the documented stream is HTML or fails", async () => {
    vi.stubGlobal("fetch", vi.fn<typeof fetch>().mockResolvedValue(new Response("<html>site</html>", {
      headers: { "Content-Type": "text/html" },
    })));
    const html = await GET(new Request("http://localhost/api/statistics/stream/"));
    expect(html.status).toBe(502);
    expect(await html.json()).toEqual({ error: "Live statistics are temporarily unavailable." });

    vi.stubGlobal("fetch", vi.fn<typeof fetch>().mockRejectedValue(new Error("offline")));
    const offline = await GET(new Request("http://localhost/api/statistics/stream/"));
    expect(offline.status).toBe(502);
    expect(await offline.json()).toEqual({ error: "Live statistics are temporarily unavailable." });
  });
});
