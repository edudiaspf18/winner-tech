import { ApprovedProofSection } from "@/components/approved-proof";
import { CaseBlocks, ProofPanels } from "@/components/case-blocks";
import { ClosingHire } from "@/components/closing-hire";
import { Hero } from "@/components/hero";
import { IntroCurtain } from "@/components/intro-curtain";
import { MarqueeStrip } from "@/components/marquee-strip";
import { PageShell } from "@/components/page-shell";
import { ProductRail } from "@/components/product-rail";
import { SitesOffer } from "@/components/sites-offer";

export default function HomePage() {
  return (
    <PageShell homeAnchors>
      <IntroCurtain />
      <Hero />
      <MarqueeStrip />
      <ProductRail />
      <SitesOffer />
      <CaseBlocks />
      <ProofPanels />
      <ApprovedProofSection />
      <ClosingHire />
    </PageShell>
  );
}
