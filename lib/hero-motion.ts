import { reducedMotionSnapshot, subscribeReducedMotion } from "@/lib/motion-preference";

// Motion is an optional enhancement; every readiness gate starts closed.
export type HeroMotionSnapshot = {
  mode: "static" | "running" | "paused";
};

export const STATIC_HERO_MOTION: HeroMotionSnapshot = {
  mode: "static",
};

type Watch = (notify: (value: boolean) => void) => () => void;
export type HeroMotionSources = {
  watchImage: Watch;
  watchViewport: Watch;
  watchVisibility: Watch;
  watchReducedMotion: Watch;
};

// Event subscriptions, rather than frame callbacks, keep React out of the animation loop.
export function connectHeroMotion(sources: HeroMotionSources | null, notify: (snapshot: HeroMotionSnapshot) => void) {
  let supported = false, loaded = false, inView = false, visible = false, reduced = true;
  let disposed = false;
  let previous = STATIC_HERO_MOTION;
  const subscriptions: (() => void)[] = [];
  const publish = () => {
    if (disposed) return;
    const ready = supported && loaded && !reduced;
    const mode = !ready ? "static" : inView && visible ? "running" : "paused";
    const next: HeroMotionSnapshot = { mode };
    if (next.mode !== previous.mode) {
      previous = next;
      notify(next);
    }
  };
  const cleanUp = () => {
    for (const unsubscribe of subscriptions.splice(0).reverse()) {
      try { unsubscribe(); } catch { /* A failed detach must not prevent the remaining cleanup. */ }
    }
  };
  if (sources) {
    try {
      subscriptions.push(sources.watchReducedMotion(value => { reduced = value; publish(); }));
      subscriptions.push(sources.watchVisibility(value => { visible = value; publish(); }));
      subscriptions.push(sources.watchImage(value => { loaded = value; publish(); }));
      subscriptions.push(sources.watchViewport(value => { inView = value; publish(); }));
      supported = true;
      publish();
    } catch {
      // Unsupported or failing browser APIs leave the original static hero usable.
      supported = false;
      cleanUp();
      publish();
    }
  }
  return {
    dispose() { disposed = true; cleanUp(); },
  };
}

// All browser access stays behind the mounted client boundary.
export function browserHeroMotionSources(hero: Element, phone: HTMLImageElement): HeroMotionSources | null {
  if (typeof window.matchMedia !== "function" || typeof window.IntersectionObserver !== "function"
    || !window.CSS?.supports("translate", "0 1px") || !window.CSS.supports("rotate", "1deg")) return null;
  const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (typeof preference.addEventListener !== "function") return null;
  return {
    watchReducedMotion(notify) {
      const change = () => notify(reducedMotionSnapshot());
      const unsubscribe = subscribeReducedMotion(change);
      change();
      return unsubscribe;
    },
    watchVisibility(notify) {
      const change = () => notify(document.visibilityState === "visible");
      document.addEventListener("visibilitychange", change);
      change();
      return () => document.removeEventListener("visibilitychange", change);
    },
    watchImage(notify) {
      const loaded = () => notify(phone.complete && phone.naturalWidth > 0);
      const failed = () => notify(false);
      phone.addEventListener("load", loaded);
      phone.addEventListener("error", failed);
      loaded();
      return () => { phone.removeEventListener("load", loaded); phone.removeEventListener("error", failed); };
    },
    watchViewport(notify) {
      const observer = new IntersectionObserver(entries => {
        const entry = entries.find(item => item.target === hero);
        // Threshold zero also reports edge contact; relying on ratio can miss the next entry.
        if (entry) notify(entry.isIntersecting);
      }, { threshold: 0 });
      try { observer.observe(hero); } catch (error) { observer.disconnect(); throw error; }
      return () => observer.disconnect();
    },
  };
}
