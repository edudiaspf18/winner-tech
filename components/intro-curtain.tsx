import { WinnerMark } from "@/components/winnertech/winner-mark";

const SYSTEMS = ["Zelo", "Alfa", "Lume", "Laço"];

/** Circuit traces running from the edges into the chip at the centre (viewBox 1200×800). */
const TRACES = [
  "M0 150H260L340 230V330L400 390H600",
  "M0 400H600",
  "M0 660H220L320 560V500L400 420H600",
  "M1200 130H960L860 230V320L790 390H600",
  "M1200 400H600",
  "M1200 690H940L850 600V490L780 420H600",
  "M520 0V150L570 200V400",
  "M690 0V110L630 170V400",
  "M510 800V650L570 590V400",
  "M680 800V690L630 640V400",
];

/**
 * Opening (CSS only): signals travel along the circuit into the chip, the W draws
 * itself, the systems switch on and the camera dives through the chip into the site.
 */
export function IntroCurtain() {
  return (
    <div aria-hidden className="intro fixed inset-0 z-[100] overflow-hidden motion-reduce:hidden">
      {/* Chip-sized window whose shadow covers the screen; growing it reveals the site */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="intro-window size-44 shrink-0 rounded-3xl shadow-[0_0_0_200vmax_#07090f] sm:size-60" />
      </div>

      <div className="intro-scene absolute inset-0">
        <svg
          viewBox="0 0 1200 800"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          className="absolute inset-0 w-full"
          style={{ height: "100%" }}
        >
          {TRACES.map((d, index) => (
            <g key={d} style={{ "--d": `${(index % 5) * 0.06}s` } as React.CSSProperties}>
              <path d={d} pathLength={1} stroke="#232c40" strokeWidth="1.5" className="intro-trace" />
              <path d={d} pathLength={1} stroke="#a8bd73" strokeWidth="2.5" strokeLinecap="round" className="intro-pulse" />
            </g>
          ))}
        </svg>

        <div className="absolute inset-x-0 top-1/2 mt-32 flex flex-col items-center gap-4 sm:mt-40">
          <ul className="font-display flex gap-5 text-xs font-semibold uppercase tracking-[0.24em] sm:gap-8 sm:text-sm">
            {SYSTEMS.map((name, index) => (
              <li key={name} className="intro-system" style={{ animationDelay: `${0.55 + index * 0.22}s` }}>
                {name}
              </li>
            ))}
          </ul>
          <span className="block h-px w-56 bg-[#232c40] sm:w-72">
            <span className="intro-progress block h-full bg-[#a8bd73]" />
          </span>
        </div>
      </div>

      <div className="absolute inset-0 flex items-center justify-center">
        <div className="intro-chip grid size-44 shrink-0 place-items-center rounded-3xl border bg-[#0e121a] text-[#eef0ea] sm:size-60">
          <WinnerMark draw className="w-28 sm:w-40 [&>path]:[animation-duration:1.25s]" />
        </div>
      </div>
    </div>
  );
}
