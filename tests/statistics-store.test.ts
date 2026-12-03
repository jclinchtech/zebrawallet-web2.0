import { describe, expect, it, vi } from "vitest";
import { readStoredStatistics, refreshStoredStatistics, STATISTICS_KEY, type StatisticsStore } from "@/lib/statistics-store";
import { statisticsPayload } from "@/tests/fixtures/statistics-payload";

function memoryStore(): StatisticsStore {
  const values = new Map<string, string>();
  return { get: async key => values.get(key) ?? null, put: async (key, value) => { values.set(key, value); } };
}

describe("shared scheduled statistics", () => {
  it("stores a validated snapshot, serves repeated readers without fetching and retains it on failure", async () => {
    const store = memoryStore();
    const fetcher = vi.fn<typeof fetch>().mockResolvedValue(new Response(JSON.stringify(statisticsPayload), { headers: { "Content-Type": "application/json" } }));
    expect(await refreshStoredStatistics(store, undefined, fetcher, new Date("2026-12-01T00:00:00Z"))).toBe(true);
    const first = await readStoredStatistics(store);
    expect(first?.snapshot.metrics.valueKobo).toBe(19_376_398_835);
    await Promise.all([readStoredStatistics(store), readStoredStatistics(store)]);
    expect(fetcher).toHaveBeenCalledTimes(1);
    const invalid = vi.fn<typeof fetch>().mockResolvedValue(new Response("<html>", { headers: { "Content-Type": "text/html" } }));
    expect(await refreshStoredStatistics(store, undefined, invalid, new Date("2026-12-04T00:00:00Z"))).toBe(false);
    const retained = await readStoredStatistics(store);
    expect(retained?.snapshot).toEqual(first?.snapshot);
    expect(retained?.lastSuccess).toBe(first?.lastSuccess);
    expect(retained?.delayed).toBe(true);
  });
  it("does not invent a snapshot when the source or stored value is invalid", async () => {
    const store = memoryStore();
    expect(await refreshStoredStatistics(store, undefined, vi.fn<typeof fetch>().mockRejectedValue(new Error("offline")))).toBe(false);
    expect(await readStoredStatistics(store)).toBeNull();
    await store.put(STATISTICS_KEY, "not-json");
    expect(await readStoredStatistics(store)).toBeNull();
  });
});
