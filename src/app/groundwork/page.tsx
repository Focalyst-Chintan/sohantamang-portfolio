import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { GroundworkTimeline } from "@/components/groundwork/GroundworkTimeline";
import { GROUNDWORK_TIMELINE } from "@/data/groundwork";

export const metadata: Metadata = {
  title: "Groundwork | Sohan Tamang",
  description:
    "A running record of blood donations, community health camps, and fieldwork outside the classroom by Sohan Tamang.",
  alternates: {
    canonical: "/groundwork",
  },
  openGraph: {
    title: "Groundwork | Sohan Tamang",
    description:
      "Blood donations, community healthcare camps, and NSS fieldwork across West Bengal.",
    url: "https://www.sohantamang.com/groundwork",
    images: [{ url: "/images/og-card.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Groundwork | Sohan Tamang",
    description:
      "Blood donations, community healthcare camps, and fieldwork outside the classroom.",
    images: ["/images/og-card.png"],
  },
};

export default function GroundworkPage() {
  return (
    <SiteShell>
      <GroundworkTimeline entries={GROUNDWORK_TIMELINE} />
    </SiteShell>
  );
}
