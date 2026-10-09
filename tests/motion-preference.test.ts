import { afterEach, describe, expect, it, vi } from "vitest";
import { MOTION_PREFERENCE_KEY, reducedMotionSnapshot, setVisitorReducedMotion, subscribeReducedMotion, visitorReducesMotion } from "@/lib/motion-preference";

// Exercise real EventTarget subscriptions, including storage-denied browser behavior.
function browserFixture(system = false, blockedStorage = false) {
  const store = new Map<string, string>();
  const media = Object.assign(new EventTarget(), { matches: system });
  const browser = Object.assign(new EventTarget(), {
    matchMedia: () => media,
    localStorage: {
      getItem: (key: string) => store.get(key) ?? null,
      setItem: (key: string, value: string) => { if (blockedStorage) throw new Error("storage blocked"); store.set(key, value); },
    },
  });
  vi.stubGlobal("window", browser);
  setVisitorReducedMotion(false);
  return { store, media, browser };
}

describe("visitor motion preference", () => {
  afterEach(() => vi.unstubAllGlobals());
  it("persists a local choice and notifies existing hero/footer subscriptions", () => {
    const test = browserFixture();
    const notify = vi.fn();
    const unsubscribe = subscribeReducedMotion(notify);
    setVisitorReducedMotion(true);
    expect(test.store.get(MOTION_PREFERENCE_KEY)).toBe("true");
    expect(reducedMotionSnapshot()).toBe(true);
    expect(notify).toHaveBeenCalledOnce();
    unsubscribe();
    setVisitorReducedMotion(false);
    expect(notify).toHaveBeenCalledOnce();
  });
  it("retains the choice when writes are blocked but storage reads still work", () => {
    browserFixture(false, true);
    setVisitorReducedMotion(true);
    expect(visitorReducesMotion()).toBe(true);
    setVisitorReducedMotion(false);
    expect(visitorReducesMotion()).toBe(false);
  });
  it("never overrides device reduction and tracks live OS changes", () => {
    const test = browserFixture(true);
    const notify = vi.fn();
    const unsubscribe = subscribeReducedMotion(notify);
    expect(reducedMotionSnapshot()).toBe(true);
    test.media.matches = false;
    test.media.dispatchEvent(new Event("change"));
    expect(reducedMotionSnapshot()).toBe(false);
    expect(notify).toHaveBeenCalledOnce();
    unsubscribe();
  });
  it("refreshes a changed preference from another tab and ignores unrelated storage", () => {
    const test = browserFixture();
    const notify = vi.fn();
    const unsubscribe = subscribeReducedMotion(notify);
    test.store.set(MOTION_PREFERENCE_KEY, "true");
    test.browser.dispatchEvent(Object.assign(new Event("storage"), { key: "unrelated" }));
    expect(notify).not.toHaveBeenCalled();
    test.browser.dispatchEvent(Object.assign(new Event("storage"), { key: MOTION_PREFERENCE_KEY }));
    expect(reducedMotionSnapshot()).toBe(true);
    expect(notify).toHaveBeenCalledOnce();
    test.store.clear();
    test.browser.dispatchEvent(Object.assign(new Event("storage"), { key: null }));
    expect(reducedMotionSnapshot()).toBe(false);
    expect(notify).toHaveBeenCalledTimes(2);
    unsubscribe();
  });
  it("works in memory when all browser storage access is denied", () => {
    const test = browserFixture(false, true);
    test.browser.localStorage.getItem = () => { throw new Error("storage denied"); };
    const unsubscribe = subscribeReducedMotion(() => undefined);
    test.browser.dispatchEvent(Object.assign(new Event("storage"), { key: null }));
    expect(visitorReducesMotion()).toBe(false);
    setVisitorReducedMotion(true);
    expect(visitorReducesMotion()).toBe(true);
    unsubscribe();
  });
  it("fails static without crashing when media-query access throws", () => {
    const test = browserFixture();
    test.browser.matchMedia = () => { throw new Error("media unavailable"); };
    expect(reducedMotionSnapshot()).toBe(true);
    const notify = vi.fn();
    const unsubscribe = subscribeReducedMotion(notify);
    setVisitorReducedMotion(true);
    expect(notify).toHaveBeenCalledOnce();
    unsubscribe();
  });
});
