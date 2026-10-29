"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import gsap from "gsap";

const REDUCED_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(onChange: () => void) {
  const mq = window.matchMedia(REDUCED_QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

function getReducedMotion() {
  return window.matchMedia(REDUCED_QUERY).matches;
}

const DIGITS = ["4", "0", "4"] as const;
/** Pointer parallax depth per digit (px at the viewport edge). */
const DEPTH = [18, -26, 12];

/** Decorative giant "404": masked rise, slow drift, pointer parallax on desktop. */
export function NotFoundDigits() {
  const root = useRef<HTMLDivElement>(null);
  const reduced = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotion,
    () => false,
  );

  useEffect(() => {
    const el = root.current;
    if (!el || reduced) return;

    const chars = el.querySelectorAll<HTMLElement>("[data-digit]");
    const layers = el.querySelectorAll<HTMLElement>("[data-layer]");
    const rule = el.querySelector<HTMLElement>("[data-rule]");
    let removePointer: (() => void) | undefined;

    const ctx = gsap.context(() => {
      const intro = gsap.timeline({ defaults: { ease: "power4.out" } });
      intro
        .fromTo(
          chars,
          // y: 0 clears the px offset GSAP reads from Tailwind's CSS `translate`.
          { y: 0, yPercent: 110, rotate: 6 },
          { y: 0, yPercent: 0, rotate: 0, duration: 1.2, stagger: 0.1 },
        )
        .fromTo(
          rule,
          { scaleX: 0 },
          { scaleX: 1, duration: 1, ease: "power3.inOut" },
          "-=0.7",
        );

      // Drift starts after the intro so both never fight over the same transform.
      intro.call(() => {
        chars.forEach((char, i) => {
          gsap.to(char, {
            yPercent: i === 1 ? -4 : 3,
            rotate: i === 1 ? -3 : 1.5,
            duration: 3.2 + i * 0.6,
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1,
          });
        });
      });

      const finePointer = window.matchMedia(
        "(pointer: fine) and (min-width: 1024px)",
      ).matches;
      if (!finePointer) return;

      const movers = Array.from(layers).map((layer) => ({
        x: gsap.quickTo(layer, "x", { duration: 0.8, ease: "power3.out" }),
        y: gsap.quickTo(layer, "y", { duration: 0.8, ease: "power3.out" }),
      }));

      const onMove = (event: PointerEvent) => {
        const nx = event.clientX / window.innerWidth - 0.5;
        const ny = event.clientY / window.innerHeight - 0.5;
        movers.forEach((mover, i) => {
          mover.x(nx * DEPTH[i] * 2);
          mover.y(ny * DEPTH[i]);
        });
      };

      window.addEventListener("pointermove", onMove, { passive: true });
      removePointer = () => window.removeEventListener("pointermove", onMove);
    }, el);

    return () => {
      removePointer?.();
      ctx.revert();
    };
  }, [reduced]);

  return (
    <div ref={root} aria-hidden="true" className="select-none">
      <div className="font-display flex items-end text-[clamp(7.5rem,34vw,24rem)] font-semibold lg:text-[min(18rem,20vw)] leading-[0.8] tracking-[-0.07em]">
        {DIGITS.map((digit, i) => (
          <span key={i} data-layer className="inline-block will-change-transform">
            <span className="inline-block overflow-hidden pb-[0.06em] pr-[0.04em]">
              {/* Starts below the mask so SSR paint doesn't flash before GSAP takes over. */}
              <span
                data-digit
                className={`inline-block translate-y-[110%] motion-reduce:translate-y-0 ${
                  i === 1 ? "text-[var(--accent)]" : "text-[var(--ink)]"
                }`}
              >
                {digit}
              </span>
            </span>
          </span>
        ))}
      </div>
      <div
        data-rule
        className="mt-4 h-px w-full origin-left scale-x-0 bg-[var(--accent)] motion-reduce:scale-x-100 sm:mt-6"
      />
    </div>
  );
}
