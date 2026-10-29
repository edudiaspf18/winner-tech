import type { Metadata } from "next";
import Link from "next/link";
import {
  BRAND_NAME,
  CTA_LABEL,
  NICHES,
  PRODUCTS,
  productMatchesKey,
} from "@/lib/content";
import { WA_HIRE_HREF } from "@/lib/whatsapp";
import { HireCta } from "@/components/hire-cta";
import { PageShell } from "@/components/page-shell";
import { NotFoundDigits } from "@/components/not-found-digits";

export const metadata: Metadata = {
  title: `Página não encontrada · ${BRAND_NAME}`,
  robots: { index: false },
};

const SHORTCUTS = NICHES.map((niche) => ({
  href: `/para/${niche.slug}`,
  product:
    PRODUCTS.find((p) =>
      niche.productNames.some((key) => productMatchesKey(p, key)),
    )?.name ?? niche.title,
  niche: niche.title,
  lead: niche.lead,
}));

export default function NotFound() {
  return (
    <PageShell>
      <section className="px-4 pb-20 pt-[calc(var(--header-h)+env(safe-area-inset-top)+2.5rem)] sm:px-6 sm:pb-28 sm:pt-[calc(var(--header-h)+4rem)] lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-end lg:gap-16">
          <NotFoundDigits />

          <div className="max-w-xl lg:pb-8">
            <p
              style={{ "--i": 0 } as React.CSSProperties}
              className="hero-in font-display text-xs font-semibold uppercase tracking-[0.28em] text-[var(--accent)]"
            >
              Erro 404 · rota fora do mapa
            </p>
            <h1
              style={{ "--i": 1 } as React.CSSProperties}
              className="hero-in font-display mt-4 text-[clamp(2rem,6vw,3.75rem)] font-semibold leading-[1.02] tracking-[-0.035em]"
            >
              Esse endereço não leva a lugar nenhum.
            </h1>
            <p
              style={{ "--i": 2 } as React.CSSProperties}
              className="hero-in mt-5 text-lg leading-relaxed text-[var(--ink-muted)]"
            >
              O link quebrou ou a página mudou de lugar. O sistema do seu
              negócio continua aqui: escolha pelo nicho abaixo ou chame a gente
              no WhatsApp.
            </p>
            <div
              style={{ "--i": 3 } as React.CSSProperties}
              className="hero-in mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center"
            >
              <HireCta
                href={WA_HIRE_HREF}
                label={CTA_LABEL}
                origin="404"
                className="w-full sm:w-auto"
              />
              <Link
                href="/"
                className="inline-flex min-h-11 items-center text-sm font-medium text-[var(--ink-muted)] underline-offset-4 transition-all duration-200 hover:text-[var(--ink)] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                Voltar ao início
              </Link>
            </div>
          </div>
        </div>

        <nav
          aria-labelledby="atalhos-404"
          style={{ "--i": 4 } as React.CSSProperties}
          className="hero-in mx-auto mt-20 max-w-7xl sm:mt-28"
        >
          <h2
            id="atalhos-404"
            className="text-xs uppercase tracking-[0.22em] text-[var(--ink-muted)]"
          >
            Talvez você procurasse
          </h2>
          <ul className="mt-6 border-t border-[var(--line)]">
            {SHORTCUTS.map((item) => (
              <li key={item.href} className="border-b border-[var(--line)]">
                <Link
                  href={item.href}
                  className="group grid min-h-11 grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 gap-y-1 py-6 transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] sm:grid-cols-[10rem_minmax(0,1fr)_auto] sm:py-7"
                >
                  <span className="font-display text-2xl font-semibold tracking-tight transition-all duration-200 group-hover:text-[var(--accent)] sm:text-3xl">
                    {item.product}
                  </span>
                  <span className="col-start-1 row-start-2 text-sm leading-relaxed text-[var(--ink-muted)] sm:col-start-2 sm:row-start-1 sm:text-base">
                    <span className="text-[var(--ink)]">{item.niche}.</span>{" "}
                    {item.lead}
                  </span>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                    className="row-span-2 size-5 text-[var(--ink-muted)] transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent)] sm:row-span-1"
                  >
                    <path
                      d="M7 17 17 7M8 7h9v9"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </section>
    </PageShell>
  );
}
