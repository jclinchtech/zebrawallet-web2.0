import { afterEach, describe, expect, it, vi } from "vitest";
import { fetchStatisticsSnapshot, getInitialStatistics, getStatisticsApiUrl } from "@/lib/statistics-api";
import { statisticsPayload } from "@/tests/fixtures/statistics-payload";

afterEach(() => vi.unstubAllEnvs());

describe("documented ZebraWallet statistics snapshot source", () => {
  it("uses the configured snapshot URL and normalizes live data", async () => {
    const fetcher = vi.fn<typeof fetch>().mockResolvedValue(new Response(JSON.stringify(statisticsPayload), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    }));
    const snapshot = await fetchStatisticsSnapshot(fetcher);
    expect(snapshot.source).toBe("live");
    expect(snapshot.metrics.valueKobo).toBe(19_376_398_835);
    expect(fetcher).toHaveBeenCalledWith(new URL("https://web.zebrawallet.org/stats-api/snapshot"), expect.objectContaining({
      method: "GET",
      cache: "no-store",
      redirect: "manual",
    }));
  });

  it("uses a server-configured API base URL for snapshot and stream paths", () => {
    vi.stubEnv("STATISTICS_API_BASE_URL", "https://metrics.example.test/v2/stats/");
    expect(getStatisticsApiUrl("snapshot").href).toBe("https://metrics.example.test/v2/stats/snapshot");
    expect(getStatisticsApiUrl("stream").href).toBe("https://metrics.example.test/v2/stats/stream");
  });

  it("uses the configured base for the snapshot request", async () => {
    vi.stubEnv("STATISTICS_API_BASE_URL", "https://metrics.example.test/reports/");
    const fetcher = vi.fn<typeof fetch>().mockResolvedValue(new Response(JSON.stringify(statisticsPayload), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    }));

    await fetchStatisticsSnapshot(fetcher);
    expect(fetcher).toHaveBeenCalledWith(new URL("https://metrics.example.test/reports/snapshot"), expect.any(Object));
  });

  it("rejects unsafe or malformed configured API base URLs", () => {
    vi.stubEnv("STATISTICS_API_BASE_URL", "http://metrics.example.test/stats/");
    expect(() => getStatisticsApiUrl("snapshot")).toThrow("HTTPS URL");
    vi.stubEnv("STATISTICS_API_BASE_URL", "https://user:pass@metrics.example.test/stats/");
    expect(() => getStatisticsApiUrl("stream")).toThrow("HTTPS URL");
    vi.stubEnv("STATISTICS_API_BASE_URL", "https://metrics.example.test/stats/?next=bad");
    expect(() => getStatisticsApiUrl("stream")).toThrow("HTTPS URL");
  });

  it("rejects HTML, invalid JSON and oversized snapshot responses", async () => {
    const html = vi.fn<typeof fetch>().mockResolvedValue(new Response("<html>site page</html>", {
      headers: { "Content-Type": "text/html" },
    }));
    await expect(fetchStatisticsSnapshot(html)).rejects.toThrow("did not return JSON");
    await expect(getInitialStatistics(html)).resolves.toBeNull();

    const invalid = vi.fn<typeof fetch>().mockResolvedValue(new Response("{", {
      headers: { "Content-Type": "application/json" },
    }));
    await expect(getInitialStatistics(invalid)).resolves.toBeNull();

    const large = vi.fn<typeof fetch>().mockResolvedValue(new Response("x".repeat(65 * 1024), {
      headers: { "Content-Type": "application/json" },
    }));
    await expect(fetchStatisticsSnapshot(large)).rejects.toThrow("too large");
  });

  it("does not treat a failed live request as zero or fixture data", async () => {
    const failed = vi.fn<typeof fetch>().mockRejectedValue(new Error("offline"));
    await expect(getInitialStatistics(failed)).resolves.toBeNull();
  });
});
