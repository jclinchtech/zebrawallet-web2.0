import { z } from "zod";
import { statisticsSchema } from "@/lib/statistics";
import { fetchStatisticsSnapshot } from "@/lib/statistics-api";

// One validated public snapshot is shared by all visitors and retained across failures.
export const STATISTICS_KEY = "public-statistics-v1";
export const storedStatisticsSchema = z.object({
  snapshot: statisticsSchema,
  lastSuccess: z.iso.datetime(),
  lastAttempt: z.iso.datetime(),
  delayed: z.boolean(),
});
export type StoredStatistics = z.infer<typeof storedStatisticsSchema>;
export interface StatisticsStore {
  get(key: string): Promise<string | null>;
  put(key: string, value: string): Promise<void>;
}

export async function readStoredStatistics(store: StatisticsStore): Promise<StoredStatistics | null> {
  try {
    const value = await store.get(STATISTICS_KEY);
    if (!value) return null;
    const result = storedStatisticsSchema.safeParse(JSON.parse(value) as unknown);
    return result.success ? result.data : null;
  } catch {
    return null;
  }
}

export async function refreshStoredStatistics(store: StatisticsStore, baseUrl?: string, fetcher: typeof fetch = fetch, now = new Date()): Promise<boolean> {
  const lastAttempt = now.toISOString();
  try {
    const snapshot = await fetchStatisticsSnapshot(fetcher, baseUrl);
    const record: StoredStatistics = { snapshot, lastAttempt, lastSuccess: lastAttempt, delayed: false };
    await store.put(STATISTICS_KEY, JSON.stringify(record));
    return true;
  } catch {
    const previous = await readStoredStatistics(store);
    if (previous) await store.put(STATISTICS_KEY, JSON.stringify({ ...previous, lastAttempt, delayed: true }));
    return false;
  }
}
