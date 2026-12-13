import { useSyncExternalStore } from "react";
import { MOTION_OK } from "./reveal-presets";

function subscribe(onChange: () => void) {
  const query = window.matchMedia(MOTION_OK);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

const getMotionOk = () => window.matchMedia(MOTION_OK).matches;
/** The server (and hydration) render the still, finished state. */
const getServerMotionOk = () => false;

/** Whether motion is allowed; `false` on the server and during hydration, and live after. */
export function useMotionOk(): boolean {
  return useSyncExternalStore(subscribe, getMotionOk, getServerMotionOk);
}
