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
      <div className="w-full flex justify-center mt-5 p-5">
        <h2 className="text-2xl font-bold uppercase">
          thick skin
        </h2>
      </div>
      <CampaignStrip />
      <div className="w-full flex justify-center mt-5 p-5 mx-auto max-w-4xl">
        <p className="text-lg lg:text-xl">
          THICK SKIN explores the tension between vulnerability and resilience, celebrating the courage to feel deeply, endure and keep becoming. Through contemporary interpretations of traditional beadwork, the collection embraces slower processes of making. COMING SOON
        </p>
      </div>
      <Archive />
    </PageShell>
  );
}
