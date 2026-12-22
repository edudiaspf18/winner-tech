import type { Metadata } from "next";
import { SystemPage } from "@/components/system-page";
import { BRAND_NAME } from "@/lib/content";
import { SYSTEMS } from "@/lib/systems";

export const metadata: Metadata = {
  title: `Lume · ${BRAND_NAME}`,
  description: SYSTEMS.lume.lead,
  alternates: { canonical: "/lume" },
};

export default function Page() {
  return <SystemPage system={SYSTEMS.lume} />;
}
