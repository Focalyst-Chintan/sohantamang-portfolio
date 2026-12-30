import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { WorkPageContent } from "@/components/work/WorkPageContent";
import { VENTURES } from "@/data/ventures";
import { HACKATHONS_AND_RECOGNITION } from "@/data/hackathons";
import { PROFILE } from "@/data/profile";

export const metadata: Metadata = {
  title: "Work & Ventures | Sohan Tamang",
  description:
    "Products built by Sohan Tamang including Focalyst, Chintan, MindIt, Pitch Please, and Medical Techie, plus hackathons, recognition, and education.",
  alternates: {
    canonical: "/work",
  },
  openGraph: {
    title: "Work & Ventures | Sohan Tamang",
    description:
      "Products built, hackathons competed in, ventures, and education of Sohan Tamang.",
    url: "https://www.sohantamang.com/work",
    images: [{ url: "/images/og-card.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Work & Ventures | Sohan Tamang",
    description:
      "Products built, hackathons competed in, ventures, and education of Sohan Tamang.",
    images: ["/images/og-card.png"],
  },
};

export default function WorkPage() {
  return (
    <SiteShell>
      <WorkPageContent
        ventures={VENTURES}
        hackathons={HACKATHONS_AND_RECOGNITION}
        education={PROFILE.education}
      />
    </SiteShell>
  );
}
