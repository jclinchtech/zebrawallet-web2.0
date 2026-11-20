import { describe, expect, it } from "vitest";
import { runStatisticsStream } from "@/lib/statistics-stream";
import { statisticsPayload } from "@/tests/fixtures/statistics-payload";

describe("live statistics SSE consumer", () => {
  it("accepts a valid prime/update frame and stops cleanly when cancelled", async () => {
    const abort = new AbortController();
    const phases: string[] = [];
    const snapshots: number[] = [];
    const update = structuredClone(statisticsPayload);
    update.scalars.no_tx_today = 7981;
    update.series.daily_tx.at(-1)!.value = 7981;
    const body = "event: prime\ndata: " + JSON.stringify(statisticsPayload) + "\n\n"
      + "event: update\ndata: " + JSON.stringify(update) + "\n\n";
    const fetcher: typeof fetch = async input => {
      expect(input).toBe("/api/statistics/stream/");
      return new Response(body, { headers: { "Content-Type": "text/event-stream" } });
    };
    await runStatisticsStream(abort.signal, snapshot => {
      snapshots.push(snapshot.metrics.transactions);
      if (snapshots.length === 2) abort.abort();
    }, phase => phases.push(phase), fetcher);

    expect(snapshots).toEqual([7980, 7981]);
    expect(phases).toContain("live");
  });

  it("rejects an invalid frame, reports reconnecting and retries the stream", async () => {
    const abort = new AbortController();
    const phases: string[] = [];
    let attempts = 0;
    const snapshots: number[] = [];
    const fetcher: typeof fetch = async () => {
      attempts++;
      if (attempts === 1) return new Response("data: not-json\n\n", { headers: { "Content-Type": "text/event-stream" } });
      return new Response("data: " + JSON.stringify(statisticsPayload) + "\n\n", { headers: { "Content-Type": "text/event-stream" } });
    };
    await runStatisticsStream(abort.signal, snapshot => {
      snapshots.push(snapshot.metrics.transactions);
      abort.abort();
    }, phase => phases.push(phase), fetcher);
    expect(attempts).toBe(2);
    expect(snapshots).toEqual([7980]);
    expect(phases).toContain("invalid");
    expect(phases).toContain("reconnecting");
    expect(phases).toContain("live");
  });
});
