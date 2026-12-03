import { refreshStoredStatistics, type StatisticsStore } from "../lib/statistics-store";

// This scheduled-only Worker has no public HTTP endpoint.
const statisticsRefreshWorker = {
  async scheduled(_event: unknown, env: { STATISTICS_SNAPSHOT: StatisticsStore; STATISTICS_API_BASE_URL?: string }): Promise<void> {
    const refreshed = await refreshStoredStatistics(env.STATISTICS_SNAPSHOT, env.STATISTICS_API_BASE_URL);
    if (!refreshed) throw new Error("Statistics refresh failed; the last valid snapshot was retained.");
  },
};
export default statisticsRefreshWorker;
