/** 3D keycaps that light up in a wave (CSS only). */
export function ModuleKeys({ keys }: { keys: string[] }) {
  return (
    <div aria-hidden className="mx-auto w-full max-w-[16rem] [perspective:900px] sm:max-w-sm">
      <ul
        className={`grid gap-3 [transform:rotateX(42deg)_rotateZ(-24deg)] [transform-style:preserve-3d] ${keys.length === 6 ? "grid-cols-2 px-6 sm:px-10" : "grid-cols-3"}`}
      >
        {keys.map((key, index) => (
          <li
            key={key}
            className="animate-key grid aspect-square place-items-center rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-1 text-center font-display text-[0.7rem] font-semibold text-[var(--ink-muted)] shadow-[0_12px_0_#0a0d15,0_22px_30px_rgba(0,0,0,0.5)] motion-reduce:animate-none sm:text-xs"
            style={{ animationDelay: `${((index % 3) + Math.floor(index / 3)) * 0.35}s` }}
          >
            {key}
          </li>
        ))}
      </ul>
    </div>
  );
}
