import { afterEach, describe, expect, it, vi } from "vitest";
import { connectStatistics, initialStatisticsState, type StatisticsState, type StatisticsStream } from "@/lib/statistics-controller";
import { statisticsPayload } from "@/tests/fixtures/statistics-payload";
import { parseStatisticsPayload, type StatisticsSnapshot } from "@/lib/statistics";

const initial = parseStatisticsPayload(statisticsPayload);
const nextPayload = structuredClone(statisticsPayload);
nextPayload.scalars.updated_at = "2026-10-15T13:59:10+01:00";
nextPayload.scalars.no_tx_today = 7981;
nextPayload.series.daily_tx.at(-1)!.value = 7981;
const next: StatisticsSnapshot = parseStatisticsPayload(nextPayload);
afterEach(() => { vi.useRealTimers(); });

function makeStream() {
  let signal: AbortSignal | undefined;
  let receive: ((value: unknown) => void) | undefined;
  let setPhase: ((value: StatisticsState["phase"]) => void) | undefined;
  const stream: StatisticsStream = (received, onSnapshot, onStatus) => {
    signal = received;
    receive = value => onSnapshot(value as StatisticsSnapshot);
    setPhase = onStatus;
    return new Promise<void>(resolve => received.addEventListener("abort", () => resolve(), { once: true }));
  };
  const states: StatisticsState[] = [];
  const controller = connectStatistics(initial, state => states.push(state), stream);
  return { controller, states, latest: () => states.at(-1)!, signal: () => signal, receive: () => receive!, setPhase: () => setPhase! };
}

describe("live statistics connection lifecycle", () => {
  it("opens only while the page is visible and the statistics section is in view", () => {
    const test = makeStream();
    test.controller.setVisible(true);
    expect(test.signal()).toBeUndefined();
    test.controller.setInView(true);
    expect(test.signal()).toBeDefined();
    expect(initialStatisticsState(initial)).toEqual({ snapshot: initial, phase: "connecting" });
    test.controller.dispose();
  });

  it("retains the last validated snapshot during reconnect and accepts newer live data", () => {
    const test = makeStream();
    test.controller.setVisible(true);
    test.controller.setInView(true);
    test.setPhase()("reconnecting");
    expect(test.latest().snapshot).toEqual(initial);
    test.receive()(next);
    expect(test.latest().snapshot).toEqual(next);
    expect(test.latest().phase).toBe("reconnecting");
    test.setPhase()("live");
    expect(test.latest().phase).toBe("live");
    test.controller.dispose();
  });

  it("aborts the stream offscreen, hidden, and on disposal", () => {
    const test = makeStream();
    test.controller.setVisible(true);
    test.controller.setInView(true);
    const first = test.signal()!;
    test.controller.setInView(false);
    expect(first.aborted).toBe(true);
    test.controller.setInView(true);
    const second = test.signal()!;
    test.controller.setVisible(false);
    expect(second.aborted).toBe(true);
    test.controller.setVisible(true);
    test.controller.setInView(true);
    const third = test.signal()!;
    test.controller.dispose();
    expect(third.aborted).toBe(true);
  });

  it("ignores snapshots arriving after the stream is cancelled", () => {
    const test = makeStream();
    test.controller.setVisible(true);
    test.controller.setInView(true);
    test.setPhase()("live");
    test.controller.setVisible(false);
    test.receive()(next);
    expect(test.latest().snapshot).toEqual(initial);
    test.controller.dispose();
  });

  it("rejects a non-live source and invalid snapshot while preserving last-good data", () => {
    const test = makeStream();
    test.controller.setVisible(true);
    test.controller.setInView(true);
    test.receive()({ ...next, source: "demo" });
    expect(test.latest().snapshot).toEqual(initial);
    expect(test.latest().phase).toBe("invalid");
    test.controller.dispose();
  });
});
