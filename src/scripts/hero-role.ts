import { gsap } from "gsap";
import { initializeRoles } from "./roles";

// Only the hero role rotation; reduced motion keeps the static HTML.
let dispose: (() => void) | undefined;

function start() {
  dispose?.();
  const media = gsap.matchMedia();
  media.add("(prefers-reduced-motion: no-preference)", () => {
    const listeners = new AbortController();
    const disposeRoles = initializeRoles(listeners.signal);
    return () => {
      listeners.abort();
      disposeRoles();
    };
  });
  dispose = () => media.revert();
}

start();
window.addEventListener("pagehide", () => dispose?.());
window.addEventListener("pageshow", (event) => {
  if (event.persisted) start();
});
