"use client";

import { trackSpot } from "@/lib/spot";

export function SpotCard({ children }: { children: React.ReactNode }) {
  return (
    <div onPointerMove={trackSpot} className="spot w-full rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6">
      {children}
    </div>
  );
}
