"use client";

import { useEffect, useSyncExternalStore } from "react";
import { reducedMotionSnapshot, setVisitorReducedMotion, subscribeReducedMotion, systemReducesMotion } from "@/lib/motion-preference";

const subscribeHydration = () => () => undefined;
const hydratedSnapshot = () => true;
const serverSnapshot = () => false;

// A quiet footer setting replaces the hero control and never overrides the OS preference.
export function MotionPreference() {
  const hydrated = useSyncExternalStore(subscribeHydration, hydratedSnapshot, serverSnapshot);
  const reduced = useSyncExternalStore(subscribeReducedMotion, reducedMotionSnapshot, serverSnapshot);
  const systemReduced = useSyncExternalStore(subscribeReducedMotion, systemReducesMotion, serverSnapshot);
  useEffect(() => {
    document.documentElement.dataset.reduceMotion = String(reduced);
  }, [reduced]);
  return <label className="motion-preference" hidden={!hydrated} title={systemReduced ? "Your device preference keeps motion reduced" : "Stop decorative website motion"}>
    <input type="checkbox" checked={reduced} disabled={systemReduced} onChange={event => setVisitorReducedMotion(event.target.checked)} />
    <span>Reduce motion</span>
  </label>;
}
