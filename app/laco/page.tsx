import type { Metadata } from "next";
import { SystemPage } from "@/components/system-page";
import { BRAND_NAME } from "@/lib/content";
import { SYSTEMS } from "@/lib/systems";

export const metadata: Metadata = {
  title: `Laço · ${BRAND_NAME}`,
  description: SYSTEMS.laco.lead,
  alternates: { canonical: "/laco" },
};

export default function Page() {
  return <SystemPage system={SYSTEMS.laco} />;
}
