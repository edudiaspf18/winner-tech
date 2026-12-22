import type { PointerEvent } from "react";

/** Moves the card light (`.spot` in globals.css) to the pointer. */
export function trackSpot(event: PointerEvent<HTMLElement>) {
  const card = event.currentTarget;
  const box = card.getBoundingClientRect();
  card.style.setProperty("--spot-x", `${event.clientX - box.left}px`);
  card.style.setProperty("--spot-y", `${event.clientY - box.top}px`);
}
