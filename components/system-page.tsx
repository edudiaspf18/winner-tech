import Image from "next/image";
import { HireCta } from "@/components/hire-cta";
import { ModuleKeys } from "@/components/module-keys";
import { PageShell } from "@/components/page-shell";
import { Reveal } from "@/components/reveal";
import { SpotCard } from "@/components/spot-card";
import { SystemSwitch } from "@/components/system-switch";
import type { Shot, SystemData } from "@/lib/systems";
import { buildWaHireHref } from "@/lib/whatsapp";

const EYEBROW =
  "font-display text-xs font-semibold uppercase tracking-[0.28em] text-[var(--accent)]";
const H2 = "font-display text-[1.65rem] font-semibold tracking-tight sm:text-3xl lg:text-4xl";
const SECTION = "border-t border-[var(--line)] px-4 py-16 sm:px-6 lg:px-8 lg:py-24";

function Figure({ shot, sizes }: { shot: Shot; sizes: string }) {
  return (
    <figure>
      <div className="[perspective:1200px]">
        <Image
          src={shot.image}
          alt={shot.alt}
          sizes={sizes}
          className="tilt-in h-auto w-full rounded-xl border border-[var(--line)]"
        />
      </div>
      <figcaption className="mt-4 text-sm leading-relaxed text-[var(--ink-muted)]">
        <strong className="block font-semibold text-[var(--ink)]">{shot.title}</strong>
        {shot.caption}
      </figcaption>
    </figure>
  );
}

/** One page per system; content lives in lib/systems.ts. */
export function SystemPage({ system }: { system: SystemData }) {
  const href = buildWaHireHref(system.name);
  const slug = system.name.toLowerCase();
  const hasShots = system.wide.length + system.phones.length > 0;

  return (
    <PageShell>
      <div style={{ "--accent": system.accent } as React.CSSProperties}>
        <section className="overflow-hidden px-4 pb-16 pt-[calc(var(--header-h)+env(safe-area-inset-top)+2rem)] sm:px-6 sm:pt-[calc(var(--header-h)+3rem)] lg:px-8 lg:pb-24">
          <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <p className={EYEBROW}>{system.name} · um sistema Winner Tech</p>
              <h1 className="font-display mt-4 max-w-3xl text-[clamp(2.1rem,6vw,3.75rem)] font-semibold leading-[1.05] tracking-tight">
                {system.headline}
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-[var(--ink-muted)]">
                {system.lead}
              </p>
              <HireCta href={href} label={`Quero o ${system.name}`} origin={slug} className="mt-8 w-full sm:w-auto" />
            </div>
            <ModuleKeys keys={system.keys} />
          </div>
        </section>

        <section className={SECTION}>
          <Reveal className="mx-auto max-w-6xl">
            <h2 className={H2}>{system.flowTitle}</h2>
            <ol className="mt-10 grid gap-5 sm:grid-cols-3">
              {system.steps.map((step, index) => (
                <li key={step.title} className="flex">
                  <SpotCard>
                    <span className={EYEBROW}>0{index + 1}</span>
                    <h3 className="font-display mt-3 text-lg font-semibold">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">{step.body}</p>
                  </SpotCard>
                </li>
              ))}
            </ol>
          </Reveal>
        </section>

        {system.switchShot ? (
          <section className={SECTION}>
            <div className="mx-auto max-w-6xl">
              <h2 className={`${H2} text-center`}>Ligue o {system.name}.</h2>
              <SystemSwitch {...system.switchShot} name={system.name} />
            </div>
          </section>
        ) : null}

        {hasShots ? (
          <section className={SECTION}>
            <div className="mx-auto max-w-6xl">
              <h2 className={H2}>As telas de verdade.</h2>
              <p className="mt-3 text-sm text-[var(--ink-muted)]">Capturas com dados de demonstração.</p>
              <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:gap-8">
                {system.wide.map((shot) => (
                  <Figure key={shot.title} shot={shot} sizes="(min-width: 1024px) 560px, 100vw" />
                ))}
              </div>
              {system.phones.length > 0 ? (
                <div className="mt-16 flex flex-col items-center gap-10 sm:flex-row sm:items-start sm:justify-center sm:gap-8">
                  {system.phones.map((shot) => (
                    <div key={shot.title} className="w-full max-w-[16rem]">
                      <Figure shot={shot} sizes="256px" />
                    </div>
                  ))}
                </div>
              ) : null}
            </div>
          </section>
        ) : null}

        <section className={`${SECTION} text-center`}>
          <p className={`${H2} mx-auto max-w-2xl`}>Quer o {system.name} no seu negócio?</p>
          <HireCta href={href} label="Chamar no WhatsApp" origin={`${slug}-fim`} className="mt-8 w-full max-w-sm sm:w-auto" />
        </section>
      </div>
    </PageShell>
  );
}
