import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { CollectionHero } from "@/components/CollectionHero";
import { CampaignStrip } from "@/components/CampaignStrip";
import { Archive } from "@/components/Archive";

export const metadata: Metadata = {
  title: "Collection | Sabelo",
  description:
    "Explore the Sabelo archive: Be Free and Warm Portals, two chapters made to be unforgettable.",
};

export default function CollectionPage() {
  return (
    <PageShell>
      <CollectionHero />
      <CampaignStrip />
      <Archive />
    </PageShell>
  );
}
