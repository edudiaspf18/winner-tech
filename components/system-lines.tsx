import { WinnerMark } from "@/components/winnertech/winner-mark";

// One path per product card (centres of the four columns) down to the chip.
const PATHS = [
  "M125 0 V40 Q125 60 145 60 H470 Q490 60 490 80 V100",
  "M375 0 V20 Q375 40 395 40 H475 Q495 40 495 60 V100",
  "M625 0 V20 Q625 40 605 40 H525 Q505 40 505 60 V100",
  "M875 0 V40 Q875 60 855 60 H530 Q510 60 510 80 V100",
];

/** Light travelling from each system to the Winner Tech mark. */
export function SystemLines() {
  return (
    <div aria-hidden className="mx-auto flex w-full max-w-6xl flex-col items-center pb-14 lg:pb-20">
      <svg viewBox="0 0 1000 100" preserveAspectRatio="none" fill="none" className="hidden h-24 w-full lg:block">
        {PATHS.map((path, index) => (
          <g key={path}>
            <path d={path} stroke="var(--line)" vectorEffect="non-scaling-stroke" />
            <path
              d={path}
              pathLength={100}
              stroke="var(--accent)"
              strokeWidth={2}
              strokeLinecap="round"
              className="animate-pulse-line [stroke-dasharray:14_100] motion-reduce:hidden"
              style={{ animationDelay: `${index * 0.6}s` }}
            />
          </g>
        ))}
      </svg>
      <span className="grid size-20 place-items-center rounded-2xl border border-[var(--accent)] bg-[var(--surface)] text-[var(--accent)] shadow-[0_0_48px_-8px_color-mix(in_oklab,var(--accent)_60%,transparent)]">
        <WinnerMark className="w-12" />
      </span>
    </div>
  );
}
