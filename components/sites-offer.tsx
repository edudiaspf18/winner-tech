"use client";

import Image from "next/image";
import Link from "next/link";
import { CTA_LABEL, SITES_OFFER } from "@/lib/content";
import { WA_HIRE_HREF } from "@/lib/whatsapp";
import { HireCta } from "@/components/hire-cta";
import { Reveal } from "@/components/reveal";
import { trackSpot } from "@/lib/spot";

export function SitesOffer() {
  return (
    <section
      id="sites"
      className="border-t border-[var(--line)] px-4 py-12 sm:px-6 sm:py-20 lg:px-8 lg:py-28"
      aria-label="Sites e landing pages"
    >
      <div className="mx-auto max-w-7xl">
        <Reveal stagger>
          <p
            data-reveal-child
            className="font-display text-xs font-semibold uppercase tracking-[0.28em] text-[var(--accent)]"
            style={{ opacity: 0 }}
          >
            {SITES_OFFER.eyebrow}
          </p>
          <h2
            data-reveal-child
            className="font-display mt-3 max-w-3xl text-[1.65rem] font-semibold tracking-tight text-[var(--ink)] sm:mt-4 sm:text-3xl lg:text-4xl"
            style={{ opacity: 0 }}
          >
            {SITES_OFFER.title}
          </h2>
          <p
            data-reveal-child
            className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--ink-muted)] sm:mt-5 sm:text-lg"
            style={{ opacity: 0 }}
          >
            {SITES_OFFER.lead}
          </p>

          <div
            data-reveal-child
            className="mt-8 grid gap-5 sm:mt-12 sm:gap-6 lg:grid-cols-3"
            style={{ opacity: 0 }}
          >
            {SITES_OFFER.gallery.map((item) => (
              <figure
                key={item.label}
                onPointerMove={trackSpot}
                className="spot group flex flex-col overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)]"
              >
                <div className="border-b border-[var(--line)] px-4 py-2.5 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-[var(--ink-muted)] sm:text-xs sm:tracking-[0.2em]">
                  {item.label}
                </div>
                <div className="relative aspect-[1440/750] w-full flex-1 bg-[var(--bg)]">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(min-width: 1024px) 448px, 100vw"
                    className="shot-scroll object-cover object-top transition-[object-position] duration-[7000ms] ease-linear group-focus-within:object-bottom group-hover:object-bottom motion-reduce:!object-top motion-reduce:transition-none"
                  />
                </div>
                <figcaption className="border-t border-[var(--line)] px-4 py-3 text-sm text-[var(--ink-muted)]">
                  {item.caption}
                  {"href" in item && (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 flex min-h-11 w-fit items-center gap-1.5 font-medium text-[var(--accent)] underline-offset-4 transition-all duration-200 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                    >
                      Ver no ar
                      <span aria-hidden>↗</span>
                      <span className="sr-only"> (abre em nova aba)</span>
                    </a>
                  )}
                </figcaption>
              </figure>
            ))}
          </div>

          <ul className="mt-8 grid gap-5 sm:mt-12 sm:grid-cols-3 sm:gap-6">
            {SITES_OFFER.points.map((point) => (
              <li
                key={point.title}
                data-reveal-child
                className="border-t border-[var(--line)] pt-6"
                style={{ opacity: 0 }}
              >
                <h3 className="font-display text-lg font-semibold text-[var(--ink)]">
                  {point.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">
                  {point.body}
                </p>
              </li>
            ))}
          </ul>

          <div
            data-reveal-child
            className="mt-8 flex w-full flex-col items-center justify-center gap-3 sm:mt-12 sm:flex-row sm:flex-wrap sm:gap-4"
            style={{ opacity: 0 }}
          >
            <HireCta
              href={WA_HIRE_HREF}
              label={CTA_LABEL}
              origin="sites"
              className="w-full max-w-sm sm:w-auto"
            />
            <Link
              href="/para/loja-automotiva"
              className="inline-flex min-h-11 items-center justify-center text-sm font-medium text-[var(--ink-muted)] underline-offset-4 transition hover:text-[var(--ink)] hover:underline"
            >
              Ver caminhos por nicho
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
