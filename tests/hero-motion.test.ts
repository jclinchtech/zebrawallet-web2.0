import { afterEach, describe, expect, it, vi } from "vitest";
import { browserHeroMotionSources, connectHeroMotion, type HeroMotionSources, type HeroMotionSnapshot } from "@/lib/hero-motion";

// Model browser events independently to exercise lifecycle races without a DOM dependency.
function fixture(initial: Partial<Record<keyof HeroMotionSources, boolean>> = {}) {
  const events = {} as Record<keyof HeroMotionSources, (value: boolean) => void>;
  const cleanup = vi.fn();
  const snapshots: HeroMotionSnapshot[] = [];
  const watch = (key: keyof HeroMotionSources) => (notify: (value: boolean) => void) => {
    events[key] = notify;
    notify(initial[key] ?? key !== "watchReducedMotion");
    return cleanup;
  };
  const sources: HeroMotionSources = {
    watchImage: watch("watchImage"), watchViewport: watch("watchViewport"),
    watchVisibility: watch("watchVisibility"), watchReducedMotion: watch("watchReducedMotion"),
  };
  const controller = connectHeroMotion(sources, state => snapshots.push(state));
  const latest = () => snapshots.at(-1);
  return { events, sources, cleanup, snapshots, controller, latest };
}

describe("hero motion readiness and lifecycle", () => {
  it("waits for a loaded image, including cached-load readiness", () => {
    const test = fixture({ watchImage: false });
    expect(test.snapshots).toEqual([]);
    test.events.watchImage(true);
    expect(test.latest()?.mode).toBe("running");
    test.events.watchImage(false);
    expect(test.latest()).toEqual({ mode: "static" });
    expect(fixture().latest()?.mode).toBe("running");
  });
  it("pauses when hidden or out of view and resumes only when both permit", () => {
    const test = fixture();
    test.events.watchViewport(false);
    expect(test.latest()?.mode).toBe("paused");
    test.events.watchVisibility(false);
    test.events.watchViewport(true);
    expect(test.latest()?.mode).toBe("paused");
    test.events.watchVisibility(true);
    expect(test.latest()?.mode).toBe("running");
  });
  it("keeps motion reduced through viewport and visibility changes", () => {
    const test = fixture();
    test.events.watchViewport(false); test.events.watchVisibility(false);
    test.events.watchReducedMotion(true);
    expect(test.latest()).toEqual({ mode: "static" });
    test.events.watchViewport(true); test.events.watchVisibility(true);
    expect(test.latest()).toEqual({ mode: "static" });
    test.events.watchReducedMotion(false);
    expect(test.latest()?.mode).toBe("running");
  });
  it("starts static for reduced motion and responds to live preference changes", () => {
    const test = fixture({ watchReducedMotion: true });
    expect(test.snapshots).toEqual([]);
    test.events.watchReducedMotion(false);
    expect(test.latest()).toEqual({ mode: "running" });
  });
  it("fails static for missing APIs and detaches partial subscriptions on setup failure", () => {
    const notify = vi.fn();
    const unsupported = connectHeroMotion(null, notify);
    unsupported.dispose();
    expect(notify).not.toHaveBeenCalled();
    const test = fixture();
    test.controller.dispose();
    test.cleanup.mockClear();
    const broken = { ...test.sources, watchViewport: () => { throw new Error("observer unavailable"); } };
    const connection = connectHeroMotion(broken, notify);
    expect(test.cleanup).toHaveBeenCalledTimes(3);
    connection.dispose();
    expect(notify).not.toHaveBeenCalled();
  });
  it("detaches all sources on unmount and ignores late queued callbacks", () => {
    const test = fixture();
    test.controller.dispose();
    expect(test.cleanup).toHaveBeenCalledTimes(4);
    const count = test.snapshots.length;
    test.events.watchReducedMotion(true); test.events.watchImage(false);
    expect(test.snapshots).toHaveLength(count);
    test.controller.dispose();
    expect(test.cleanup).toHaveBeenCalledTimes(4);
  });
});

describe("browser adapter boundaries", () => {
  afterEach(() => vi.unstubAllGlobals());
  it("handles a threshold-zero edge entry and cached images without waiting for another event", () => {
    const hero = new EventTarget() as unknown as Element;
    const phone = Object.assign(new EventTarget(), { complete: true, naturalWidth: 800 }) as unknown as HTMLImageElement;
    const documentEvents = Object.assign(new EventTarget(), { visibilityState: "visible" });
    const media = Object.assign(new EventTarget(), { matches: false });
    let observerCallback: IntersectionObserverCallback | undefined;
    const disconnect = vi.fn();
    class Observer {
      constructor(callback: IntersectionObserverCallback) { observerCallback = callback; }
      observe = vi.fn();
      disconnect = disconnect;
    }
    vi.stubGlobal("document", documentEvents);
    vi.stubGlobal("IntersectionObserver", Observer);
    vi.stubGlobal("window", Object.assign(new EventTarget(), { IntersectionObserver: Observer, matchMedia: () => media, CSS: { supports: () => true }, localStorage: { getItem: () => null } }));
    const states: HeroMotionSnapshot[] = [];
    const connection = connectHeroMotion(browserHeroMotionSources(hero, phone), state => states.push(state));
    observerCallback?.([{ target: hero, isIntersecting: true, intersectionRatio: 0 } as IntersectionObserverEntry], {} as IntersectionObserver);
    expect(states.at(-1)?.mode).toBe("running");
    observerCallback?.([{ target: hero, isIntersecting: false, intersectionRatio: 0 } as IntersectionObserverEntry], {} as IntersectionObserver);
    expect(states.at(-1)?.mode).toBe("paused");
    connection.dispose();
    expect(disconnect).toHaveBeenCalledOnce();
  });
  it("keeps unsupported transform or media APIs static", () => {
    vi.stubGlobal("window", { IntersectionObserver: () => undefined, matchMedia: () => undefined, CSS: { supports: () => false } });
    expect(browserHeroMotionSources({} as Element, {} as HTMLImageElement)).toBeNull();
  });
});
