// This preference contains no personal data and stays in the visitor's browser.
export const MOTION_PREFERENCE_KEY = "zebrawallet:reduce-motion";
export const MOTION_PREFERENCE_EVENT = "zebrawallet:motion-preference";
let localPreference: boolean | null = null;
export function visitorReducesMotion(): boolean {
  if (localPreference !== null) return localPreference;
  try { return window.localStorage.getItem(MOTION_PREFERENCE_KEY) === "true"; }
  catch { return false; }
}
export function systemReducesMotion(): boolean {
  try { return typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches; }
  catch { return true; } // A failing preference API should not crash the footer or enable motion.
}
export function reducedMotionSnapshot(): boolean { return systemReducesMotion() || visitorReducesMotion(); }
export function setVisitorReducedMotion(value: boolean) {
  localPreference = value;
  try { window.localStorage.setItem(MOTION_PREFERENCE_KEY, String(value)); } catch { /* Keep the choice in memory when storage is unavailable. */ }
  window.dispatchEvent(new Event(MOTION_PREFERENCE_EVENT));
}
// Both the footer and the hero receive OS, tab-local and cross-tab preference changes.
export function subscribeReducedMotion(notify: () => void): () => void {
  let media: MediaQueryList | null = null;
  try { media = typeof window.matchMedia === "function" ? window.matchMedia("(prefers-reduced-motion: reduce)") : null; }
  catch { /* Browser-local preference events remain usable if media queries fail. */ }
  const storage = (event: StorageEvent) => {
    if (event.key === MOTION_PREFERENCE_KEY || event.key === null) { localPreference = null; notify(); }
  };
  media?.addEventListener?.("change", notify);
  window.addEventListener(MOTION_PREFERENCE_EVENT, notify);
  window.addEventListener("storage", storage);
  return () => {
    media?.removeEventListener?.("change", notify);
    window.removeEventListener(MOTION_PREFERENCE_EVENT, notify);
    window.removeEventListener("storage", storage);
  };
}
