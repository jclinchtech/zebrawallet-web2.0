"use client";

import { parseStatisticsPayload, type StatisticsSnapshot } from "@/lib/statistics";

export type StreamPhase = "connecting" | "live" | "reconnecting" | "invalid";

async function waitBeforeReconnect(signal: AbortSignal, milliseconds: number): Promise<void> {
  await new Promise<void>(resolve => {
    const finish = () => {
      clearTimeout(timer);
      signal.removeEventListener("abort", finish);
      resolve();
    };
    const timer = setTimeout(finish, milliseconds);
    signal.addEventListener("abort", finish, { once: true });
    if (signal.aborted) finish();
  });
}

async function consumeEventStream(
  response: Response,
  signal: AbortSignal,
  onData: (data: string) => void,
): Promise<void> {
  if (!response.body) throw new Error("Live statistics stream has no body");
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  let dataLines: string[] = [];

  const dispatch = () => {
    if (dataLines.length) onData(dataLines.join("\n"));
    dataLines = [];
  };
  const line = (value: string) => {
    if (value === "") {
      dispatch();
      return;
    }
    if (value.startsWith(":")) return;
    if (value.startsWith("data:")) {
      dataLines.push(value.slice(value[5] === " " ? 6 : 5));
    }
  };

  try {
    while (!signal.aborted) {
      const result = await reader.read();
      if (result.done) break;
      buffer += decoder.decode(result.value, { stream: true });
      let newline = buffer.indexOf("\n");
      while (newline !== -1) {
        line(buffer.slice(0, newline).replace(/\r$/, ""));
        buffer = buffer.slice(newline + 1);
        newline = buffer.indexOf("\n");
      }
    }
    buffer += decoder.decode();
    if (buffer) line(buffer.replace(/\r$/, ""));
    dispatch();
  } finally {
    if (signal.aborted) await reader.cancel().catch(() => undefined);
    reader.releaseLock();
  }
}

export async function runStatisticsStream(
  signal: AbortSignal,
  onSnapshot: (snapshot: StatisticsSnapshot) => void,
  onPhase: (phase: StreamPhase) => void,
  fetcher: typeof fetch = fetch,
): Promise<void> {
  let retryMs = 1_000;
  while (!signal.aborted) {
    onPhase("connecting");
    try {
      const response = await fetcher("/api/statistics/stream/", {
        method: "GET",
        headers: { Accept: "text/event-stream" },
        cache: "no-store",
        signal,
      });
      if (!response.ok || !/^text\/event-stream(?:\s*;|$)/i.test(response.headers.get("content-type") ?? "")) {
        throw new Error("Live statistics stream is unavailable");
      }

      let receivedValidFrame = false;
      await consumeEventStream(response, signal, value => {
        try {
          const snapshot = parseStatisticsPayload(JSON.parse(value) as unknown);
          onSnapshot(snapshot);
          receivedValidFrame = true;
          retryMs = 1_000;
          onPhase("live");
        } catch {
          onPhase("invalid");
        }
      });
      if (!signal.aborted) throw new Error(receivedValidFrame ? "Live statistics stream ended" : "Live statistics stream sent no snapshot");
    } catch {
      if (signal.aborted) return;
      onPhase("reconnecting");
      await waitBeforeReconnect(signal, retryMs);
      retryMs = Math.min(retryMs * 2, 30_000);
    }
  }
}