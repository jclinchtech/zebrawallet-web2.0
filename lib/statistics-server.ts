import { getCloudflareContext } from "@opennextjs/cloudflare";
import { readStoredStatistics, type StatisticsStore, type StoredStatistics } from "@/lib/statistics-store";

// A missing binding or unavailable storage never triggers a per-visitor upstream request.
export async function getStoredStatistics(): Promise<StoredStatistics | null> {
  try {
    const { env } = await getCloudflareContext({ async: true });
    const store = (env as unknown as { STATISTICS_SNAPSHOT?: StatisticsStore }).STATISTICS_SNAPSHOT;
    const record = store ? await readStoredStatistics(store) : null;
    return record ? { ...record, delayed: record.delayed || Date.now() - Date.parse(record.lastSuccess) > 4 * 86_400_000 || Date.now() - Date.parse(record.snapshot.asOf) > 4 * 86_400_000 } : null;
  } catch {
    return null;
  }
}
