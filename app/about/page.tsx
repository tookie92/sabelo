import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { AboutPage } from "@/components/AboutPage";

export const metadata: Metadata = {
  title: "About | Sabelo",
  description:
    "Sabelo is a fashion and costume house born from stage energy and storytelling. Make you unforgettable.",
};

export default function AboutUsPage() {
  return (
    <PageShell>
      <AboutPage />
    </PageShell>
  );
}
