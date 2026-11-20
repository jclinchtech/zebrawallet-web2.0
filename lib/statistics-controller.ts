import { statisticsSchema, type StatisticsSnapshot } from "@/lib/statistics";
import { runStatisticsStream, type StreamPhase } from "@/lib/statistics-stream";

export interface StatisticsState {
  snapshot: StatisticsSnapshot | null;
  phase: StreamPhase;
}
export type StatisticsStream = typeof runStatisticsStream;

export function initialStatisticsState(snapshot: StatisticsSnapshot | null): StatisticsState {
  const parsed = snapshot ? statisticsSchema.safeParse(snapshot) : null;
  return { snapshot: parsed?.success ? parsed.data : null, phase: "connecting" };
}

// Maintain the last validated aggregate while the same-origin SSE connection retries.
export function connectStatistics(
  initial: StatisticsSnapshot | null,
  notify: (state: StatisticsState) => void,
  stream: StatisticsStream = runStatisticsStream,
) {
  let state = initialStatisticsState(initial);
  let visible = false;
  let inView = false;
  let disposed = false;
  let generation = 0;
  let request: AbortController | undefined;

  const publish = (patch: Partial<StatisticsState>) => {
    state = { ...state, ...patch };
    if (!disposed) notify(state);
  };
  const active = () => !disposed && visible && inView;

  function reconcile() {
    if (!active()) {
      generation++;
      request?.abort();
      request = undefined;
      return;
    }
    if (request) return;
    const current = ++generation;
    const abort = new AbortController();
    request = abort;
    void stream(
      abort.signal,
      snapshot => {
        if (disposed || current !== generation) return;
        const parsed = statisticsSchema.safeParse(snapshot);
        if (!parsed.success || parsed.data.source !== "live") {
          publish({ phase: "invalid" });
          return;
        }
        publish({ snapshot: parsed.data });
      },
      phase => {
        if (!disposed && current === generation) publish({ phase });
      },
    ).catch(() => {
      if (!disposed && current === generation) publish({ phase: state.snapshot ? "reconnecting" : "invalid" });
    }).finally(() => {
      if (current === generation) request = undefined;
    });
  }

  return {
    setVisible(value: boolean) {
      if (visible !== value) {
        visible = value;
        reconcile();
      }
    },
    setInView(value: boolean) {
      if (inView !== value) {
        inView = value;
        reconcile();
      }
    },
    dispose() {
      disposed = true;
      generation++;
      request?.abort();
      request = undefined;
    },
  };
}
