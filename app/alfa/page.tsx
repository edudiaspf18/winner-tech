import type { Metadata } from "next";
import { SystemPage } from "@/components/system-page";
import { BRAND_NAME } from "@/lib/content";
import { SYSTEMS } from "@/lib/systems";

export const metadata: Metadata = {
  title: `Alfa · ${BRAND_NAME}`,
  description: SYSTEMS.alfa.lead,
  alternates: { canonical: "/alfa" },
};

export default function Page() {
  return <SystemPage system={SYSTEMS.alfa} />;
}
