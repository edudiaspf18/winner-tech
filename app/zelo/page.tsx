import type { Metadata } from "next";
import { SystemPage } from "@/components/system-page";
import { BRAND_NAME } from "@/lib/content";
import { SYSTEMS } from "@/lib/systems";

export const metadata: Metadata = {
  title: `Zelo · ${BRAND_NAME}`,
  description: SYSTEMS.zelo.lead,
  alternates: { canonical: "/zelo" },
};

export default function Page() {
  return <SystemPage system={SYSTEMS.zelo} />;
}
