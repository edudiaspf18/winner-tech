import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import agendar from "@/public/proof/zelo/agendar-mobile.png";
import entrada from "@/public/proof/zelo/entrada.png";
import lumeAgendar from "@/public/proof/lume-app/agendar.png";
import lumeAgenda from "@/public/proof/lume-app/agenda.png";
import inicio from "@/public/proof/zelo/inicio.png";
import vistoria from "@/public/proof/zelo/vistoria-carro.png";

/** Background mesh only */
export function HeroBackdrop() {
  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 mesh-field opacity-90" />
    </div>
  );
}

interface Device {
  name: string;
  about: string;
  web: { image: StaticImageData; alt: string };
  phones: StaticImageData[];
}

const DEVICES: Device[] = [
  {
    name: "Zelo",
    about: "para estética e oficina",
    web: { image: entrada, alt: "Painel do Zelo com o orçamento aprovado pelo cliente." },
    phones: [inicio, vistoria, agendar],
  },
  {
    name: "Lume",
    about: "para salão de beleza",
    web: { image: lumeAgenda, alt: "Agenda do Lume com uma coluna por profissional." },
    phones: [lumeAgendar],
  },
];

function Screens({ device, eager }: { device: Device; eager: boolean }) {
  const cycles = device.phones.length > 1;
  return (
    <span className="relative block pb-14 pr-6 sm:pb-16 sm:pr-10">
      <span className="block aspect-[16/10] overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--surface)] shadow-[0_18px_40px_rgba(0,0,0,0.45)]">
        <Image
          src={device.web.image}
          alt={device.web.alt}
          sizes="(min-width: 1024px) 520px, 100vw"
          priority={eager}
          className="h-full w-full object-cover object-top"
        />
      </span>
      <span className="absolute bottom-0 right-0 block aspect-[1/2.08] w-[28%] max-w-[10rem] overflow-hidden rounded-[1.4rem] border-4 border-[#1a2030] bg-black">
        {device.phones.map((screen, index) => (
          <Image
            key={screen.src}
            src={screen}
            alt=""
            fill
            sizes="180px"
            className={`object-cover object-top ${cycles ? "animate-screen motion-reduce:animate-none" : ""} ${index === 0 ? "" : "motion-reduce:hidden"}`}
            style={cycles ? { animationDelay: `${index * 3 - 0.4}s` } : undefined}
          />
        ))}
      </span>
    </span>
  );
}

/** Zelo and Lume as two cards in depth, trading places (CSS only). */
export function HeroDevices({ className = "" }: { className?: string }) {
  return (
    <div
      className={`hero-in w-full [perspective:1400px] ${className}`}
      style={{ "--i": 3 } as React.CSSProperties}
    >
      <div className="grid pt-10 [transform-style:preserve-3d]">
        {DEVICES.map((device, index) => (
          <Link
            key={device.name}
            href={`/${device.name.toLowerCase()}`}
            className="hero-card block rounded-2xl [grid-area:1/1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            style={{ animationDelay: `${index * -5}s` }}
          >
            <Screens device={device} eager={index === 0} />
          </Link>
        ))}
      </div>
      <p className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm text-[var(--ink-muted)]">
        {DEVICES.map((device) => (
          <Link
            key={device.name}
            href={`/${device.name.toLowerCase()}`}
            className="underline-offset-4 transition-all duration-200 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            <strong className="font-semibold text-[var(--ink)]">{device.name}</strong> {device.about}
          </Link>
        ))}
      </p>
    </div>
  );
}
