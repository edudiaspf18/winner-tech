import { WinnerMark } from "@/components/winnertech/winner-mark";

const LETTERS = Array.from("Winner Tech");

/**
 * Opening curtain (CSS only): the W draws itself on a stage curtain, then the two
 * drapes are tied back to the sides and the W-shaped valance lifts.
 */
export function IntroCurtain() {
  return (
    <div aria-hidden className="intro pointer-events-none fixed inset-0 z-[100] overflow-hidden motion-reduce:hidden">
      <div className="intro-drape intro-drape-left" />
      <div className="intro-drape intro-drape-right" />
      <div className="intro-valance">
        <div />
      </div>
      <div className="intro-brand absolute inset-0 flex flex-col items-center justify-center gap-6 text-[#eef0ea]">
        <WinnerMark draw className="w-56 sm:w-80" />
        <p className="font-display flex overflow-hidden text-2xl font-semibold tracking-tight sm:text-4xl">
          {LETTERS.map((letter, index) => (
            <span key={index} className="intro-letter whitespace-pre" style={{ animationDelay: `${0.45 + index * 0.05}s` }}>
              {letter}
            </span>
          ))}
        </p>
        <span className="intro-rule h-px w-40 bg-[#a8bd73]" />
      </div>
    </div>
  );
}
