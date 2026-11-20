import { describe, expect, it } from "vitest";
import { formatDuration, formatStatistic, nairaToKobo, parseStatisticsPayload, reportDate, reportDateKey } from "@/lib/statistics";
import { statisticsPayload } from "@/tests/fixtures/statistics-payload";

describe("ZebraWallet statistics API normalization", () => {
  it("normalizes the documented aggregate fields, WAT dates and NGN values", () => {
    const data = parseStatisticsPayload(statisticsPayload);
    expect(data.source).toBe("live");
    expect(data.asOf).toBe("2026-10-15T12:58:10.000Z");
    expect(data.metrics).toEqual({ transactions: 7980, valueKobo: 19_376_398_835, customers: 201411, uptime: 99.85 });
    expect(data.downtimeSeconds).toBe(3_780);
    expect(data.daily).toHaveLength(7);
    expect(data.weekly).toHaveLength(8);
    expect(data.customers).toHaveLength(3);
    expect(data.availability).toHaveLength(3);
    expect(data.customers[0].date).toBe("2026-09-15T23:00:00.000Z");
    expect(reportDateKey(data.customers.at(-1)!.date)).toBe("2026-10-15");
    expect(reportDate(data.customers.at(-1)!.date, true)).toContain("2026");
  });

  it("keeps sparse customer and availability history without filling missing days", () => {
    const data = parseStatisticsPayload(statisticsPayload);
    expect(data.customers.map(point => point.label)).toEqual(["16 Sept", "17 Sept", "15 Oct"]);
    expect(data.availability.map(point => point.hasInterruption)).toEqual([false, true, false]);
    expect(data.availability.reduce((sum, point) => sum + point.downtimeSeconds, 0)).toBe(1_140);
    expect(data.downtimeSeconds).toBe(3_780);
  });

  it("converts decimal NGN to exact integer kobo without float rounding", () => {
    expect(nairaToKobo(0.1)).toBe(10);
    expect(nairaToKobo(19.99)).toBe(1_999);
    expect(nairaToKobo(12345.67)).toBe(1_234_567);
    expect(() => nairaToKobo(0.1 + 0.2)).toThrow();
    expect(() => nairaToKobo(-1)).toThrow();
    expect(formatStatistic(1_234_567, "money")).toContain("12,345.67");
    expect(formatStatistic(0, "money")).toContain("0.00");
  });

  it("formats values and WAT durations for the existing reporting layout", () => {
    expect(formatStatistic(null, "money")).toBe("Unavailable");
    expect(formatStatistic(0, "count")).toBe("0");
    expect(formatStatistic(99.985, "percent")).toBe("99.99%");
    expect(formatDuration(3_780)).toBe("1h 3m");
    expect(formatDuration(0)).toBe("0s");
  });

  it("rejects invalid timestamps, downtime, numeric ranges and duplicate dates", () => {
    const badTimestamp = structuredClone(statisticsPayload);
    badTimestamp.scalars.updated_at = "2026-10-15T13:58:10";
    expect(() => parseStatisticsPayload(badTimestamp)).toThrow();

    const impossibleTimestamp = structuredClone(statisticsPayload);
    impossibleTimestamp.scalars.updated_at = "2026-02-30T13:58:10+01:00";
    expect(() => parseStatisticsPayload(impossibleTimestamp)).toThrow();

    const badDowntime = structuredClone(statisticsPayload);
    badDowntime.scalars.system_downtime = "unknown";
    expect(() => parseStatisticsPayload(badDowntime)).toThrow();

    const badUptime = structuredClone(statisticsPayload);
    badUptime.scalars.system_uptime_pct = 101;
    expect(() => parseStatisticsPayload(badUptime)).toThrow();

    const duplicate = structuredClone(statisticsPayload);
    duplicate.series.daily_tx[1].date = duplicate.series.daily_tx[0].date;
    expect(() => parseStatisticsPayload(duplicate)).toThrow();
  });

  it("rejects noninteger counts, excess points and future history", () => {
    const badCount = structuredClone(statisticsPayload);
    badCount.series.daily_tx[0].value = 0.5;
    expect(() => parseStatisticsPayload(badCount)).toThrow();

    const future = structuredClone(statisticsPayload);
    future.series.customer_growth.at(-1)!.date = "2026-10-16";
    expect(() => parseStatisticsPayload(future)).toThrow();

    const badDays = structuredClone(statisticsPayload);
    badDays.scalars.days_tracked = 31;
    expect(() => parseStatisticsPayload(badDays)).toThrow();

    const outsideWindow = structuredClone(statisticsPayload);
    outsideWindow.series.customer_growth[0].date = "2026-09-14";
    expect(() => parseStatisticsPayload(outsideWindow)).toThrow("outside the reporting window");
  });
});
