"use client";

import { useCallback, useRef, useState } from "react";
import Image, { type StaticImageData } from "next/image";

/** ON/OFF switch: turning it on lights up the real Zelo screen. */
export function SystemSwitch({
  image,
  alt,
  on: onText,
  name,
}: {
  image: StaticImageData;
  alt: string;
  on: string;
  name: string;
}) {
  const [on, setOn] = useState(false);
  const touched = useRef(false);

  // Turns itself on once, shortly after scrolling into view, unless the visitor got there first.
  const watch = useCallback((node: HTMLDivElement | null) => {
    if (!node) return;
    let timer: number | undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        timer = window.setTimeout(() => {
          if (!touched.current) setOn(true);
        }, 900);
      },
      { threshold: 0.5 },
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <div ref={watch} className="mt-10 flex flex-col items-center gap-8 lg:flex-row lg:justify-center lg:gap-12">
      <button
        type="button"
        role="switch"
        aria-checked={on}
        aria-label="Ligar o sistema"
        onClick={() => {
          touched.current = true;
          setOn((value) => !value);
        }}
        className={`relative flex h-52 w-24 shrink-0 cursor-pointer flex-col items-center justify-between rounded-full border py-9 font-display text-sm font-semibold tracking-widest transition-all duration-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] motion-reduce:transition-none ${
          on
            ? "border-[var(--accent)] shadow-[0_0_48px_-4px_color-mix(in_oklab,var(--accent)_65%,transparent)]"
            : "border-[var(--line)]"
        }`}
      >
        <span
          aria-hidden
          className={`absolute inset-x-1.5 top-1.5 h-[calc(50%-0.375rem)] rounded-full bg-[var(--surface)] ring-1 ring-[var(--line)] transition-all duration-500 motion-reduce:transition-none ${on ? "translate-y-full" : ""}`}
        />
        <span className={`relative ${on ? "text-[var(--ink-muted)]" : "text-[var(--ink)]"}`}>OFF</span>
        <span className={`relative ${on ? "text-[var(--accent)]" : "text-[var(--ink-muted)]"}`}>ON</span>
      </button>

      <figure className="w-full max-w-3xl">
        <Image
          src={image}
          alt={alt}
          sizes="(min-width: 1024px) 768px, 100vw"
          className={`h-auto w-full rounded-xl border transition-all duration-700 motion-reduce:transition-none ${
            on
              ? "border-[var(--accent)] shadow-[0_0_80px_-20px_color-mix(in_oklab,var(--accent)_60%,transparent)]"
              : "border-[var(--line)] opacity-25 grayscale"
          }`}
        />
        <figcaption aria-live="polite" className="mt-4 text-center text-sm text-[var(--ink-muted)]">
          {on ? `Com sistema: ${onText}. ${name}.` : "Sem sistema: no improviso. Ligue a chave."}
        </figcaption>
      </figure>
    </div>
  );
}
