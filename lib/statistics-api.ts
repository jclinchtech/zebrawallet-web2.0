import { parseStatisticsPayload, type StatisticsSnapshot } from "@/lib/statistics";

export const DEFAULT_STATISTICS_API_BASE_URL = "https://web.zebrawallet.org/stats-api/";
const SNAPSHOT_TIMEOUT_MS = 5_000;
const SNAPSHOT_MAX_BYTES = 64 * 1024;

export function getStatisticsApiUrl(endpoint: "snapshot" | "stream", baseUrl = process.env.STATISTICS_API_BASE_URL): URL {
  const configuredBase = baseUrl?.trim() || DEFAULT_STATISTICS_API_BASE_URL;
  const base = new URL(configuredBase);
  if (base.protocol !== "https:" || base.username || base.password || base.search || base.hash) {
    throw new Error("Statistics API base URL must be a clean HTTPS URL");
  }
  base.pathname = `${base.pathname.replace(/\/+$/, "")}/`;
  return new URL(endpoint, base);
}

async function readBoundedBody(response: Response, maxBytes: number): Promise<string> {
  const declared = Number(response.headers.get("content-length"));
  if (Number.isFinite(declared) && declared > maxBytes) throw new Error("Statistics response is too large");
  if (!response.body) throw new Error("Statistics response has no body");

  const reader = response.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  try {
    while (true) {
      const result = await reader.read();
      if (result.done) break;
      total += result.value.byteLength;
      if (total > maxBytes) {
        await reader.cancel();
        throw new Error("Statistics response is too large");
      }
      chunks.push(result.value);
    }
  } finally {
    reader.releaseLock();
  }
  const body = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    body.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return new TextDecoder().decode(body);
}

export async function fetchStatisticsSnapshot(fetcher: typeof fetch = fetch, baseUrl?: string): Promise<StatisticsSnapshot> {
  const response = await fetcher(getStatisticsApiUrl("snapshot", baseUrl), {
    method: "GET",
    headers: { Accept: "application/json" },
    cache: "no-store",
    redirect: "manual",
    signal: AbortSignal.timeout(SNAPSHOT_TIMEOUT_MS),
  });
  if (!response.ok) throw new Error("Statistics snapshot request failed");
  if (!/^application\/json(?:\s*;|$)/i.test(response.headers.get("content-type") ?? "")) {
    throw new Error("Statistics snapshot did not return JSON");
  }
  const body = await readBoundedBody(response, SNAPSHOT_MAX_BYTES);
  return parseStatisticsPayload(JSON.parse(body) as unknown);
}

export async function getInitialStatistics(fetcher: typeof fetch = fetch): Promise<StatisticsSnapshot | null> {
  try {
    return await fetchStatisticsSnapshot(fetcher);
  } catch {
    return null;
  }
}
